import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{f as t,i as n,u as r}from"./lit.all-Co4HOUmF.js";import{c as i,o as a}from"./iframe-Dyax11wY.js";import{n as o}from"./moz-button-CmciEcbV.js";import{t as s}from"./smartwindow-prompts-XBZyFwKh.js";var c,l;function u(){return(u=e((()=>{t(),i(),o(),c={},window.IS_STORYBOOK||ChromeUtils.defineESModuleGetters(c,{DIGEST_HIGHLIGHT_CLEARED:`moz-src:///browser/components/aiwindow/ui/modules/DigestActivity.sys.mjs`,DigestActivity:`moz-src:///browser/components/aiwindow/ui/modules/DigestActivity.sys.mjs`,DigestManager:`moz-src:///browser/components/aiwindow/models/memories/digests/DigestManager.sys.mjs`}),l=class extends a{static properties={prompt:{type:Object},highlightExpiresAt:{type:Number},highlighted:{state:!0}};#e=null;constructor(){super(),this.prompt=null,this.highlightExpiresAt=0,this.highlighted=!1}createRenderRoot(){return this}connectedCallback(){super.connectedCallback(),window.IS_STORYBOOK||(Services.obs.addObserver(this.#t,c.DIGEST_HIGHLIGHT_CLEARED),window.addEventListener(`unload`,()=>this.remove(),{once:!0}))}disconnectedCallback(){super.disconnectedCallback(),window.IS_STORYBOOK||Services.obs.removeObserver(this.#t,c.DIGEST_HIGHLIGHT_CLEARED),this.#r()}#t=(e,t,n)=>{n===this.prompt?.id&&(this.#r(),this.highlighted=!1)};willUpdate(e){e.has(`highlightExpiresAt`)&&this.#n()}#n(){this.#r();let e=this.highlightExpiresAt-Date.now();this.highlighted=e>0,this.highlighted&&(this.#e=setTimeout(()=>{this.highlighted=!1},e))}#r(){clearTimeout(this.#e),this.#e=null}#i(e,t){this.dispatchEvent(new CustomEvent(`SmartWindowPrompt:${e}`,{detail:t,bubbles:!0,composed:!0}))}#a(){this.#r(),this.highlighted=!1;let{id:e,title:t}=this.prompt;c.DigestActivity?.clearHighlight(e),this.#i(`prompt-selected`,{text:t,type:`digest`,id:e})}async#o(e){e.stopPropagation();let{id:t}=this.prompt;this.#i(`prompt-dismissed`,{type:`digest`,id:t}),c.DigestActivity?.dismiss(t);try{await c.DigestManager?.disableDigest(t)}catch(e){console.error(`Failed to disable digest:`,e)}}#s(e){e.currentTarget.classList.add(`has-interacted`)}render(){if(!this.prompt)return r``;let{title:e}=this.prompt;return r`
      <span class="sw-prompt">
        <moz-button
          class=${n({"sw-prompt-button":!0,"sw-digest-highlighted":this.highlighted})}
          @click=${this.#a}
          @mouseenter=${this.#s}
          @focusin=${this.#s}
          aria-label=${e}
        >
          ${e}
        </moz-button>
        <button
          class="sw-prompt-dismiss"
          @click=${this.#o}
          data-l10n-id="aiwindow-starter-digest-dismiss"
          data-l10n-args=${JSON.stringify({text:e})}
        >
          <img
            class="sw-prompt-dismiss-icon"
            src="chrome://global/skin/icons/delete.svg"
            alt=""
          />
        </button>
      </span>
    `}},customElements.define(`smartwindow-digest-prompt`,l)})))()}var d,f,p,m,h;function g(){return(g=e((()=>{t(),s(),u(),window.MozXULElement.insertFTLIfNeeded(`browser/aiWindow.ftl`),window.MozXULElement.insertFTLIfNeeded(`preview/aiWindow.ftl`),d={title:`Domain-specific UI Widgets/AI Window/Smartwindow Digest Prompt`,component:`smartwindow-digest-prompt`},f=({prompts:e})=>r`
  <div style="min-height: 300px; padding: 20px;">
    <smartwindow-prompts
      mode="fullpage"
      .prompts=${e}
    ></smartwindow-prompts>
  </div>
`,p=e=>({title:`Morning News`,type:`digest`,id:`catch-up`,highlightExpiresAt:e?Date.now()+864e5:0}),m=f.bind({}),m.args={prompts:[p(!0)]},h=f.bind({}),h.args={prompts:[p(!1)]}})))()}g();export{m as Highlighted,h as NotHighlighted,d as default};