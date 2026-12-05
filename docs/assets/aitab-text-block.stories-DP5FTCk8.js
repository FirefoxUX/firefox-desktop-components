import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{_ as t,f as n,i as r,u as i}from"./lit.all-Co4HOUmF.js";import{c as a,o}from"./iframe-BnofioHI.js";import{t as s}from"./smartwindow-chip-D2HMLA7F.js";import{n as c,t as l}from"./aitab-base-Dg65SCE2.js";import{n as u,t as d}from"./aitab-story-font-Czr8xWXy.js";import{t as f}from"./aitab-image-BwELdIyw.js";var p;function m(){return(m=e((()=>{p=``+new URL(`aitab-text-block-DlSV50Ut.css`,import.meta.url).href})))()}var h;function g(){return(g=e((()=>{c(),m(),n(),a(),s(),f(),h=class extends o{static properties={heading:{type:String},paragraphs:{type:Array},references:{type:Array},image:{type:Object},imagePosition:{type:String,reflect:!0,attribute:`image-position`}};constructor(){super(),this.heading=``,this.paragraphs=[],this.references=[],this.image=null,this.imagePosition=`left`}#e(){return this.references.length?i` <div class="aitab-text-block-references">
      ${this.references.map(e=>i`<smartwindow-chip
            class="aitab-text-block-chip"
            .href=${e.href}
            .label=${e.title||e.href}
            .iconSrc=${e.favicon??``}
            type="source"
            openLinkEvent="AITab:OpenLink"
          ></smartwindow-chip>`)}
    </div>`:t}render(){return i`
      <link
        rel="stylesheet"
        href="${l}"
      />
      <link
        rel="stylesheet"
        href="${p}"
      />
      <section
        class=${r({"aitab-text-block":!0,"aitab-text-block-illustrated":!!this.image?.src})}
      >
        ${this.image?.src?i`<aitab-image
              class="aitab-text-block-image"
              .src=${this.image.src}
              .alt=${this.image.alt_text??``}
            ></aitab-image>`:t}
        <div class="aitab-text-block-text">
          ${this.heading?i`<h2 class="aitab-text-block-heading aitab-heading-3">
                ${this.heading}
              </h2>`:t}
          <div class="aitab-text-block-content">
            ${this.paragraphs.map(e=>i`<p class="aitab-text-block-p">${e}</p>`)}
            ${this.#e()}
          </div>
        </div>
      </section>
    `}},customElements.define(`aitab-text-block`,h)})))()}var _,v,y,b,x,S,C,w,T;function E(){return(E=e((()=>{n(),g(),d(),_={title:`Domain-specific UI Widgets/AI Window/AI Tab Text Block`,component:`aitab-text-block`,decorators:[u],argTypes:{heading:{control:{type:`text`}},paragraphs:{control:{type:`object`}},references:{control:{type:`object`}},image:{control:{type:`object`}},imagePosition:{control:{type:`select`},options:[`left`,`right`]}}},v=[{title:`energy.gov`,href:`https://energy.gov`,favicon:`chrome://branding/content/about-logo.svg`},{title:`NEEP`,href:`https://neep.org`,favicon:`chrome://branding/content/icon16.png`},{title:`r/heatpumps`,href:`https://reddit.com/r/heatpumps`,favicon:`chrome://global/skin/icons/defaultFavicon.svg`},{title:`Yelp`,href:`https://yelp.com`,favicon:`chrome://branding/content/about-logo.svg`}],y=({heading:e,paragraphs:t,references:n,image:r,imagePosition:a})=>i`
  <aitab-text-block
    heading=${e}
    .paragraphs=${t}
    .references=${n}
    .image=${r??null}
    image-position=${a??`left`}
  ></aitab-text-block>
`,b=y.bind({}),b.args={heading:`Three nights is enough for Kanazawa if you stay near Korinbo and treat the market as a morning stop, not a destination.`,paragraphs:[`Everything you flagged sits inside a 25-minute walk of each other: Kenroku-en, the castle grounds, the Nagamachi samurai district and the 21st Century Museum. Hotels east of the river are cheaper but add a bus leg to every evening, and the last useful bus back is earlier than the guides suggest.`,`The one real trade-off is the ryokan question. A traditional inn with a kaiseki dinner takes the whole evening and roughly doubles the nightly rate — worth one of the three nights, not all of them, which is how two of your open tabs recommend splitting it.`],references:v},x=y.bind({}),x.args={heading:`Three nights is enough for Kanazawa if you stay near Korinbo and treat the market as a morning stop, not a destination.`,paragraphs:[`Everything you flagged sits inside a 25-minute walk of each other: Kenroku-en, the castle grounds, the Nagamachi samurai district and the 21st Century Museum. Hotels east of the river are cheaper but add a bus leg to every evening, and the last useful bus back is earlier than the guides suggest.`],references:v},S=y.bind({}),S.args={heading:`Three nights is enough for Kanazawa if you stay near Korinbo and treat the market as a morning stop, not a destination.`,paragraphs:[`Everything you flagged sits inside a 25-minute walk of each other: Kenroku-en, the castle grounds, the Nagamachi samurai district and the 21st Century Museum. Hotels east of the river are cheaper but add a bus leg to every evening, and the last useful bus back is earlier than the guides suggest.`,`The one real trade-off is the ryokan question. A traditional inn with a kaiseki dinner takes the whole evening and roughly doubles the nightly rate — worth one of the three nights, not all of them, which is how two of your open tabs recommend splitting it.`],references:[]},C={src:`chrome://browser/content/aiwindow/assets/aitab-error-kit.svg`,alt_text:`Smart Page illustration`},w=y.bind({}),w.args={heading:`Shirakawa-go is the day trip worth the bus ride.`,paragraphs:[`Thatched farmhouses in a mountain valley, reachable by the express bus from the station. Book the bus a day ahead on weekends.`],references:v.slice(0,1),image:C,imagePosition:`left`},T=y.bind({}),T.args={...w.args,imagePosition:`right`}})))()}E();export{b as Default,S as NoReferences,x as OneParagraph,w as WithImage,T as WithImageRight,_ as default};