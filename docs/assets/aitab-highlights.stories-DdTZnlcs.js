import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{_ as t,f as n,u as r}from"./lit.all-Co4HOUmF.js";import{c as i,o as a}from"./iframe-BnofioHI.js";import{t as o}from"./smartwindow-chip-D2HMLA7F.js";import{n as s,t as c}from"./ai-window-shared-BxqI3bxE.js";import{n as l,t as u}from"./aitab-base-Dg65SCE2.js";import{n as d,t as f}from"./aitab-story-font-Czr8xWXy.js";import{t as p}from"./AITabUtils-BVxPr_Nm.js";import{t as m}from"./aitab-image-BwELdIyw.js";var h;function g(){return(g=e((()=>{h=``+new URL(`aitab-highlights-DVuDTNUe.css`,import.meta.url).href})))()}var _;function v(){return(v=e((()=>{l(),g(),n(),i(),o(),m(),_=class extends a{static properties={title:{type:String},items:{type:Array,attribute:!1}};constructor(){super(),this.title=``,this.items=[]}#e(e,t){return r`<smartwindow-chip
      type="source"
      .label=${e.title||t.hostname}
      .href=${t.href}
      .iconSrc=${e.favicon||`page-icon:${t.href}`}
      openLinkEvent="AITab:OpenLink"
    ></smartwindow-chip>`}#t(e){let n=(e?.items??[]).map(e=>({source:e,url:p(e?.href)})).filter(e=>e.url);return n.length?r`<div class="aitab-highlight-sources">
      ${n.map(({source:e,url:t})=>this.#e(e,t))}
    </div>`:t}#n(e){return r`<aitab-image
      class="aitab-highlight-image"
      .src=${e.src}
      .alt=${e.alt_text??``}
    ></aitab-image>`}#r(e){let n=!!e.image?.src;return r`<li class="aitab-highlight" ?data-has-images=${n}>
      ${n?this.#n(e.image):t}
      <div class="aitab-highlight-text-group">
        <div class="aitab-highlight-statement">
          ${e.eyebrow?r`<span class="aitab-eyebrow">${e.eyebrow}</span>`:t}
          ${e.title?r`<p class="aitab-highlight-title aitab-heading-3">
                ${e.title}
              </p>`:t}
        </div>
        <div class="aitab-highlight-evidence">
          ${e.body?r`<p class="aitab-highlight-body">${e.body}</p>`:t}
          ${this.#t(e.sources)}
        </div>
      </div>
    </li>`}#i(){let e=(this.items??[]).filter(Boolean);return e.length?r`<ul
      class="aitab-highlights-list"
      aria-labelledby=${this.title?`title`:t}
    >
      ${e.map(e=>this.#r(e))}
    </ul>`:t}render(){return r`
      <link
        rel="stylesheet"
        href="${u}"
      />
      <link
        rel="stylesheet"
        href="${h}"
      />
      <section class="aitab-highlights">
        ${this.title?r`<h2 id="title" class="aitab-highlights-title">
              ${this.title}
            </h2>`:t}
        ${this.#i()}
      </section>
    `}},customElements.define(`aitab-highlights`,_)})))()}var y,b,x,S,C,w,T,E;function D(){return(D=e((()=>{s(),n(),v(),f(),y={title:`Domain-specific UI Widgets/AI Window/AI Tab Highlights`,component:`aitab-highlights`,decorators:[d],argTypes:{title:{control:`text`},items:{control:`object`}}},b=({title:e,items:t})=>r`
  <link
    rel="stylesheet"
    href="${c}"
  />
  <aitab-highlights .title=${e} .items=${t}></aitab-highlights>
`,x={title:`Expedia`,href:`https://www.expedia.com/Niijima-Island.d6055565.Destination-Travel-Guides`,favicon:`chrome://branding/content/about-logo.svg`},S=[{eyebrow:`Morning`,title:`Habushiura beach`,body:`6.5 to 7-kilometer-long white sand and turquoise water coastline famous for surfing, dramatic cliffs, and clear emerald-green waters.`,sources:{items:[x]}},{eyebrow:`Afternoon`,title:`Yunohama Onsen`,body:`A historic coastal hot spring resort in Tsuruoka City, Yamagata Prefecture, featuring mineral-rich chloride waters, panoramic views of the Sea of Japan, and status as one of Japan's top sunset locations.`,sources:{items:[{title:`Yunohama Onsen`,href:`https://www.yunohamaonsen.com/en/`,favicon:`chrome://global/skin/icons/defaultFavicon.svg`},x]}},{eyebrow:`Evening`,title:`Overnight ferry`,body:`Departs from Takeshiba Pier in Tokyo, takes about 8.5 to 9 hours, and is operated by Tokai Kisen.`,sources:{items:[{title:`Trip Advisor`,href:`https://www.tripadvisor.com/Attraction_Review-Habushiura-Beach`,favicon:`chrome://branding/content/icon16.png`}]}}],C=b.bind({}),C.args={title:`A day on Niijima`,items:S},w=b.bind({}),w.args={title:``,items:[{title:`The deadline is the whole ballgame`,body:`The contract makes time of the essence, so missing the completion date is a breach on its own, whatever the reason for the delay.`},{title:`Returning the deposit does not undo the breach`,body:`Refunding the deposit settles the money already paid but leaves the buyer's claim for losses caused by the late completion untouched.`},{title:`Notice has to be in writing`,body:`Both parties agreed that a notice to complete is only effective once it has been served in writing on the other side's solicitor.`}]},T=b.bind({}),T.args={title:``,items:[{title:`General watering rule`,body:`Most houseplants prefer the top 2 to 3 cm of soil to dry out between waterings. Overwatering is the top killer; yellow leaves are a common sign of too much water.`}]},E=b.bind({}),E.args={title:`A title long enough to wrap onto a second line inside the rounded card`,items:[{eyebrow:`An eyebrow that is far longer than an eyebrow ought to be`,title:`Supercalifragilisticexpialidocious-unbrokenstatementthatmustwrapsomewhere`,body:`The evidence column keeps its share of the width however long the statement beside it grows, and this sentence keeps going so that it wraps onto several lines of its own to prove the point.`,sources:{items:[{title:`A source whose title runs well past the chip's width`,href:`https://www.example.com/a/very/long/path`,favicon:`chrome://global/skin/icons/defaultFavicon.svg`},x]}},{title:`Short`,body:`Short.`}]}})))()}D();export{C as Itinerary,E as LongText,T as SingleStatement,w as StatementsOnly,y as default};