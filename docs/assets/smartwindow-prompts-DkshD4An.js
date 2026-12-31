import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{_ as t,c as n,d as r,f as i,i as a,u as o}from"./lit.all-Co4HOUmF.js";import{c as s,o as c}from"./iframe-D1tHGasl.js";import{n as l}from"./moz-button-4TnmtU4t.js";var u;function d(){return(d=e((()=>{u=``+new URL(`smartwindow-prompts-DR2B-mGY.css`,import.meta.url).href})))()}var f;function p(){return(p=e((()=>{f=``+new URL(`smartwindow-digest-prompt-ZHMcYp6R.css`,import.meta.url).href})))()}var m;function h(){return(h=e((()=>{m=``+new URL(`smartwindow-digest-create-menu-DM0vluXL.css`,import.meta.url).href})))()}function g(e,t){if(!t?.length)return null;let n=t.length>_,r=n?2:t.length,i=e.createElement(`span`);i.className=`sw-prompt-favicons`,i.ariaHidden=`true`;for(let{iconSrc:n}of t.slice(0,r)){let t=e.createElement(`img`);t.className=`sw-prompt-favicon`,t.alt=``,t.addEventListener(`error`,()=>{t.src=`chrome://global/skin/icons/defaultFavicon.svg`},{once:!0}),t.src=n,i.append(t)}if(n){let n=e.createElement(`span`);n.className=`sw-prompt-favicon-overflow`,n.textContent=`+${t.length-r}`,i.append(n)}return i}var _;function v(){return(v=e((()=>{_=3})))()}function y(e){let{webSearchQueries:t=[],followUpSuggestions:n=[]}=e;return t.length?[]:n.slice(0,x)}function b(e){return e&&`${e.type}:${e.id??e.text}`}var x,S;function C(){return(C=e((()=>{d(),p(),h(),i(),s(),l(),v(),x=2,S=class extends c{static properties={prompts:{type:Array},mode:{type:String,reflect:!0},canScrollStart:{state:!0},canScrollEnd:{state:!0}};#e=null;#t=null;constructor(){super(),this.prompts=[],this.mode=`fullpage`,this.canScrollStart=!1,this.canScrollEnd=!1}disconnectedCallback(){super.disconnectedCallback(),this.#e?.disconnect(),this.#e=null,this.#t=null}updated(e){let t=this.#n;t&&t!==this.#t&&(this.#e?.disconnect(),this.#e??=new ResizeObserver(()=>this.#r()),this.#e.observe(t),this.#t=t),t&&e.has(`prompts`)&&b(e.get(`prompts`)?.[0])!==b(this.prompts[0])&&t.scrollTo({left:0,behavior:`instant`}),(e.has(`prompts`)||e.has(`mode`))&&this.#r()}get#n(){return this.renderRoot.querySelector(`.sw-prompts-container`)}#r(){let e=this.#n;if(this.mode!==`fullpage`||!e){this.canScrollStart=!1,this.canScrollEnd=!1;return}let t=e.scrollWidth-e.clientWidth;if(t<=1){this.canScrollStart=!1,this.canScrollEnd=!1;return}let n=Math.abs(e.scrollLeft);this.canScrollStart=n>1,this.canScrollEnd=n<t-1}#i(e){let t=this.#n;if(!t)return;let n=Array.from(t.children);if(!n.length)return;let r=this.matches(`:dir(rtl)`),i=t.getBoundingClientRect(),a=r?i.right:i.left,o=e=>r?e.right<=a+1:e.left>=a-1,s=n.findIndex(e=>o(e.getBoundingClientRect()));n[Math.min(Math.max((s===-1?0:s)+(e?1:-1),0),n.length-1)].scrollIntoView({inline:`start`,block:`nearest`})}#a(e,t){let{text:n,type:r}=e,i={text:n,type:r};r===`resume`?i={text:n,type:r,memory:e.memory,content:e.content}:r===`action`&&(i={text:n,type:r,run:()=>e.run(t)});let a=new CustomEvent(`SmartWindowPrompt:prompt-selected`,{detail:i,bubbles:!0,composed:!0});this.dispatchEvent(a)}#o(e){e.currentTarget.classList.add(`has-interacted`)}#s(){return o`
      <span class="sw-prompt-skeleton" aria-hidden="true">
        <span class="sw-prompt-skeleton-text"></span>
      </span>
    `}#c(){return this.mode===`fullpage`?o`
      ${this.canScrollStart?o`
            <moz-button
              class="sw-prompts-scroll-button sw-prompts-scroll-start"
              type="ghost icon"
              iconsrc="chrome://global/skin/icons/arrow-left.svg"
              data-l10n-id="aiwindow-starter-scroll-start"
              data-l10n-attrs="tooltiptext,aria-label"
              @click=${()=>this.#i(!1)}
            ></moz-button>
          `:t}
      ${this.canScrollEnd?o`
            <moz-button
              class="sw-prompts-scroll-button sw-prompts-scroll-end"
              type="ghost icon"
              iconsrc="chrome://global/skin/icons/arrow-right.svg"
              data-l10n-id="aiwindow-starter-scroll-end"
              data-l10n-attrs="tooltiptext,aria-label"
              @click=${()=>this.#i(!0)}
            ></moz-button>
          `:t}
    `:t}#l(e){return o`
      <moz-button
        aria-label=${e.text}
        .ariaHasPopup=${e.popup??null}
        class="sw-prompt-button"
        @click=${t=>this.#a(e,t)}
        @focusin=${this.#o}
        iconsrc=${r(e.iconSrc)}
        @mouseenter=${this.#o}
      >
        ${n([e.previewIcons],()=>g(this.ownerDocument,e.previewIcons))}${e.text}
      </moz-button>
    `}#u(e){return o`
      <smartwindow-digest-prompt
        .prompt=${e}
        .highlightExpiresAt=${e.highlightExpiresAt??0}
      ></smartwindow-digest-prompt>
    `}#d(e){return o`
      <smartwindow-digest-create-menu
        .suggestions=${e.suggestions}
      ></smartwindow-digest-create-menu>
    `}#f(e){switch(e.type){case`skeleton`:return this.#s();case`digest`:return this.#u(e);case`digest-create`:return this.#d(e);default:return this.#l(e)}}render(){return this.prompts.length?o`
      <link
        rel="stylesheet"
        href="${u}"
      />
      <link
        rel="stylesheet"
        href="${f}"
      />
      <link
        rel="stylesheet"
        href="${m}"
      />
      <div class="sw-prompts-wrapper">
        <!-- TODO : TODO a11y translations? -->
        <div
          class=${a({"sw-prompts-container":!0,"can-scroll-start":this.canScrollStart,"can-scroll-end":this.canScrollEnd})}
          role="group"
          @scroll=${()=>this.#r()}
        >
          ${this.prompts.map(e=>this.#f(e))}
        </div>
        ${this.#c()}
      </div>
    `:o``}},customElements.define(`smartwindow-prompts`,S)})))()}export{C as n,y as t};