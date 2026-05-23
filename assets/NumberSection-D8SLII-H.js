import{a as e,i as t,n,r,t as i}from"./index-BMiw6Xh2.js";import{t as a}from"./Section-Z09ko941.js";import{t as o}from"./Input-CYQpgCM7.js";var s=e(t(),1),c=r(),l=n.div`
  display: flex;
  gap: 20px;
  justify-content: center;
  margin: 20px 0;
`,u=n.p`
  font-size: 20px;
  color: #62c4da;
  text-align: center;
`,d=i(),f=()=>{let e=(0,c.c)(19),[t,n]=(0,s.useState)(``),[r,i]=(0,s.useState)(``),[f,m]=(0,s.useState)(``),h;e[0]!==t||e[1]!==r||e[2]!==f?(h=[t,r,f].filter(p).map(Number),e[0]=t,e[1]=r,e[2]=f,e[3]=h):h=e[3];let g=h,_=g.length===3?Math.max(...g):null,v;e[4]===t?v=e[5]:(v=(0,d.jsx)(o,{placeholder:`Введіть число`,number:t,setNumber:n,isNumber:!0}),e[4]=t,e[5]=v);let y;e[6]===r?y=e[7]:(y=(0,d.jsx)(o,{placeholder:`Введіть число`,number:r,setNumber:i,isNumber:!0}),e[6]=r,e[7]=y);let b;e[8]===f?b=e[9]:(b=(0,d.jsx)(o,{placeholder:`Введіть число`,number:f,setNumber:m,isNumber:!0}),e[8]=f,e[9]=b);let x;e[10]!==v||e[11]!==y||e[12]!==b?(x=(0,d.jsxs)(l,{children:[v,y,b]}),e[10]=v,e[11]=y,e[12]=b,e[13]=x):x=e[13];let S=_===null?`_`:_,C;e[14]===S?C=e[15]:(C=(0,d.jsxs)(u,{children:[`Найбільше число, яке ви ввели - `,S]}),e[14]=S,e[15]=C);let w;return e[16]!==x||e[17]!==C?(w=(0,d.jsxs)(a,{text:`Введіть 3 числа`,children:[x,C]}),e[16]=x,e[17]=C,e[18]=w):w=e[18],w};function p(e){return Number(e)}export{f as default};