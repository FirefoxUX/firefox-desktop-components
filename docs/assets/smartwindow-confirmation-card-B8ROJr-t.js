import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{f as t,u as n}from"./lit.all-Co4HOUmF.js";import{c as r,o as i}from"./iframe-DMxRmRGO.js";import{n as a}from"./moz-button-D2X2WjI4.js";import{i as o}from"./moz-button-group-BQLXweIX.js";var s;function c(){return(c=e((()=>{s=``+new URL(`smartwindow-confirmation-card-fEEI487t.css`,import.meta.url).href})))()}var l;function u(){return(u=e((()=>{c(),t(),r(),a(),o(),l=class extends i{static properties={headingL10nId:{type:String,attribute:`heading-l10n-id`},messageL10nId:{type:String,attribute:`message-l10n-id`},confirmL10nId:{type:String,attribute:`confirm-l10n-id`},cancelL10nId:{type:String,attribute:`cancel-l10n-id`}};static queries={cancelButton:`.cancel-button`};constructor(){super(),this.headingL10nId=``,this.messageL10nId=``,this.confirmL10nId=``,this.cancelL10nId=`smartwindow-confirmation-cancel`}focus(){this.cancelButton.focus()}#e(e){this.dispatchEvent(new CustomEvent(`smartwindow-confirmation-card:${e}`,{bubbles:!0,composed:!0}))}render(){return n`
      <link
        rel="stylesheet"
        href="${s}"
      />
      <h2 data-l10n-id=${this.headingL10nId}></h2>
      <p data-l10n-id=${this.messageL10nId}></p>
      <moz-button-group>
        <moz-button
          class="cancel-button"
          type="ghost"
          data-l10n-id=${this.cancelL10nId}
          @click=${()=>this.#e(`cancel`)}
        ></moz-button>
        <moz-button
          class="confirm-button"
          type="primary"
          data-l10n-id=${this.confirmL10nId}
          @click=${()=>this.#e(`confirm`)}
        ></moz-button>
      </moz-button-group>
    `}},customElements.define(`smartwindow-confirmation-card`,l)})))()}export{u as t};