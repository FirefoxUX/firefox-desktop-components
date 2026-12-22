import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{f as t,u as n}from"./lit.all-Co4HOUmF.js";import{n as r,t as i}from"./ai-window-shared-CQQM63CP.js";import{t as a}from"./smartwindow-digest-form-Duyne_5r.js";var o,s,c,l,u,d;function f(){return(f=e((()=>{r(),t(),a(),window.MozXULElement.insertFTLIfNeeded(`browser/aiWindow.ftl`),window.MozXULElement.insertFTLIfNeeded(`preview/aiWindow.ftl`),o={title:`Domain-specific UI Widgets/AI Window/Smartwindow Digest Form`,component:`smartwindow-digest-form`,argTypes:{mode:{control:`select`,options:[`default`,`edit`]},digest:{control:`object`}}},s=({mode:e,digest:t})=>n`
  <link
    rel="stylesheet"
    href="${i}"
  />
  <div style="max-width: 350px">
    <smartwindow-digest-form
      mode=${e}
      .digest=${t}
    ></smartwindow-digest-form>
  </div>
`,c={id:`story`,memory_id:`story`,title:`Nutrition research and food news`,description:`New nutrition research, dietary guidance and food news.`,domains:[`bbcnews.com`,`apnews.com`],schedule:{type:`daily`,hour:9,minute:0}},l=s.bind({}),l.args={mode:`default`,digest:c},u=s.bind({}),u.args={mode:`edit`,digest:{...c,schedule:{type:`weekly`,weekday:1,hour:18,minute:0}}},d=s.bind({}),d.args={mode:`edit`,digest:{...c,schedule:{type:`on-demand`}}}})))()}f();export{l as Create,u as Edit,d as OnDemand,o as default};