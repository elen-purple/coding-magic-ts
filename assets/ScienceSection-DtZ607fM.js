import{a as e,i as t,n,r,t as i}from"./index-SRsouRoY.js";import{t as a}from"./Section-BLJKs2vk.js";var o=e(t(),1),s=r(),c=n.button`
  padding: 8px 16px;
  background-color: #fa855a;
  color: #2c2c2c;
  font-size: 16px;
  font-family: "Roboto Slab", sans-serif;
  border-radius: 8px;
`,l=i(),u=e=>{let t=(0,s.c)(10),{text:n,action:r,params:i,setParams:a}=e,[u,f]=(0,o.useState)(!1),p;t[0]!==r||t[1]!==i||t[2]!==a?(p=()=>{f(d),i.includes(r)?a(i.filter(e=>e!==r)):a([...i,r])},t[0]=r,t[1]=i,t[2]=a,t[3]=p):p=t[3];let m=p,h=u?`#ffde96`:`#fa855a`,g;t[4]===h?g=t[5]:(g={backgroundColor:h},t[4]=h,t[5]=g);let _;return t[6]!==m||t[7]!==g||t[8]!==n?(_=(0,l.jsx)(c,{style:g,onClick:m,type:`button`,children:n}),t[6]=m,t[7]=g,t[8]=n,t[9]=_):_=t[9],_};function d(e){return!e}var f=[{id:1,name:`Albert Einstein`,birth:1879,death:1955},{id:2,name:`Isaac Newton`,birth:1643,death:1727},{id:3,name:`Galileo Galilei`,birth:1564,death:1642},{id:4,name:`Marie Curie`,birth:1867,death:1934},{id:5,name:`Johannes Kepler`,birth:1571,death:1630},{id:6,name:`Nicolaus Copernicus`,birth:1473,death:1543},{id:7,name:`Max Planck`,birth:1858,death:1947},{id:8,name:`Katherine Blodgett`,birth:1898,death:1979},{id:9,name:`Ada Lovelace`,birth:1815,death:1852},{id:10,name:`Sarah E. Goode`,birth:1855,death:1905},{id:11,name:`Lise Meitner`,birth:1878,death:1968},{id:12,name:`Hanna Hammarström`,birth:1829,death:1909}],p=[{text:`Які вчені народилися в 19 ст.`,action:`born19`},{text:`Відсортувати вчених за алфавітом`,action:`sortAlpabet`},{text:`Відсортувати вчених за кількістю прожитих років`,action:`sortAmountYears`},{text:`Знайти вченого, який народився найпізніше`,action:`theYoungest`},{text:`Знайти рік народження Albert Einshtein`,action:`einshteinYear`},{text:`Знайти вчених, прізвища яких починаються на на літеру “С” `,action:`sSurnames`},{text:`Видалити всіх вчених, ім’я яких починається на “А”`,action:`aNames`},{text:`Знайти вченого, який прожив найдовше і вченого, який прожив найменше`,action:`theOldestYoungest`},{text:`Знайти вчених, в яких співпадають перші літери імені і прізвища`,action:`theSameLetters`}],m=n.ul`
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
  margin: 0 auto;
  width: 860px;
  height: 340px;
  align-items: center;
  justify-content: center;
`,h=n.li`
  width: 200px;
  height: 100px;
  background-color: #ffde96;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8px;
  border-radius: 8px;
`,g=n.h3`
  color: #2c2c2c;
`,_=n.p`
  color: #2c2c2c;
`,v=n.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-top: 32px;
  align-items: center;
`,y=()=>{let e=(0,s.c)(14),t;e[0]===Symbol.for(`react.memo_cache_sentinel`)?(t=[],e[0]=t):t=e[0];let[n,r]=(0,o.useState)(t),i;e[1]===n?i=e[2]:(i=[...f],n.includes(`born19`)&&(i=i.filter(b)),n.includes(`sortAlpabet`)&&i.sort(x),n.includes(`sortAmountYears`)&&i.sort(S),n.includes(`einshteinYear`)&&(i=i.filter(C)),n.includes(`sSurnames`)&&(i=i.filter(w)),n.includes(`aNames`)&&(i=i.filter(T)),n.includes(`theSameLetters`)&&(i=i.filter(E)),n.includes(`theOldestYoungest`)&&i.length>0&&(i=[i.reduce(D),i.reduce(O)]),n.includes(`theYoungest`)&&i.length>0&&(i=[i.reduce(k)]),e[1]=n,e[2]=i);let c;e[3]===i?c=e[4]:(c=i.length>0?i.map(A):(0,l.jsx)(l.Fragment,{}),e[3]=i,e[4]=c);let d;e[5]===c?d=e[6]:(d=(0,l.jsx)(m,{children:c}),e[5]=c,e[6]=d);let h;e[7]===n?h=e[8]:(h=p.map(e=>{let{text:t,action:i}=e;return(0,l.jsx)(u,{action:i,params:n,setParams:r,text:t},i)}),e[7]=n,e[8]=h);let g;e[9]===h?g=e[10]:(g=(0,l.jsx)(v,{children:h}),e[9]=h,e[10]=g);let _;return e[11]!==d||e[12]!==g?(_=(0,l.jsxs)(a,{text:`Обери вченого/их`,children:[d,g]}),e[11]=d,e[12]=g,e[13]=_):_=e[13],_};function b(e){let{birth:t}=e;return t>1800&&t<=1900}function x(e,t){return e.name.localeCompare(t.name)}function S(e,t){return e.death-e.birth-(t.death-t.birth)}function C(e){let{id:t}=e;return t===1}function w(e){let{name:t}=e;return t.split(` `)[1].split(``)[0]===`C`}function T(e){let{name:t}=e;return t.split(` `)[0].split(``)[0]!==`A`}function E(e){let{name:t}=e;return t.split(` `)[0].split(``)[0]===t.split(` `)[1].split(``)[0]}function D(e,t){return t.death-t.birth<e.death-e.birth?t:e}function O(e,t){return t.death-t.birth>e.death-e.birth?t:e}function k(e,t){return t.birth>e.birth?t:e}function A(e){let{id:t,name:n,birth:r,death:i}=e;return(0,l.jsxs)(h,{children:[(0,l.jsx)(g,{children:n}),(0,l.jsxs)(_,{children:[r,`-`,i]})]},t)}export{y as default};