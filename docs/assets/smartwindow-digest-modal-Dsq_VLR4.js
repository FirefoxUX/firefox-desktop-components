import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{_ as t,f as n,u as r}from"./lit.all-Co4HOUmF.js";import{c as i,o as a}from"./iframe-C0r74jHH.js";import{n as o}from"./moz-button-ILKVJUn4.js";import{t as s}from"./smartwindow-digest-form-Ba5L2dZB.js";var c;function l(){return(l=e((()=>{c=``+new URL(`smartwindow-digest-modal-B583bxZC.css`,import.meta.url).href})))()}var u,d;function f(){return(f=e((()=>{l(),n(),i(),o(),s(),u=`chrome://global/skin/icons/close.svg`,d=class extends a{static properties={digest:{state:!0},mode:{state:!0},isOpen:{state:!0}};constructor(){super(),this.digest=null,this.mode=`default`,this.isOpen=!1}get#e(){return this.shadowRoot.querySelector(`dialog`)}async open({digest:e,mode:t=`default`}){this.isOpen=!1,await this.updateComplete,this.digest=e,this.mode=t,this.isOpen=!0,await this.updateComplete,this.#e.showModal()}close(){this.#e?.close()}#t(){this.#e.open||(this.isOpen=!1)}render(){return r`
      <link
        rel="stylesheet"
        href="${c}"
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
          iconsrc=${u}
          data-l10n-id="smartwindow-digest-modal-close"
          data-l10n-attrs="aria-label"
          @click=${this.close}
        ></moz-button>
        ${this.isOpen?r`<smartwindow-digest-form
              mode=${this.mode}
              .digest=${this.digest}
            ></smartwindow-digest-form>`:t}
      </dialog>
    `}},customElements.define(`smartwindow-digest-modal`,d)})))()}export{f as t};