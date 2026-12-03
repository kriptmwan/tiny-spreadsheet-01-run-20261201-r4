import{readdirSync as R,readFileSync as r,writeFileSync as w,mkdirSync as m}from'node:fs';
const er=c=>({e:c}),isE=v=>v&&typeof v=='object'&&v.e,iR=v=>v&&typeof v=='object'&&v[0]==='R',fi=x=>isFinite(x)?x:er(_N);
const _V='#VALUE!',_N='#NUM!',_D='#DIV/0!',_R='#REF!',_A='#N/A',_M='#NAME?';
const TR=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d?(?::\$?[A-Z]\$?[1-9]\d?)?)|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const G=[0,v=>['l',+v],v=>['l',v.slice(1,-1).replaceAll('""','"')],v=>['f',v.replace(/\$/g,'')],v=>['w',v.toUpperCase()],v=>['o',v]];
const tk=a=>{const o=[];for(let at=0;at<a.length;){TR.lastIndex=at;const x=TR.exec(a);at=TR.lastIndex;const k=x.findIndex((v,j)=>j&&v);o.push(G[k](x[k]))}return o};
let t,i,O,RX,A;
const Q={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5};
const ok=(k,v)=>t[k]&&t[k][0]==='o'&&t[k][1]===v;
const ex=v=>{if(!ok(i,v))throw new SyntaxError;i++};
const co=s=>[s.charCodeAt()-64,+s.slice(1)];
function E(p){let x;const u=ok(i,'-');if(u||ok(i,'+')){i++;E(6);if(u)O.push(['u'])}else{pr();while(ok(i,'%')){i++;O.push(['l',100],['b','/'])}}while((x=t[i])&&(Q[x[1]]|0)>=p){i++;E((Q[x[1]]|0)+1);O.push(['b',x[1]])}}
function pr(){const x=t[i++];if(x[0]==='l')O.push(x);else if(x[0]==='f'){const s=x[1],y=s.indexOf(':'),a=co(y<0?s:s.slice(0,y)),b=co(s.slice(y+1));O.push(y<0&&i-1!==RX?['c',...a]:['R',...a,...b])}else if(x[0]==='w'){if(ok(i,'(')){i++;if(x[1]==='IF')pIF();else pCall(x[1])}else if(x[1]==='TRUE'||x[1]==='FALSE')O.push(['l',x[1]==='TRUE']);else O.push(['l',er(_M)])}else if(x[0]==='o'&&x[1]==='('){E(1);ex(')')}}
function pCall(nm){let n=0;if(!ok(i,')'))for(;;){arg(nm,n++);if(!ok(i,','))break;i++}ex(')');O.push(['C',nm,n])}
function arg(nm,k){const s=RX;RX=rP(nm,k)?rA():-1;E(1);RX=s}
function rP(nm,k){return/^(SUM|AVERAGE|MIN|MAX|COUNT|CONCAT)$/.test(nm)||((nm==='VLOOKUP'||nm==='MATCH')&&k===1)||(nm==='INDEX'&&k===0)}
function rA(){if(!(t[i]&&t[i][0]==='f'))return-1;const j=i+1;return ok(j,',')||ok(j,')')?i:-1}
function pIF(){E(1);ex(',');const z=O.push(['z',0])-1;E(1);ex(',');const j=O.push(['j',0])-1;O[z][1]=O.length;E(1);ex(')');O[j][1]=O.length}
function cm(s){t=tk(s);i=0;O=[];RX=-1;E(1);return O}
function mk(cs){A=new Map;for(const x of cs){const f=x.content[0]==='=';A.set(x.r*32+x.c,{...x,f,P:f&&cm(x.content.slice(1)),v:f?void 0:cn(x.content)})}const fs=[...A.values()].filter(x=>x.f);for(const x of fs){const d=[];for(const n of x.P){if(n[0]==='c'){const g=A.get(n[2]*32+n[1]);if(g&&g.f)d.push(g)}else if(n[0]==='R')for(const g of fs)if(g.c>=n[1]&&g.c<=n[3]&&g.r>=n[2]&&g.r<=n[4])d.push(g)}x.d=d}for(const x of fs){const s=new Set,v=y=>y===x||(!s.has(y)&&(s.add(y),y.d.some(v)));if(x.d.some(v))x.g=1}}
function cv(c,r){const x=A.get(r*32+c);if(!x)return null;if(!x.f)return x.v;if(x.g)return er('#CIRC!');if(x.v===void 0)x.v=rv(x.P)??0;return x.v}
const cn=c=>c[0]==="'"?c.slice(1):c==='TRUE'?true:c==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(c)?+c:c;
function rv(P){const s=[];for(let i=0;i<P.length;i++){const x=P[i],k=x[0];if(k==='l')s.push(x[1]);else if(k==='c')s.push(cv(x[1],x[2]));else if(k==='R')s.push(x);else if(k==='u'){const n=C(s.pop(),0);s.push(isE(n)?n:-n||0)}else if(k==='b'){const b=s.pop();s.push(bn(x[1],s.pop(),b))}else if(k==='C'){const a=s.splice(s.length-x[2]),f=F[x[1]];s.push(f?f(a):er(_M))}else if(k==='z'){const b=C(s.pop(),2);if(isE(b))return b;if(!b)i=x[1]-1}else if(k==='j')i=x[1]-1}const r=s.pop();return iR(r)?er(_V):r}
function bn(o,a,b){if(iR(a)||iR(b))return er(_V);if(o==='&'){const s=C(a,1),y=C(b,1);return isE(s)?s:isE(y)?y:s+y}if(Q[o]===1){if(isE(a)||isE(b))return isE(a)?a:b;const d=od(a,b);return o==='='?d===0:o==='<>'?d!==0:o==='<'?d<0:o==='>'?d>0:o==='<='?d<=0:d>=0}const x=C(a,0),y=C(b,0);if(isE(x)||isE(y))return isE(x)?x:y;if(o==='/')return y===0?er(_D):fi(x/y);if(o==='^'){const p=x**y;return p!==p||x===0&&y===0?er(_N):x===0&&y<0?er(_D):fi(p)}return fi(o==='+'?x+y:o==='-'?x-y:x*y)}
const NT=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const C=(v,k)=>v===+v?[v,nT(v),v!==0][k]:v==null?[0,'',false][k]:isE(v)?v:iR(v)?er(_V):v===!!v?[v?1:0,v?'TRUE':'FALSE',v][k]:k===1?v:k===0?(m=>m?+m[1]/(m[2]?100:1):er(_V))(NT.exec(v)):(u=>u==='TRUE'?true:u==='FALSE'?false:er(_V))(v.toUpperCase());
const nT=n=>''+ +n.toPrecision(15);
const rk=v=>v===+v?0:v===v+''?1:2;
function od(a,b){if(a==null)a=[0,'',false][rk(b)];if(b==null)b=[0,'',false][rk(a)];const x=rk(a),y=rk(b);if(x!==y)return x<y?-1:1;if(x===1){a=a.toLowerCase();b=b.toLowerCase()}return a<b?-1:a>b?1:0}
const lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x==null||isE(x)||rk(x)!==rk(v))continue;const o=od(x,v);if(t===0){if(o===0)return k}else if(t===1?o<=0:o>=0)f=k;else break}return f};
const W=v=>(x=>isE(x)?x:x|0)(C(v,0));
const cO=q=>{const o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(cv(c,r));return o};
const ag=f=>a=>{const o=[];for(const v of a){if(iR(v)){for(const u of cO(v)){if(isE(u))return u;if(u===+u)o.push(u)}}else{const x=C(v,0);if(isE(x))return x;o.push(x)}}return f(o)};
const gL=([v,q])=>isE(v)?[v]:iR(v)?[er(_V)]:v==null?[er(_A)]:!iR(q)?[er(_V)]:[v,q];
const sd=(a,l)=>{const x=C(a[0],1);if(isE(x))return x;const n=a.length===2?W(a[1]):1;if(isE(n))return n;if(n<0)return er(_V);return l?x.slice(0,n):n&&x.slice(-n)||''};
const EP=Date.UTC(1899,11,30);
const pt=(a,k)=>{const x=C(a[0],0);if(isE(x))return x;const n=x|0;if(n<61||n>2958465)return er(_N);const d=new Date(EP+n*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]};
const F={
SUM:ag(x=>fi(x.reduce((s,v)=>s+v,0))),
AVERAGE:ag(x=>x.length?fi(x.reduce((s,v)=>s+v,0)/x.length):er(_D)),
MIN:ag(x=>x.length?Math.min(...x):0),
MAX:ag(x=>x.length?Math.max(...x):0),
COUNT:a=>{let n=0;for(const v of a){if(iR(v)){for(const u of cO(v))if(u===+u)n++}else if(v!=null&&!isE(C(v,0)))n++}return n},
CONCAT:a=>{const l=a.flatMap(v=>iR(v)?cO(v):[v]).map(u=>C(u,1));const e=l.find(isE);return e||l.join('')},
VLOOKUP:a=>{const[v,q]=gL(a);if(isE(v))return v;const c=a[2],p=a.length===4?a[3]:true;if(c<1)return er(_V);if(c>q[3]-q[1]+1)return er(_R);const k=lk(v,cO(['R',q[1],q[2],q[1],q[4]]),p?1:0);if(k<0)return er(_A);return cv(q[1]+c-1,q[2]+k)},
INDEX:a=>{const q=a[0];if(!iR(q))return er(_V);let r=W(a[1]);if(isE(r))return r;let c=1;if(a.length===3)c=a[2];if(r<1||c<1)return er(_V);if(r>q[4]-q[2]+1||c>q[3]-q[1]+1)return er(_R);return cv(q[1]+c-1,q[2]+r-1)},
MATCH:a=>{const[v,q]=gL(a);if(isE(v))return v;const t=a.length===3?Math.sign(a[2]):1;const k=lk(v,cO(q),t);return k<0?er(_A):k+1},
LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),
LEN:a=>{const x=C(a[0],1);return isE(x)?x:x.length},
DATE:a=>{for(const v of a)if(isE(v))return v;const[y,m,d]=a.map(W);if(y<1900||y>9999)return er(_N);const s=(Date.UTC(y,m-1,d)-EP)/864e5|0;return s<61||s>2958465?er(_N):s},
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)};
const fv=v=>isE(v)?v.e:v===!!v?(v?'TRUE':'FALSE'):v===v+''?JSON.stringify(v):v==null?'0':''+v;
const I=process.env.MAKEFUN_INPUT_DIR??'/input',D=process.env.MAKEFUN_OUTPUT_DIR??'/output';
for(const id of R(I)){const cs=[];for(const ln of r(I+'/'+id+'/workbook.txt','utf8').trim().split('\n')){const[rf,ct]=ln.split('\t');cs.push({ref:rf,c:rf.charCodeAt()-64,r:+rf.slice(1),content:ct})}mk(cs);m(D+'/'+id,{recursive:true});w(D+'/'+id+'/values.txt',cs.map(x=>x.content[0]==='='?x.ref+'\t'+fv(cv(x.c,x.r))+'\n':'').join(''))}
