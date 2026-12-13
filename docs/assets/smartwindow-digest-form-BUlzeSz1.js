import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{_ as t,f as n,h as r,u as i}from"./lit.all-Co4HOUmF.js";import{c as a,o}from"./iframe-DMxRmRGO.js";import{t as s}from"./moz-input-url-DgGE4-z5.js";import{t as c}from"./moz-textarea-BVS3Ju3c.js";import{t as l}from"./moz-select-BB4RZlIj.js";import{n as u}from"./moz-button-D2X2WjI4.js";import{t as d}from"./smartwindow-chip-IqC87oxH.js";import{i as f}from"./moz-button-group-BQLXweIX.js";import{t as p}from"./smartwindow-digest-toast-CC6BTzzv.js";var m;function h(){return(h=e((()=>{m=``+new URL(`smartwindow-digest-form-BzPjJ1Ge.css`,import.meta.url).href})))()}var g,_,v,y,b,x,S,C,w,T,E,D,O;function k(){return(k=e((()=>{h(),n(),a(),c(),s(),l(),u(),f(),d(),p(),{DIGEST_LENGTH:g={STANDARD:`standard`,SHORT:`short`},DIGEST_SCHEDULE_TYPE:_={DAILY:`daily`,WEEKLY:`weekly`,ON_DEMAND:`on-demand`}}=ChromeUtils.importESModule(`moz-src:///browser/components/aiwindow/models/memories/digests/DigestConstants.sys.mjs`),{XPCOMUtils:v}=ChromeUtils.importESModule(`resource://gre/modules/XPCOMUtils.sys.mjs`),y=v.declareLazy({DigestActivity:`moz-src:///browser/components/aiwindow/ui/modules/DigestActivity.sys.mjs`,DigestManager:`moz-src:///browser/components/aiwindow/models/memories/digests/DigestManager.sys.mjs`,PlacesUtils:`resource://gre/modules/PlacesUtils.sys.mjs`,UrlUtils:`resource://gre/modules/UrlUtils.sys.mjs`}),b=Object.freeze({DEFAULT:`default`,EDIT:`edit`}),x=Object.freeze({[_.DAILY]:`smartwindow-digest-form-frequency-daily`,[_.WEEKLY]:`smartwindow-digest-form-frequency-weekly`,[_.ON_DEMAND]:`smartwindow-digest-form-frequency-on-demand`}),S=Object.freeze({[g.STANDARD]:`smartwindow-digest-form-length-standard`,[g.SHORT]:`smartwindow-digest-form-length-short`}),C=9,w=`chrome://global/skin/icons/info.svg`,T=new((globalThis.Services?.intl)??Intl).DateTimeFormat(void 0,{timeStyle:`short`}),E=Array.from({length:24},(e,t)=>{let n=new Date;return n.setHours(t,0,0,0),{value:String(t),label:T.format(n)}}),D=Array.from({length:7},(e,t)=>({value:String(t),label:new Date(2026,0,4+t).toLocaleDateString(void 0,{weekday:`long`})})),O=class extends o{static properties={mode:{type:String,reflect:!0},digest:{type:Object},description:{state:!0},domains:{state:!0},pendingUrl:{state:!0},frequency:{state:!0},weekday:{state:!0},hour:{state:!0},length:{state:!0},fieldErrors:{state:!0},saving:{state:!0}};constructor(){super(),this.mode=b.DEFAULT,this.digest=null,this.#e()}#e(){let e=this.digest??{};this.description=this.#a?e.description??``:``,this.domains=[...e.domains??[]],this.pendingUrl=``;let t=this.#a?e.schedule:{};this.frequency=t.type??_.DAILY,this.weekday=t.weekday??new Date().getDay(),this.hour=t.hour??C,this.length=e.length??g.STANDARD,this.fieldErrors={description:null,sources:null},this.saving=!1}willUpdate(e){(e.has(`digest`)||e.has(`mode`))&&this.#e(),e.has(`domains`)&&this.#r()}#t=new Map;#n(e){return this.#t.get(e)??`https://${e}/`}async#r(){if(y.PlacesUtils){for(let e of this.domains)if(!this.#t.has(e)){this.#t.set(e,`https://${e}/`);try{let[t,n]=await Promise.all([e,`www.${e}`].map(e=>y.PlacesUtils.favicons.getFaviconForPage(Services.io.newURI(`https://${e}/`))));!t&&n&&(this.#t.set(e,`https://www.${e}/`),this.requestUpdate())}catch(e){console.error(`Failed to look up a source's favicon:`,e)}}}}#i(e){e.target.closest(`a`)&&(e.preventDefault(),this.shadowRoot.querySelector(`.memory-tooltip`)?.hidePopover(),window.browsingContext?.topChromeWindow?.openPreferences(`manageMemories`))}get#a(){return this.mode===b.EDIT}#o(e,t){this.dispatchEvent(new CustomEvent(e,{detail:t,bubbles:!0,composed:!0}))}#s(e,t){this.fieldErrors[e]!==t&&(this.fieldErrors={...this.fieldErrors,[e]:t})}#c(e){this.description=e.target.value,this.#s(`description`,null)}#l(e){let t=e.trim();if(!t)return``;let n=t.includes(`://`)?t:`https://${t}`;try{let{protocol:e,host:t}=new URL(n);if((e===`http:`||e===`https:`)&&this.#u(t))return new URL(n).href}catch{}return``}#u(e){return y.UrlUtils?y.UrlUtils.looksLikeOrigin(e,{noIp:!0,noPort:!0})===y.UrlUtils.LOOKS_LIKE_ORIGIN.OTHER:!!e}#d(){if(!this.pendingUrl.trim())return!0;let e=this.#l(this.pendingUrl);if(!e)return this.#s(`sources`,`smartwindow-digest-form-error-url`),!1;let t=new URL(e).hostname.replace(/^www\./,``);return this.domains.includes(t)||(this.domains=[...this.domains,t]),this.pendingUrl=``,this.#s(`sources`,null),!0}#f(e){this.pendingUrl=e.target.value,this.#s(`sources`,null)}#p(e){e.key===`Enter`&&(e.preventDefault(),this.#d())}#m(e){this.domains=this.domains.filter(t=>t!==e),this.shadowRoot.querySelector(`.sources-input`)?.focus()}#h(e){this.frequency=e.target.value}#g(e){this.weekday=Number(e.target.value)}#_(e){this.hour=Number(e.target.value)}#v(e){this.length=e.target.value}#y(){switch(this.frequency){case _.ON_DEMAND:return{type:_.ON_DEMAND};case _.WEEKLY:return{type:_.WEEKLY,weekday:this.weekday,hour:this.hour,minute:0};default:return{type:_.DAILY,hour:this.hour,minute:0}}}#b(){let e=this.#d();return this.description.trim()?e?null:`.sources-input`:(this.#s(`description`,`smartwindow-digest-form-error-description`),`.description-input`)}async#x(e){let t=y.DigestManager;return this.#a?t.editDigest(this.digest.id,e):(await t.editDigest(this.digest.id,e),t.enableDigest(this.digest.id))}#S(){this.shadowRoot.querySelector(`form`).requestSubmit()}async#C(e){if(e.preventDefault(),this.saving)return;let t=this.#b();if(t){await this.updateComplete,this.shadowRoot.querySelector(t)?.focus();return}let n={title:this.digest?.title,description:this.description.trim(),domains:this.domains,schedule:this.#y(),length:this.length};this.saving=!0;try{let e=await this.#x(n);if(!e)throw Error(`Digest not found`);this.#a?this.#T():(y.DigestActivity.markEnabled(e.id),this.#w({type:`success`,digest:e})),this.#o(`digest-form:save-success`,{digest:e,mode:this.mode,length:this.length})}catch(e){console.error(`Failed to save digest:`,e),this.#w({type:`error`,mode:this.mode}),this.#o(`digest-form:save-error`,{error:e,mode:this.mode})}finally{this.saving=!1}}#w(e){let t=this.ownerDocument.createElement(`smartwindow-digest-toast`);Object.assign(t,e),this.ownerDocument.body.append(t)}#T(){let e=window.browsingContext?.topChromeWindow;e?.ConfirmationHint.show(e.document.getElementById(`navigator-toolbox`),`confirmation-hint-digest-updated`,{position:`bottomcenter topcenter`})}#E(){this.#o(`digest-form:cancel`,{})}#D(e){return e?i`<div class="error-message" data-l10n-id=${e}></div>`:t}#O(e,n,r,a){return i`<moz-select
      data-l10n-id=${e}
      data-l10n-attrs="label"
      .value=${String(n)}
      @change=${r}
    >
      ${a.map(({value:e,l10nId:n,label:r})=>i`<moz-option
            value=${e}
            data-l10n-id=${n??t}
            label=${r??t}
          ></moz-option>`)}
    </moz-select>`}render(){return i`
      <link
        rel="stylesheet"
        href="${m}"
      />
      <form aria-labelledby="heading" novalidate @submit=${this.#C}>
        <header>
          <h2
            id="heading"
            data-l10n-id=${this.#a?`smartwindow-digest-form-edit-heading`:`smartwindow-digest-form-create-heading`}
          ></h2>
          <p
            data-l10n-id=${this.#a?`smartwindow-digest-form-edit-subheading`:`smartwindow-digest-form-create-subheading`}
          ></p>
        </header>

        <div class="field field-topic">
          <span
            class="field-label"
            data-l10n-id="smartwindow-digest-form-topic-label"
          ></span>
          <div class="field-input field-readonly">
            <span>${this.digest?.title}</span>
            <moz-button
              class="memory-tooltip-trigger"
              type="icon ghost"
              size="small"
              iconsrc=${w}
              popovertarget="memory-tooltip"
              data-l10n-id="smartwindow-digest-form-memory-tooltip-trigger"
              data-l10n-attrs="aria-label"
            ></moz-button>
          </div>
          <div
            id="memory-tooltip"
            class="memory-tooltip"
            popover
            @click=${this.#i}
          >
            <p data-l10n-id="smartwindow-digest-form-memory-tooltip">
              <a
                href="about:preferences#manageMemories"
                data-l10n-name="memories-link"
              ></a>
            </p>
          </div>
        </div>

        <div
          class="field field-description ${this.fieldErrors.description?`field-error`:``}"
        >
          <moz-textarea
            class="description-input"
            data-l10n-id="smartwindow-digest-form-description"
            data-l10n-attrs="label,placeholder"
            required
            ?invalid=${!!this.fieldErrors.description}
            .value=${r(this.description)}
            @input=${this.#c}
          ></moz-textarea>
          ${this.#D(this.fieldErrors.description)}
        </div>

        <div
          class="field field-sources ${this.fieldErrors.sources?`field-error`:``}"
        >
          <moz-input-url
            class="sources-input"
            data-l10n-id="smartwindow-digest-form-sources"
            data-l10n-attrs="label,placeholder"
            ?invalid=${!!this.fieldErrors.sources}
            .value=${r(this.pendingUrl)}
            @input=${this.#f}
            @keydown=${this.#p}
          ></moz-input-url>
          ${this.#D(this.fieldErrors.sources)}
          ${this.domains.length?i`<div class="chips">
                ${this.domains.map(e=>i`<smartwindow-chip
                      type="source"
                      removable
                      label=${e}
                      .iconSrc=${`page-icon:${this.#n(e)}`}
                      @smartwindow-chip:remove=${()=>this.#m(e)}
                    ></smartwindow-chip>`)}
              </div>`:t}
        </div>

        <div class="field-row">
          ${this.#O(`smartwindow-digest-form-frequency`,this.frequency,this.#h,Object.values(_).map(e=>({value:e,l10nId:x[e]})))}
          ${this.frequency===_.WEEKLY?this.#O(`smartwindow-digest-form-day`,this.weekday,this.#g,D):t}
        </div>
        ${this.frequency===_.ON_DEMAND?t:this.#O(`smartwindow-digest-form-time`,this.hour,this.#_,E)}
        ${this.#O(`smartwindow-digest-form-length`,this.length,this.#v,Object.values(g).map(e=>({value:e,l10nId:S[e]})))}

        <p
          class="required-note"
          data-l10n-id="smartwindow-digest-form-required-note"
        ></p>

        <moz-button-group>
          <moz-button
            data-l10n-id="smartwindow-digest-form-cancel"
            @click=${this.#E}
          ></moz-button>
          <moz-button
            class="submit-button"
            type="primary"
            data-l10n-id=${this.#a?`smartwindow-digest-form-save`:`smartwindow-digest-form-create`}
            ?disabled=${this.saving}
            @click=${this.#S}
          ></moz-button>
        </moz-button-group>
      </form>
    `}},customElements.define(`smartwindow-digest-form`,O)})))()}export{k as t};