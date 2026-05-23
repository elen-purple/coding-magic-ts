import{a as e,i as t,n,r,t as i}from"./index-BMiw6Xh2.js";import{c as a}from"./fa-DiMqNADY.js";var o=e(t(),1),s=r(),c=n.div`
  position: relative;
  width: 320px;
`,l=n.input`
  width: 320px;
  height: 40px;
  border: 3px solid #ffde96;
  border-radius: 12px;
  padding: 0 12px;
  font-family: "Roboto Slab", serif;
  color: #2c2c2c;
  font-size: 16px;

  &:hover {
    border-color: #fa855a;
  }

  &:focus {
    border-color: #c93638;
  }

  &::placeholder {
    color: #939393;
  }
`,u=n.button`
  width: 40px;
  height: 40px;
  border-radius: 12px;
  line-height: 0;
  background-color: #ffde96;
  position: absolute;
  right: 0;
  top: 0;

  &:hover {
    background-color: #fa855a;
  }
`,d=n.p`
  color: #c93638;
  position: absolute;
  bottom: -24px;
  left: 4px;
`,f=i(),p=e=>{let t=(0,s.c)(14),{placeholder:n,number:r,setNumber:i,isNumber:p,type:m}=e,[h,g]=(0,o.useState)(r+``),[_,v]=(0,o.useState)(!0),y;t[0]===i?y=t[1]:(y=e=>{i(e.currentTarget.value)},t[0]=i,t[1]=y);let b=y,x;t[2]!==h||t[3]!==i?(x=e=>{e.preventDefault(),h!==``&&!isNaN(Number(h))?(v(!0),i(Number(h))):v(!1)},t[2]=h,t[3]=i,t[4]=x):x=t[4];let S=x,C;return t[5]!==b||t[6]!==S||t[7]!==h||t[8]!==p||t[9]!==_||t[10]!==r||t[11]!==n||t[12]!==m?(C=(0,f.jsx)(f.Fragment,{children:m===`btn`?(0,f.jsx)(`form`,{onSubmit:S,children:(0,f.jsxs)(c,{children:[(0,f.jsxs)(`div`,{children:[(0,f.jsx)(`label`,{children:(0,f.jsx)(l,{type:`text`,value:h,onChange:e=>{g(e.currentTarget.value)},name:`text`,placeholder:n})}),_?(0,f.jsx)(f.Fragment,{}):(0,f.jsx)(d,{children:`Please enter a number`})]}),(0,f.jsx)(u,{type:`submit`,children:(0,f.jsx)(a,{fill:`#2c2c2c`})})]})}):(0,f.jsxs)(c,{children:[(0,f.jsx)(`label`,{children:(0,f.jsx)(l,{type:`text`,value:r,onInput:b,name:`text`,placeholder:n})}),p?(0,f.jsx)(f.Fragment,{}):(0,f.jsx)(d,{children:`Please enter a number`})]})}),t[5]=b,t[6]=S,t[7]=h,t[8]=p,t[9]=_,t[10]=r,t[11]=n,t[12]=m,t[13]=C):C=t[13],C};export{p as t};