import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{_ as t,f as n,u as r}from"./lit.all-Co4HOUmF.js";import{c as i,o as a}from"./iframe-BFLNXdfu.js";import{n as o}from"./moz-button-DaEdBHgV.js";var s;function c(){return(c=e((()=>{s=``+new URL(`research-report-item-bMh2o189.css`,import.meta.url).href})))()}var l,u,d;function f(){return(f=e((()=>{c(),n(),i(),o(),l=3,u=Object.freeze({creating:`smartwindow-research-item-status-running`,running:`smartwindow-research-item-status-running`,ready:`smartwindow-research-item-status-ready`,failed:`smartwindow-research-item-status-failed`,stopped:`smartwindow-research-item-status-stopped`}),d=class extends a{static properties={report:{type:Object},expanded:{type:Boolean,reflect:!0}};constructor(){super(),this.report=null,this.expanded=!1}#e(e){e.stopPropagation(),this.expanded=!this.expanded}#t(e){this.dispatchEvent(new CustomEvent(`research-report-item:${e}`,{bubbles:!0,composed:!0,detail:{id:this.report.id}}))}#n(){return[`creating`,`running`].includes(this.report.status)?r`<moz-button
        data-l10n-id="smartwindow-research-item-stop-and-delete"
        @click=${()=>this.#t(`delete`)}
      ></moz-button>`:r`${this.report.hasReport?r`<moz-button
            type="primary"
            data-l10n-id="smartwindow-research-item-open-report"
            @click=${()=>this.#t(`open`)}
          ></moz-button>`:t}
      <moz-button
        data-l10n-id="smartwindow-research-item-delete"
        @click=${()=>this.#t(`delete`)}
      ></moz-button>`}#r(){let{sources:e}=this.report;if(!e.length)return t;let n=e.filter(e=>e.fromTab).length;return r`<div class="sources">
      <span class="source-icons">
        ${e.slice(0,l).map(({url:e})=>r`<img class="source-icon" src=${`page-icon:${e}`} alt="" />`)}
      </span>
      <span
        data-l10n-id=${n?`smartwindow-research-item-sources-with-tabs`:`smartwindow-research-item-sources`}
        data-l10n-args=${JSON.stringify({count:e.length,tabCount:n})}
      ></span>
    </div>`}#i(){return r`<div class="details" @click=${e=>e.stopPropagation()}>
      <p class="topic">${this.report.topic}</p>
      ${this.#r()}
      <div class="actions">${this.#n()}</div>
    </div>`}render(){return this.report?r`
      <link
        rel="stylesheet"
        href="${s}"
      />
      <div class="card" @click=${this.#e}>
        <div class="head">
          <div class="heading">
            <span class="title" title=${this.report.shortTitle}
              >${this.report.shortTitle}</span
            >
            ${u[this.report.status]?r`<span
                  class="status"
                  data-l10n-id=${u[this.report.status]}
                ></span>`:t}
          </div>
          <button
            type="button"
            class="chev"
            aria-expanded=${this.expanded}
            data-l10n-id="smartwindow-tasks-show-details"
            data-l10n-attrs="aria-label"
            @click=${this.#e}
          ></button>
        </div>
        ${this.expanded?this.#i():t}
      </div>
    `:t}},customElements.define(`research-report-item`,d)})))()}var p,m,h,g,_,v;function y(){return(y=e((()=>{n(),f(),p={title:`Domain-specific UI Widgets/AI Window/Research Report Item`,component:`research-report-item`,argTypes:{expanded:{control:`boolean`}},parameters:{actions:{handles:[`research-report-item:open`,`research-report-item:delete`]},fluent:`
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
smartwindow-research-item-stop-and-delete = Stop and delete
smartwindow-research-item-delete = Delete
smartwindow-research-item-status-running = Researching
smartwindow-research-item-status-ready = Ready
smartwindow-research-item-status-failed = Couldn’t finish
smartwindow-research-item-status-stopped = Stopped
    `}},m=({report:e,expanded:t})=>r`
  <div style="max-width: 640px;">
    <research-report-item
      .report=${e}
      ?expanded=${t}
    ></research-report-item>
  </div>
`,h=m.bind({}),h.args={expanded:!0,report:{id:`report-1`,title:`Havasupai Gear Guide`,shortTitle:`Havasupai gear, Nov 12–15`,topic:`What do I need to stay warm and light at Havasupai, Nov 12–15?`,status:`ready`,sources:[...[`https://www.rei.com/`,`https://www.nps.gov/`,`https://www.reddit.com/`,`https://www.outdoorgearlab.com/`].map(e=>({url:e,fromTab:!0})),...Array.from({length:12},(e,t)=>({url:`https://example.com/havasupai-${t+1}`,fromTab:!1}))],hasReport:!0}},g=m.bind({}),g.args={expanded:!0,report:{...h.args.report,id:`report-2`,title:`Is a JR pass worth it if I base myself in Kyoto?`,shortTitle:`Skip the pass, base in Kyoto`,topic:`Is a JR pass worth it if I base myself in Kyoto?`,status:`running`,sources:[{url:`https://www.japan-guide.com/`,fromTab:!1},{url:`https://www.jrailpass.com/`,fromTab:!1}],hasReport:!1}},_=m.bind({}),_.args={expanded:!0,report:{...g.args.report,id:`report-3`,status:`failed`}},v=m.bind({}),v.args={...h.args,expanded:!1}})))()}y();export{v as Collapsed,_ as Failed,h as Finished,g as Running,p as default};