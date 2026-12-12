import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{_ as t,f as n,u as r}from"./lit.all-Co4HOUmF.js";import{c as i,o as a}from"./iframe-DUUKy7hK.js";import{t as o}from"./smartwindow-chip-DHIzysDD.js";import{n as s,t as c}from"./aitab-base-Dg65SCE2.js";import{n as l,t as u}from"./aitab-story-font-Czr8xWXy.js";import{t as d}from"./AITabUtils-BVxPr_Nm.js";import{t as f}from"./aitab-image-B-yHv9HB.js";var p;function m(){return(m=e((()=>{p=``+new URL(`aitab-table-CZ3wdEXV.css`,import.meta.url).href})))()}function h(e,t){let n=C.get(e);return n||(n=t(),C.set(e,n)),n}function g(){return h(`number`,()=>new Intl.NumberFormat)}function _(){return h(`rating`,()=>new Intl.NumberFormat(void 0,{maximumFractionDigits:1}))}function v(e){return h(`currency:${e}`,()=>new Intl.NumberFormat(void 0,{style:`currency`,currency:e,trailingZeroDisplay:`stripIfInteger`}))}function y(e){return h(`date:${e??``}`,()=>new Intl.DateTimeFormat(void 0,{dateStyle:`medium`,timeZone:e}))}function b(e,t){let n=t?.[e.key];if(n==null||n===``)return``;let i=e.prefix??``,a=e.suffix??``,o=typeof n==`number`&&Number.isFinite(n);switch(e.type){case`number`:return`${i}${o?g().format(n):n}${a}`;case`currency`:{if(!o)return`${i}${n}${a}`;let t;try{t=v(e.currency??`USD`).format(n)}catch{t=g().format(n)}return`${i}${t}${a}`}case`rating`:{if(!o)return`${i}${n}${a}`;let t=JSON.stringify({value:_().format(n),max:g().format(e.max??5)});return r`${i}<span
          data-l10n-id="ai-tab-table-rating"
          data-l10n-args=${t}
        ></span
        >${a}`}case`date`:{let e=typeof n==`string`&&(x.test(n)||S.test(n))?new Date(n):null;return!e||Number.isNaN(e.valueOf())?`${i}${n}${a}`:`${i}${y(x.test(n)?`UTC`:void 0).format(e)}${a}`}default:return`${i}${n}${a}`}}var x,S,C,w;function T(){return(T=e((()=>{s(),m(),n(),i(),f(),o(),x=/^\d{4}-\d{2}-\d{2}$/,S=/^\d{4}-\d{2}-\d{2}T/,C=new Map,w=class extends a{static properties={heading:{type:String},description:{type:String},columns:{type:Array,attribute:!1},rows:{type:Array,attribute:!1}};constructor(){super(),this.heading=``,this.description=``,this.columns=[],this.rows=[]}get#e(){let e=this.columns.find(e=>e.role==`title`)??this.columns.find(e=>e.role!=`subtitle`);return{title:e,subtitles:this.columns.filter(e=>e.role==`subtitle`),details:this.columns.filter(t=>t!==e&&t.role!=`subtitle`)}}#t(e){return e.label||e.key}#n(e){let n=d(e?.href);return n?r`<smartwindow-chip
      class="aitab-table-source"
      type="source"
      .label=${n.hostname}
      .href=${n.href}
      .iconSrc=${`page-icon:${n.href}`}
      openLinkEvent="AITab:OpenLink"
    ></smartwindow-chip>`:t}#r(e,{title:n,subtitles:i,details:a}){let o=!!e?.image,s=i.map(t=>b(t,e)).filter(Boolean);return r`<tr>
      <th scope="row">
        <div class=${o?`aitab-table-header-group`:t}>
          ${o?r`<aitab-image
                class="aitab-table-image"
                .src=${e.image.src}
              ></aitab-image>`:t}
          <div class="aitab-table-name-cell">
            <span class="aitab-table-name">${b(n,e)}</span>
            ${s.map(e=>r`<span class="aitab-table-subtitle">${e}</span>`)}
            ${this.#n(e)}
          </div>
        </div>
      </th>
      ${a.map(t=>r`<td>${b(t,e)}</td>`)}
    </tr>`}render(){let{title:e,subtitles:n,details:i}=this.#e;return e?r`
      <link
        rel="stylesheet"
        href="${c}"
      />
      <link
        rel="stylesheet"
        href="${p}"
      />
      <section class="aitab-table">
        ${this.heading?r`<h2 id="heading" class="aitab-heading-3">${this.heading}</h2>`:t}
        ${this.description?r`<p class="aitab-table-description">${this.description}</p>`:t}
        <table
          aria-labelledby=${this.heading?`heading`:t}
          data-details=${i.length}
        >
          <colgroup>
            <col class="aitab-table-name-col" />
          </colgroup>
          <thead>
            <tr>
              <th scope="col">${this.#t(e)}</th>
              ${i.map(e=>r`<th scope="col">${this.#t(e)}</th>`)}
            </tr>
          </thead>
          <tbody>
            ${this.rows.map(t=>this.#r(t,{title:e,subtitles:n,details:i}))}
          </tbody>
        </table>
      </section>
    `:t}},customElements.define(`aitab-table`,w)})))()}var E,D,O,k,A,j,M,N,P,F;function I(){return(I=e((()=>{n(),T(),u(),E={title:`Domain-specific UI Widgets/AI Window/AITab Table`,component:`aitab-table`,decorators:[l],argTypes:{heading:{control:`text`},description:{control:`text`},columns:{control:`object`},rows:{control:`object`}},parameters:{fluent:`
ai-tab-table-rating = { $value } / { $max }
    `}},D=({heading:e,description:t,columns:n,rows:i})=>r`
  <aitab-table
    .heading=${e}
    .description=${t}
    .columns=${n}
    .rows=${i}
  ></aitab-table>
`,O=[{key:`name`,label:`Name`,type:`text`,role:`title`},{key:`price`,label:`Price`,type:`currency`,currency:`USD`,suffix:` / night`},{key:`rating`,label:`Rating`,type:`rating`,max:5},{key:`reviews`,label:`Reviews`,type:`number`}],k=[{name:`Nijima Escape`,price:109,rating:3.9,reviews:520,href:`https://www.booking.com/hotel/jp/nijima-escape.html`},{name:`Yado Marubun`,price:215,rating:4.9,reviews:3124,href:`https://www.tripadvisor.com/Hotel_Review-yado-marubun`},{name:`Kegetsutei Ryokan`,price:225,rating:4.5,reviews:1441,href:`https://www.japanican.com/en/hotel/detail/kegetsutei`},{name:`Hotel Kanazawa Korinbo Annex`,price:168,rating:4.2,reviews:886,href:`https://www.hotels.com/ho/kanazawa-korinbo-annex`},{name:`Higashiyama Machiya (whole house)`,price:142,rating:4.8,reviews:97,href:`https://www.airbnb.com/rooms/higashiyama-machiya`}],A=D.bind({}),A.args={heading:`Where to stay`,description:`Five options gathered from your open tabs`,columns:O,rows:k},j=D.bind({}),j.args={heading:`Where to stay`,description:`Neighbourhood shown under each name`,columns:[O[0],{key:`area`,type:`text`,role:`subtitle`},...O.slice(1)],rows:k.map((e,t)=>({...e,area:[`Higashiyama`,`Nagamachi`,`Kenrokuen`,`Korinbo`,`Higashiyama`][t]}))},M=D.bind({}),M.args={heading:`Installer quotes`,columns:[{key:`name`,label:`Installer`,type:`text`,role:`title`},{key:`price`,label:`Quote`,type:`currency`}],rows:[{name:`Bright Build`,price:31200,href:`https://brightbuild.example`},{name:`Sunward Solar`,price:28950},{name:`Northfield Energy`,price:33475.5}]},N=D.bind({}),N.args={heading:`Laptops under $1,500`,description:`Six attributes stretch the layout to its widest`,columns:[{key:`name`,label:`Model`,type:`text`,role:`title`},{key:`price`,label:`Price`,type:`currency`},{key:`weight`,label:`Weight`,type:`number`,suffix:` kg`},{key:`battery`,label:`Battery`,type:`number`,suffix:` h`},{key:`rating`,label:`Rating`,type:`rating`,max:10},{key:`released`,label:`Released`,type:`date`}],rows:[{name:`Framework Laptop 13`,price:1049,weight:1.3,battery:11,rating:8.5,released:`2025-08-12`,href:`https://frame.work/products/laptop13`},{name:`ThinkPad X1 Carbon Gen 13`,price:1449,weight:.99,battery:14,rating:9.1,released:`2025-03-04`,href:`https://www.lenovo.com/thinkpad-x1-carbon`}]},P=D.bind({}),P.args={heading:`Long values wrap inside their column`,columns:[{key:`name`,label:`Name`,type:`text`,role:`title`},{key:`notes`,label:`Notes`,type:`text`},{key:`price`,label:`Price`,type:`currency`}],rows:[{name:`The Grand Continental Riverside Hotel and Conference Centre at Harbourfront Quay`,notes:`Breakfast included, late checkout on request, free cancellation up to 48 hours before arrival, pets allowed on the ground floor only.`,price:289,href:`https://www.example.com/grand-continental`},{name:`Pod`,notes:`Supercalifragilisticexpialidocious-unbrokenwordthatmustwrapsomewhere`,price:45}]},F=D.bind({}),F.args={heading:`Images in the table`,columns:[{key:`name`,label:`Name`,type:`text`,role:`title`},{key:`notes`,label:`Notes`,type:`text`},{key:`price`,label:`Price`,type:`currency`}],rows:[{name:`The Grand Continental Riverside Hotel and Conference Centre at Harbourfront Quay`,notes:`Breakfast included, late checkout on request, free cancellation up to 48 hours before arrival, pets allowed on the ground floor only.`,price:289,href:`https://www.example.com/grand-continental`,image:{src:`chrome://browser/content/aiwindow/assets/aitab-error-kit.svg`}},{name:`Pod Hotel`,notes:`Breakfast included, late checkout on request, free cancellation up to 24 hours before arrival. No pets allowed.`,price:180,href:`https://www.example.com/pod`,image:{src:`chrome://browser/content/aiwindow/assets/kit-meditating.svg`}}]}})))()}I();export{F as ImageTable,P as LongText,N as SixColumns,M as TwoColumns,A as WhereToStay,j as WithSubtitle,E as default};