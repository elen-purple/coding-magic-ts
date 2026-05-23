import{a as e,i as t,n,r,t as i}from"./index-SRsouRoY.js";import{t as a}from"./Section-BLJKs2vk.js";import{t as o}from"./ResultText-BdpZNBph.js";import{a as s,o as c,s as l}from"./fa-BMVuWTUY.js";var u=r(),d=n.button`
  width: 70px;
  height: 70px;
  border-radius: 12px;
  line-height: 0;
  background-color: #ffde96;

  &:hover {
    background-color: #fa855a;
  }
`,f=i(),p=e=>{let t=(0,u.c)(5),{callback:n,icon:r}=e,i;t[0]===r?i=t[1]:(i=(0,f.jsx)(r,{}),t[0]=r,t[1]=i);let a;return t[2]!==n||t[3]!==i?(a=(0,f.jsx)(d,{type:`button`,onClick:n,children:i}),t[2]=n,t[3]=i,t[4]=a):a=t[4],a},m=e(t(),1),h=[{icon:l,type:`scissors`},{icon:c,type:`rock`},{icon:s,type:`paper`}],g=n.div`
  display: flex;
  justify-content: center;
  gap: 12px;
  margin-bottom: 20px;
`,_=n.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-bottom: 20px;

  & > p {
    text-align: center;
  }
`,v=n.div`
  display: flex;
  flex-direction: column;
  gap: 4px;

  & > p {
    text-align: center;
  }
`,y=n.span`
  color: #62c4da;
`,b=()=>{let e=(0,u.c)(24),[t,n]=(0,m.useState)(`default`),[r,i]=(0,m.useState)(`Варіант комп’ютера`),[s,c]=(0,m.useState)(``),[l,d]=(0,m.useState)(0),[b,C]=(0,m.useState)(0),w;e[0]===Symbol.for(`react.memo_cache_sentinel`)?(w=e=>{n(e);let t=Math.floor(Math.random()*3+1);i(t===1?`scissors`:t===2?`rock`:t===3?`paper`:`scissors`)},e[0]=w):w=e[0];let T=w,E,D;e[1]!==r||e[2]!==t?(E=()=>{t===`default`||r===`Варіант комп’ютера`||(t===`rock`&&r===`scissors`||t===`paper`&&r===`rock`||t===`scissors`&&r===`paper`?(c(`Ви виграли раунд!`),d(x)):r===`rock`&&t===`scissors`||r===`paper`&&t===`rock`||r===`scissors`&&t===`paper`?(c(`Комп’ютер виграв раунд!`),C(S)):c(`Нічия!`))},D=[t,r],e[1]=r,e[2]=t,e[3]=E,e[4]=D):(E=e[3],D=e[4]),(0,m.useEffect)(E,D);let O;e[5]===Symbol.for(`react.memo_cache_sentinel`)?(O=(0,f.jsx)(g,{children:h.map(e=>{let{icon:t,type:n}=e;return(0,f.jsx)(p,{callback:()=>{T(n)},icon:t},n)})}),e[5]=O):O=e[5];let k;e[6]===s?k=e[7]:(k=s?(0,f.jsx)(o,{text:s,isGreen:!0}):(0,f.jsx)(o,{text:`Результат`,isGreen:!0}),e[6]=s,e[7]=k);let A;e[8]===r?A=e[9]:(A=(0,f.jsx)(`p`,{children:r}),e[8]=r,e[9]=A);let j;e[10]!==k||e[11]!==A?(j=(0,f.jsxs)(_,{children:[k,A]}),e[10]=k,e[11]=A,e[12]=j):j=e[12];let M;e[13]===Symbol.for(`react.memo_cache_sentinel`)?(M=(0,f.jsx)(`p`,{children:`Рахунок:`}),e[13]=M):M=e[13];let N;e[14]===b?N=e[15]:(N=(0,f.jsxs)(`p`,{children:[`Комп’ютер - `,(0,f.jsx)(y,{children:b})]}),e[14]=b,e[15]=N);let P;e[16]===l?P=e[17]:(P=(0,f.jsxs)(`p`,{children:[`Ви - `,(0,f.jsx)(y,{children:l})]}),e[16]=l,e[17]=P);let F;e[18]!==N||e[19]!==P?(F=(0,f.jsxs)(v,{children:[M,N,P]}),e[18]=N,e[19]=P,e[20]=F):F=e[20];let I;return e[21]!==F||e[22]!==j?(I=(0,f.jsxs)(a,{text:`Камінь - ножиці - папір`,children:[O,j,F]}),e[21]=F,e[22]=j,e[23]=I):I=e[23],I};function x(e){return e+1}function S(e){return e+1}export{b as default};