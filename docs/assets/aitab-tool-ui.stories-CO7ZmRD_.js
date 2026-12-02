import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{f as t,u as n}from"./lit.all-Co4HOUmF.js";import{a as r,i,n as a,r as o,t as s}from"./aitab-tool-ui-Dw1dXWDx.js";var c,l,u,d,f,p;function m(){return(m=e((()=>{t(),r(),c={title:`Domain-specific UI Widgets/AI Window/AI Tab Tool UI`,component:`aitab-tool-ui`,argTypes:{state:{control:`select`,options:s},title:{control:`text`},viewerURL:{control:`text`},completeStateOpen:{control:`boolean`}},parameters:{actions:{handles:[`aitab-open-request`]},fluent:`
smartwindow-aitab-open-current =
    .label = Open here
smartwindow-aitab-open-new =
    .label = Open in new tab
smartwindow-aitab-created-an-aitab = Created a Smart Page
smartwindow-aitab-response-card-title = Your Smart Page is ready
smartwindow-aitab-response-card-title-deleted = Smart Page deleted
    `}},l=({state:e,title:t,viewerURL:r,completeStateOpen:i})=>n`
  <div style="max-width: 360px;">
    <aitab-tool-ui
      .state=${e}
      .title=${t}
      .viewerURL=${r}
      .completeStateOpen=${i}
    ></aitab-tool-ui>
  </div>
`,u=l.bind({}),u.args={state:a,title:`Weekend trip to Portland`,viewerURL:`about:smartpage`,completeStateOpen:!0},d=l.bind({}),d.args={...u.args,state:o},f=l.bind({}),f.args={...d.args,completeStateOpen:!1},p=l.bind({}),p.args={...u.args,state:i}})))()}m();export{u as Choose,f as CompleteCollapsed,d as CompleteExpanded,p as Deleted,c as default};