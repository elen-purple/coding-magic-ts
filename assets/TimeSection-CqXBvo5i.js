import{a as e,i as t,n,r,t as i}from"./index-BMiw6Xh2.js";import{t as a}from"./Section-Z09ko941.js";import{t as o}from"./Input-CYQpgCM7.js";var s=e(t(),1),c=r(),l=n.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-right: 100px;
`,u=n.p`
  font-size: 20px;
  color: #62c4da;
`,d=i(),f=()=>{let e=(0,c.c)(12),[t,n]=(0,s.useState)(``),r=0,i=0,f=0,p=0;typeof t==`number`&&(r=Math.floor(t/60/60/24),i=Math.floor((t-r*60*60*24)/60/60),f=Math.floor((t-r*60*60*24-i*60*60)/60),p=t-r*60*60*24-i*60*60-f*60);let m;e[0]===t?m=e[1]:(m=(0,d.jsx)(o,{placeholder:`Введіть число`,number:t,setNumber:n,type:`btn`}),e[0]=t,e[1]=m);let h;e[2]===Symbol.for(`react.memo_cache_sentinel`)?(h=(0,d.jsx)(`div`,{}),e[2]=h):h=e[2];let g;e[3]!==r||e[4]!==i||e[5]!==f||e[6]!==t||e[7]!==p?(g=typeof t==`string`?(0,d.jsx)(d.Fragment,{}):(0,d.jsxs)(u,{children:[r?`${r} дн.`:``,` `,i.toString().padStart(2,`0`),`:`,f.toString().padStart(2,`0`),`:`,p.toString().padStart(2,`0`)]}),e[3]=r,e[4]=i,e[5]=f,e[6]=t,e[7]=p,e[8]=g):g=e[8];let _;return e[9]!==m||e[10]!==g?(_=(0,d.jsx)(a,{text:`Калькулятор часу`,children:(0,d.jsxs)(l,{children:[m,h,g]})}),e[9]=m,e[10]=g,e[11]=_):_=e[11],_};export{f as default};