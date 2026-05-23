import{a as e,i as t,n,r,t as i}from"./index-BMiw6Xh2.js";import{t as a}from"./Section-Z09ko941.js";import{i as o,l as s,n as c,r as l,t as u}from"./fa-DiMqNADY.js";import{t as d}from"./Input-CYQpgCM7.js";var f=e(t(),1),p=r(),m=n.button`
  width: 40px;
  height: 40px;
  border-radius: 12px;
  line-height: 0;
  background-color: #ffde96;

  &:hover {
    background-color: #fa855a;
  }
`,h=i(),g=e=>{let t=(0,p.c)(6),{callback:n,icon:r,type:i}=e,a;t[0]===r?a=t[1]:(a=(0,h.jsx)(r,{}),t[0]=r,t[1]=a);let o;return t[2]!==n||t[3]!==a||t[4]!==i?(o=(0,h.jsx)(m,{type:i,onClick:n,children:a}),t[2]=n,t[3]=a,t[4]=i,t[5]=o):o=t[5],o},_=[{icon:o,type:`plus`},{icon:l,type:`minus`},{icon:s,type:`times`},{icon:u,type:`divide`}],v=n.form`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 20px;
`,y=n.div`
  display: flex;
  width: 92px;
  flex-wrap: wrap;
  gap: 12px;
`,b=n.p`
  font-size: 20px;
  color: #62c4da;
`,x=()=>{let e=(0,p.c)(20),[t,n]=(0,f.useState)(``),[r,i]=(0,f.useState)(!0),[o,s]=(0,f.useState)(``),[l,u]=(0,f.useState)(!0),[m,x]=(0,f.useState)(`plus`),[C,w]=(0,f.useState)(`Результат`),T;e[0]!==m||e[1]!==t||e[2]!==o?(T=e=>{e.preventDefault(),!Number(t)&&Number(t)!==0?i(!1):i(!0),!Number(o)&&Number(o)!==0?u(!1):u(!0),(Number(t)||Number(t)===0&&Number(o)||Number(o)===0)&&(m===`plus`?w(Number(t)+Number(o)):m===`minus`?w(Number(t)-Number(o)):m===`times`?w(Number(t)*Number(o)):m===`divide`&&(Number(o)===0?w(`На нуль не можна ділити`):w(Number(t)/Number(o))))},e[0]=m,e[1]=t,e[2]=o,e[3]=T):T=e[3];let E=T,D;e[4]===Symbol.for(`react.memo_cache_sentinel`)?(D=e=>{x(e)},e[4]=D):D=e[4];let O=D,k;e[5]!==r||e[6]!==t?(k=(0,h.jsx)(d,{placeholder:`Введіть число`,number:t,setNumber:n,isNumber:r}),e[5]=r,e[6]=t,e[7]=k):k=e[7];let A;e[8]===Symbol.for(`react.memo_cache_sentinel`)?(A=(0,h.jsx)(y,{children:_.map(e=>{let{icon:t,type:n}=e;return(0,h.jsx)(g,{type:`button`,callback:()=>{O(n)},icon:t},n)})}),e[8]=A):A=e[8];let j;e[9]!==l||e[10]!==o?(j=(0,h.jsx)(d,{placeholder:`Введіть число`,number:o,setNumber:s,isNumber:l}),e[9]=l,e[10]=o,e[11]=j):j=e[11];let M;e[12]===Symbol.for(`react.memo_cache_sentinel`)?(M=(0,h.jsx)(g,{type:`submit`,callback:S,icon:c}),e[12]=M):M=e[12];let N;e[13]===C?N=e[14]:(N=(0,h.jsx)(b,{children:C}),e[13]=C,e[14]=N);let P;return e[15]!==E||e[16]!==k||e[17]!==j||e[18]!==N?(P=(0,h.jsx)(a,{text:`Калькулятор`,children:(0,h.jsxs)(v,{onSubmit:E,children:[k,A,j,M,N]})}),e[15]=E,e[16]=k,e[17]=j,e[18]=N,e[19]=P):P=e[19],P};function S(){}export{x as default};