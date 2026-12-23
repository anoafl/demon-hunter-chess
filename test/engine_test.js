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
  const h=E.pick(p,2,0),q=E.make(p,h);eq(!E.legal(q).length&&E.inCheck(q),true,'hint finds mate '+(i+1))});
process.exit(fail)
