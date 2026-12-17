import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{f as t,u as n}from"./lit.all-Co4HOUmF.js";import{n as r,t as i}from"./ai-research-card-BDB-99Il.js";var a,o,s,c;function l(){return(l=e((()=>{t(),r(),a={title:`Domain-specific UI Widgets/AI Window/Research Card`,component:`ai-research-card`,argTypes:{step:{control:`select`,options:Object.values(i)}},parameters:{fluent:`
smartwindow-research-card-started-log = Started research report
smartwindow-research-card-tabs-log =
    { $count ->
        [1] Included this tab
       *[other] Included { $count } tabs
    }
smartwindow-research-card-tasks-note = This chat can’t change the report once it starts. To check on it, go to <a data-l10n-name="tasks">about:smartwindowtasks</a>.
    `}},o=({step:e,tabs:t})=>n`
  <div style="max-width: 360px;">
    <ai-research-card .step=${e} .tabs=${t}></ai-research-card>
  </div>
`,s=o.bind({}),s.args={step:i.STARTED,tabs:[{url:`https://example.com/cat-food`,title:`Best dry cat food of 2026`}]},c=o.bind({}),c.args={step:i.STARTED,tabs:[]}})))()}l();export{s as StartedWithTab,c as StartedWithoutTabs,a as default};