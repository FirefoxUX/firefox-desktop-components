import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{_ as t,f as n,u as r,y as i}from"./lit.all-Co4HOUmF.js";import{c as a,o}from"./iframe-DMxRmRGO.js";import{a as s}from"./SmartFormFillConstants-BwXnXPUL.js";var c;function l(){return(l=e((()=>{c=``+new URL(`ai-sff-tab-selector-DFU_s3xJ.css`,import.meta.url).href})))()}var u;function d(){return(d=e((()=>{l(),a(),n(),s(),u=class extends o{static properties={suggestedTabs:{type:Array},otherTabs:{type:Array},savedAddresses:{type:Array},selectedAddressGuid:{type:String}};constructor(){super(),this.suggestedTabs=[],this.otherTabs=[],this.savedAddresses=[],this.selectedAddressGuid=null}get#e(){return[...this.suggestedTabs,...this.otherTabs].filter(e=>e.pressed).map(e=>e.id)}#t(e,t,n){return e.map(e=>e.id===t?{...e,pressed:n}:e)}#n(e,t){let{pressed:n}=e.currentTarget;this.suggestedTabs=this.#t(this.suggestedTabs,t,n),this.otherTabs=this.#t(this.otherTabs,t,n)}#r(e){return e<=5&&(e>0||!!this.selectedAddressGuid)}#i(){let e=this.#e;this.#r(e.length)&&this.dispatchEvent(new CustomEvent(`tabs-selected`,{bubbles:!0,composed:!0,detail:{selectedTabIds:e,selectedAddressGuid:this.selectedAddressGuid}}))}#a(){this.dispatchEvent(new CustomEvent(`cancel`,{bubbles:!0,composed:!0}))}#o(e,t,n){return r`
      <moz-box-group type="list" class=${t}>
        <moz-box-item slot="header">
          <h2 class="tab-selector-list-heading" data-l10n-id=${e}></h2>
        </moz-box-item>
        ${n}
      </moz-box-group>
    `}#s(){let e=new Intl.ListFormat(void 0,{type:`unit`,style:`short`});return this.#o(`ai-smart-form-fill-saved-addresses-heading`,`tab-selector-tabs-scrollable ai-smart-form-fill-saved-addresses`,i(this.savedAddresses,e=>e.guid,t=>r`
          <moz-box-item
            .label=${t.label}
            .description=${t.description}
            .iconSrc=${t.favicon}
          >
            <moz-toggle
              slot="actions"
              data-l10n-id="ai-smart-form-fill-address-select-toggle"
              data-l10n-args=${JSON.stringify({address:e.format([t.label,t.description].filter(Boolean))})}
              .pressed=${this.selectedAddressGuid===t.guid}
              @toggle=${e=>{this.selectedAddressGuid=e.currentTarget.pressed?t.guid:null}}
            ></moz-toggle>
          </moz-box-item>
        `))}#c(e,t,n,a=!1){return this.#o(e,a?`tab-selector-tabs-scrollable ai-smart-form-fill-other-tabs`:`ai-smart-form-fill-suggested-tabs`,i(t,e=>e.id,e=>r`
          <moz-box-item
            class="tab-selector-tab-item"
            .label=${e.title||e.url}
            .description=${e.url}
            .iconSrc=${e.favicon}
          >
            <moz-toggle
              slot="actions"
              data-l10n-id="ai-smart-form-fill-tab-select-toggle"
              data-l10n-args=${JSON.stringify({tabTitle:e.title})}
              .pressed=${e.pressed}
              .disabled=${n>=5&&!e.pressed}
              @toggle=${t=>this.#n(t,e.id)}
            ></moz-toggle>
          </moz-box-item>
        `))}render(){let e=this.#e.length;return r`
      <link
        rel="stylesheet"
        href="${c}"
      />

      <div class="tab-selector-dialog">
        <h1
          class="tab-selector-title"
          data-l10n-id="ai-smart-form-fill-edit-sources-title"
        ></h1>

        ${this.savedAddresses.length?this.#s():t}
        ${this.suggestedTabs?.length?this.#c(`ai-smart-form-fill-suggested-tabs-heading`,this.suggestedTabs,e):t}
        ${this.otherTabs?.length?this.#c(`ai-smart-form-fill-other-tabs-heading`,this.otherTabs,e,!0):t}

        <moz-button-group class="tab-selector-actions">
          <moz-button
            data-l10n-id="ai-smart-form-fill-cancel-tab-select-button"
            size="large"
            @click=${this.#a}
          ></moz-button>
          <moz-button
            data-l10n-id="ai-smart-form-fill-accept-tab-select-button"
            type="primary"
            size="large"
            .disabled=${!this.#r(e)}
            @click=${this.#i}
          ></moz-button>
        </moz-button-group>
      </div>
    `}},customElements.define(`ai-sff-tab-selector`,u)})))()}var f,p,m,h;function g(){return(g=e((()=>{n(),d(),f=`chrome://global/skin/icons/defaultFavicon.svg`,p={title:`Domain-specific UI Widgets/AI Window/Smart Form Fill Tab Selector`,component:`ai-sff-tab-selector`,argTypes:{suggestedTabs:{control:`object`},otherTabs:{control:`object`}},parameters:{status:`in-development`,actions:{handles:[`toggle`]},fluent:`
ai-smart-form-fill-edit-sources-title = Edit sources
ai-smart-form-fill-suggested-tabs-heading = Suggested tabs
ai-smart-form-fill-other-tabs-heading = Other tabs
ai-smart-form-fill-tab-select-toggle =
    .aria-label = Toggle tab selection for { $tabTitle }
ai-smart-form-fill-cancel-tab-select-button =
    .label = Cancel
ai-smart-form-fill-accept-tab-select-button =
    .label = Done
    `}},m=({suggestedTabs:e,otherTabs:t})=>r`
  <ai-sff-tab-selector
    .suggestedTabs=${e}
    .otherTabs=${t}
  ></ai-sff-tab-selector>
`,h=m.bind({}),h.args={suggestedTabs:[{id:`linkedin`,title:`Firstname Lastname - LinkedIn`,url:`linkedin.com/in/firstnamelastname`,favicon:f,pressed:!0},{id:`resume`,title:`My Resume - Firstname Lastname`,url:`PDF document`,favicon:f,pressed:!0}],otherTabs:[{id:`airbnb`,title:`Cabins in Colorado - Airbnb`,url:`airbnb.com/colorado-cabins`,favicon:f,pressed:!1},{id:`gmail`,title:`Inbox - name@gmail.com`,url:`mail.google.com/inbox`,favicon:f,pressed:!1},{id:`mozilla`,title:`Mozilla`,url:`mozilla.org`,favicon:f,pressed:!1},{id:`github`,title:`GitHub`,url:`github.com`,favicon:f,pressed:!1},{id:`wikipedia`,title:`Wikipedia`,url:`wikipedia.org`,favicon:f,pressed:!1},{id:`reddit`,title:`Reddit`,url:`reddit.com`,favicon:f,pressed:!1},{id:`youtube`,title:`YouTube`,url:`youtube.com`,favicon:f,pressed:!1},{id:`mdn`,title:`MDN Web Docs`,url:`developer.mozilla.org`,favicon:f,pressed:!1}]}})))()}g();export{h as Default,p as default};