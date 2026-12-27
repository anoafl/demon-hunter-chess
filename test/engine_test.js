const fs=require('fs');const html=fs.readFileSync(__dirname+'/../index.html','utf8');
const src=html.match(/<script id="engine">([\s\S]*?)<\/script>/)[1];
const m={exports:{}};new Function('module',src)(m);const E=m.exports;
function perft(s,d){if(!d)return 1;let n=0;for(const mv of E.legal(s))n+=perft(E.make(s,mv),d-1);return n}
let fail=0;const eq=(a,b,l)=>{console.log(a===b?'ok  ':'FAIL',l,a,b);if(a!==b)fail=1};
const s=E.startPos();eq(perft(s,1),20,'perft1');eq(perft(s,2),400,'perft2');eq(perft(s,3),8902,'perft3');eq(perft(s,4),197281,'perft4');
// kiwipete: castling, en passant, promotion
const k=E.fromFen('r3k2r/p1ppqpb1/bn2pnp1/3PN3/1p2P3/2N2Q1p/PPPBBPPP/R3K2R',{K:1,Q:1,k:1,q:1});
eq(perft(k,1),48,'kiwi1');eq(perft(k,2),2039,'kiwi2');eq(perft(k,3),97862,'kiwi3');
const mates=html.match(/const MATES=\[(.*?)\]/)[1].split(',').map(x=>x.replace(/'/g,''));
mates.forEach((f,i)=>{const p=E.fromFen(f);const n=E.legal(p).filter(mv=>{const q=E.make(p,mv);return !E.legal(q).length&&E.inCheck(q)}).length;
  console.log(n>0?'ok  ':'FAIL','mate puzzle',i+1,'solutions',n);if(!n)fail=1;
  const h=E.best(p,2),q=E.make(p,h);eq(!E.legal(q).length&&E.inCheck(q),true,'hint finds mate '+(i+1))});
// coins and safety
const at=(r,c)=>r*8+c;let z=E.fromFen('4k3/8/8/3r4/8/3Q4/8/4K3');eq(E.inDanger(z,'w').join(),String(at(5,3)),'queen hit by a rook is in danger');
z=E.fromFen('4k3/8/8/3q4/8/3R4/4P3/4K3');eq(E.inDanger(z,'w').join(),'','rook guarded against a queen is safe');
z=E.fromFen('4k3/8/2p5/3N4/4P3/8/8/4K3');eq(E.inDanger(z,'w').join(),String(at(3,3)),'guarded knight hit by a pawn is in danger');
z=E.fromFen('4k3/8/2n5/3p4/8/8/3R4/4K3');eq(E.swap(z,at(3,3)),1,'free pawn wins one coin');
z=E.fromFen('3rk3/8/8/3p4/8/8/3R4/4K3');eq(E.swap(z,at(3,3)),-4,'guarded pawn costs a rook');
const h2=E.best(z,2);eq(h2.t===at(3,3),false,'hint does not give a rook for a pawn');
// colour symmetry of the hint's judgement
const flip=s=>({b:s.b.map((_,i)=>s.b[(7-(i>>3))*8+(i&7)]).map(p=>p&&(p===p.toUpperCase()?p.toLowerCase():p.toUpperCase())),turn:s.turn,cs:s.cs,ep:-1});
let sym=0,q=E.startPos();for(let i=0;i<300;i++){const l=E.legal(q);if(!l.length){q=E.startPos();continue}q=E.make(q,l[Math.floor(Math.random()*l.length)]);if(Math.abs(E.evalH(q)+E.evalH(flip(q)))>1e-6)sym++}eq(sym,0,'evaluation is the same for both colours');
// lesson boards: the answer is always right and there is always one
let badS=0,badC=0;for(let i=0;i<3000;i++){const r=i%3,s=E.safePuzzle(r);
  if(r<2){const hit=E.reaches(s.d,5,new Set(s.team.map(h=>h.k)));if(s.team.filter(h=>hit.has(h.k)).length!==1||!hit.has(s.answer[0]))badS++}
  else for(const k of s.moves){const caught=k!==s.d.at.join()&&E.reaches(s.d,5,new Set([k])).has(k);if(caught===s.answer.includes(k))badS++}
  const c=E.coinPuzzle(r),A=E.COIN[c.a],B=E.COIN[c.b];if(c.right!==(r<2?(A>B?0:1):(B>A?0:1))||A===B)badC++}
eq(badS,0,'3000 safety boards');eq(badC,0,'3000 coin questions');
process.exit(fail)
