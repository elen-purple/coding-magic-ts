import{a as e,i as t,n,r,t as i}from"./index-SRsouRoY.js";import{t as a}from"./Section-BLJKs2vk.js";import{t as o}from"./ResultText-BdpZNBph.js";import{t as s}from"./Input-CqE34fn5.js";var c=e(t(),1),l=r(),u=n.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
`,d=i(),f=()=>{let e=(0,l.c)(2),[t,n]=(0,c.useState)(``),r;return e[0]===t?r=e[1]:(r=(0,d.jsx)(a,{text:`Перевір в який рік ти народився`,children:(0,d.jsxs)(u,{children:[(0,d.jsx)(s,{placeholder:`Введіть рік народження`,number:t,setNumber:n,type:`btn`}),typeof t==`string`?(0,d.jsx)(d.Fragment,{}):t%4==0&&t%100!=0||t%400==0?(0,d.jsx)(o,{text:`Ви народилися у високосний рік!`,isGreen:!0}):(0,d.jsx)(o,{text:`Ви народилися не у високосний рік!`,isGreen:!1})]})}),e[0]=t,e[1]=r),r};export{f as default};