import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{_ as t,b as n,f as r,u as i}from"./lit.all-Co4HOUmF.js";import{c as a,o}from"./iframe-Cz6HX5Kd.js";import{n as s}from"./moz-button-DjDrR-OF.js";var c,l,u,d;function f(){return(f=e((()=>{r(),a(),s(),c=`chrome://newtab/content/data/content/external-components/asrouter-newtab-message/asrouter-newtab-message.css`,l=3e3,u=new Set([`WIDGETS_OPT_IN`]),d=class extends o{static properties={messageData:{type:Object},cssOverride:{type:String},handleDismiss:{type:Function},handleClick:{type:Function},handleBlock:{type:Function},handleClose:{type:Function},isIntersecting:{type:Boolean},dispatch:{type:Function},_matchedContent:{state:!0}};#e=null;#t=null;#n=!1;connectedCallback(){super.connectedCallback(),this.messageData?.content?.states?.length&&(this.#t=()=>this.#o(),this.ownerDocument.addEventListener(`visibilitychange`,this.#t),this.#i())}disconnectedCallback(){super.disconnectedCallback(),this.#r()}updated(e){e.has(`isIntersecting`)&&this.isIntersecting&&this.#o()}#r(){this.#a(),this.#t&&=(this.ownerDocument.removeEventListener(`visibilitychange`,this.#t),null)}#i(){this.#e||=globalThis.setInterval(()=>this.#o(),l)}#a(){this.#e&&=(globalThis.clearInterval(this.#e),null)}#o(){if(this.#n)return;let e=this.messageData?.content?.states;e?.length&&this.ownerDocument.visibilityState===`visible`&&this.isIntersecting&&this.dispatchEvent(new CustomEvent(`ASRouterNewTabMessage:EvaluateTargeting`,{bubbles:!0,detail:{targetings:e.map(e=>e.targeting)}}))}setMatchedState(e){if(this.#n)return;let t=this.messageData?.content?.states??[],n=e>=0?t[e]:null;this._matchedContent=n?.content??null,n?.final&&(this.#n=!0,this.#r())}#s(){let e=this.messageData?.content??{};return this._matchedContent?{...e,...this._matchedContent}:e}specialMessageAction(e){u.has(e?.type)&&this.dispatch?this.dispatch(e):this.dispatchEvent(new CustomEvent(`ASRouterNewTabMessage:SpecialMessageAction`,{bubbles:!0,detail:{action:e}}))}#c(){this.handleBlock?.(),this.#l()}#l(){this.handleDismiss?.()}#u(){let{primaryButton:e}=this.#s();this.handleClick?.(`primary-button`),e?.action?.type&&this.specialMessageAction(e.action),e?.action?.dismiss&&this.#l()}#d(){let{secondaryButton:e}=this.#s();this.handleClick?.(`secondary-button`),e?.action?.type&&this.specialMessageAction(e.action),e?.action?.dismiss&&this.#l()}#f(e){return e?typeof e==`string`?i`<h2 id="asrouter-newtab-message-heading">${e}</h2>`:i`<h2
      id="asrouter-newtab-message-heading"
      data-l10n-id=${e.string_id}
    ></h2>`:t}#p(e){return e?typeof e==`string`?i`<p>${e}</p>`:i`<p data-l10n-id=${e.string_id}></p>`:t}#m(e){if(!e)return t;let n=e.type??`default`;return typeof e.label==`string`?i`<moz-button
          type=${n}
          @click=${this.#d.bind(this)}
          >${e.label}</moz-button
        >`:i`<moz-button
          type=${n}
          @click=${this.#d.bind(this)}
          data-l10n-id=${e.label.string_id}
        ></moz-button>`}#h(e){if(!e)return t;let n=e.type??`primary`;return typeof e.label==`string`?i`<moz-button
        type=${n}
        iconSrc=${e.iconSrc||t}
        @click=${this.#u.bind(this)}
        >${e.label}</moz-button
      >`:i`<moz-button
      type=${n}
      iconSrc=${e.iconSrc||t}
      @click=${this.#u.bind(this)}
      data-l10n-id=${e.label.string_id}
    ></moz-button>`}#g(e){return!!(e?.imageSrcResponsive||e?.imageSrcDarkResponsive||e?.imageSrcNarrow||e?.imageSrcDarkNarrow)}#_(e){if(this.#g(e))return null;let t=String(e?.imageAspectRatio??``).trim();if(t===`auto`)return t;let n=t.split(`/`).map(Number);return n.length<=2&&n.every(e=>Number.isFinite(e)&&e>0)?t:null}#v(e){let r=e?.imageSrc;if(!r)return t;let{imageSrcDark:a,imageSrcNarrow:o,imageSrcDarkNarrow:s,imageSrcResponsive:c,imageSrcDarkResponsive:l}=e,u=this.#_(e);return i`<picture
      class="message-image"
      style=${u?n({"--message-image-aspect-ratio":u}):t}
    >
      ${a?i`<source
            srcset=${a}
            media="(min-width: 1072px) and (prefers-color-scheme: dark)"
          />`:t}
      ${s?i`<source
            srcset=${s}
            media="(min-width: 724px) and (max-width: 1071.98px) and (prefers-color-scheme: dark)"
          />`:t}
      ${l?i`<source
            srcset=${l}
            media="(max-width: 723.98px) and (prefers-color-scheme: dark)"
          />`:t}
      ${o?i`<source
            srcset=${o}
            media="(min-width: 724px) and (max-width: 1071.98px)"
          />`:t}
      ${c?i`<source
            srcset=${c}
            media="(max-width: 723.98px)"
          />`:t}
      <img src=${r} alt="" />
    </picture>`}#y(e,n){return!e&&!n?t:i`<moz-button-group class="button-group">
      ${this.#h(e)}
      ${this.#m(n)}
    </moz-button-group>`}render(){let e=this.#s(),n=this.cssOverride||c;return i`
      <link rel="stylesheet" href=${n} />
      <aside
        class=${[`asrouter-newtab-message`,e?.hideDismissButton?`no-dismiss`:``,this.#g(e)?`has-responsive-image`:``,this.#_(e)?`custom-aspect-ratio`:``].filter(Boolean).join(` `)}
        aria-labelledby=${e?.heading?`asrouter-newtab-message-heading`:t}
      >
        ${e?.hideDismissButton?t:i`<div class="dismiss-button">
              <moz-button
                type="icon ghost"
                size="small"
                iconSrc="chrome://global/skin/icons/close.svg"
                data-l10n-id="newtab-activation-window-message-dismiss-button"
                @click=${this.#c.bind(this)}
              ></moz-button>
            </div>`}
        <div class="message-inner">
          ${this.#v(e)}
          <div class="message-content">
            ${this.#f(e?.heading)}
            ${this.#p(e?.body)}
            ${this.#y(e?.primaryButton,e?.secondaryButton)}
          </div>
        </div>
      </aside>
    `}},customElements.define(`asrouter-newtab-message`,d)})))()}var p;function m(){return(m=e((()=>{p=``+new URL(`asrouter-newtab-message-XndV5KN8.css`,import.meta.url).href})))()}var h,g,_,v,y,b,x,S,C,w,T,E;function D(){return(D=e((()=>{r(),f(),m(),window.MozXULElement.insertFTLIfNeeded(`browser/newtab/newtab.ftl`),h={title:`Domain-specific UI Widgets/ASRouter/ASRouter New Tab Message`,component:`asrouter-newtab-message`,argTypes:{}},g=({messageData:e})=>i`
  <style>
    .asrouter-newtab-message-wrapper {
      background-color: var(--background-color-canvas);
      border: 2px solid var(--card-border-color);
      color: var(--text-color);
      border-radius: var(--border-radius-large);
      margin-block: 0 var(--space-xlarge);
      margin-inline: auto;
      overflow: hidden;
      max-width: 904px;
    }
  </style>
  <div class="asrouter-newtab-message-wrapper">
    <asrouter-newtab-message
      .messageData=${e}
      .cssOverride=${p}
      .handleBlock=${()=>console.warn(`handleBlock called — message permanently blocked`)}
      .handleDismiss=${()=>console.warn(`handleDismiss called — DISMISS telemetry sent, message closed`)}
      .handleClose=${()=>console.warn(`handleClose called — message closed`)}
      .handleClick=${e=>console.warn(`handleClick called — CLICK telemetry sent, source: ${e}`)}
    ></asrouter-newtab-message>
  </div>
`,_={id:`TEST_ASROUTER_NEWTAB_MESSAGE`,template:`newtab_message`,content:{messageType:`ASRouterNewTabMessage`,imageSrc:`chrome://newtab/content/data/content/assets/kit-in-circle.svg`,heading:`Test Heading`,body:`This is a test message body.`,primaryButton:{label:`Primary Action`,action:{type:`OPEN_URL`,data:{args:`https://www.mozilla.org/`}}}},trigger:{id:`newtabMessageCheck`},groups:[]},v=g.bind({}),v.args={messageData:_},y=g.bind({}),y.args={messageData:{..._,content:{..._.content,secondaryButton:{label:`Not now`,action:{type:`CANCEL`}}}}},b=g.bind({}),b.args={messageData:{..._,content:{..._.content,hideDismissButton:!0}}},x=g.bind({}),x.args={messageData:{..._,content:{..._.content,secondaryButton:{label:`Not Now`,action:{dismiss:!0}}}}},S=g.bind({}),S.args={messageData:{..._,content:{..._.content,secondaryButton:{label:`No Thanks`,action:{type:`BLOCK_MESSAGE`,data:{id:`TEST_ASROUTER_NEWTAB_MESSAGE`}}}}}},C=g.bind({}),C.args={messageData:{..._,content:{..._.content,primaryButton:void 0}}},w=g.bind({}),w.args={messageData:{..._,content:{..._.content,imageSrc:``}}},T=g.bind({}),T.args={messageData:{..._,content:{..._.content,imageSrc:`chrome://browser/content/asrouter/assets/hero-relay-email-masks.svg`,imageAspectRatio:`401/205`}}},E=g.bind({}),E.args={messageData:{..._,content:{..._.content,imageSrc:`chrome://browser/content/asrouter/assets/desktop-to-mobile-non-eu-QR.svg`,imageAspectRatio:`76/105`}}}})))()}D();export{S as BlockOnSecondaryButton,v as Default,x as DismissOnSecondaryButton,T as LandscapeImage,w as NoImage,E as PortraitImage,y as WithSecondaryButton,C as WithoutButtons,b as WithoutDismissButton,h as default};