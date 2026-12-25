import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{_ as t,f as n,u as r}from"./lit.all-Co4HOUmF.js";import{c as i,o as a}from"./iframe-DXzlk2XF.js";import{t as o}from"./ai-action-result-Dmy2zf1i.js";var s;function c(){return(c=e((()=>{s=``+new URL(`ai-research-card-CETgaf4B.css`,import.meta.url).href})))()}var l,u,d;function f(){return(f=e((()=>{c(),n(),i(),o(),l=Object.freeze({STARTED:`started`}),u=`about:smartwindowtasks`,d=class extends a{static properties={step:{type:String},tabs:{type:Array}};constructor(){super(),this.step=l.STARTED,this.tabs=[]}#e(e){let t=e.target.closest(`a`);t&&(e.preventDefault(),this.dispatchEvent(new CustomEvent(`AIChatContent:OpenLink`,{bubbles:!0,composed:!0,detail:{url:t.href,shiftKey:e.shiftKey,metaKey:e.metaKey,ctrlKey:e.ctrlKey,altKey:e.altKey,button:e.button}})))}#t(){let e=this.tabs.length?[{labelL10nId:`smartwindow-research-card-tabs-log`,labelL10nArgs:{count:this.tabs.length},items:this.tabs.map(({url:e,title:t})=>({url:e,label:t||e}))}]:[];return r`
      <ai-action-result
        labelL10nId="smartwindow-research-card-started-log"
        .rows=${e}
      ></ai-action-result>
      <p
        class="tasks-note"
        data-l10n-id="smartwindow-research-card-tasks-note"
        @click=${this.#e}
      >
        <a data-l10n-name="tasks" href=${u}></a>
      </p>
    `}render(){return r`
      <link
        rel="stylesheet"
        href="${s}"
      />
      ${this.step===l.STARTED?this.#t():t}
    `}},customElements.define(`ai-research-card`,d)})))()}export{f as n,l as t};