import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{f as t,u as n}from"./lit.all-Co4HOUmF.js";import{c as r,o as i}from"./iframe-BW1jc-uD.js";import{n as a}from"./moz-button-CJVwMLXz.js";import{n as o,t as s}from"./ai-window-shared-C51MRnEr.js";import{i as c}from"./moz-button-group-DG3GKPC5.js";var l;function u(){return(u=e((()=>{l=``+new URL(`smartwindow-confirmation-card-fEEI487t.css`,import.meta.url).href})))()}var d;function f(){return(f=e((()=>{u(),t(),r(),a(),c(),d=class extends i{static properties={headingL10nId:{type:String,attribute:`heading-l10n-id`},messageL10nId:{type:String,attribute:`message-l10n-id`},confirmL10nId:{type:String,attribute:`confirm-l10n-id`},cancelL10nId:{type:String,attribute:`cancel-l10n-id`}};static queries={cancelButton:`.cancel-button`};constructor(){super(),this.headingL10nId=``,this.messageL10nId=``,this.confirmL10nId=``,this.cancelL10nId=`smartwindow-confirmation-cancel`}focus(){this.cancelButton.focus()}#e(e){this.dispatchEvent(new CustomEvent(`smartwindow-confirmation-card:${e}`,{bubbles:!0,composed:!0}))}render(){return n`
      <link
        rel="stylesheet"
        href="${l}"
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
    `}},customElements.define(`smartwindow-confirmation-card`,d)})))()}var p,m,h;function g(){return(g=e((()=>{o(),t(),f(),window.MozXULElement.insertFTLIfNeeded(`preview/aiWindow.ftl`),p={title:`Domain-specific UI Widgets/AI Window/Smartwindow Confirmation Card`,component:`smartwindow-confirmation-card`},m=({headingL10nId:e,messageL10nId:t,confirmL10nId:r})=>n`
  <link
    rel="stylesheet"
    href="${s}"
  />
  <smartwindow-confirmation-card
    heading-l10n-id=${e}
    message-l10n-id=${t}
    confirm-l10n-id=${r}
  ></smartwindow-confirmation-card>
`,h=m.bind({}),h.args={headingL10nId:`smartwindow-digest-delete-heading`,messageL10nId:`smartwindow-digest-delete-message`,confirmL10nId:`smartwindow-digest-delete-confirm`}})))()}g();export{h as DeleteDigest,p as default};