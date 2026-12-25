import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{d as t,f as n,i as r,u as i}from"./lit.all-Co4HOUmF.js";import{c as a,o}from"./iframe-DXzlk2XF.js";import{n as s}from"./moz-button-eKMTktbq.js";import{t as c}from"./smartwindow-panel-list-U9bmJvcE.js";import{n as l,t as u}from"./ai-window-shared-CQQM63CP.js";import{t as d}from"./smartwindow-confirmation-card-Bi8da4sR.js";import{t as f}from"./smartwindow-prompts-B9E5abWF.js";import{t as p}from"./smartwindow-digest-modal-DgfDzkho.js";import{t as m}from"./smartwindow-digest-toast-CXhKYpH7.js";var h;function g(){return(g=e((()=>{h=``+new URL(`smartwindow-confirmation-modal-aG9g_vwZ.css`,import.meta.url).href})))()}var _;function v(){return(v=e((()=>{g(),n(),a(),d(),_=class extends o{static properties={labelL10nId:{type:String,attribute:`label-l10n-id`}};static queries={dialog:`dialog`};async open(){await this.updateComplete,this.dialog.showModal();let e=this.querySelector(`smartwindow-confirmation-card`);await e?.updateComplete,e?.focus()}close(){this.dialog?.close()}render(){return i`
      <link
        rel="stylesheet"
        href="${h}"
      />
      <dialog
        data-l10n-id=${t(this.labelL10nId)}
        data-l10n-attrs="aria-label"
        @smartwindow-confirmation-card:cancel=${this.close}
        @smartwindow-confirmation-card:confirm=${this.close}
      >
        <slot></slot>
      </dialog>
    `}},customElements.define(`smartwindow-confirmation-modal`,_)})))()}var y,b,x;function S(){return(S=e((()=>{n(),a(),v(),d(),m(),{XPCOMUtils:y}=ChromeUtils.importESModule(`resource://gre/modules/XPCOMUtils.sys.mjs`),b=y.declareLazy({DigestActivity:`moz-src:///browser/components/aiwindow/ui/modules/DigestActivity.sys.mjs`,DigestManager:`moz-src:///browser/components/aiwindow/models/memories/digests/DigestManager.sys.mjs`}),x=class extends o{static queries={modal:`smartwindow-confirmation-modal`};#e=null;async open({digest:e}){this.#e=e,await this.updateComplete,await this.modal.open()}close(){this.modal?.close()}#t(e,t){this.dispatchEvent(new CustomEvent(`digest-delete:${e}`,{detail:t,bubbles:!0,composed:!0}))}async#n(){try{let e=await b.DigestManager.disableDigest(this.#e.id);if(!e)throw Error(`Digest not found`);b.DigestActivity.dismiss(e.id),this.#t(`success`,{digest:e})}catch(e){console.error(`Failed to delete digest:`,e),this.#r(),this.#t(`error`,{error:e})}}#r(){let e=this.ownerDocument.createElement(`smartwindow-digest-toast`);Object.assign(e,{type:`error`,mode:`delete`}),this.ownerDocument.body.append(e)}render(){return i`
      <smartwindow-confirmation-modal
        label-l10n-id="smartwindow-digest-delete-modal"
        @smartwindow-confirmation-card:confirm=${this.#n}
      >
        <smartwindow-confirmation-card
          heading-l10n-id="smartwindow-digest-delete-heading"
          message-l10n-id="smartwindow-digest-delete-message"
          confirm-l10n-id="smartwindow-digest-delete-confirm"
        ></smartwindow-confirmation-card>
      </smartwindow-confirmation-modal>
    `}},customElements.define(`smartwindow-digest-delete-modal`,x)})))()}var C,w,T,E;function D(){return(D=e((()=>{n(),a(),s(),c(),p(),S(),{XPCOMUtils:C}=ChromeUtils.importESModule(`resource://gre/modules/XPCOMUtils.sys.mjs`),w=C.declareLazy({DIGEST_HIGHLIGHT_CLEARED:`moz-src:///browser/components/aiwindow/ui/modules/DigestActivity.sys.mjs`,DIGEST_STATUS:`moz-src:///browser/components/aiwindow/models/memories/digests/DigestConstants.sys.mjs`,DigestActivity:`moz-src:///browser/components/aiwindow/ui/modules/DigestActivity.sys.mjs`,DigestManager:`moz-src:///browser/components/aiwindow/models/memories/digests/DigestManager.sys.mjs`}),T=Object.freeze({EDIT:`edit`,DELETE:`delete`,DISMISS:`dismiss`}),E=class extends o{static properties={prompt:{type:Object},highlightExpiresAt:{type:Number},highlighted:{state:!0},menuDigest:{state:!0}};#e=null;constructor(){super(),this.prompt=null,this.highlightExpiresAt=0,this.highlighted=!1,this.menuDigest=null}createRenderRoot(){return this}connectedCallback(){super.connectedCallback(),w.DIGEST_HIGHLIGHT_CLEARED&&(Services.obs.addObserver(this.#t,w.DIGEST_HIGHLIGHT_CLEARED),window.addEventListener(`unload`,()=>this.remove(),{once:!0}))}disconnectedCallback(){super.disconnectedCallback(),w.DIGEST_HIGHLIGHT_CLEARED&&Services.obs.removeObserver(this.#t,w.DIGEST_HIGHLIGHT_CLEARED),this.#r()}#t=(e,t,n)=>{n===this.prompt?.id&&(this.#r(),this.highlighted=!1)};willUpdate(e){e.has(`highlightExpiresAt`)&&this.#n()}#n(){this.#r();let e=this.highlightExpiresAt-Date.now();this.highlighted=e>0,this.highlighted&&(this.#e=setTimeout(()=>{this.highlighted=!1},e))}#r(){clearTimeout(this.#e),this.#e=null}#i(e,t){this.dispatchEvent(new CustomEvent(`SmartWindowPrompt:${e}`,{detail:t,bubbles:!0,composed:!0}))}#a(){this.#r(),this.highlighted=!1;let{id:e,title:t}=this.prompt;w.DigestActivity?.clearHighlight(e),this.#i(`prompt-selected`,{text:t,type:`digest`,id:e})}async#o(e){e.stopPropagation();let t=await w.DigestManager?.getDigestById(this.prompt.id);t&&this.#u(t)?this.#d(`smartwindow-digest-delete-modal`).open({digest:t}):await this.#s()}async#s(){let{id:e}=this.prompt;this.#i(`prompt-dismissed`,{type:`digest`,id:e}),w.DigestActivity?.dismiss(e);try{await w.DigestManager?.disableDigest(e)}catch(e){console.error(`Failed to disable digest:`,e)}}async#c(e){e.preventDefault();let t=w.DigestManager?await w.DigestManager.getDigestById(this.prompt.id):this.prompt;if(!t)return;this.menuDigest=t,await this.updateComplete;let n=this.querySelector(`smartwindow-panel-list`);if(e.inputSource==MouseEvent.MOZ_SOURCE_KEYBOARD){let e=this.querySelector(`.sw-prompt-button`);n.anchor=e,n.show({inputSource:MouseEvent.MOZ_SOURCE_KEYBOARD,target:e})}else n.anchor=null,n.show(e)}#l(e){e.stopPropagation();let t=this.menuDigest;switch(this.querySelector(`smartwindow-panel-list`).hide(),e.detail.id){case T.EDIT:this.#d(`smartwindow-digest-modal`).open({digest:t,mode:`edit`});break;case T.DELETE:this.#d(`smartwindow-digest-delete-modal`).open({digest:t});break;case T.DISMISS:this.#s()}}#u(e){let t=w.DIGEST_STATUS?.ENABLED??`enabled`;return e.status===t}#d(e){let t=this.ownerDocument,n=t.body.querySelector(`:scope > ${e}`);return n||(n=t.createElement(e),t.body.append(n)),n}#f(){if(!this.menuDigest)return null;let e=this.#u(this.menuDigest)?[{id:T.EDIT,l10nId:`smartwindow-digest-prompt-menu-edit`},{id:T.DELETE,l10nId:`smartwindow-digest-prompt-menu-delete`}]:[{id:T.DISMISS,l10nId:`smartwindow-digest-prompt-menu-dismiss`}];return i`<smartwindow-panel-list
      .groups=${[{items:e}]}
      @item-selected=${this.#l}
    ></smartwindow-panel-list>`}#p(e){e.currentTarget.classList.add(`has-interacted`)}render(){if(!this.prompt)return i``;let{title:e}=this.prompt,t=this.#u(this.prompt);return i`
      <span class="sw-prompt">
        <moz-button
          class=${r({"sw-prompt-button":!0,"sw-digest-highlighted":this.highlighted})}
          @click=${this.#a}
          @contextmenu=${this.#c}
          @mouseenter=${this.#p}
          @focusin=${this.#p}
          aria-label=${e}
        >
          <img
            class="sw-digest-prompt-icon"
            src="chrome://browser/content/aiwindow/assets/smart-page-16.svg"
            role="presentation"
          />
          <span class="sw-digest-prompt-title">${e}</span>
        </moz-button>
        <button
          class="sw-prompt-dismiss"
          @click=${this.#o}
          data-l10n-id=${t?`aiwindow-digest-delete`:`aiwindow-digest-dismiss`}
          data-l10n-args=${JSON.stringify({text:e})}
        >
          <img
            class="sw-prompt-dismiss-icon"
            src=${t?`chrome://global/skin/icons/delete.svg`:`chrome://global/skin/icons/close.svg`}
            alt=""
          />
        </button>
        ${this.#f()}
      </span>
    `}},customElements.define(`smartwindow-digest-prompt`,E)})))()}var O,k,A,j,M;function N(){return(N=e((()=>{l(),n(),f(),D(),window.MozXULElement.insertFTLIfNeeded(`browser/aiWindow.ftl`),window.MozXULElement.insertFTLIfNeeded(`preview/aiWindow.ftl`),O={title:`Domain-specific UI Widgets/AI Window/Smartwindow Digest Prompt`,component:`smartwindow-digest-prompt`},k=({digestStatus:e,highlighted:t})=>i`
  <link
    rel="stylesheet"
    href="${u}"
  />
  <div style="min-height: 300px; padding: 20px;">
    <smartwindow-prompts
      mode="fullpage"
      .prompts=${[{id:`catch-up`,memory_id:`catch-up`,type:`digest`,title:`Morning News`,description:`Top headlines and local news to start the day.`,domains:[`bbcnews.com`,`apnews.com`],schedule:{type:`daily`,hour:9,minute:0},status:e,highlightExpiresAt:t?Date.now()+864e5:0}]}
    ></smartwindow-prompts>
  </div>
`,A=k.bind({}),A.args={digestStatus:`enabled`,highlighted:!1},j=k.bind({}),j.args={digestStatus:`enabled`,highlighted:!0},M=k.bind({}),M.args={digestStatus:`suggested`,highlighted:!1}})))()}N();export{A as Enabled,j as EnabledHighlighted,M as Suggested,O as default};