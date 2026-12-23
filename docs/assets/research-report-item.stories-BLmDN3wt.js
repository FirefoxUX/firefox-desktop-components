import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{_ as t,f as n,u as r}from"./lit.all-Co4HOUmF.js";import{c as i,o as a}from"./iframe-Cz6HX5Kd.js";import{n as o}from"./moz-button-DjDrR-OF.js";var s;function c(){return(c=e((()=>{s=``+new URL(`research-report-item-KyAqvFeo.css`,import.meta.url).href})))()}var l,u;function d(){return(d=e((()=>{c(),n(),i(),o(),l=3,u=class extends a{static properties={report:{type:Object},expanded:{type:Boolean,reflect:!0}};constructor(){super(),this.report=null,this.expanded=!1}#e(e){e.stopPropagation(),this.expanded=!this.expanded}#t(){this.dispatchEvent(new CustomEvent(`research-report-item:open`,{bubbles:!0,composed:!0,detail:{id:this.report.id}}))}#n(){let{sources:e}=this.report;if(!e.length)return t;let n=e.filter(e=>e.fromTab).length;return r`<div class="sources">
      <span class="source-icons">
        ${e.slice(0,l).map(({url:e})=>r`<img class="source-icon" src=${`page-icon:${e}`} alt="" />`)}
      </span>
      <span
        data-l10n-id=${n?`smartwindow-research-item-sources-with-tabs`:`smartwindow-research-item-sources`}
        data-l10n-args=${JSON.stringify({count:e.length,tabCount:n})}
      ></span>
    </div>`}#r(){return r`<div class="details" @click=${e=>e.stopPropagation()}>
      <p class="topic">${this.report.topic}</p>
      ${this.#n()}
      <div class="actions">
        <moz-button
          type="primary"
          data-l10n-id="smartwindow-research-item-open-report"
          ?disabled=${!this.report.hasReport}
          @click=${this.#t}
        ></moz-button>
      </div>
    </div>`}render(){return this.report?r`
      <link
        rel="stylesheet"
        href="${s}"
      />
      <div class="card" @click=${this.#e}>
        <div class="head">
          <span class="title" title=${this.report.shortTitle}
            >${this.report.shortTitle}</span
          >
          <button
            type="button"
            class="chev"
            aria-expanded=${this.expanded}
            data-l10n-id="smartwindow-tasks-show-details"
            data-l10n-attrs="aria-label"
            @click=${this.#e}
          ></button>
        </div>
        ${this.expanded?this.#r():t}
      </div>
    `:t}},customElements.define(`research-report-item`,u)})))()}var f,p,m,h,g;function _(){return(_=e((()=>{n(),d(),f={title:`Domain-specific UI Widgets/AI Window/Research Report Item`,component:`research-report-item`,argTypes:{expanded:{control:`boolean`}},parameters:{actions:{handles:[`research-report-item:open`]},fluent:`
smartwindow-tasks-show-details =
    .aria-label = Show task details
smartwindow-research-item-sources =
    { $count ->
        [one] { $count } page read
       *[other] { $count } pages read
    }
smartwindow-research-item-sources-with-tabs =
    { $count ->
        [one] { $count } page read · { $tabCount } from your tabs
       *[other] { $count } pages read · { $tabCount } from your tabs
    }
smartwindow-research-item-open-report = Open report
    `}},p=({report:e,expanded:t})=>r`
  <div style="max-width: 640px;">
    <research-report-item
      .report=${e}
      ?expanded=${t}
    ></research-report-item>
  </div>
`,m=p.bind({}),m.args={expanded:!0,report:{id:`report-1`,title:`Havasupai Gear Guide`,shortTitle:`Havasupai gear, Nov 12–15`,topic:`What do I need to stay warm and light at Havasupai, Nov 12–15?`,status:`ready`,sources:[...[`https://www.rei.com/`,`https://www.nps.gov/`,`https://www.reddit.com/`,`https://www.outdoorgearlab.com/`].map(e=>({url:e,fromTab:!0})),...Array.from({length:12},(e,t)=>({url:`https://example.com/havasupai-${t+1}`,fromTab:!1}))],hasReport:!0}},h=p.bind({}),h.args={expanded:!0,report:{...m.args.report,id:`report-2`,title:`Is a JR pass worth it if I base myself in Kyoto?`,shortTitle:`Skip the pass, base in Kyoto`,topic:`Is a JR pass worth it if I base myself in Kyoto?`,status:`running`,sources:[{url:`https://www.japan-guide.com/`,fromTab:!1},{url:`https://www.jrailpass.com/`,fromTab:!1}],hasReport:!1}},g=p.bind({}),g.args={...m.args,expanded:!1}})))()}_();export{g as Collapsed,m as Finished,h as Running,f as default};