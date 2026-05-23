import{n as e,r as t,t as n}from"./index-SRsouRoY.js";import{t as r}from"./Section-BLJKs2vk.js";var i=t(),a=e.div`
  width: 800px;
  height: 350px;
  position: relative;
  background-color: #4caf50;
  margin: 0 auto;
  border-radius: 20px;
  cursor: pointer;
`,o=e.img`
  width: 75px;
  height: 75px;
  position: absolute;
  top: 0;
  left: 0;
  border-radius: 50%;
  transition:
    left 0.3s ease,
    top 0.3s ease;
  pointer-events: none;
`,s=n(),c=()=>{let e=(0,i.c)(1),t=l,n;return e[0]===Symbol.for(`react.memo_cache_sentinel`)?(n=(0,s.jsx)(r,{text:`Футбол`,children:(0,s.jsx)(a,{onClick:t,children:(0,s.jsx)(o,{src:`https://fons.grizly.club/uploads/posts/2025-06/25/17508268362811.jpg`,alt:`Football`})})}),e[0]=n):n=e[0],n};function l(e){let t=e.clientX-e.currentTarget.getBoundingClientRect().left-37.5,n=e.clientY-e.currentTarget.getBoundingClientRect().top-37.5;t<0?t=0:t>725&&(t=725),n>275?n=275:n<0&&(n=0);let r=e.currentTarget.querySelector(`img`);r&&(r.style.left=`${t}px`,r.style.top=`${n}px`)}export{c as default};