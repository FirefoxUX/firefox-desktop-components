import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{_ as t,f as n,u as r}from"./lit.all-Co4HOUmF.js";import{c as i,o as a}from"./iframe-BojvuZkR.js";var o;function s(){return(s=e((()=>{o=``+new URL(`chat-assistant-error-BRrnMKG5.css`,import.meta.url).href})))()}var c,l;function u(){return(u=e((()=>{s(),i(),n(),c={BUDGET_EXCEEDED:1,RATE_LIMIT_EXCEEDED:2,CHAT_MAX_LENGTH:3,MAX_USERS_REACHED:4,UPSTREAM_RATE_LIMIT:5,FASTLY_WAF_RATE_LIMIT:6,FASTLY_BLOCKED:7,GUEST_POOL_BUDGET_EXCEEDED:11,GUESTS_DISABLED:15},l=class e extends a{static properties={error:{type:Object},actionButton:{type:Object},errorText:{type:Object},retrySecondsLeft:{type:Number,state:!0}};static RATE_LIMIT_RETRY_SECONDS=60;#e=null;constructor(){super(),this.setGenericError()}disconnectedCallback(){super.disconnectedCallback(),this.#n()}willUpdate(e){e.has(`error`)&&(this.#n(),this.retrySecondsLeft=null,this.getErrorInformation())}#t(){this.retrySecondsLeft=e.RATE_LIMIT_RETRY_SECONDS,this.#e=setInterval(()=>{this.retrySecondsLeft--,this.retrySecondsLeft<=0&&(this.#n(),this.retryAssistantMessage())},1e3)}#n(){clearInterval(this.#e),this.#e=null}openNewChat(){let e=new CustomEvent(`aiChatError:new-chat`,{bubbles:!0,composed:!0});this.dispatchEvent(e)}openAccountSignIn({mozillaAccount:e=!1}={}){let t=new CustomEvent(`aiChatError:sign-in`,{bubbles:!0,composed:!0,detail:{mozillaAccount:e}});this.dispatchEvent(t)}retryAssistantMessage(){let e=new CustomEvent(`aiChatError:retry-message`,{bubbles:!0,composed:!0});this.dispatchEvent(e)}setGenericError(){this.errorText={header:`smartwindow-assistant-error-generic-header`},this.actionButton={label:`smartwindow-retry-btn`,action:this.retryAssistantMessage.bind(this)}}getErrorInformation(){if(this.error){if(this.error.clientReason===`fxaTokenUnavailable`)this.errorText={header:`smartwindow-assistant-error-account-header`},this.actionButton={label:`smartwindow-signin-btn`,action:this.openAccountSignIn.bind(this)};else switch(this.error.error){case c.CHAT_MAX_LENGTH:this.errorText={header:`smartwindow-assistant-error-max-length-header`},this.actionButton={label:`smartwindow-clear-btn`,action:this.openNewChat.bind(this)};break;case c.RATE_LIMIT_EXCEEDED:case c.UPSTREAM_RATE_LIMIT:this.errorText={header:`smartwindow-assistant-error-rate-limit-header`,body:`smartwindow-assistant-error-rate-limit-body`},this.actionButton=null,this.#t();break;case c.FASTLY_WAF_RATE_LIMIT:this.errorText={header:`smartwindow-assistant-error-many-requests-header`},this.actionButton=null;break;case c.BUDGET_EXCEEDED:if(this.error.isGuest&&this.error.resetTime){this.errorText={header:`smartwindow-assistant-error-guest-budget-header`,body:`smartwindow-assistant-error-guest-budget-body`,bodyArgs:{resetTime:this.error.resetTime}},this.actionButton={label:`smartwindow-signin-btn`,action:()=>this.openAccountSignIn({mozillaAccount:!0})};break}this.errorText={header:`smartwindow-assistant-error-budget-header`,body:`smartwindow-assistant-error-budget-body`},this.actionButton=null;break;case c.GUEST_POOL_BUDGET_EXCEEDED:if(!this.error.isGuest){this.setGenericError();break}this.errorText={header:`smartwindow-assistant-error-guest-pool-header`,body:`smartwindow-assistant-error-guest-pool-body`},this.actionButton={label:`smartwindow-signin-btn`,action:()=>this.openAccountSignIn({mozillaAccount:!0})};break;case c.GUESTS_DISABLED:this.errorText={header:`smartwindow-assistant-error-guests-disabled-header`,body:`smartwindow-assistant-error-guests-disabled-body`},this.actionButton={label:`smartwindow-signin-btn`,action:()=>this.openAccountSignIn({mozillaAccount:!0})};break;case c.MAX_USERS_REACHED:this.errorText={header:`smartwindow-assistant-error-capacity-header`},this.actionButton=null;break;case c.FASTLY_BLOCKED:this.errorText={header:`smartwindow-assistant-error-request-blocked-header`},this.actionButton=null;break;default:this.setGenericError(),this.error.httpStatus&&(this.errorText={header:`smartwindow-assistant-error-http-header`,args:{status:this.error.httpStatus}})}}}render(){let{body:e,bodyArgs:n}=this.errorText??{},i=this.retrySecondsLeft!=null;return r`
      <link
        rel="stylesheet"
        href="${o}"
      />
      <div class="chat-assistant-error">
        <h3
          class="chat-assistant-error__header"
          data-l10n-id=${this.errorText?.header}
          data-l10n-args=${this.errorText?.args?JSON.stringify(this.errorText.args):t}
        ></h3>
        ${e||i?r`<p class="chat-assistant-error__text">
              ${e?r`<span
                    class="chat-assistant-error__body"
                    data-l10n-id=${e}
                    data-l10n-args=${n?JSON.stringify(n):t}
                  ></span>`:t}
              ${i?r`<span
                    class="chat-assistant-error__countdown"
                    data-l10n-id="smartwindow-assistant-error-rate-limit-countdown"
                    data-l10n-args=${JSON.stringify({seconds:this.retrySecondsLeft})}
                  ></span>`:t}
            </p>`:t}
        ${this.actionButton?r`<moz-button
              class="chat-assistant-error__button"
              data-l10n-id=${this.actionButton?.label}
              size="small"
              type="ghost"
              @click=${this.actionButton?.action}
            ></moz-button>`:t}
      </div>
    `}},customElements.define(`chat-assistant-error`,l)})))()}export{u as t};