import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{f as t,u as n}from"./lit.all-Co4HOUmF.js";import{t as r}from"./ai-action-result-DMA-83kq.js";var i,a,o,s,c,l,u,d,f,p;function m(){return(m=e((()=>{t(),r(),i={title:`Domain-specific UI Widgets/AI Window/AI Action Result`,component:`ai-action-result`,parameters:{fluent:`
smartwindow-nl-undo-button =
    .label = Undo
smartwindow-assistant-citations-more-label = +{ $count } more
  `},argTypes:{label:{control:`text`},summary:{control:`text`},canUndo:{control:`boolean`},isExpanded:{control:`boolean`},rows:{control:`object`}}},a=e=>Array.from({length:e},(e,t)=>({url:`https://example.com/${t+1}`,label:`Example Site ${t+1}`})),o=({label:e,summary:t,canUndo:r,isExpanded:i,rows:a})=>n`
  <ai-action-result
    label=${e}
    summary=${t}
    ?can-undo=${r}
    ?is-expanded=${i}
    .rows=${a}
  ></ai-action-result>
`,s=o.bind({}),s.args={label:`Closed tab`,summary:`Closed open tabs.`,canUndo:!0,isExpanded:!1,rows:[{label:`Closed tab`,items:a(1)}]},c=o.bind({}),c.args={label:`Closed tab`,summary:`Closed open tabs.`,canUndo:!0,isExpanded:!0,rows:[{label:`Closed tab`,items:a(1)}]},l=o.bind({}),l.args={label:`Closed 3 tabs`,summary:`Closed open tabs.`,canUndo:!0,isExpanded:!0,rows:[{label:`Closed tabs`,items:a(3)}]},u=o.bind({}),u.args={label:`Closed tab`,summary:`Closed open tabs.`,canUndo:!1,isExpanded:!0,rows:[{label:`Closed tab`,items:a(1)},{label:`Undo – reopened tab`,items:[]}]},d=({label:e,summary:t,canUndo:r,isExpanded:i,rows:a})=>n`
  <div
    style="resize: horizontal; overflow: auto; inline-size: 560px; min-inline-size: 200px; max-inline-size: 100%; border: 1px dashed #ccc; padding: 8px;"
  >
    <ai-action-result
      label=${e}
      summary=${t}
      ?can-undo=${r}
      ?is-expanded=${i}
      .rows=${a}
    ></ai-action-result>
  </div>
`,f=d.bind({}),f.args={label:`Closed 6 tabs`,summary:`Closed open tabs.`,canUndo:!0,isExpanded:!0,rows:[{label:`Closed tabs`,items:a(6)}]},p=o.bind({}),p.args={label:`Closed 3 tabs`,summary:`Closed open tabs.`,canUndo:!1,isExpanded:!0,rows:[{label:`Closed tabs`,items:a(3)},{label:`Restored tabs`,items:[]}]}})))()}m();export{s as Collapsed,c as Expanded,u as ExpandedAfterUndo,l as ExpandedBulk,p as ExpandedBulkAfterUndo,f as ExpandedWithOverflowingChips,i as default};