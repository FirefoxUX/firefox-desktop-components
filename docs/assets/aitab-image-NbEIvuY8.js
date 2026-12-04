import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{_ as t,f as n,u as r}from"./lit.all-Co4HOUmF.js";import{c as i,o as a}from"./iframe-BIz1VoBn.js";var o;function s(){return(s=e((()=>{o=``+new URL(`aitab-image-C6fzIzlK.css`,import.meta.url).href})))()}var c;function l(){return(l=e((()=>{s(),n(),i(),c=class extends a{#e=this.attachInternals();static properties={src:{type:String},alt:{type:String},failed:{type:Boolean,state:!0}};constructor(){super(),this.src=``,this.alt=``,this.failed=!1}willUpdate(e){e.has(`src`)&&(this.failed=!1),this.failed?this.#e.states.add(`failed`):this.#e.states.delete(`failed`)}#t(){this.failed=!0,this.dispatchEvent(new Event(`error`))}render(){return!this.src||this.failed?t:r`
      <link
        rel="stylesheet"
        href="${o}"
      />
      <div class="aitab-image">
        <img
          class="aitab-image-img"
          src=${this.src}
          alt=${this.alt??``}
          @error=${this.#t}
        />
      </div>
    `}},customElements.define(`aitab-image`,c)})))()}export{l as t};