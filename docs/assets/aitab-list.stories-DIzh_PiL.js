import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{_ as t,f as n,h as r,u as i}from"./lit.all-Co4HOUmF.js";import{c as a,o}from"./iframe-Hd0qXUP1.js";import{t as s}from"./moz-checkbox-BxefEvNX.js";import{n as c,t as l}from"./aitab-base-LRrPNNS5.js";import{n as u,t as d}from"./aitab-story-font-Czr8xWXy.js";var f;function p(){return(p=e((()=>{f=``+new URL(`aitab-list-CHu1HBex.css`,import.meta.url).href})))()}var m,h;function g(){return(g=e((()=>{c(),p(),n(),a(),s(),m=`column`,h=class extends o{static properties={title:{type:String},description:{type:String},groups:{type:Array},layout:{type:String,reflect:!0},checklist:{type:Boolean}};constructor(){super(),this.title=``,this.description=``,this.groups=[],this.layout=m,this.checklist=!1}#e(){return!this.title&&!this.description?t:i`<div class="aitab-list-intro">
      ${this.title?i`<h2 class="aitab-list-title aitab-heading-3">${this.title}</h2>`:t}
      ${this.description?i`<p class="aitab-list-description aitab-deemphasized">
            ${this.description}
          </p>`:t}
    </div>`}#t(e){let t=e?.text??``,n=e?.checked??!1,a=this.checklist?i`<moz-checkbox
          class="aitab-list-checkbox"
          label=${t}
          .checked=${e?.id?r(n):n}
          @change=${t=>{e?.id&&this.dispatchEvent(new CustomEvent(`aitab-list:change`,{bubbles:!0,composed:!0,detail:{itemId:e.id,checked:t.currentTarget.checked}}))}}
        ></moz-checkbox>`:t;return i`<li class="aitab-list-item">${a}</li>`}#n(e){return i`<div class="aitab-list-group">
      ${e.heading?i`<h3 class="aitab-list-group-heading aitab-heading-4">
            ${e.heading}
          </h3>`:t}
      <ul class="aitab-list-items">
        ${e.items.map(e=>this.#t(e))}
      </ul>
    </div>`}render(){let e=(this.groups??[]).filter(e=>e?.items?.length);return e.length?i`
      <link
        rel="stylesheet"
        href="${l}"
      />
      <link
        rel="stylesheet"
        href="${f}"
      />
      <section class="aitab-list">
        ${this.#e()}
        <div class="aitab-list-groups">
          ${e.map(e=>this.#n(e))}
        </div>
      </section>
    `:t}},customElements.define(`aitab-list`,h)})))()}var _,v,y,b,x,S,C,w,T;function E(){return(E=e((()=>{n(),g(),d(),_={title:`Domain-specific UI Widgets/AI Window/AI Tab List`,component:`aitab-list`,decorators:[u],argTypes:{title:{control:{type:`text`}},description:{control:{type:`text`}},layout:{control:{type:`select`},options:[`column`,`row`]},checklist:{control:{type:`boolean`}}}},v=[{heading:`Food`,items:[{text:`Omicho market for lunch`},{text:`Kanazawa-style curry`},{text:`Kaiseki dinner, one night only`}]},{heading:`Sights`,items:[{text:`Kenroku-en at opening`},{text:`21st Century Museum`},{text:`Higashiyama teahouses`}]},{heading:`Practical`,items:[{text:`IC card for buses`},{text:`Cash for small shops`},{text:`Book the ryokan early`}]}],y=({title:e,description:t,groups:n,layout:r,checklist:a=!1,onChecklistChange:o})=>i`
  <aitab-list
    .title=${e}
    description=${t}
    .groups=${n}
    layout=${r}
    ?checklist=${a}
    @aitab-list:change=${o}
  ></aitab-list>
`,b=y.bind({}),b.args={title:`Multi-column`,description:`Short hits pulled out of the longer guides in your tabs`,groups:v,layout:`column`},x=y.bind({}),x.args={...b.args,title:`No descriptors`,description:``,groups:v.slice(0,2).map(({items:e})=>({items:e}))},S=y.bind({}),S.args={title:`One column`,description:`Short hits pulled out of the longer guides in your tabs`,layout:`row`,groups:[{heading:`Groceries`,items:[{text:`Chicken breast`},{text:`Shishito peppers`},{text:`Soy sauce`},{text:`Cilantro`},{text:`Ginger`}]}]},C=y.bind({}),C.args={title:`Instructions`,description:`The merged method, taking the best step from each source.`,layout:`row`,groups:[{heading:`Sear`,items:[{text:`Pat the thighs dry and season both sides. Lay skin-side down in a cold, dry pan and bring up to medium heat together - this renders the fat instead of seizing the skin.`},{text:`Sear 8-10 minutes undisturbed until deep golden, flip for 2 minutes, then set the thighs aside on a plate.`}]},{heading:`Braise`,items:[{text:`Pour off all but a tablespoon of fat, soften the aromatics, then deglaze with wine or stock, scraping up the browned bits for the sauce.`},{text:`Return the thighs skin-up, cover, and simmer on low 35-40 minutes until the thickest one reads 165F.`}]},{heading:`Finish`,items:[{text:`Uncover and reduce the sauce 5 minutes if it's thin, then rest the chicken 5 minutes off heat before serving over the sauce.`}]}]},w=y.bind({}),w.args={title:``,description:``,groups:[v[0]],layout:`row`},T=e=>y({...e,onChecklistChange({currentTarget:e,detail:{itemId:t,checked:n}}){e.groups=e.groups.map(e=>({...e,items:e.items.map(e=>e.id===t?{...e,checked:n}:e)}))}}),T.args={title:`Trip checklist`,description:`Things to do before the trip to Kanazawa`,layout:`row`,checklist:!0,groups:[{heading:`Reservations`,items:[{id:`book-ryokan`,text:`Book the ryokan`,checked:!0},{id:`reserve-train-seats`,text:`Reserve seats on the train`},{id:`order-train-meals`,text:`Order meals on train from Kanazawa to Tokyo - 1 vegetarian, 1 regular, 2 kids meals`},{id:`book-airport-hotel`,text:`Book airport hotel`}]}]}})))()}E();export{T as Checklist,C as Instructions,b as MultiColumn,x as NoDescriptors,w as NoTitleNoDesc,S as OneColumn,_ as default};