import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{_ as t,d as n,f as r,i,u as a}from"./lit.all-Co4HOUmF.js";import{c as o,o as s}from"./iframe-CQmnxBXP.js";import{n as c}from"./moz-button-C9S-7e-0.js";import{t as l}from"./smartwindow-panel-list-jiq_bPl6.js";import{n as u,t as d}from"./ai-window-shared-CQQM63CP.js";import{t as f}from"./smartwindow-confirmation-card-C05BZ9sU.js";import{t as p}from"./smartwindow-digest-form-BcrURG5O.js";import{t as m}from"./smartwindow-digest-toast-CSp0d5j2.js";import{t as h}from"./smartwindow-prompts-DX1iBEKq.js";var g;function _(){return(_=e((()=>{g=``+new URL(`smartwindow-digest-modal-B583bxZC.css`,import.meta.url).href})))()}var v,y;function b(){return(b=e((()=>{_(),r(),o(),c(),p(),v=`chrome://global/skin/icons/close.svg`,y=class extends s{static properties={digest:{state:!0},mode:{state:!0},isOpen:{state:!0}};constructor(){super(),this.digest=null,this.mode=`default`,this.isOpen=!1}get#e(){return this.shadowRoot.querySelector(`dialog`)}async open({digest:e,mode:t=`default`}){this.isOpen=!1,await this.updateComplete,this.digest=e,this.mode=t,this.isOpen=!0,await this.updateComplete,this.#e.showModal()}close(){this.#e?.close()}#t(){this.#e.open||(this.isOpen=!1)}render(){return a`
      <link
        rel="stylesheet"
        href="${g}"
      />
      <dialog
        data-l10n-id=${this.mode===`edit`?`smartwindow-digest-modal-edit`:`smartwindow-digest-modal-create`}
        data-l10n-attrs="aria-label"
        @close=${this.#t}
        @digest-form:cancel=${this.close}
        @digest-form:save-success=${this.close}
        @digest-form:save-error=${this.close}
      >
        <moz-button
          class="close-button"
          type="icon ghost"
          size="small"
          iconsrc=${v}
          data-l10n-id="smartwindow-digest-modal-close"
          data-l10n-attrs="aria-label"
          @click=${this.close}
        ></moz-button>
        ${this.isOpen?a`<smartwindow-digest-form
              mode=${this.mode}
              .digest=${this.digest}
            ></smartwindow-digest-form>`:t}
      </dialog>
    `}},customElements.define(`smartwindow-digest-modal`,y)})))()}var x;function S(){return(S=e((()=>{x=``+new URL(`smartwindow-confirmation-modal-aG9g_vwZ.css`,import.meta.url).href})))()}var C;function w(){return(w=e((()=>{S(),r(),o(),f(),C=class extends s{static properties={labelL10nId:{type:String,attribute:`label-l10n-id`}};static queries={dialog:`dialog`};async open(){await this.updateComplete,this.dialog.showModal();let e=this.querySelector(`smartwindow-confirmation-card`);await e?.updateComplete,e?.focus()}close(){this.dialog?.close()}render(){return a`
      <link
        rel="stylesheet"
        href="${x}"
      />
      <dialog
        data-l10n-id=${n(this.labelL10nId)}
        data-l10n-attrs="aria-label"
        @smartwindow-confirmation-card:cancel=${this.close}
        @smartwindow-confirmation-card:confirm=${this.close}
      >
        <slot></slot>
      </dialog>
    `}},customElements.define(`smartwindow-confirmation-modal`,C)})))()}var T,E,D;function O(){return(O=e((()=>{r(),o(),w(),f(),m(),{XPCOMUtils:T}=ChromeUtils.importESModule(`resource://gre/modules/XPCOMUtils.sys.mjs`),E=T.declareLazy({DigestActivity:`moz-src:///browser/components/aiwindow/ui/modules/DigestActivity.sys.mjs`,DigestManager:`moz-src:///browser/components/aiwindow/models/memories/digests/DigestManager.sys.mjs`}),D=class extends s{static queries={modal:`smartwindow-confirmation-modal`};#e=null;async open({digest:e}){this.#e=e,await this.updateComplete,await this.modal.open()}close(){this.modal?.close()}#t(e,t){this.dispatchEvent(new CustomEvent(`digest-delete:${e}`,{detail:t,bubbles:!0,composed:!0}))}async#n(){try{let e=await E.DigestManager.disableDigest(this.#e.id);if(!e)throw Error(`Digest not found`);E.DigestActivity.dismiss(e.id),this.#t(`success`,{digest:e})}catch(e){console.error(`Failed to delete digest:`,e),this.#r(),this.#t(`error`,{error:e})}}#r(){let e=this.ownerDocument.createElement(`smartwindow-digest-toast`);Object.assign(e,{type:`error`,mode:`delete`}),this.ownerDocument.body.append(e)}render(){return a`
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
    `}},customElements.define(`smartwindow-digest-delete-modal`,D)})))()}var k,A,j,M;function N(){return(N=e((()=>{r(),o(),c(),l(),b(),O(),{XPCOMUtils:k}=ChromeUtils.importESModule(`resource://gre/modules/XPCOMUtils.sys.mjs`),A=k.declareLazy({DIGEST_HIGHLIGHT_CLEARED:`moz-src:///browser/components/aiwindow/ui/modules/DigestActivity.sys.mjs`,DIGEST_STATUS:`moz-src:///browser/components/aiwindow/models/memories/digests/DigestConstants.sys.mjs`,DigestActivity:`moz-src:///browser/components/aiwindow/ui/modules/DigestActivity.sys.mjs`,DigestManager:`moz-src:///browser/components/aiwindow/models/memories/digests/DigestManager.sys.mjs`}),j=Object.freeze({EDIT:`edit`,DELETE:`delete`,DISMISS:`dismiss`}),M=class extends s{static properties={prompt:{type:Object},highlightExpiresAt:{type:Number},highlighted:{state:!0},menuDigest:{state:!0}};#e=null;constructor(){super(),this.prompt=null,this.highlightExpiresAt=0,this.highlighted=!1,this.menuDigest=null}createRenderRoot(){return this}connectedCallback(){super.connectedCallback(),A.DIGEST_HIGHLIGHT_CLEARED&&(Services.obs.addObserver(this.#t,A.DIGEST_HIGHLIGHT_CLEARED),window.addEventListener(`unload`,()=>this.remove(),{once:!0}))}disconnectedCallback(){super.disconnectedCallback(),A.DIGEST_HIGHLIGHT_CLEARED&&Services.obs.removeObserver(this.#t,A.DIGEST_HIGHLIGHT_CLEARED),this.#r()}#t=(e,t,n)=>{n===this.prompt?.id&&(this.#r(),this.highlighted=!1)};willUpdate(e){e.has(`highlightExpiresAt`)&&this.#n()}#n(){this.#r();let e=this.highlightExpiresAt-Date.now();this.highlighted=e>0,this.highlighted&&(this.#e=setTimeout(()=>{this.highlighted=!1},e))}#r(){clearTimeout(this.#e),this.#e=null}#i(e,t){this.dispatchEvent(new CustomEvent(`SmartWindowPrompt:${e}`,{detail:t,bubbles:!0,composed:!0}))}#a(){this.#r(),this.highlighted=!1;let{id:e,title:t}=this.prompt;A.DigestActivity?.clearHighlight(e),this.#i(`prompt-selected`,{text:t,type:`digest`,id:e})}async#o(e){e.stopPropagation();let t=await A.DigestManager?.getDigestById(this.prompt.id);t&&this.#u(t)?this.#d(`smartwindow-digest-delete-modal`).open({digest:t}):await this.#s()}async#s(){let{id:e}=this.prompt;this.#i(`prompt-dismissed`,{type:`digest`,id:e}),A.DigestActivity?.dismiss(e);try{await A.DigestManager?.disableDigest(e)}catch(e){console.error(`Failed to disable digest:`,e)}}async#c(e){e.preventDefault();let t=A.DigestManager?await A.DigestManager.getDigestById(this.prompt.id):this.prompt;if(!t)return;this.menuDigest=t,await this.updateComplete;let n=this.querySelector(`smartwindow-panel-list`);if(e.inputSource==MouseEvent.MOZ_SOURCE_KEYBOARD){let e=this.querySelector(`.sw-prompt-button`);n.anchor=e,n.show({inputSource:MouseEvent.MOZ_SOURCE_KEYBOARD,target:e})}else n.anchor=null,n.show(e)}#l(e){e.stopPropagation();let t=this.menuDigest;switch(this.querySelector(`smartwindow-panel-list`).hide(),e.detail.id){case j.EDIT:this.#d(`smartwindow-digest-modal`).open({digest:t,mode:`edit`});break;case j.DELETE:this.#d(`smartwindow-digest-delete-modal`).open({digest:t});break;case j.DISMISS:this.#s()}}#u(e){let t=A.DIGEST_STATUS?.ENABLED??`enabled`;return e.status===t}#d(e){let t=this.ownerDocument,n=t.body.querySelector(`:scope > ${e}`);return n||(n=t.createElement(e),t.body.append(n)),n}#f(){if(!this.menuDigest)return null;let e=this.#u(this.menuDigest)?[{id:j.EDIT,l10nId:`smartwindow-digest-prompt-menu-edit`},{id:j.DELETE,l10nId:`smartwindow-digest-prompt-menu-delete`}]:[{id:j.DISMISS,l10nId:`smartwindow-digest-prompt-menu-dismiss`}];return a`<smartwindow-panel-list
      .groups=${[{items:e}]}
      @item-selected=${this.#l}
    ></smartwindow-panel-list>`}#p(e){e.currentTarget.classList.add(`has-interacted`)}render(){if(!this.prompt)return a``;let{title:e}=this.prompt,t=this.#u(this.prompt);return a`
      <span class="sw-prompt">
        <moz-button
          class=${i({"sw-prompt-button":!0,"sw-digest-highlighted":this.highlighted})}
          @click=${this.#a}
          @contextmenu=${this.#c}
          @mouseenter=${this.#p}
          @focusin=${this.#p}
          aria-label=${e}
        >
          ${e}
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
    `}},customElements.define(`smartwindow-digest-prompt`,M)})))()}var P,F,I,L,R;function z(){return(z=e((()=>{u(),r(),h(),N(),window.MozXULElement.insertFTLIfNeeded(`browser/aiWindow.ftl`),window.MozXULElement.insertFTLIfNeeded(`preview/aiWindow.ftl`),P={title:`Domain-specific UI Widgets/AI Window/Smartwindow Digest Prompt`,component:`smartwindow-digest-prompt`},F=({digestStatus:e,highlighted:t})=>a`
  <link
    rel="stylesheet"
    href="${d}"
  />
  <div style="min-height: 300px; padding: 20px;">
    <smartwindow-prompts
      mode="fullpage"
      .prompts=${[{id:`catch-up`,memory_id:`catch-up`,type:`digest`,title:`Morning News`,description:`Top headlines and local news to start the day.`,domains:[`bbcnews.com`,`apnews.com`],schedule:{type:`daily`,hour:9,minute:0},status:e,highlightExpiresAt:t?Date.now()+864e5:0}]}
    ></smartwindow-prompts>
  </div>
`,I=F.bind({}),I.args={digestStatus:`enabled`,highlighted:!1},L=F.bind({}),L.args={digestStatus:`enabled`,highlighted:!0},R=F.bind({}),R.args={digestStatus:`suggested`,highlighted:!1}})))()}z();export{I as Enabled,L as EnabledHighlighted,R as Suggested,P as default};