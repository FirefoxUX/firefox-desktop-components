import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{_ as t,f as n,u as r}from"./lit.all-Co4HOUmF.js";import{c as i,o as a}from"./iframe-C0r74jHH.js";import{n as o}from"./moz-button-ILKVJUn4.js";import{t as s}from"./smartwindow-panel-list-DTnxOrmu.js";import{t as c}from"./smartwindow-prompts-BoNDEO6r.js";import{t as l}from"./smartwindow-digest-modal-Dsq_VLR4.js";var u,d,f;function p(){return(p=e((()=>{n(),i(),o(),s(),l(),{XPCOMUtils:u}=ChromeUtils.importESModule(`resource://gre/modules/XPCOMUtils.sys.mjs`),d=u.declareLazy({DigestActivity:`moz-src:///browser/components/aiwindow/ui/modules/DigestActivity.sys.mjs`}),f=class extends a{static properties={suggestions:{type:Array},open:{type:Boolean,state:!0}};#e=[];#t=!1;#n=null;#r=null;constructor(){super(),this.suggestions=[],this.open=!1,this.#n=r`<span
      data-l10n-id="smartwindow-digest-create-menu-header"
      @click=${this.#d}
    >
      <a
        href="about:preferences#manageMemories"
        data-l10n-name="memories-link"
        target="_blank"
      ></a>
    </span>`,this.#r=r`<span
      role="note"
      data-l10n-id="smartwindow-digest-create-menu-coming-soon"
    ></span>`}createRenderRoot(){return this}connectedCallback(){super.connectedCallback(),d.DigestActivity&&(Services.obs.addObserver(this.#i,d.DigestActivity.DIGEST_ENABLED),window.addEventListener(`unload`,()=>this.remove(),{once:!0}))}disconnectedCallback(){super.disconnectedCallback(),d.DigestActivity&&Services.obs.removeObserver(this.#i,d.DigestActivity.DIGEST_ENABLED)}#i=()=>{this.#s()};willUpdate(e){e.has(`suggestions`)&&(this.hidden=!this.suggestions.length,this.hidden&&(this.open=!1),this.#e=[{items:this.suggestions.map(({id:e,title:t})=>({id:e,label:t}))}])}updated(){this.#o&&(this.#o.anchor=this.#a)}get#a(){return this.querySelector(`.sw-digest-create-menu-trigger`)}get#o(){return this.querySelector(`smartwindow-panel-list`)}async#s(){if(d.DigestActivity)try{this.suggestions=await d.DigestActivity.getCreateMenuSuggestions(),await this.updateComplete}catch(e){console.error(`Failed to load digest suggestions:`,e)}}#c(){this.#t=this.open}async#l(e){let t=this.open||this.#t;this.#t=!1,t?this.#o.hide():(await this.#s(),this.suggestions.length&&this.#o.show(e))}#u(e){e.stopPropagation(),this.#o.hide();let t=this.suggestions.find(({id:t})=>t===e.detail.id);t&&this.#f(t)}#d=e=>{e.target.closest(`a`)&&(e.preventDefault(),this.#o.hide(),window.browsingContext?.topChromeWindow?.openPreferences(`manageMemories`))};#f(e){let t=this.ownerDocument,n=t.body.querySelector(`:scope > smartwindow-digest-modal`);n||(n=t.createElement(`smartwindow-digest-modal`),t.body.append(n)),n.open({digest:e})}render(){return this.suggestions.length?r`
      <moz-button
        class="sw-prompt-button sw-digest-create-menu-trigger"
        iconsrc=${this.open?`chrome://global/skin/icons/arrow-up.svg`:`chrome://global/skin/icons/arrow-down.svg`}
        iconposition="end"
        aria-haspopup="menu"
        data-l10n-id="smartwindow-digest-create-menu-trigger"
        @mousedown=${this.#c}
        @click=${this.#l}
      ></moz-button>
      <smartwindow-panel-list
        .groups=${this.#e}
        .headerTemplate=${this.#n}
        .footerTemplate=${this.#r}
        @item-selected=${this.#u}
        @shown=${()=>this.open=!0}
        @hidden=${()=>this.open=!1}
      ></smartwindow-panel-list>
    `:t}},customElements.define(`smartwindow-digest-create-menu`,f)})))()}var m,h,g,_;function v(){return(v=e((()=>{n(),c(),p(),window.MozXULElement.insertFTLIfNeeded(`browser/aiWindow.ftl`),window.MozXULElement.insertFTLIfNeeded(`preview/aiWindow.ftl`),m={title:`Domain-specific UI Widgets/AI Window/Smartwindow Digest Create Menu`,component:`smartwindow-digest-create-menu`},h=({prompts:e})=>r`
  <div style="min-height: 300px; padding: 20px;">
    <smartwindow-prompts
      mode="fullpage"
      .prompts=${e}
    ></smartwindow-prompts>
  </div>
`,g=(e,t)=>({id:e,title:t,description:`Updates on ${t}`,domains:[],schedule:{type:`daily`,hour:9,minute:0}}),_=h.bind({}),_.args={prompts:[{type:`digest-create`,suggestions:[g(`news`,`Top news stories`),g(`nutrition`,`Nutrition research and food news`),g(`zero-waste`,`Zero-waste cooking`)]}]}})))()}v();export{_ as Default,m as default};