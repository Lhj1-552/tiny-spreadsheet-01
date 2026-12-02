import fs from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const E=c=>({e:c}),V=E('#VALUE!'),D=E('#DIV/0!'),U=E('#NUM!'),Q=E('#N/A'),R=E('#REF!'),W=E('#NAME?');
const N=v=>{if(v?.e)return v;if(typeof v!=='string')return+v;const m=/^\s*([+-]?\d*\.?\d+(?:e[+-]?\d+)?)(%?)\s*$/i.exec(v);return m?+m[1]/(m[2]?100:1):V;};
const S=v=>{if(v?.e)return v;if(v===null||typeof v==='string')return v||'';if(typeof v==='boolean')return v?'TRUE':'FALSE';return''+(+v.toPrecision(15));};
const B=v=>{if(typeof v!=='string')return!!v;return{true:true,false:false}[v.toLowerCase()]??V;};
function w(a,b){const z=v=>typeof v==='number'?0:typeof v==='string'?'':false;a??=z(b);b??=z(a);const x='nsb'.indexOf((typeof a)[0]),y='nsb'.indexOf((typeof b)[0]);if(x===1)a=a.toLowerCase(),b=b.toLowerCase();return x!==y?x<y?-1:1:a<b?-1:a>b?1:0;}
const P={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5};
let T,J,L,M,Z;
const j=s=>{const q=/^\$?([a-z])\$?(\d+)$/i.exec(s);return q&&[q[1].charCodeAt(0)&31,+q[2]];};
function a(f){const R=/"(?:[^"]|"")*"|\d*\.?\d+|\$?[a-z]+\$?\d*|<=|>=|<>|[=<>+*/^%(),:&-]/gi;T=f.match(R)||[];J=0;return x(1);}
const p=()=>T[J],n=()=>T[J++];
function m(){const t=n();if(t==='('){const e=x(1);n();return e;}if(t[0]==='"')return['s',t.slice(1,-1).replaceAll('""','"')];if(/^[\d.]/.test(t))return['n',+t];if(p()==='('){n();const a=[];if(p()!==')')while(a.push(x(1)),p()===',')n();n();return['C',t.toUpperCase(),a];}const q=j(t);if(q){const[c,r]=q;if(p()===':'){n();const[c2,r2]=j(n());return['G',c<c2?c:c2,r<r2?r:r2,c<c2?c2:c,r<r2?r2:r];}return['R',c,r,c,r];}return/^(TRUE|FALSE)$/i.test(t)?['b',/^T/i.test(t)]:['N'];}
function u(){const s=p();if(s==='-'||s==='+'){n();return s==='-'?['!',u()]:u();}let x=m();while(p()==='%'){n();x=['%',x];}return x;}
function x(q){let y=u();while(P[p()]>=q){const o=n();y=[o,y,x(P[o]+1)];}return y;}
function g(c,r){const k=c+','+r;if(k in M)return M[k];let v;const cl=L[k];if(!cl)v=null;else if(cl.f===undefined)v=cl.v;else if(Z[k])v=E('#CIRC!');else try{v=e(cl.f);}catch(er){v=er?.e?er:V;}M[k]=v;return v;}
const f=(n,o)=>{const t=n[0];if(t==='R')o.push(n[1]+','+n[2]);else if(t==='G')for(let r=n[2];r<=n[4];r++)for(let c=n[1];c<=n[3];c++)o.push(c+','+r);else if(t==='C')for(const a of n[2])f(a,o);else if(!'nsbN'.includes(t))for(const a of n.slice(1))f(a,o);};
const t=n=>{if(!'RG'.includes(n[0]))throw V;return n.slice(1);};
function l(v,G,ty,w){const t=typeof v;let b=-1,i=-1;outer:for(let r=G[1];r<=G[3];r++)for(let c=G[0];c<=(w||G[2]);c++){i++;const d=g(c,r);if(typeof d!==t)continue;let e,a,f;if(t==='number')e=d<v?-1:d>v?1:0;else if(t==='string')e=(a=d.toLowerCase())<(f=v.toLowerCase())?-1:a>f?1:0;else e=d===v?0:d?1:-1;if(!ty){if(!e)return i;}else{if(ty>0?e>0:e<0)break outer;b=i;}}return b;}
function*it(A){for(const a of A){if(a[0]==='R')yield[g(a[1],a[2]),1];else if(a[0]==='G')for(let r=a[2];r<=a[4];r++)for(let d=a[1];d<=a[3];d++)yield[g(d,r),1];else try{yield[e(a),0];}catch(er){yield[er?.e?er:V,0];}}}
function agg(f,A){let s=0,k=0,mn=1/0,mx=-1/0;for(const[v,d]of it(A)){if(v?.e)return v;const x=d?v:N(v);if(x?.e)return x;if(d&&typeof v!=='number')continue;s+=x;k++;if(x<mn)mn=x;if(x>mx)mx=x;}return f==='SUM'?isFinite(s)?s:U:f==='AVERAGE'?!k?D:isFinite(s/k)?s/k:U:f==='MIN'?k?mn:0:k?mx:0;}
function cnt(A){let k=0;for(const[v,d]of it(A)){if(typeof v==='number')k++;else if(!d&&(typeof v==='boolean'||typeof v==='string'&&!N(v)?.e))k++;}return k;}
function F(f,A){const bad=(a,b)=>A.length<a|A.length>b,ii=i=>{const n=N(e(A[i]));if(n?.e)throw n;return Math.trunc(n);},v0=()=>e(A[0]);try{
if(/^(SUM|AVERAGE|MIN|MAX)$/.test(f))return agg(f,A);
if(f==='COUNT')return cnt(A);
if(f==='CONCAT'){let s='';for(const[v]of it(A)){if(v?.e)return v;s+=S(v);}return s;}
if(f==='IF'){if(bad(2,3))return V;const b=B(v0());if(b?.e)return b;return b?e(A[1]):A.length>2?e(A[2]):false;}
if(f==='VLOOKUP'){if(bad(3,4))return V;const v=v0();if(v===null)return Q;const G=t(A[1]);const col=ii(2);const ap=A.length>3?B(e(A[3])):true;if(ap?.e)return ap;if(col<1)return V;if(col>G[2]-G[0]+1)return R;const p=l(v,G,ap?1:0,G[0]);if(p<0)return Q;return g(G[0]+col-1,G[1]+p);}
if(f==='INDEX'){if(bad(2,3))return V;const G=t(A[0]);const w=G[2]-G[0]+1,h=G[3]-G[1]+1;const row=A.length===2?(h===1&&w>1?1:ii(1)):ii(1),col=A.length===2?(h===1&&w>1?ii(1):1):ii(2);if(row<1||col<1)return V;if(row>h||col>w)return R;return g(G[0]+col-1,G[1]+row-1);}
if(f==='MATCH'){if(bad(2,3))return V;const v=v0();if(v===null)return Q;const G=t(A[1]);const ty=A.length>2?Math.sign(ii(2)):1;if(G[3]-G[1]>0&&G[2]-G[0]>0)return Q;const p=l(v,G,ty);return p<0?Q:p+1;}
if(f==='LEFT'||f==='RIGHT'){if(bad(1,2))return V;const v=v0();const n=A.length>1?ii(1):1;if(n<0)return V;const s=S(v);return f==='LEFT'?s.slice(0,n):n?s.slice(-n):'';}
if(f==='LEN'){if(bad(1,1))return V;const v=v0();return S(v).length;}
if(f==='DATE'){if(bad(3,3))return V;const y=ii(0),m=ii(1),d=ii(2);if(y<1900||y>9999)return U;const s=Date.UTC(y,m-1,d)/864e5+25569;if(s<61||s>2958465)return U;return s;}
if(/^(YEAR|MONTH|DAY)$/.test(f)){if(bad(1,1))return V;const v=v0();const n=N(v);if(n?.e)return n;const s=Math.floor(n);if(s<61||s>2958465)return U;const tt=new Date((s-25569)*864e5),d=[tt.getUTCFullYear(),tt.getUTCMonth()+1,tt.getUTCDate()];return d[f==='YEAR'?0:f==='MONTH'?1:2];}
return W;}catch(e){return e;}}
function e(n){const t=n[0];if(t>'^')return n[1];if(t==='C'||t==='R'){const v=t==='C'?F(n[1],n[2]):g(n[1],n[2]);if(v?.e)throw v;return v;}if('GN'.includes(t))throw t==='G'?V:W;if(t==='!'||t==='%'){const v=e(n[1]);const x=N(v);return x?.e?x:t==='!'?-x:x/100;}const a=e(n[1]),b=e(n[2]);if(t==='&')return S(a)+S(b);if('+-*/^'.includes(t)){const x=N(a),y=N(b);if(x?.e)return x;if(y?.e)return y;let r;if(t==='/'){if(!y)return D;r=x/y;}else if(t==='^'){if(!x&&!y)return U;if(!x&&y<0)return D;r=x**y;}else r=t==='+'?x+y:t==='-'?x-y:x*y;if(!isFinite(r))return U;return r;}return eval('w(a,b)'+({'=':'==','<>':'!='}[t]||t)+'0');}
function solve(text){L={};M={};Z={};const Q=[];for(const l of text.split('\n')){if(!l)continue;const t=l.indexOf('\t'),ct=l.slice(t+1),c=l.charCodeAt(0)&31,r=+l.slice(1,t),k=c+','+r;if(ct[0]==='='){let f;try{f=a(ct.slice(1));}catch{}L[k]=f?{f}:{v:V};Q.push([l.slice(0,t),c,r,f]);}else L[k]={v:ct[0]==="'"?ct.slice(1):{TRUE:true,FALSE:false}[ct]??(/^-?\d+(\.\d+)?$/.test(ct)?+ct:ct)};}for(const[,c,r,ff]of Q){const k=c+','+r,s=new Set([k]),q=[];ff&&f(ff,q);while(q.length){const x=q.pop();if(s.has(x)){if(x===k)Z[k]=1;continue;}s.add(x);if(L[x]?.f)f(L[x].f,q);}}let out='';for(const[rf,c,r]of Q){const v=g(c,r);out+=rf+'\t'+(v===null?'0':v?.e?v.e:typeof v==='number'?''+v:v===true?'TRUE':v===false?'FALSE':JSON.stringify(v))+'\n';}return out;}
for(const id of fs.readdirSync(I).sort()){try{const t=fs.readFileSync(I+'/'+id+'/workbook.txt','utf8'),o=O+'/'+id;fs.mkdirSync(o,{recursive:true});fs.writeFileSync(o+'/values.txt',solve(t));}catch{}}
