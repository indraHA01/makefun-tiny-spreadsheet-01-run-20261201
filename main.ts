import fs from'node:fs';const E=process.env,I=E.MAKEFUN_INPUT_DIR??'/input',O=E.MAKEFUN_OUTPUT_DIR??'/output';
const isE=v=>v?.e,isN=v=>v===+v,isS=v=>!!v?.toUpperCase,isB=v=>v===!0||v===!1;
const[V,N,D,A,R,C,M]='#VALUE! #NUM! #DIV/0! #N/A #REF! #CIRC! #NAME?'.split(' ').map(e=>({e}));
const TOK=/\s*(?:([\d.]+)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/g;const at=s=>[s.charCodeAt(0)-64,+s.slice(1)];let RS,v;
function parse(s){const t=[...s.matchAll(TOK)];let i=0;const A=()=>{const x=t[i++];if(x[1]||x[2])return[0,x[1]?+x[1]:x[2].slice(1,-1).replace(/""/g,'"')];if(x[3]){const[p,q=p]=x[3].replace(/\$/g,'').split(':').map(at),g=[Math.min(p[0],q[0]),Math.min(p[1],q[1]),Math.max(p[0],q[0]),Math.max(p[1],q[1])];RS.push(g);return[2,g,p===q]}if(x[4]){const w=x[4].toUpperCase();if(t[i]?.[5]==='('){const a=[];for(i++;t[i][5]!==')';i+=t[i][5]===',')a.push(P());i++;return[5,w,a]}return w==='TRUE'||w==='FALSE'?[0,w==='TRUE']:[1,w]}const e=P();i++;return e};
const P=(p=0)=>{let a;const o=t[i][5];if(o==='+'||o==='-'){i++;a=[3,o,P(6)]}else{a=A();for(;t[i]?.[5]==='%';i++)a=[4,a]}for(;;){const x=t[i]?.[5];if(!x)break;const q=x==='^'?5:x==='*'||x==='/'?4:x==='+'||x==='-'?3:x==='&'?2:'=<>'.includes(x[0])?1:0;if(!q||q<p)break;i++;a=[6,x,a,P(q+1)]}return a};return P()}
const NT=/^\s*([+-]?[\d.]+(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;function wb(text){const K={};
for(const l of text.split('\n')){if(!l)continue;const[f,s]=l.split('\t'),[c,r]=at(f),x={c,r,f};
if(s[0]==='='){RS=[];x.a=parse(s.slice(1));x.q=RS}else x.v=s[0]==="'"?s.slice(1):{TRUE:!0,FALSE:!1}[s]??(/^-?[\d.]+$/.test(s)?+s:s);
K[r*32+c]=x}
const fs=Object.values(K).filter(x=>x.a);for(const f of fs)f.d=fs.filter(g=>f.q.some(q=>!(g.c<q[0]||g.c>q[2]||g.r<q[1]||g.r>q[3])));
for(const f of fs){const s=new Set(),t=[...f.d];while(t.length){const w=t.pop();if(w===f){f.v=C;break}if(!s.has(w)){s.add(w);t.push(...w.d)}}}
const get=(c,r)=>{const x=K[r*32+c];return!x?null:x.v??(x.v=ev(x.a)??0)},fn=x=>x-x===0?x:N;const tn=v=>{if(isN(v))return v;if(v===null)return 0;if(isE(v))return v;if(isB(v))return v?1:0;const m=NT.exec(v),n=m&&+m[1];return m&&n===n?m[2]?n/100:n:V},tt=v=>isS(v)?v:v===null?'':isE(v)?v:isB(v)?(v?'TRUE':'FALSE'):''+ +v.toPrecision(15);
const tb=v=>{if(isB(v))return v;if(isE(v))return v;if(v===null)return!1;if(isN(v))return v!==0;return{TRUE:!0,FALSE:!1}[v.toUpperCase()]??V},rk=v=>isN(v)?0:isS(v)?1:2,c=(a,b)=>a<b?-1:a>b?1:0,oc=(a,b)=>{const x=rk(a),y=rk(b);return x!==y?x<y?-1:1:x===1?c(a.toLowerCase(),b.toLowerCase()):c(a,b)};const rc=x=>x[0]===2?x[1]:null,al=([a,b,c,d])=>{const o=[];for(let r=b;r<=d;r++)for(let x=a;x<=c;x++)o.push(get(x,r));return o};
const nm=a=>{const o=[];for(const x of a){const q=rc(x);for(const v of q?al(q):[tn(ev(x))]){if(isE(v))return v;if(isN(v))o.push(v)}}return o};const lk=(v,l,t)=>{let f=-1;for(const[k,x]of l.entries()){if(x==null||v==null||isE(x)||isE(v)||rk(x)!==rk(v))continue;const o=oc(x,v);if(!t){if(!o)return k}else if(t*o<=0)f=k;else break}return f};
const wn=x=>{const v=tn(ev(x));return isE(v)?v:Math.trunc(v)},sd=(a,l)=>{if(a.length>2||!a.length)return V;const t=tt(ev(a[0]));if(isE(t))return t;const n=a[1]?wn(a[1]):1;if(isE(n))return n;if(n<0)return V;return l?t.slice(0,n):n?t.slice(-n):''};const pt=(a,k)=>{if(a.length-1)return V;const n=wn(a[0]);if(isE(n))return n;if(n<61||n>2958465)return N;return+new Date((n-25569)*864e5).toJSON().slice(0,10).split('-')[k]};
const sa=(a,d)=>{const x=nm(a);if(isE(x))return x;const s=x.reduce((s,v)=>s+v,0);return d?x.length?fn(s/x.length):D:fn(s)},ex=(a,h)=>{const x=nm(a);if(isE(x))return x;return x.length?x.reduce((m,v)=>h?v>m?v:m:v<m?v:m):0};const F={SUM:sa,AVERAGE:a=>sa(a,1),MIN:ex,MAX:a=>ex(a,1),
COUNT:a=>{let n=0;for(const x of a){const q=rc(x);for(const v of q?al(q):[ev(x)])if(isN(v)||!q&&(isB(v)||isS(v)&&tn(v)!==V))n++}return n},IF:a=>{if(a.length<2||a.length>3)return V;const c=tb(ev(a[0]));if(isE(c))return c;return c?ev(a[1]):a.length===3?ev(a[2]):!1},
VLOOKUP:a=>{if(a.length<3||a.length>4)return V;const v=ev(a[0]);if(isE(v))return v;if(v===null)return A;const q=rc(a[1]);if(!q)return V;const col=wn(a[2]);if(isE(col))return col;const ap=a[3]?tb(ev(a[3])):!0;if(isE(ap))return ap;if(col<1)return V;if(col>q[2]-q[0]+1)return R;const k=lk(v,al([q[0],q[1],q[0],q[3]]),+ap);return k<0?A:get(q[0]+col-1,q[1]+k)},
INDEX:a=>{if(a.length<2||a.length>3)return V;const q=rc(a[0]);if(!q)return V;let r=wn(a[1]),c=1;if(isE(r))return r;if(a[2]){c=wn(a[2]);if(isE(c))return c}else if(q[1]===q[3]&&q[2]>q[0]){c=r;r=1}if(r<1||c<1)return V;if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)return R;return get(q[0]+c-1,q[1]+r-1)},
MATCH:a=>{if(a.length<2||a.length>3)return V;const v=ev(a[0]);if(isE(v))return v;if(v===null)return A;const q=rc(a[1]);if(!q)return V;let t=1;if(a[2]){t=wn(a[2]);if(isE(t))return t;t=Math.sign(t)}if(q[1]!==q[3]&&q[0]!==q[2])return A;const k=lk(v,al(q),t);return k<0?A:k+1},
CONCAT:a=>{let s='';for(const x of a){const q=rc(x);for(const v of q?al(q):[ev(x)]){if(isE(tt(v)))return tt(v);s+=tt(v)}}return s},LEFT:a=>sd(a,1),RIGHT:a=>sd(a),
LEN:a=>{if(a.length-1)return V;const t=tt(ev(a[0]));return isE(t)?t:t.length},
DATE:a=>{if(a.length-3)return V;const p=a.map(wn),e=p.find(isE);if(e)return e;const[y,m,d]=p;if(y<1900||y>9999)return N;const s=Date.UTC(y,m-1,d)/864e5+25569;return s<61||s>2958465||s!==s?N:s},
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)};function ev(n){switch(n[0]){
case 0:return n[1];case 1:return M;case 2:return n[2]?get(...n[1]):V;case 3:{let x=ev(n[2]);return n[1]==='+'?x:(x=tn(x),isE(x)?x:-x)}
case 4:{const x=tn(ev(n[1]));return isE(x)?x:x/100}case 5:{const f=F[n[1]];return f?f(n[2]):M}
case 6:{let op=n[1],a=ev(n[2]),b=ev(n[3]);
if(op==='&'){const s=tt(a),t=tt(b);return isE(s)?s:isE(t)?t:s+t}
if('<=>'.includes(op[0])){if(isE(a))return a;if(isE(b))return b;a??=isN(b)?0:isS(b)?'':!1;b??=isN(a)?0:isS(a)?'':!1;const o=oc(a,b);return op==='='?o===0:op==='<>'?o!==0:op[0]==='<'?(op[1]?o<=0:o<0):op[1]?o>=0:o>0}
const x=tn(a),y=tn(b);if(isE(x))return x;if(isE(y))return y;
if(op==='/')return y?fn(x/y):D;const p=op==='+'?x+y:op==='-'?x-y:op==='*'?x*y:x**y;return op==='^'?(p!==p||!x&&!y?N:!x&&y<0?D:fn(p)):fn(p)}}}
return fs.map(x=>x.f+'\t'+(isE(v=get(x.c,x.r))?v.e:isB(v)?(v?'TRUE':'FALSE'):isS(v)?JSON.stringify(v):v===null?'0':''+v)+'\n').join('')}for(const id of fs.readdirSync(I)){fs.mkdirSync(O+'/'+id,{recursive:!0});fs.writeFileSync(O+'/'+id+'/values.txt',wb(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')))}
