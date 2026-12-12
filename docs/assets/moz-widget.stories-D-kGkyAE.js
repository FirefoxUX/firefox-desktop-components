import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{_ as t,d as n,f as r,u as i}from"./lit.all-Co4HOUmF.js";import{c as a,o}from"./iframe-DUUKy7hK.js";import{n as s}from"./moz-button-ByLfACQw.js";import{t as c}from"./panel-list-BiWSapU2.js";var l;function u(){return(u=e((()=>{l=``+new URL(`moz-widget-wbCrd2f7.css`,import.meta.url).href})))()}var d;function f(){return(f=e((()=>{d=``+new URL(`moz-widget-header-CPDppaVx.css`,import.meta.url).href})))()}var p;function m(){return(m=e((()=>{f(),a(),r(),s(),c(),window.MozXULElement||document.l10n?.addResourceIds([`toolkit/global/mozButton.ftl`]),p=class extends o{static properties={title:{type:String,fluent:!0,mapped:!0},menuLabel:{type:String,attribute:`menu-label`,fluent:!0},menuId:{type:String,attribute:`menu-id`},_menuId:{state:!0}};constructor(){super(),this.title=null,this.menuLabel=null,this.menuId=null,this._menuId=null}willUpdate(e){super.willUpdate(e),this.hasUpdated||this.#t(this.querySelector(`:scope > [slot="menu"]`))}#e(e){this.#t(e.target.assignedElements()[0])}#t(e){e&&(e.id||=`moz-widget-header-menu-${crypto.randomUUID()}`),this._menuId=e?.id||null}#n(e){return i`<moz-button
      id="menu-button"
      type="ghost"
      size="small"
      iconsrc="chrome://global/skin/icons/more.svg"
      .menuId=${e}
      data-l10n-id=${this.menuLabel?t:`moz-button-more-options`}
      aria-label=${this.menuLabel||t}
      title=${this.menuLabel||t}
    ></moz-button>`}render(){let e=this._menuId||this.menuId;return i`
      <link
        rel="stylesheet"
        href="${d}"
      />
      <slot name="leading"></slot>
      ${this.title?i`<h2 id="heading" part="heading" title=${this.title}>
            ${this.title}
          </h2>`:t}
      <slot name="trailing" class=${e?`with-menu`:``}></slot>
      ${e?this.#n(e):t}
      <slot name="menu" @slotchange=${this.#e}></slot>
    `}},customElements.define(`moz-widget-header`,p)})))()}var h,g,_;function v(){return(v=e((()=>{u(),a(),r(),m(),h=`allow-forms allow-same-origin allow-scripts allow-popups allow-popups-to-escape-sandbox`,g=`frame`,_=class extends o{static properties={widgetId:{attribute:`widget-id`},title:{type:String,fluent:!0,mapped:!0},remoteType:{attribute:`remote-type`},browsingContextGroupId:{type:Number,attribute:`group-id`},size:{reflect:!0},padded:{type:Boolean,reflect:!0},menuLabel:{type:String,attribute:`menu-label`,fluent:!0},src:{reflect:!0},readyOnLoad:{type:Boolean,attribute:`ready-on-load`},error:{type:Boolean,reflect:!0},collapsed:{type:Boolean,reflect:!0},loading:{type:Boolean,reflect:!0},_menuId:{state:!0},_hasHeader:{state:!0}};#e=null;#t=null;#n;#r=!1;#i=this.attachInternals();constructor(){super(),this.addEventListener(`focusin`,this.#s),this.widgetId=null,this.title=null,this.size=null,this.padded=!1,this.menuLabel=null,this.src=null,this.readyOnLoad=!1,this.error=!1,this.collapsed=!1,this.loading=!1,this.remoteType=null,this.browsingContextGroupId=null,this._menuId=null,this._hasHeader=!1}reportError(e){this.error||(this.#n=e),this.error=!0}reportReady(){this.#n=void 0,this.#r=!0,this.error=!1,this.dispatchEvent(new CustomEvent(`widget-ready`))}#a=()=>{this.readyOnLoad&&this.reportReady()};#o=()=>{this.reportError()};get frame(){return!this.src||this.collapsed?null:this.#e?this.#e:this.#t}get supportsXULElements(){return!!this.ownerDocument.createXULElement}willUpdate(e){super.willUpdate(e),this.hasUpdated||this.#l(this.querySelector(`:scope > [slot="menu"]`)),(!this.hasUpdated||e.has(`_menuId`))&&this.#u(),this.hasUpdated&&(e.has(`src`)||e.has(`collapsed`)&&!this.collapsed)&&(this.error=!1),this.#d(),!this.src||this.collapsed?this.#p(null):this.supportsXULElements&&this.#f(e)}updated(e){if(super.updated(e),e.has(`error`)){let t=this.#n,n=this.#r;this.#n=void 0,this.#r=!1,e.get(`error`)!==void 0&&(e.get(`error`)!==this.error||this.error&&n)&&(this.error?this.dispatchEvent(new CustomEvent(`widget-error`,{detail:{reason:t}})):n||e.has(`src`)||e.has(`collapsed`)&&!this.collapsed||this.dispatchEvent(new CustomEvent(`widget-ready`)))}}#s=e=>{!this.querySelector(`:scope > [slot="menu"]`)?.contains(e.target)&&e.composedPath()[0].matches(`:focus-visible`)?this.#i.states.add(`focus-visible`):this.#i.states.delete(`focus-visible`)};#c(e){this.#l(e.target.assignedElements()[0])}#l(e){e&&(e.id||=`moz-widget-menu-${crypto.randomUUID()}`),this._menuId=e?.id||null}#u(){let e=this.querySelector(`:scope > [slot="header"]`);e&&(e.menuId=this._menuId),this._hasHeader=!!e}#d(){this.supportsXULElements||!this.src||this.collapsed?(this.#t?.remove(),this.#t=null):(this.#t?.getAttribute(`src`)!=this.src&&(this.#t?.remove(),this.#t=this.ownerDocument.createElement(`iframe`),this.#t.setAttribute(`sandbox`,h),this.#t.setAttribute(`slot`,g),this.#t.addEventListener(`load`,this.#a),this.#t.addEventListener(`error`,this.#o),this.#t.src=this.src,this.append(this.#t)),this.title?this.#t.setAttribute(`title`,this.title):this.#t.removeAttribute(`title`))}#f(e){!this.src||!this.supportsXULElements?this.#p(null):!this.#e||e.has(`remoteType`)||e.has(`browsingContextGroupId`)?this.#p(this.#m()):this.#e.getAttribute(`src`)!=this.src&&this.#e.setAttribute(`src`,this.src)}#p(e){this.#e?.remove(),this.#e=e,e&&this.append(e)}#m(){let e=this.ownerDocument.createXULElement(`browser`);e.setAttribute(`slot`,g),e.setAttribute(`type`,`content`),e.setAttribute(`disableglobalhistory`,`true`),e.setAttribute(`maychangeremoteness`,`true`),e.setAttribute(`remote`,`true`),this.remoteType&&e.setAttribute(`remoteType`,this.remoteType),this.remoteType==`extension`&&e.setAttribute(`messagemanagergroup`,`webext-browsers`);let t=this.browsingContextGroupId;return Number.isSafeInteger(t)&&t>0&&e.setAttribute(`initialBrowsingContextGroupId`,t),e.setAttribute(`src`,this.src),e}#h(){return i`
      <div class="content" ?inert=${this.error||this.loading}>
        ${this.#g()}
      </div>
      ${this.error?i`<div class="error-overlay"><slot name="error"></slot></div>`:t}
      ${this.loading&&!this.error?i`<div class="loading-overlay">
            <slot name="loading"></slot>
          </div>`:t}
    `}#g(){return this.src?i`<slot name=${g}></slot>`:i`<slot></slot>`}#_(){return i`<moz-button
      id="menu-button"
      type="ghost"
      size="small"
      iconsrc="chrome://global/skin/icons/more.svg"
      .menuId=${this._menuId}
      data-l10n-id=${this.menuLabel?t:`moz-button-more-options`}
      aria-label=${this.menuLabel||t}
      title=${this.menuLabel||t}
    ></moz-button>`}render(){let e=this.src&&!this.collapsed&&!this.#e,n=this.error||this.loading,r=this.title&&(!e||n)?this.title:t;return i`
      <link
        rel="stylesheet"
        href="${l}"
      />
      <article class="widget" aria-label=${r}>
        <slot name="header" @slotchange=${this.#u}></slot>
        ${this._menuId&&!this._hasHeader?this.#_():t}
        ${this.collapsed?t:i`<div
              class="widget-content"
              aria-busy=${this.loading&&!this.error?`true`:t}
            >
              ${this.#h()}
            </div>`}
        <slot name="menu" @slotchange=${this.#c}></slot>
      </article>
    `}},customElements.define(`moz-widget`,_)})))()}var y,b,x,S,C,w,T,E,D,O,k,A,j,M,N;function P(){return(P=e((()=>{r(),v(),y={title:`Domain-specific UI Widgets/Widget`,component:`moz-widget`,parameters:{fluent:`
moz-widget-title =
  .title = Localized widget
moz-widget-back-button =
  .title = Back
  .aria-label = Back
moz-widget-units-button =
  .label = Units
moz-widget-menu-refresh = Refresh
moz-widget-menu-remove = Remove widget
    `},argTypes:{size:{options:[`small`,`medium`,`large`],control:{type:`select`}},l10nId:{options:[void 0,`moz-widget-title`],control:{type:`select`}},badge:{options:[void 0,`new`],control:{type:`select`}}}},b=`data:text/html,%0A%20%20%3C!doctype%20html%3E%0A%20%20%3Cbody%20style%3D%22margin%3A%200%3B%22%3E%0A%20%20%20%20%3Csection%20style%3D%22padding%3A%201rem%3B%22%3E%0A%20%20%20%20%20%20%3Ch3%3EFramed%20widget%3C%2Fh3%3E%0A%20%20%20%20%20%20%3Cp%3EA%20document%20of%20its%20own.%3C%2Fp%3E%0A%20%20%20%20%3C%2Fsection%3E%0A%20%20%3C%2Fbody%3E%0A`,x=({headerTitle:e,badge:t,backButton:r,trailingButton:a,menuLabel:o})=>e||t||r||a?i`<moz-widget-header
        slot="header"
        title=${n(e)}
        menu-label=${n(o)}
      >
        ${r?i`<moz-button
              slot="leading"
              type="ghost"
              size="small"
              iconsrc="chrome://global/skin/icons/arrow-left.svg"
              data-l10n-id="moz-widget-back-button"
            ></moz-button>`:``}
        ${t?i`<moz-badge slot="leading" type=${t}></moz-badge>`:``}
        ${a?i`<moz-button
              slot="trailing"
              size="small"
              iconsrc="chrome://global/skin/icons/arrow-down-12.svg"
              iconposition="end"
              data-l10n-id="moz-widget-units-button"
            ></moz-button>`:``}
      </moz-widget-header>`:``,S=e=>e?i`<panel-list slot="menu" id="moz-widget-menu">
        <panel-item data-l10n-id="moz-widget-menu-refresh"></panel-item>
        <hr />
        <panel-item data-l10n-id="moz-widget-menu-remove"></panel-item>
      </panel-list>`:``,C=({size:e,widgetId:t,title:r,l10nId:a,padded:o,menu:s,menuLabel:c,...l})=>i`
  <moz-widget
    size=${e}
    widget-id=${t}
    title=${r}
    data-l10n-id=${n(a)}
    ?padded=${o}
    menu-label=${n(c)}
  >
    ${x({...l,menuLabel:c})} ${S(s)}
    <section style="padding: 1rem;">
      <p>Any HTML can go in the default slot.</p>
    </section>
  </moz-widget>
`,w=e=>i`
  <div
    slot="error"
    role="alert"
    style="block-size: 100%; box-sizing: border-box; padding: ${e?`var(--space-medium)`:`0`}; display: flex; flex-direction: column; gap: var(--space-small);"
  >
    ${e?i`<p style="margin: 0; font-size: var(--font-size-small);">
          ${e}
        </p>`:``}
    <div
      style="flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: var(--space-small); text-align: center; color: var(--text-color-deemphasized);"
    >
      <svg
        viewBox="0 0 16 16"
        aria-hidden="true"
        style="inline-size: var(--icon-size); block-size: var(--icon-size); flex-shrink: 0; fill: var(--icon-color-warning);"
      >
        <path
          fill-rule="evenodd"
          clip-rule="evenodd"
          d="M7.975 1c1.024 0 2.05.514 2.622 1.542l4.386 7.888c1.074 1.932-.24 4.34-2.446 4.454a88 88 0 0 1-9.035 0c-2.218-.114-3.556-2.497-2.487-4.443l4.33-7.885A2.97 2.97 0 0 1 7.975 1M8 10.25A.875.875 0 1 0 8 12a.875.875 0 0 0 0-1.75M8 5a.75.75 0 0 0-.75.75v2.5a.75.75 0 0 0 1.5 0v-2.5A.75.75 0 0 0 8 5"
        />
      </svg>
      <p style="margin: 0; font-size: var(--font-size-small);">
        Widget unavailable. Check back later.
      </p>
    </div>
  </div>
`,T=i`
  <div slot="loading" class="story-loading" aria-hidden="true">
    <style>
      .story-loading {
        block-size: 100%;
        display: flex;
        flex-direction: column;
        gap: var(--space-large);
      }
      .story-loading-lines {
        flex: 1;
        display: flex;
        flex-direction: column;
        gap: var(--space-small);
      }
      .story-loading-shape {
        background-color: light-dark(
          var(--color-gray-15),
          var(--color-gray-60)
        );
        border-radius: var(--border-radius-medium);
      }
      .story-loading-line {
        flex: 1;
      }
      .story-loading-line:nth-child(2) {
        inline-size: 62%;
      }
      .story-loading-block,
      .story-loading-footer {
        display: none;
      }
      moz-widget[size="large"] .story-loading-lines,
      moz-widget[size="large"] .story-loading-line {
        flex: none;
      }
      moz-widget[size="large"] .story-loading-line {
        block-size: calc(var(--size-item-small) + var(--space-xsmall));
      }
      moz-widget[size="large"] .story-loading-block {
        display: block;
        flex: 1;
      }
      moz-widget[size="large"] .story-loading-footer {
        display: block;
        block-size: var(--size-item-large);
        inline-size: 36%;
      }
      @media (prefers-reduced-motion: no-preference) {
        .story-loading-shape {
          animation: story-loading-pulse 1600ms ease-in-out infinite;
        }
      }
      @keyframes story-loading-pulse {
        from,
        to {
          opacity: 1;
        }
        50% {
          opacity: 0.55;
        }
      }
    </style>
    <div class="story-loading-lines">
      <div class="story-loading-shape story-loading-line"></div>
      <div class="story-loading-shape story-loading-line"></div>
    </div>
    <div class="story-loading-shape story-loading-block"></div>
    <div class="story-loading-shape story-loading-footer"></div>
  </div>
`,E=({size:e,widgetId:t,title:r,l10nId:a,padded:o,src:s,error:c,collapsed:l,loading:u,menu:d,menuLabel:f,...p})=>i`
  <moz-widget
    size=${e}
    widget-id=${t}
    title=${r}
    data-l10n-id=${n(a)}
    ?padded=${o}
    menu-label=${n(f)}
    src=${s}
    ?error=${c}
    ?collapsed=${l}
    ?loading=${u}
  >
    ${x({...p,menuLabel:f})} ${S(d)}
    ${c?w(p.headerTitle?void 0:r):``}
    ${u?T:``}
  </moz-widget>
`,D=C.bind({}),D.args={size:`medium`,widgetId:`example`,title:`Example widget`,headerTitle:`Example widget`,badge:void 0,backButton:!1,trailingButton:!1,menu:!1,menuLabel:`Widget options`,padded:!1},O=E.bind({}),O.args={...D.args,title:`Framed widget`,headerTitle:`Framed widget`,src:b,error:!1,loading:!1},k=E.bind({}),k.args={...O.args,padded:!0},A=C.bind({}),A.args={...D.args,badge:`new`,backButton:!0,trailingButton:!0,menu:!0},j=E.bind({}),j.args={...O.args,headerTitle:void 0,menu:!0},M=E.bind({}),M.args={...k.args,menu:!0,collapsed:!0},N=E.bind({}),N.args={...k.args,loading:!0}})))()}P();export{M as Collapsed,D as Default,O as Framed,A as HeaderActions,N as Loading,k as Padded,j as WithoutHeader,y as default};