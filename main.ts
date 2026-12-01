import fs from'node:fs'
const E=process.env,I=E.MAKEFUN_INPUT_DIR??'/input',O=E.MAKEFUN_OUTPUT_DIR??'/output'
const A='#VALUE!',D='#DIV/0!',G='#N/A',H='#NAME?',J='#NUM!',T='TRUE',F='FALSE',N=v=>typeof v=='number',S=v=>typeof v=='string',B=v=>typeof v=='boolean',ER=c=>({e:c}),isE=v=>v?.e,fl=Math.floor
const T0=Date.UTC(1899,11,30),DS=(y,m)=>(Date.UTC(y,m-1,1)-T0)/864e5,CD=s=>new Date(T0+s*864e5).toISOString().slice(0,10).split('-').map(Number)
const TK=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d?\d?(?::\$?[A-Z]\$?[1-9]\d?\d?)?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/gy,at=s=>[s.charCodeAt(0)-64,+s.slice(1)],fin=x=>isFinite(x)?x:ER(J),NR=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/,toN=v=>N(v)?v:v==null?0:isE(v)?v:B(v)?+v:(m=>m?+m[1]/100**!!m[2]:ER(A))(v.match(NR)),toS=v=>S(v)?v:v==null?'':isE(v)?v:B(v)?v?T:F:''+ +v.toPrecision(15),toB=v=>B(v)?v:isE(v)?v:v==null?false:N(v)?v!==0:(u=>u===T||u===F?u===T:ER(A))(v.toUpperCase())
const rk=v=>N(v)?0:S(v)?1:2,df=v=>N(v)?0:S(v)?'':false,or=(a,b)=>{const x=rk(a),y=rk(b);if(x-y)return x<y?-1:1;if(x===1)a=a.toLowerCase(),b=b.toLowerCase();return a<b?-1:a>b?1:0}
const P=src=>{TK.lastIndex=0;const ts=[...src.matchAll(TK)],rf=[];let i=0
const op=v=>ts[i]?.[5]===v,bin=(nx,ops)=>()=>{let a=nx();while(ops.includes(ts[i]?.[5]))a=[7,ts[i++][5],a,nx()];return a},prim=()=>{
const t=ts[i++]
if(t[1])return[0,+t[1]]
if(t[2])return[0,t[2].slice(1,-1).replaceAll('""','"')]
if(t[3]){const p=t[3].replaceAll('$','').split(':'),a=at(p[0]),b=p[1]&&at(p[1]),n=b?[2,a[0]<b[0]?a[0]:b[0],a[1]<b[1]?a[1]:b[1],a[0]>b[0]?a[0]:b[0],a[1]>b[1]?a[1]:b[1]]:[1,a[0],a[1]];rf.push(n);return n}
if(t[4]){const w=t[4].toUpperCase();if(op('(')){i++;const a=[];if(!op(')'))do a.push(cmp());while(op(',')&&i++);i++;return[3,w,a]}return w===T?[0,true]:w===F?[0,false]:[4,w]}
const e=cmp();i++;return e},un=()=>(op('-')||op('+')?[5,ts[i++][5],un()]:prim()),pc=()=>{let a=un();while(op('%'))i++,a=[6,a];return a},pw=bin(pc,'^'),pr=bin(pw,'*/'),sm=bin(pr,'+-'),cc=bin(sm,'&'),cmp=bin(cc,'=<> <= >=')
return[cmp(),rf]}
const W=text=>{const cs=new Map(),od=[]
for(const line of text.split('\n'))if(line){const[ref,s]=line.split('\t'),[c,r]=at(ref),x={c,r}
if(s[0]==='=')x.f=1,x.ast=P(s.slice(1)),od.push(ref)
else x.v=s[0]==="'"?s.slice(1):s===T?true:s===F?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s
cs.set(x.r<<5|x.c,x)}
const fs2=[...cs.values()].filter(x=>x.f)
const dp=new Map(),reach=f=>{const s=new Set([f]),q=[f];while(q.length){const v=q.pop();for(const w of dp.get(v))if(w===f)return 1;else if(!s.has(w))s.add(w),q.push(w)}return 0},ci=new Set()
for(const f of fs2){const out=[]
for(const n of f.ast[1])if(n[0]===1){const g=cs.get(n[2]<<5|n[1]);g&&g.f&&out.push(g)}else for(const g of fs2)if(g.c>=n[1]&&g.c<=n[3]&&g.r>=n[2]&&g.r<=n[4])out.push(g)
dp.set(f,out)}
for(const f of fs2)if(reach(f))ci.add(f)
const cv=(c,r)=>{const x=cs.get(r<<5|c);if(!x)return null;if(!x.f)return x.v;if(ci.has(x))return ER('#CIRC!');x.v??=ev(x.ast[0]);if(x.v==null)x.v=0;return x.v},ro=n=>n[0]===2?[n[1],n[2],n[3],n[4]]:n[0]===1?[n[1],n[2],n[1],n[2]]:null,co=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(cv(c,r));return o},ns=a=>{const o=[];for(const n of a){const q=ro(n);for(const v of q?co(q):[toN(ev(n))]){if(isE(v))return v;if(!q||N(v))o.push(v)}}return o},lk=(v,l,t)=>{let f=-1;for(const[k,x]of l.entries()){if(x==null||isE(x)||rk(x)!==rk(v))continue;const o=or(x,v);if(!t){if(!o)return k}else if(t===1?o<=0:o>=0)f=k;else break}return f},wh=v=>isE(v)?v:v-v%1,Z=a=>wh(toN(ev(a))),V=(f,l,h)=>a=>a.length<l|a.length>h?ER(A):f(a),sd=(a,l)=>{const t=toS(ev(a[0]));if(isE(t))return t;const n=a[1]?Z(a[1]):1;if(isE(n))return n;if(n<0)return ER(A);return l?t.slice(0,n):n===0?'':t.slice(-n)},pt=(a,k)=>{let n=toN(ev(a[0]));if(isE(n))return n;return(n=fl(n))<61||n>2958465?ER(J):CD(n)[k]},sm=(a,f)=>{const x=ns(a);if(isE(x))return x;return f(x.reduce((s,v)=>s+v,0),x.length)},ex=(a,h)=>{const x=ns(a);if(isE(x))return x;let m=x[0]??0;for(const v of x)if(h?v>m:v<m)m=v;return m},U={
SUM:a=>sm(a,fin),
AVERAGE:a=>sm(a,(s,n)=>n?fin(s/n):ER(D)),
MIN:a=>ex(a,0),MAX:a=>ex(a,1),
COUNT:a=>{let n=0;for(const x of a){const q=ro(x);for(const v of q?co(q):[ev(x)])if(N(v))n++;else if(!q&&(B(v)||S(v)&&NR.test(v)))n++}return n},
IF:V(a=>{const c=toB(ev(a[0]));if(isE(c))return c;return c?ev(a[1]):a[2]?ev(a[2]):false},2,3),
VLOOKUP:V(a=>{const v=ev(a[0]);if(isE(v))return v;if(v==null)return ER(G);const q=ro(a[1]);if(!q)return ER(A);const c=Z(a[2]);if(isE(c))return c;const p=a[3]?toB(ev(a[3])):true;if(isE(p))return p;if(c<1||c>q[2]-q[0]+1)return ER(c<1?A:'#REF!');const k=lk(v,co([q[0],q[1],q[0],q[3]]),+p);return k<0?ER(G):cv(q[0]+c-1,q[1]+k)},3,4),
INDEX:V(a=>{const q=ro(a[0]);if(!q)return ER(A);let r=Z(a[1]);if(isE(r))return r;let c=1;if(a[2]){c=Z(a[2]);if(isE(c))return c}else if(q[1]===q[3]&&q[2]>q[0]){c=r;r=1}if(r<1||c<1||r>q[3]-q[1]+1||c>q[2]-q[0]+1)return ER(r<1||c<1?A:'#REF!');return cv(q[0]+c-1,q[1]+r-1)},2,3),
MATCH:V(a=>{const v=ev(a[0]);if(isE(v))return v;if(v==null)return ER(G);const q=ro(a[1]);if(!q)return ER(A);let t=1;if(a[2]){t=Z(a[2]);if(isE(t))return t;t=Math.sign(t)}if(q[1]!==q[3]&&q[0]!==q[2])return ER(G);const k=lk(v,co(q),t);return k<0?ER(G):k+1},2,3),
CONCAT:a=>{let s='';for(const x of a){const q=ro(x);for(const v of q?co(q):[ev(x)]){if(isE(v))return v;s+=toS(v)}}return s},
LEFT:V(a=>sd(a,1),1,2),RIGHT:V(a=>sd(a,0),1,2),
LEN:V(a=>{const v=ev(a[0]);return isE(v)?v:toS(v).length},1,1),
DATE:V(a=>{const p=a.map(Z);for(const v of p)if(isE(v))return v;const[y,m,d]=p;if(y<1900||y>9999)return ER(J);const o=y*12+m-1,w=fl(o/12),s=DS(w,o-w*12+1)+d-1;return s<61||s>2958465?ER(J):s},3,3),
YEAR:V(a=>pt(a,0),1,1),MONTH:V(a=>pt(a,1),1,1),DAY:V(a=>pt(a,2),1,1)}
const ev=n=>{
switch(n[0]){
case 0:return n[1]
case 1:return cv(n[1],n[2])
case 2:case 4:return ER(n[0]===2?A:H)
case 5:{const v=ev(n[2]),x=toN(v);return n[1]==='+'?v:isE(x)?x:-x}
case 6:{const x=toN(ev(n[1]));return isE(x)?x:x/100}
case 3:{const f=U[n[1]];return f?f(n[2]):ER(H)}
case 7:return bn(n[1],ev(n[2]),ev(n[3]))}}
function bn(op,a,b){
if(op==='&'){if(isE(a))return a;if(isE(b))return b;return toS(a)+toS(b)}
if('=<> <= >='.includes(op)){if(isE(a))return a;if(isE(b))return b;if(a==null)a=df(b);if(b==null)b=df(a);const o=or(a,b);return{'=':o===0,'<>':o!==0,'<':o<0,'>':o>0,'<=':o<=0,'>=':o>=0}[op]}
const x=toN(a),y=toN(b);if(isE(x))return x;if(isE(y))return y
if(op==='/')return!y?ER(D):fin(x/y)
if(op==='^'){if(!x&&!y)return ER(J);if(!x&&y<0)return ER(D);const p=x**y;return p!==p?ER(J):fin(p)}
return fin(op==='+'?x+y:op==='-'?x-y:x*y)}
return od.map(ref=>{const[c,r]=at(ref),v=cv(c,r);return ref+'\t'+(isE(v)?v.e:B(v)?v?T:F:S(v)?JSON.stringify(v):v==null?'0':''+v)+'\n'}).join('')}
for(const id of fs.readdirSync(I).sort()){const d=O+'/'+id;fs.mkdirSync(d,{recursive:true});fs.writeFileSync(d+'/values.txt',W(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')))}
