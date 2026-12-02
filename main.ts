import fs from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const isE=v=>v?.e,isN=v=>typeof v=='number',isS=v=>typeof v=='string',isB=v=>typeof v=='boolean';
const[eV,eN,eD,eA,eR,eC,eM]=['#VALUE!','#NUM!','#DIV/0!','#N/A','#REF!','#CIRC!','#NAME?'].map(e=>({e}));
const TOK=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const at=s=>[s.charCodeAt(0)-64,+s.slice(1)];
function parse(src){
const ts=[];let m;TOK.lastIndex=0;
for(;m=TOK.exec(src);)ts.push(m);
let i=0;const op=v=>ts[i]?.[5]===v;
const bin=(nx,ops)=>()=>{let a=nx();while(ts[i]&&ops.includes(ts[i][5]))a=['b',ts[i++][5],a,nx()];return a};
const prim=()=>{
const t=ts[i++];
if(t[1]||t[2])return['l',t[1]?+t[1]:t[2].slice(1,-1).replaceAll('""','"')];
if(t[3]){const[p,q=p]=t[3].replaceAll('$','').split(':').map(at);return['g',[Math.min(p[0],q[0]),Math.min(p[1],q[1]),Math.max(p[0],q[0]),Math.max(p[1],q[1])],p===q]}
if(t[4]){const w=t[4].toUpperCase();
if(op('(')){const a=[];for(i++;!op(')');op(',')&&i++)a.push(cmp());i++;return['f',w,a]}
return w==='TRUE'?['l',true]:w==='FALSE'?['l',false]:['m',w]}
const e=cmp();return i++,e};
const un=()=>(op('-')||op('+')?['n',ts[i++][5],un()]:prim());
const pct=()=>{let a=un();for(;op('%');i++)a=['p',a];return a};
const cmp=bin(bin(bin(bin(bin(pct,['^']),['*','/']),['+','-']),['&']),['=','<>','<','>','<=','>=']);
return cmp()}
const NT=/^\s*([+-]?[\d.]+(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
function wb(text){
const K={},od=[];
for(const l of text.split('\n')){
if(!l)continue;const[f,s]=l.split('\t'),[c,r]=at(f),x={c,r};
if(s[0]==='='){x.a=parse(s.slice(1));od.push([f,c,r])}else x.v=s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
K[r*32+c]=x}
const fs=Object.values(K).filter(x=>x.a);
const nw=(n,o)=>{const k=n[0];if(k==='g')o.push(n[1]);else if(k!=='l'&&k!=='m'){const c=k==='b'?[n[2],n[3]]:k==='f'?n[2]:[n[k==='p'?1:2]];for(const a of c)nw(a,o)}};
const dp=new Map();
for(const f of fs){const rs=[];nw(f.a,rs);const d=[];
for(const q of rs)for(const g of fs)if(g.c>=q[0]&&g.c<=q[2]&&g.r>=q[1]&&g.r<=q[3])d.push(g);
dp.set(f,d)}
const ci=new Set();
for(const f of fs){const sn=new Set(),st=[...dp.get(f)];while(st.length){const w=st.pop();if(w===f){ci.add(f);break}if(sn.has(w))continue;sn.add(w);for(const x of dp.get(w))st.push(x)}}
for(const x of ci)x.v=eC;
const get=(c,r)=>{const x=K[r*32+c];if(!x)return null;return x.v===undefined?x.v=ev(x.a)??0:x.v},fn=x=>isFinite(x)?x:eN;
const tn=v=>{if(isN(v))return v;if(v===null)return 0;if(isE(v))return v;if(isB(v))return v?1:0;const m=NT.exec(v);return m&&+m[1]===+m[1]?m[2]?+m[1]/100:+m[1]:eV},tt=v=>isS(v)?v:v===null?'':isE(v)?v:isB(v)?(v?'TRUE':'FALSE'):v===0?'0':''+ +v.toPrecision(15);
const tb=v=>{if(isB(v))return v;if(isE(v))return v;if(v===null)return false;if(isN(v))return v!==0;const u=v.toUpperCase();return u==='TRUE'?true:u==='FALSE'?false:eV},rk=v=>isN(v)?0:isS(v)?1:2,oc=(a,b)=>{const ra=rk(a),rb=rk(b);if(ra!==rb)return ra<rb?-1:1;if(ra===1){const x=a.toLowerCase(),y=b.toLowerCase();return x<y?-1:x>y?1:0}return a<b?-1:a>b?1:0};
const rc=x=>x[0]==='g'?x[1]:null,al=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(get(c,r));return o};
const nm=a=>{const o=[];for(const x of a){const q=rc(x);if(q){for(const v of al(q)){if(isE(v))return v;if(isN(v))o.push(v)}}else{const v=tn(ev(x));if(isE(v))return v;o.push(v)}}return o};
const lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x===null||v===null||isE(x)||isE(v)||rk(x)!==rk(v))continue;const o=oc(x,v);if(t===0){if(o===0)return k}else if(t>0?o<=0:o>=0)f=k;else break}return f};
const wt=v=>isE(v)?v:Math.trunc(v),sd=(a,l)=>{if(a.length<1||a.length>2)return eV;const t=tt(ev(a[0]));if(isE(t))return t;const n=a.length===2?wt(tn(ev(a[1]))):1;if(isE(n))return n;if(n<0)return eV;return l?t.slice(0,n):n===0?'':t.slice(-n)};
const pt=(a,k)=>{if(a.length-1)return eV;let n=tn(ev(a[0]));if(isE(n))return n;n=wt(n);if(n<61||n>2958465)return eN;return+new Date((n-25569)*864e5).toISOString().slice(0,10).split('-')[k]};
const sa=(a,d)=>{const x=nm(a);if(isE(x))return x;const s=x.reduce((s,v)=>s+v,0);return d?x.length?fn(s/x.length):eD:fn(s)},ex=(a,h)=>{const x=nm(a);if(isE(x))return x;return x.length?x.reduce((m,v)=>h?v>m?v:m:v<m?v:m):0};
const F={SUM:a=>sa(a,0),AVERAGE:a=>sa(a,1),MIN:a=>ex(a,0),MAX:a=>ex(a,1),
COUNT:a=>{let n=0;for(const x of a){const q=rc(x);if(q){for(const v of al(q))if(isN(v))n++}else{const v=ev(x);if(isN(v)||isB(v)||(isS(v)&&tn(v)!==eV))n++}}return n},
IF:a=>{if(a.length<2||a.length>3)return eV;const c=tb(ev(a[0]));if(isE(c))return c;return c?ev(a[1]):a.length===3?ev(a[2]):false},
VLOOKUP:a=>{if(a.length<3||a.length>4)return eV;const v=ev(a[0]);if(isE(v))return v;if(v===null)return eA;const q=rc(a[1]);if(!q)return eV;const col=wt(tn(ev(a[2])));if(isE(col))return col;const ap=a.length===4?tb(ev(a[3])):true;if(isE(ap))return ap;if(col<1)return eV;if(col>q[2]-q[0]+1)return eR;const k=lk(v,al([q[0],q[1],q[0],q[3]]),ap?1:0);return k<0?eA:get(q[0]+col-1,q[1]+k)},
INDEX:a=>{if(a.length<2||a.length>3)return eV;const q=rc(a[0]);if(!q)return eV;let r=wt(tn(ev(a[1])));if(isE(r))return r;let c=1;if(a.length===3){c=wt(tn(ev(a[2])));if(isE(c))return c}else if(q[1]===q[3]&&q[2]>q[0]){c=r;r=1}if(r<1||c<1)return eV;if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)return eR;return get(q[0]+c-1,q[1]+r-1)},
MATCH:a=>{if(a.length<2||a.length>3)return eV;const v=ev(a[0]);if(isE(v))return v;if(v===null)return eA;const q=rc(a[1]);if(!q)return eV;let t=1;if(a.length===3){t=wt(tn(ev(a[2])));if(isE(t))return t;t=Math.sign(t)}if(q[1]!==q[3]&&q[0]!==q[2])return eA;const k=lk(v,al(q),t);return k<0?eA:k+1},
CONCAT:a=>{let s='';for(const x of a){const q=rc(x);for(const v of q?al(q):[ev(x)]){const t=tt(v);if(isE(t))return t;s+=t}}return s},
LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),
LEN:a=>{if(a.length-1)return eV;const t=tt(ev(a[0]));return isE(t)?t:t.length},
DATE:a=>{if(a.length-3)return eV;const p=a.map(x=>wt(tn(ev(x))));for(const v of p)if(isE(v))return v;const[y,m,d]=p;if(y<1900||y>9999)return eN;const s=Date.UTC(y,m-1,d)/864e5+25569;return s<61||s>2958465||s!==s?eN:s},
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)};
function ev(n){
switch(n[0]){
case'l':return n[1];
case'm':return eM;
case'g':return n[2]?get(n[1][0],n[1][1]):eV;
case'n':{if(n[1]==='+')return ev(n[2]);const x=tn(ev(n[2]));return isE(x)?x:x===0?0:-x}
case'p':{const x=tn(ev(n[1]));return isE(x)?x:x/100}
case'f':{const f=F[n[1]];return f?f(n[2]):eM}
case'b':{let op=n[1],a=ev(n[2]),b=ev(n[3]);
if(op==='&'){const s=tt(a);if(isE(s))return s;const t=tt(b);return isE(t)?t:s+t}
if(['=','<>','<','>','<=','>='].includes(op)){if(isE(a))return a;if(isE(b))return b;if(a===null)a=isN(b)?0:isS(b)?'':false;if(b===null)b=isN(a)?0:isS(a)?'':false;const o=oc(a,b);return op==='='?o===0:op==='<>'?o!==0:op==='<'?o<0:op==='>'?o>0:op==='<='?o<=0:o>=0}
const x=tn(a);if(isE(x))return x;const y=tn(b);if(isE(y))return y;
if(op==='+')return fn(x+y);if(op==='-')return fn(x-y);if(op==='*')return fn(x*y);
if(op==='/')return y===0?eD:fn(x/y);
if(x===0&&y===0)return eN;if(x===0&&y<0)return eD;
const p=x**y;return p!==p?eN:fn(p)}}}
return od.map(([f,c,r])=>{const v=get(c,r);return f+'\t'+(isE(v)?v.e:isB(v)?(v?'TRUE':'FALSE'):isS(v)?JSON.stringify(v):v===null?'0':''+(v===0?0:v))+'\n'}).join('')}
for(const id of fs.readdirSync(I).sort()){const o=O+'/'+id;fs.mkdirSync(o,{recursive:true});fs.writeFileSync(o+'/values.txt',wb(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')))}
