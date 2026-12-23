import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{_ as t,f as n,u as r}from"./lit.all-Co4HOUmF.js";import{c as i,o as a}from"./iframe-Cz6HX5Kd.js";import{n as o}from"./moz-button-DjDrR-OF.js";var s;function c(){return(c=e((()=>{s=``+new URL(`aitab-page-actions-DN7PRl_W.css`,import.meta.url).href})))()}var l,u,d;function f(){return(f=e((()=>{c(),n(),i(),o(),l=`aitab-page-actions:refresh`,u=`aitab-page-actions:delete`,d=class extends a{static properties={refreshing:{type:Boolean,reflect:!0},editable:{type:Boolean}};constructor(){super(),this.refreshing=!1,this.editable=!0}#e(e,t){this.dispatchEvent(new CustomEvent(e,{bubbles:!0,composed:!0,detail:t}))}#t(){this.refreshing||this.#e(l)}#n(){return this.editable?r`
      <moz-button
        class="aitab-action-refresh"
        size="default"
        iconSrc="chrome://global/skin/icons/reload.svg"
        ?disabled=${this.refreshing}
        data-l10n-id=${this.refreshing?`aitab-page-refreshing-sources`:`aitab-page-refresh-sources`}
        @click=${()=>this.#t()}
      ></moz-button>
    `:t}render(){return r`
      <link
        rel="stylesheet"
        href="${s}"
      />
      <div class="aitab-page-actions">
        ${this.#n()}
        <moz-button
          class="aitab-action-delete"
          type="icon"
          size="default"
          iconSrc="chrome://global/skin/icons/delete.svg"
          data-l10n-id="aitab-page-delete"
          @click=${e=>this.#e(u,{byKeyboard:!e.detail})}
        ></moz-button>
      </div>
    `}},customElements.define(`aitab-page-actions`,d)})))()}export{f as t};