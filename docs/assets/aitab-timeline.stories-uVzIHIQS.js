import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{_ as t,f as n,i as r,u as i}from"./lit.all-Co4HOUmF.js";import{c as a,o}from"./iframe-I-VxkpZb.js";import{n as s,t as c}from"./aitab-base-Dg65SCE2.js";import{n as l,t as u}from"./aitab-story-font-Czr8xWXy.js";import{t as d}from"./aitab-image-BS3GG5zf.js";var f;function p(){return(p=e((()=>{f=``+new URL(`aitab-timeline-CYIudMm-.css`,import.meta.url).href})))()}var m;function h(){return(h=e((()=>{s(),p(),n(),a(),d(),m=class extends o{static properties={title:{type:String},description:{type:String},items:{type:Array},imageFailed:{type:Boolean,state:!0}};constructor(){super(),this.title=``,this.description=``,this.items=[],this.imageFailed=!1}willUpdate(e){e.has(`items`)&&(this.imageFailed=!1)}#e(){return!this.title&&!this.description?t:i`<div class="aitab-timeline-intro">
      ${this.title?i`<h2 class="aitab-timeline-title aitab-heading-3">
            ${this.title}
          </h2>`:t}
      ${this.description?i`<p class="aitab-timeline-description aitab-deemphasized">
            ${this.description}
          </p>`:t}
    </div>`}#t(e){let t=`aitab-timeline-item-title aitab-heading-4`;return this.title?i`<h3 class=${t}>${e}</h3>`:i`<h2 class=${t}>${e}</h2>`}#n(e,n){let r=i`<div class="aitab-timeline-date">
        ${e.date_label?i`<span class="aitab-timeline-date-label"
              >${e.date_label}</span
            >`:t}
        ${e.date_eyebrow?i`<span class="aitab-timeline-date-eyebrow aitab-eyebrow"
              >${e.date_eyebrow}</span
            >`:t}
      </div>
      <div class="aitab-timeline-entry">
        ${e.title?this.#t(e.title):t}
        ${e.description?i`<p class="aitab-timeline-item-description">
              ${e.description}
            </p>`:t}
      </div>`;return i`<li class="aitab-timeline-item">
      ${n?i`<aitab-image
              class="aitab-timeline-image"
              .src=${e.image.src}
              @error=${()=>this.imageFailed=!0}
            ></aitab-image>
            <div class="aitab-timeline-item-text">${r}</div>`:r}
    </li>`}render(){let e=(this.items??[]).filter(e=>e?.date_label||e?.title);if(!e.length)return t;let n=!this.imageFailed&&e.every(e=>e.image?.src);return i`
      <link
        rel="stylesheet"
        href="${c}"
      />
      <link
        rel="stylesheet"
        href="${f}"
      />
      <section
        class=${r({"aitab-timeline":!0,"aitab-timeline-illustrated":n})}
      >
        ${this.#e()}
        <ol class="aitab-timeline-items">
          ${e.map(e=>this.#n(e,n))}
        </ol>
      </section>
    `}},customElements.define(`aitab-timeline`,m)})))()}var g,_,v,y,b,x,S,C;function w(){return(w=e((()=>{n(),h(),u(),g={title:`Domain-specific UI Widgets/AI Window/AI Tab Timeline`,component:`aitab-timeline`,decorators:[l],argTypes:{title:{control:{type:`text`}},description:{control:{type:`text`}}}},_=[{date_label:`Thu, Oct 9`,date_eyebrow:`Arrival`,title:`Korinbo & the 21st Century Museum`,description:`Train in at 2pm, drop bags, museum until closing, dinner in the covered arcade five minutes from the hotel.`},{date_label:`Fri, Oct 10`,date_eyebrow:`Full day`,title:`Kenroku-en, castle, Nagamachi`,description:`Garden at opening before the tour buses, castle grounds after, samurai district in the afternoon heat.`},{date_label:`Sat, Oct 11`,date_eyebrow:`Ryokan night`,title:`Higashiyama, then kaiseki`,description:`Teahouse district in the morning, Omicho for lunch, check into the ryokan by 4pm — dinner is the evening.`},{date_label:`Sun, Oct 12`,date_eyebrow:`Depart`,title:`Train back at noon`,description:`Breakfast at the inn, one last walk along the canal, Thunderbird to Kyoto.`}],v=({title:e,description:t,items:n})=>i`
  <aitab-timeline
    .title=${e}
    description=${t}
    .items=${n}
  ></aitab-timeline>
`,y=v.bind({}),y.args={title:`Three days`,description:`Walking order for the sights you saved, arrival day first.`,items:_},b=v.bind({}),b.args={title:`Release day`,description:`Everything that has to happen before the tree reopens.`,items:[{date_label:`09:00`,title:`Soft freeze`,description:`Only approved uplifts land after this point.`},{date_label:`11:30`,title:`Release candidate build`,description:`Automation kicks off; expect results inside two hours.`},{date_label:`16:00`,title:`Go / no-go`},{date_label:`18:00`,title:`Push to the CDN`}]},x=v.bind({}),x.args={title:``,description:``,items:_.slice(0,2)},S=[`chrome://browser/content/aiwindow/assets/aitab-error-kit.svg`,`chrome://branding/content/about-logo.svg`,`chrome://browser/content/aiwindow/assets/kit-meditating.svg`],C=v.bind({}),C.args={title:`Timeline, images`,description:`One distinct source per step. Each step aligns to its image.`,items:_.slice(0,3).map((e,t)=>({...e,image:{src:S[t]}}))}})))()}w();export{y as Default,x as NoIntro,b as TimesOnly,C as WithImages,g as default};