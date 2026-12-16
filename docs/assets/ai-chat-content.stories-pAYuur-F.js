import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{_ as t,d as n,f as r,u as i,y as a}from"./lit.all-Co4HOUmF.js";import{c as o,o as s}from"./iframe-CQmnxBXP.js";import{n as c,t as l}from"./agent-monitor-item-BL_WTq_k.js";import{t as u}from"./moz-textarea-Bt2gHJfp.js";import{t as d}from"./ai-action-confirmation-tab-row-Bcn5NGY3.js";import{t as f}from"./ai-action-confirmation-DmPmQkrZ.js";import{t as p}from"./website-chip-container-C4EF-lmb.js";import{i as m,r as h}from"./SmartbarMentionUtils-DcwxvvMB.js";import{i as g,n as _}from"./moz-box-group-Ct8bRgtr.js";import{t as v}from"./chat-assistant-error-DX4g-nX5.js";import{t as ee}from"./chat-assistant-loader-D0OAh8y3.js";import{t as te}from"./chat-assistant-citations-ByMIbWt0.js";import{t as y}from"./ai-website-confirmation-BUKsuMi-.js";import{i as b,n as x,r as ne,t as re}from"./ai-chat-message-XKQGeZRB.js";import{t as ie}from"./ai-clarifying-question-BX_wY76u.js";import{a as ae}from"./aitab-tool-ui-JoyYsfTL.js";var S;function C(){return(C=e((()=>{S=``+new URL(`ai-chat-content-DZMc1cDe.css`,import.meta.url).href})))()}var w;function T(){return(T=e((()=>{w=``+new URL(`assistant-message-footer-CE0vNXod.css`,import.meta.url).href})))()}var E;function D(){return(D=e((()=>{E=``+new URL(`applied-memories-button-C5cqqSqM.css`,import.meta.url).href})))()}var O;function k(){return(k=e((()=>{D(),o(),r(),_(),g(),O=class extends s{static properties={messageId:{type:String,attribute:`message-id`},appliedMemories:{attribute:!1},open:{type:Boolean,reflect:!1},showCallout:{type:Boolean}};#e=!1;constructor(){super(),this.messageId=null,this.appliedMemories=[],this.open=!1,this.showCallout=!1,this._onDocumentClick=this._onDocumentClick.bind(this),this._onKeyDown=this._onKeyDown.bind(this)}connectedCallback(){super.connectedCallback(),document.addEventListener(`click`,this._onDocumentClick),this.addEventListener(`keydown`,this._onKeyDown)}disconnectedCallback(){document.removeEventListener(`click`,this._onDocumentClick),this.removeEventListener(`keydown`,this._onKeyDown),super.disconnectedCallback()}willUpdate(e){super.willUpdate(e),e.has(`showCallout`)&&this.showCallout&&(this.#e=!0)}updated(e){super.updated(e),e.has(`showCallout`)&&this.#t()}#t(){this.showCallout&&!this.open&&(this.open=!0,this.toggleAttribute(`data-open`,!0),this.updateComplete.then(()=>this.#o(0)),this.#n({isOpen:!0}))}#n({isOpen:e}){this.dispatchEvent(new CustomEvent(`toggle-applied-memories`,{bubbles:!0,composed:!0,detail:{messageId:this.messageId,open:e}}))}get _hasMemories(){return Array.isArray(this.appliedMemories)&&!!this.appliedMemories.length}get _visibleMemories(){return this.appliedMemories.slice(0,5)}#r(e){e.stopPropagation(),this._hasMemories&&(this.open=!this.open,this.open||(this.#e=!1),this.toggleAttribute(`data-open`,this.open),this.open&&this.updateComplete.then(()=>this.#o(0)),this.#n({isOpen:this.open}))}_onPopoverClick(e){e.stopPropagation()}_onDocumentClick(){this.open&&this.#s()}_onKeyDown(e){if(this.open)switch(e.key){case`Escape`:e.preventDefault(),e.stopPropagation(),this.#s(),this.shadowRoot.querySelector(`.memories-trigger`)?.focus();break;case`Tab`:!e.shiftKey&&this.shadowRoot.activeElement===this.shadowRoot.querySelector(`.retry-without-memories-button`)&&this.#s();break;case`ArrowDown`:e.preventDefault(),this.#a(1);break;case`ArrowUp`:e.preventDefault(),this.#a(-1);break;case`Home`:e.preventDefault(),this.#o(0);break;case`End`:e.preventDefault(),this.#o(-1)}}get#i(){let e=this.shadowRoot.querySelector(`.popover`);return e?[...e.querySelectorAll(`.memories-remove-button`)]:[]}#a(e){let t=this.#i;if(!t.length)return;let n=this.shadowRoot.activeElement,r=(t.indexOf(n)+e+t.length)%t.length;this.#o(r)}#o(e){let t=this.#i;t.length&&(e<0&&(e=t.length+e),t.forEach((t,n)=>{t.tabIndex=n===e?0:-1}),t[e].focus())}#s(){this.open=!1,this.#e=!1,this.toggleAttribute(`data-open`,!1),this.requestUpdate(),this.#n({isOpen:!1})}_onRemoveMemory(e,t){e.stopPropagation(),this.dispatchEvent(new CustomEvent(`remove-applied-memory`,{bubbles:!0,composed:!0,detail:{memory:t,messageId:this.messageId}}))}_onRetryWithoutMemories(e){e.stopPropagation(),this.dispatchEvent(new CustomEvent(`retry-without-memories`,{bubbles:!0,composed:!0,detail:{messageId:this.messageId}}))}_onManageMemories(){this.dispatchEvent(new CustomEvent(`manage-memories`,{bubbles:!0,composed:!0}))}renderCallout(){return i`
      <div class="memories-callout">
        <p
          class="memories-callout-description"
          data-l10n-id="aiwindow-memories-callout-description"
        ></p>
        <button
          class="memories-callout-learn-more"
          data-focusable
          data-l10n-id="aiwindow-memories-learn-more"
          @click=${()=>{this.dispatchEvent(new CustomEvent(`open-memories-learn-more`,{bubbles:!0,composed:!0}))}}
        ></button>
      </div>
    `}renderPopover(){if(!this._hasMemories)return t;let e=this.open||this.#e,n=this._visibleMemories;return i`
      <div
        class="popover ${e?`open`:``}"
        role="dialog"
        data-l10n-id="aiwindow-applied-memories-popover"
        data-l10n-attrs="aria-label"
        ?inert=${!e}
        @click=${e=>this._onPopoverClick(e)}
      >
        ${this.#e?this.renderCallout():t}

        <moz-box-group
          class="memories-list"
          role="list"
          data-l10n-id="aiwindow-applied-memories-list"
          data-l10n-attrs="aria-label"
        >
          ${n.map(e=>i`
              <moz-box-item
                class="memories-list-item"
                role="listitem"
                .label=${e.memory_summary}
              >
                <moz-button
                  class="memories-remove-button"
                  tabindex="-1"
                  type="ghost"
                  size="small"
                  iconsrc="chrome://global/skin/icons/delete.svg"
                  data-l10n-id="aiwindow-delete-memory-button"
                  data-l10n-args=${JSON.stringify({summary:e.memory_summary})}
                  @click=${t=>this._onRemoveMemory(t,e)}
                  slot="actions"
                ></moz-button>
              </moz-box-item>
            `)}
        </moz-box-group>

        <div id="manage-memories-row" class="popover-action-row">
          <moz-button
            type="ghost"
            size="default"
            iconsrc="chrome://global/skin/icons/settings.svg"
            iconposition="start"
            class="popover-action-row-button manage-memories-button"
            data-l10n-id="aiwindow-manage-memories"
            data-l10n-attrs="label"
            @click=${()=>this._onManageMemories()}
          ></moz-button>
        </div>

        <div id="retry-without-memories-row" class="popover-action-row">
          <moz-button
            type="ghost"
            size="default"
            iconsrc="chrome://global/skin/icons/reload.svg"
            iconposition="start"
            class="popover-action-row-button retry-without-memories-button"
            data-l10n-id="aiwindow-retry-without-memories"
            data-l10n-attrs="label"
            @click=${e=>this._onRetryWithoutMemories(e)}
          ></moz-button>
        </div>
      </div>
    `}render(){return this._hasMemories?i`
      <link
        rel="stylesheet"
        href="${E}"
      />
      <moz-button
        class="memories-trigger"
        type="ghost"
        size="small"
        iconposition="start"
        iconsrc="chrome://browser/content/aiwindow/assets/memories-on.svg"
        aria-haspopup="dialog"
        aria-expanded=${this.open&&this._hasMemories}
        data-l10n-id="aiwindow-memories-used"
        data-l10n-attrs="label"
        @click=${e=>this.#r(e)}
      ></moz-button>

      ${this.renderPopover()}
    `:null}},customElements.define(`applied-memories-button`,O)})))()}var A;function j(){return(j=e((()=>{T(),o(),r(),k(),A=class extends s{static properties={messageId:{type:String,attribute:`message-id`},appliedMemories:{attribute:!1},showCallout:{type:Boolean},hideRetry:{type:Boolean,attribute:`hide-retry`}};constructor(){super(),this.messageId=null,this.appliedMemories=[],this.showCallout=!1,this.hideRetry=!1}static eventBehaviors={bubbles:!0,composed:!0};static get events(){return{copy:`copy-message`,retry:`retry-message`,thumbsUp:`thumbs-up`,thumbsDown:`thumbs-down`}}#e(e,t){this.dispatchEvent(new CustomEvent(e,{...this.constructor.eventBehaviors,...t===void 0?{}:{detail:t}}))}#t(){this.#e(this.constructor.events.copy,{messageId:this.messageId})}#n(){this.#e(this.constructor.events.retry,{messageId:this.messageId})}#r(){this.#e(this.constructor.events.thumbsUp,{messageId:this.messageId})}#i(){this.#e(this.constructor.events.thumbsDown,{messageId:this.messageId})}render(){return i`
      <link
        rel="stylesheet"
        href="${w}"
      />
      <div class="footer">
        <moz-button
          data-l10n-id="aiwindow-thumbs-up"
          data-l10n-attrs="tooltiptext,aria-label"
          class="footer-icon-button thumbs-up-button"
          type="ghost"
          size="small"
          iconsrc="chrome://global/skin/icons/thumbs-up-20.svg"
          @click=${()=>{this.#r()}}
        >
        </moz-button>
        <moz-button
          data-l10n-id="aiwindow-thumbs-down"
          data-l10n-attrs="tooltiptext,aria-label"
          class="footer-icon-button thumbs-down-button"
          type="ghost"
          size="small"
          iconsrc="chrome://global/skin/icons/thumbs-down-20.svg"
          @click=${()=>{this.#i()}}
        >
        </moz-button>
        <moz-button
          data-l10n-id="aiwindow-copy-message"
          data-l10n-attrs="tooltiptext,aria-label"
          class="footer-icon-button copy-button"
          type="ghost"
          size="small"
          iconsrc="chrome://global/skin/icons/edit-copy.svg"
          @click=${()=>{this.#t()}}
        >
        </moz-button>
        ${this.hideRetry?t:i`
              <moz-button
                data-l10n-id="aiwindow-retry"
                data-l10n-attrs="tooltiptext,aria-label"
                type="ghost"
                size="small"
                iconsrc="chrome://global/skin/icons/reload.svg"
                class="footer-icon-button retry-button"
                @click=${()=>{this.#n()}}
              >
              </moz-button>
            `}
        <applied-memories-button
          .messageId=${this.messageId}
          .appliedMemories=${this.appliedMemories??[]}
          .showCallout=${this.showCallout}
        >
        </applied-memories-button>
      </div>
    `}},customElements.define(`assistant-message-footer`,A)})))()}var M;function N(){return(N=e((()=>{M=``+new URL(`kit-mention-CjDrXOjd.css`,import.meta.url).href})))()}var P,F;function I(){return(I=e((()=>{N(),r(),o(),P=4200,F=class extends s{static properties={variant:{type:String,reflect:!0},show:{type:Boolean,state:!0}};#e=null;#t=null;constructor(){super(),this.show=!1}disconnectedCallback(){super.disconnectedCallback(),this.#t!==null&&(clearTimeout(this.#t),this.#t=null)}trigger({value:e,convId:t}={}){e===`MENTION_DEFINITE`&&this.#e!==t&&(this.#e=t,this.show=!0,this.#t=setTimeout(()=>{this.#t=null,this.show=!1},P))}reset(){this.#e=null,this.show=!1,this.#t!==null&&(clearTimeout(this.#t),this.#t=null)}render(){return i`
      <link
        rel="stylesheet"
        href="${M}"
      />
      ${this.show?i`<img
            src="chrome://browser/content/aiwindow/assets/kit.svg"
            alt=""
            aria-hidden="true"
          />`:t}
    `}},customElements.define(`kit-mention`,F)})))()}function oe(e){let t=typeof e==`string`?R.exec(e.trim()):null;return!!t&&!t[2].trim()}var L,R;function z(){return(z=e((()=>{L=Object.freeze({WATCH:`watch`,RESEARCH:`research`,SCHEDULE:`schedule`}),L.WATCH,L.RESEARCH,R=/^\/([\p{L}\p{M}\p{N}_-]+)\s*(.*)$/su})))()}var B,V,H,U,W,G,K,q,J;function Y(){return(Y=e((()=>{C(),r(),o(),h(),j(),v(),ee(),te(),p(),y(),re(),f(),d(),I(),l(),ie(),u(),ne(),ae(),z(),B=2,V={},H={AITAB:`aitab`,WEBSITE_CONFIRMATION:`website-confirmation`,TAB_GROUP_CONFIRMATION:`tab-group-confirmation`,AI_ACTION_RESULT:`ai-action-result`,CANCELLED_COMPONENT:`cancelled-component`,ACTION_LOG:`action-log`,RETRY_COMPONENT:`retry-component`,AGENT_MONITOR:`agent-monitor-item`},U={OPEN_AITAB:`open-aitab`,CONFIRMATION_TAB_SELECTION:`confirmation-tab-selection`,CANCEL_TAB_SELECTION:`cancel-tab-selection`,CONFIRM_TAB_GROUP_SELECTION:`confirm-tab-group-selection`,CONFIRM_OPEN_AND_GROUP_TABS_SELECTION:`confirm-open-and-group-tabs-selection`,TOGGLE_ALL_TAB_SELECTION:`toggle-all-tab-selection`,UNDO_TAB_CLOSE:`undo-tab-close`,UNDO_TAB_GROUP:`undo-tab-group`,RETRY_PROMPT:`retry-prompt`,CREATE_WATCH:`create-watch`,CANCEL_WATCH:`cancel-watch`,UPDATE_WATCH:`update-watch`,DELETE_WATCH:`delete-watch`,PAUSE_WATCH:`pause-watch`,CHECK_WATCH:`check-watch`,SAVE_WATCH_DRAFT:`save-watch-draft`},W=[H.WEBSITE_CONFIRMATION,H.TAB_GROUP_CONFIRMATION],G={close_tabs:U.UNDO_TAB_CLOSE,group_tabs:U.UNDO_TAB_GROUP},K={group_tabs:{confirmActionL10n:{disabled:`smart-window-confirm-group-tab`,enabled:`smart-window-confirm-group-tabs`},updateType:U.CONFIRM_TAB_GROUP_SELECTION},open_tabs:{confirmActionL10n:{disabled:`smart-window-confirm-open-tab`,enabled:`smart-window-confirm-open-tabs`},updateType:U.CONFIRM_OPEN_AND_GROUP_TABS_SELECTION}},q={"website-confirmation":`smartwindow-nl-retry-message`,"tab-group-confirmation":`smartwindow-nl-retry-group-tabs-message`},J=class extends s{static properties={assistantIsLoading:{type:Boolean},assistantResponseAnnouncement:{type:String,state:!0},conversationState:{type:Array},followUpSuggestions:{type:Array},errorObj:{type:Object},isSearching:{type:Boolean},tokens:{type:Object},seenUrls:{type:Object},conversationId:{type:String}};#e=null;#t=null;#n=null;#r=null;#i=null;#a=null;#o=null;#s=null;#c=new Map;#l=new Map;#u=null;#d=null;#f=`Tab Group`;#p=null;constructor(){super(),this.assistantIsLoading=!1,this.assistantResponseAnnouncement=``,this.conversationState=[],this.followUpSuggestions=[],this.errorObj=null,this.isSearching=!1,this.#u={[H.AITAB]:e=>this.#ne(e),[H.TAB_GROUP_CONFIRMATION]:e=>this.#fe(e),[H.WEBSITE_CONFIRMATION]:e=>this.#pe(e),[H.AI_ACTION_RESULT]:e=>this.#me(e),[H.CANCELLED_COMPONENT]:()=>this.#ge(),[H.RETRY_COMPONENT]:e=>this.#_e(e),[H.AGENT_MONITOR]:e=>this.#ue(e)},this.seenUrls=new Set,this.conversationId=null}connectedCallback(){super.connectedCallback(),this.#v(),this.dispatchEvent(new CustomEvent(`AIChatContent:Ready`,{bubbles:!0})),this.#y(),this.#S(),this.#E(),this.#o=b(window,(e,t)=>x(this,e,t)),this.#c.clear(),this.ownerDocument.l10n.formatValue(`smart-window-default-tab-group-label`).then(e=>{e&&(this.#f=e,this.requestUpdate())}).catch(()=>{})}disconnectedCallback(){super.disconnectedCallback(),this.#d=null,this.#t?.disconnect(),this.#t=null,this.#n&&=(cancelAnimationFrame(this.#n),null),this.#O(),this.#o?.(),this.#o=null}updated(e){super.updated(e),this.#m()}#m(){let e=this.conversationState.findLast(e=>e?.toolUIData?.uiType===H.AGENT_MONITOR&&(e.toolUIData.properties?.mode??`create`)===`create`&&!e.isRestored);if(!e)return;let t=e.toolUIData.toolCallId??e.messageId;t!=null&&this.#p!==t&&(this.#p=t,this.#h(t))}async#h(e){let t=this.shadowRoot?.querySelector(`agent-monitor-item[data-tool-call-id="${CSS.escape(e)}"]`);t&&(await t.updateComplete,t.isConnected&&t.getAttribute(`mode`)===`create`&&t.focusName())}#g(e,t){this.dispatchEvent(new CustomEvent(`AIChatContent:DispatchAction`,{bubbles:!0,composed:!0,detail:{action:e,...t??{}}}))}#_(e){let t=e.detail?.mode;t&&this.setAttribute(`mode`,t)}#v(){this.addEventListener(`aiChatContentActor:message`,this.messageEvent.bind(this)),this.addEventListener(`aiChatContentActor:truncate`,this.truncateEvent.bind(this)),this.addEventListener(`aiChatContentActor:remove-message`,this.removeMessageEvent.bind(this)),this.addEventListener(`aiChatContentActor:remove-applied-memory`,this.removeAppliedMemoryEvent.bind(this)),this.addEventListener(`aiChatContentActor:seen-urls`,this.#M.bind(this)),this.addEventListener(`aiChatContentActor:set-generating`,this.#N.bind(this)),this.addEventListener(`aiChatContentActor:assets-ready`,this.#P.bind(this)),this.addEventListener(`aiChatContentActor:set-mode`,this.#_.bind(this)),this.addEventListener(`aiChatContentActor:scroll-to-message`,this.#U.bind(this)),this.addEventListener(`aiChatError:retry-message`,this.retryUserMessageAfterError.bind(this)),this.addEventListener(`SmartWindowPrompt:prompt-selected`,this.#j.bind(this)),this.addEventListener(`aiChatError:new-chat`,this.openNewChatAfterError.bind(this)),this.addEventListener(`aiChatError:sign-in`,this.openAccountSignInAfterError.bind(this)),this.addEventListener(`ai-chat-message:complete`,e=>{let{messageId:t,text:n}=e.detail??{};t&&t===this.#s&&(this.#s=null,this.assistantResponseAnnouncement=n||``)})}#y(){this.addEventListener(`copy-message`,e=>{let{messageId:t}=e.detail??{},n=this.#A(t);this.#g(`copy`,{messageId:t,text:n})}),this.addEventListener(`copy-table`,e=>{let{messageId:t,lineRange:n}=e.detail??{},r=this.#k(t).split(`
`).slice(n[0],n[1]).join(`
`);this.#g(`copy-table`,{messageId:t,text:r})}),this.addEventListener(`retry-message`,e=>{this.#g(`retry`,e.detail)}),this.addEventListener(`retry-without-memories`,e=>{this.#g(`retry-without-memories`,e.detail)}),this.addEventListener(`remove-applied-memory`,e=>{this.#g(`remove-applied-memory`,e.detail)}),this.addEventListener(`toggle-applied-memories`,e=>{this.#g(`toggle-applied-memories`,e.detail)}),this.addEventListener(`manage-memories`,e=>{this.#g(`manage-memories`,e.detail)}),this.addEventListener(`open-memories-learn-more`,e=>{this.#g(`open-memories-learn-more`,e.detail)}),this.addEventListener(`thumbs-up`,e=>{this.#g(`thumbs-up`,e.detail)}),this.addEventListener(`thumbs-down`,e=>{this.#g(`thumbs-down`,e.detail)}),this.addEventListener(`shown`,this.#b)}#b=e=>{let t=e.composedPath()[0];if(t?.localName!==`panel-list`)return;let n=t.getBoundingClientRect(),r=this.#x()-n.top;if(r<=0)return;t.style.top=`${(parseFloat(t.style.top)||0)+r}px`;let i=t.getAttribute(`valign`)===`top`?n.height-r:window.innerHeight-(n.top+r);t.style.maxHeight=`${Math.max(0,i)}px`};#x(){let e=this.shadowRoot?.querySelector(`.chat-inner-wrapper`);return e&&parseFloat(getComputedStyle(e).paddingBlockStart)||0}#S(){this.#t=new ResizeObserver(()=>this.#C()),this.updateComplete.then(()=>{this.#t.observe(this.shadowRoot.querySelector(`.chat-inner-wrapper`)),this.#t.observe(this.#w)})}#C(){let e=this.#w,t=this.shadowRoot?.querySelector(`.chat-inner-wrapper`);if(!e||!t)return;let n=t.children.length;e.toggleAttribute(`overflowing`,n&&e.scrollHeight>e.clientHeight+10),this.#D()}get#w(){return this.shadowRoot?.querySelector(`.chat-content-wrapper`)}get#T(){return this.shadowRoot?.querySelector(`.jump-to-bottom-button`)}#E(){this.updateComplete.then(()=>{if(!this.isConnected)return;let e=this.#w,t=this.#T;e&&t&&(this.#r=()=>{this.#a||=requestAnimationFrame(()=>{this.#a=null,this.#D()})},this.#i=()=>{e.scrollTop=e.scrollHeight},e.addEventListener(`scroll`,this.#r),t.addEventListener(`click`,this.#i))})}#D(){let e=this.#w,t=this.#T;if(!e||!t)return;let n=e.scrollHeight-e.scrollTop-e.clientHeight,r=e.clientHeight*.5,i=!!this.shadowRoot.querySelector(`.chat-inner-wrapper`)?.children.length&&n>r,a=n<1;t.hasAttribute(`visible`)!==i&&(t.toggleAttribute(`visible`,i),t.toggleAttribute(`disabled`,!i)),e.hasAttribute(`scrolled-to-bottom`)!==a&&e.toggleAttribute(`scrolled-to-bottom`,a)}#O(){this.#a&&=(cancelAnimationFrame(this.#a),null),this.#r&&=(this.#w?.removeEventListener(`scroll`,this.#r),null),this.#i&&=(this.#T?.removeEventListener(`click`,this.#i),null)}#k(e){return e?this.#we().find(({type:t,msg:n})=>t===`message`&&n.role===`assistant`&&n.messageId===e)?.msg.body??``:``}#A(e){return this.conversationState.find(t=>t?.role===`assistant`&&t?.messageId===e)?.messageL10n?this.shadowRoot?.querySelector(`ai-chat-message[data-message-id="${CSS.escape(e)}"]`)?.localizedText??``:this.#k(e)}#j(e){e.stopPropagation(),this.followUpSuggestions=[],this.dispatchEvent(new CustomEvent(`AIChatContent:DispatchFollowUp`,{detail:{text:e.detail.text},bubbles:!0}))}#M({detail:{conversationId:e,seenUrls:t}}){this.conversationId==e?this.seenUrls=this.seenUrls.union(t):(this.conversationId=e,this.seenUrls=t)}messageEvent(e){let t=e.detail;if(!t||typeof t!=`object`)x(this,V,`message-data`);else if(t?.content?.isError)this.handleErrorEvent(t?.content);else switch(this.errorObj=null,t.role){case`loading`:this.#B(t),this.handleLoadingEvent(e);break;case`assistant`:this.#B(t),this.handleAIResponseEvent(e);break;case`tool`:this.#B(t),this.handleToolMessageEvent(e);break;case`user`:this.#B(t),this.handleUserPromptEvent(e);break;case`assistant-message-complete`:this.#R(t);break;case`restored-all-messages-in-a-conversation`:this.#I(t.convId);break;case`clear-conversation`:this.#B(t)}}#N(e){this.assistantIsLoading=!!e.detail?.isGenerating,this.assistantIsLoading||(this.#d=null,this.isSearching=!1),this.requestUpdate()}#P(e){let{messageId:t,images:n}=e.detail??{};if(!t||!n?.length)return;let r=this.conversationState.find(e=>e?.messageId===t);if(!r)return;let i=!1;if(r.historyResultsMap){for(let{url:e,image:t,hasFavicon:a}of n){let n=r.historyResultsMap.get(e);n&&(n.image!==t&&(n.image=t,i=!0),n.hasFavicon!==a&&(n.hasFavicon=a,i=!0))}i&&(r.historyResultsMap=new Map(r.historyResultsMap))}if(r.citations?.length){let e=new Map(n.map(({url:e,hasFavicon:t})=>[e,t])),t=!1,a=r.citations.map(n=>{if(!e.has(n.url))return n;let r=e.get(n.url);return n.hasFavicon===r?n:(t=!0,{...n,hasFavicon:r})});t&&(r.citations=a,i=!0)}i&&this.requestUpdate()}#F(e,t){let n=t.filter(e=>e?.url&&e.hasFavicon===void 0).map(e=>({url:e.url}));n.length&&this.dispatchEvent(new CustomEvent(`AIChatContent:RequestAssets`,{bubbles:!0,composed:!0,detail:{conversationId:this.conversationId,messageId:e,items:n}}))}async#I(e){if(await this.updateComplete,!this.conversationState.findLast(t=>t.convId===e))return;await new Promise(e=>requestAnimationFrame(()=>requestAnimationFrame(e)));let t=this.#w;if(!t)return;let n=this.#c.get(e);if(n?.contentHeight&&this.shadowRoot?.querySelector(`.chat-inner-wrapper`)?.style.setProperty(`--content-height`,n.contentHeight),!(!n||n.wasAtBottom||n.wasWaitingForResponse)){t.scrollTo({top:n.scrollTop,behavior:`instant`});return}let r=this.shadowRoot.querySelector(`.chat-inner-wrapper`)?.lastElementChild;r?r.scrollIntoView({block:`end`,behavior:`instant`}):t.scrollTo({top:t.scrollHeight,behavior:`instant`})}get#L(){return this.shadowRoot?.querySelector(`kit-mention`)}#R(e){let t=e.content?.id;if(!t)return;let n=this.conversationState.findLast(e=>e?.messageId===t);if(n){n.isFinalChunk=!0;let r=e.historyResults;r?.length&&(n.historyResultsMap=new Map(r.map(e=>[e.url,e]))),e.citations?.length&&(n.citations=e.citations,this.#F(t,e.citations))}this.#s=t,this.assistantResponseAnnouncement=``,this.requestUpdate()}#z(){this.#s=null,this.assistantResponseAnnouncement=``}#B(e){let t=this.conversationState.findLast(e=>e),n=this.conversationState.find(e=>e),r=n&&n.convId===e.convId&&n.ordinal===e.ordinal,i=e.convId!==t?.convId;i&&t?.convId&&this.#w&&this.saveScrollPosition(t,this.#w),(i||r)&&(this.#d=null,this.conversationState=[],this.followUpSuggestions=[],this.#z(),this.isSearching=!1,this.#L?.reset(),i&&this.shadowRoot?.querySelector(`.chat-inner-wrapper`)?.style.removeProperty(`--content-height`),this.requestUpdate())}saveScrollPosition(e,t){let n=this.shadowRoot.querySelector(`.chat-inner-wrapper`),r=!0,i=n?.lastElementChild;if(i){let e=i.getBoundingClientRect(),n=t.getBoundingClientRect();r=e.bottom<=n.bottom+50}let a=this.assistantIsLoading||this.isSearching||e.role!==`assistant`||!e.isFinalChunk;this.#c.set(e.convId,{scrollTop:t.scrollTop,wasAtBottom:r,wasWaitingForResponse:a,contentHeight:n?.style.getPropertyValue(`--content-height`)||null})}handleLoadingEvent(e){let{isSearching:t=this.isSearching}=e.detail;this.#z(),this.isSearching=!!t,this.requestUpdate()}handleErrorEvent(e){this.isSearching=!1,this.errorObj=e,this.requestUpdate()}handleToolMessageEvent(e){let{convId:t,ordinal:n,turnIndex:r,content:i,actionLog:a}=e.detail??{};i?.name&&a?.uiType&&[H.ACTION_LOG].includes(a.uiType)&&(this.conversationState[n]={role:`tool`,uiType:a.uiType,convId:t,turnIndex:r,ordinal:n,toolCallId:i.tool_call_id,toolName:i.name,pendingLabel:a.pendingLabel,row:a.row,modelName:a.modelName},this.requestUpdate())}handleUserPromptEvent(e){this.followUpSuggestions=[];let{convId:t,content:n,ordinal:r,isPreviousMessage:i}=e.detail;i||this.#z(),this.conversationState[r]={role:`user`,body:n.body,contextMentions:n.contextMentions,pageUrl:n.contextPageUrl??null,convId:t,ordinal:r},this.requestUpdate(),i||this.#W()}retryUserMessageAfterError(){let e=this.conversationState.findLast(e=>e);e&&this.#g(`retry-after-error`,{...e,content:{type:`text`,body:e.body,contextMentions:e.contextMentions}})}#V(e,t){return typeof e?.body==`string`&&e.body||!!e?.l10nId||!!t}handleAIResponseEvent(e){this.isSearching=!1;let{convId:t,ordinal:n,id:r,content:i,memoriesApplied:a,showMemoriesCallout:o,webSearchQueries:s=[],followUpSuggestions:l=[],isPreviousMessage:u,toolUIData:d,toolUIDraft:f,kit:p,isRestored:m,historyResults:h=[],citations:g=[],modelName:_,replyTextUpdateKind:v,replyTextTimingRequestId:ee}=e.detail,te=this.#V(i,d),y=d===null;if(!te){y&&(this.conversationState=this.conversationState.filter(e=>{let t=e.messageId===r,n=!!e.toolUIData;return!(t&&n)}));return}this.followUpSuggestions=s.length?[]:l.slice(0,B);let b=this.conversationState[n],x=!!u||!!b?.isFinalChunk,ne=h.length?new Map(h.map(e=>[e.url,e])):void 0,re=b?.messageId===r&&!!b.showCallout;this.conversationState[n]={role:`assistant`,convId:t,ordinal:n,messageId:r,body:i.body,messageL10n:i.l10nId?{id:i.l10nId,args:c(i.l10nArgs),link:i.link}:null,appliedMemories:a??[],showCallout:!!o||re,isFinalChunk:x,toolUIData:d,toolUIDraft:f,historyResultsMap:ne,citations:g,isRestored:m,modelName:_},g.length&&this.#F(r,g),p&&!u&&this.#L?.trigger({value:p,convId:t}),this.requestUpdate(),v&&this.#H(v,i.body!==b?.body,ee)}#H(e,t,n){n&&(this.#d={requestId:n,previousTextUpdateAt:null,maxTextUpdateGap:null});let r=this.#d;if(!r||(e===`first-in-stream`&&(r.previousTextUpdateAt=null),!t))return;let i=performance.now();r.previousTextUpdateAt!==null&&(r.maxTextUpdateGap=Math.max(r.maxTextUpdateGap??0,i-r.previousTextUpdateAt)),r.previousTextUpdateAt=i}takeMaxReplyTextUpdateGap(e){if(this.#d?.requestId!==e)return null;let{maxTextUpdateGap:t}=this.#d;return this.#d=null,t}#U(e){let{ordinal:t}=e.detail??{};this.updateComplete.then(()=>{let e=this.shadowRoot?.querySelector(`.chat-bubble-user[data-ordinal="${t}"]`);e&&(e.style.scrollMarginBlockStart=`var(--smart-window-top-spacing-chat)`,e.scrollIntoView({block:`start`,behavior:window.matchMedia(`(prefers-reduced-motion: reduce)`).matches?`instant`:`smooth`}))})}#W(){let e={};this.#e=e,this.updateComplete.then(()=>{let t=this.shadowRoot?.querySelectorAll(`.chat-bubble-user`);if(!t?.length)return;let n=t[t.length-1];requestAnimationFrame(()=>{if(e!==this.#e)return;let t=n.offsetTop;n.parentNode.style.setProperty(`--content-height`,`calc(${t}px + 100% - var(--smart-window-top-spacing-chat))`),requestAnimationFrame(()=>{e==this.#e&&n.scrollIntoView({block:`start`})})})})}truncateEvent(e){let{messageId:t}=e.detail??{};if(!t)return;let n=this.conversationState.findIndex(e=>e?.role===`assistant`&&e?.messageId===t);if(n===-1)return;let r=this.conversationState.findLastIndex((e,t)=>t<n&&e?.role===`user`)+1;this.conversationState=this.conversationState.slice(0,r),this.requestUpdate()}removeMessageEvent(e){let{messageId:t}=e.detail??{},n=this.conversationState.findIndex(e=>e?.role===`assistant`&&e?.messageId===t);n!==-1&&(delete this.conversationState[n],this.followUpSuggestions=[],this.requestUpdate())}removeAppliedMemoryEvent(e){let{messageId:t,memoryId:n}=e.detail??{},r=this.conversationState.find(e=>e?.role===`assistant`&&e?.messageId===t);r.appliedMemories=r.appliedMemories.filter(e=>e?.id!==n),this.requestUpdate()}openNewChatAfterError(){let e=new CustomEvent(`AIChatContent:DispatchNewChat`,{bubbles:!0,composed:!0});this.dispatchEvent(e)}#G(e,t){if(!e||e.role!==`user`||!e.contextMentions?.length)return[];let n=e.contextMentions.filter(e=>!m(e)),r=e.pageUrl;return r&&r===t?n.filter(e=>URL.parse(e.url)?.href!==r):n}openAccountSignInAfterError(){let e=new CustomEvent(`AIChatContent:AccountSignIn`,{bubbles:!0,composed:!0});this.dispatchEvent(e)}#K(e,t){return t.length?[{labelL10nId:e,items:t.map(e=>({url:e.url,label:e.title}))}]:[]}#q(e){let t=e.selectedTabs||[],n=t.length,r=this.#K(`smart-window-closed-tabs-row-label`,t);return{labelL10nId:`smart-window-closed-tabs-label`,labelL10nArgs:{count:n},summaryL10nId:`smart-window-closed-tabs-summary`,summaryL10nArgs:{count:n},rows:r}}#J(e){let t=e.length,n=[{labelL10nId:`smart-window-closed-tabs-row-label`,items:e.map(({url:e,title:t})=>({url:e,label:t}))},{labelL10nId:`smart-window-restored-row-label`,labelL10nArgs:{count:t}}];return{labelL10nId:`smart-window-closed-and-restored-label`,summaryL10nId:`smart-window-restore-success-summary`,summaryL10nArgs:{count:t},rows:n}}#Y(e){let t=e.selectedTabs||[],n=e.group||{},r=n.tabCount??t.length,i=this.#K(`smart-window-grouped-tabs-row-label`,t);return{labelL10nId:`smart-window-grouped-tabs-label`,labelL10nArgs:{count:r},summaryL10nId:`smart-window-grouped-tabs-summary`,summaryL10nArgs:{count:r,label:n.label||this.#f},rows:i}}#X(e){return{labelL10nId:`smart-window-switched-tab-label`,summaryL10nId:`smart-window-switched-tab-summary`,summaryL10nArgs:{title:e?.title||e?.url||``},rows:[]}}#Z(e){if(e.switched)return this.#X(e.selectedTabs?.[0]);let t=e.selectedTabs||[],n=t.length;if(n&&e.mergedCount===n)return this.#Y(e);let r=e.group||{},i=!!r.label,a=this.#K(`smart-window-opened-tabs-row-label`,t);return{labelL10nId:`smart-window-opened-tabs-label`,labelL10nArgs:{count:n},summaryL10nId:i?`smart-window-opened-tabs-summary-group`:`smart-window-opened-tabs-summary-single`,summaryL10nArgs:i?{count:n,label:r.label||this.#f}:{count:n},rows:a}}#Q(e){let t=e.length,n=[{labelL10nId:`smart-window-grouped-tabs-row-label`,labelL10nArgs:{},items:e.map(({url:e,title:t})=>({url:e,label:t}))},{labelL10nId:`smart-window-ungrouped-row-label`,labelL10nArgs:{count:t},items:[]}];return{labelL10nId:`smart-window-grouped-and-ungrouped-label`,summaryL10nId:`smart-window-ungroup-success-summary`,summaryL10nArgs:{count:t},rows:n}}#$(e,t){let n=e.actionType;if(!n)return null;let r={group_tabs:t?()=>this.#Q(e.originalGroupedTabs||[]):()=>this.#Y(e),close_tabs:t?()=>this.#J(e.originalClosedTabs||[]):()=>this.#q(e),open_tabs:()=>this.#Z(e)}[n];return r?r():null}#ee({key:e,msgs:t,modelName:n,isComplete:r}){let a;return a=r?{l10nId:`action-log-completed-steps`,l10nArgs:{count:t.length+ +!!n}}:t.at(-1).pendingLabel,i`
      <ai-action-result
        .conversationId=${t[0]?.convId}
        .turnIndex=${t[0]?.turnIndex}
        .labelL10nId=${a?.l10nId}
        .labelL10nArgs=${a?.l10nArgs}
        .labelLink=${a?.link??null}
        .rows=${this.#De(t,n)}
        .isLoading=${!r}
        .isExpanded=${this.#l.get(e)??!1}
        @action-result-toggle=${t=>this.#l.set(e,!!t.detail?.isExpanded)}
      ></ai-action-result>
    `}#te(e){if(!e.toolUIData)return t;let n=e.toolUIData;W.includes(n.uiType)&&e.isRestored&&(n.properties={...n.properties,cancelledUiType:n.uiType},n.uiType=H.RETRY_COMPONENT);let r=this.#u[n.uiType];return r?r(e):t}#ne(e){return i`<aitab-tool-ui
      .state=${e.toolUIData.properties?.state??`choose`}
      .title=${e.toolUIData.properties?.title??``}
      .viewerURL=${e.toolUIData.properties?.viewerURL??``}
      @aitab-open-request=${t=>this.#ye({messageId:e.messageId,toolCallId:e.toolUIData.toolCallId,updateType:U.OPEN_AITAB,updateData:{openTarget:t.detail.openTarget}})}
    ></aitab-tool-ui>`}#re=(e,t,n)=>{this.#ye({messageId:t,toolCallId:n,updateType:U.CONFIRMATION_TAB_SELECTION,updateData:e.detail})};#ie=(e,t,n)=>{this.#ye({messageId:t,toolCallId:n,updateType:U.CANCEL_TAB_SELECTION,updateData:e.detail})};#ae=(e,t,n)=>{this.#ye({messageId:t,toolCallId:n,updateType:U.TOGGLE_ALL_TAB_SELECTION,updateData:e.detail})};#oe=(e,t,n)=>{let r=e.detail?.mode===`display`;this.#ye({messageId:t,toolCallId:n,updateType:r?U.UPDATE_WATCH:U.CREATE_WATCH,updateData:e.detail})};#se=(e,t,n)=>{this.#ye({messageId:t,toolCallId:n,updateType:U.CANCEL_WATCH,updateData:e.detail})};#ce=(e,t,n,r)=>{this.#ye({messageId:t,toolCallId:n,updateType:r,updateData:e.detail})};#le(){return this.conversationState.some(e=>(e?.role===`user`||e?.role===`assistant`)&&typeof e.body==`string`&&!!e.body.trim()&&!e.messageL10n&&e.toolUIData?.uiType!==H.AGENT_MONITOR&&!(e.role===`user`&&oe(e.body)))}#ue(e){let{messageId:t,toolUIData:n,toolUIDraft:r}=e,a=n.toolCallId;return i`<agent-monitor-item
      data-tool-call-id=${a??t}
      mode=${n.properties?.mode??`create`}
      .agent=${n.properties?.agent}
      .draft=${r}
      .hasChatContext=${this.#le()}
      @agent-monitor-item:draft-change=${e=>this.#ce(e,t,a,U.SAVE_WATCH_DRAFT)}
      @agent-monitor-item:submit=${e=>this.#oe(e,t,a)}
      @agent-monitor-item:cancel=${e=>this.#se(e,t,a)}
      @agent-monitor-item:delete=${e=>this.#ce(e,t,a,U.DELETE_WATCH)}
      @agent-monitor-item:pause=${e=>this.#ce(e,t,a,U.PAUSE_WATCH)}
      @agent-monitor-item:check-now=${e=>this.#ce(e,t,a,U.CHECK_WATCH)}
    ></agent-monitor-item>`}#de=(e,t,n,r)=>{this.#ye({messageId:t,toolCallId:n,updateType:r,updateData:e.detail})};#fe(e){let t=e.toolUIData,n=t.properties?.actionType||`group_tabs`,{confirmActionL10n:r,updateType:a}=K[n]??K.group_tabs;return i`
      <ai-website-confirmation
        .tabs=${t.properties?.tabs||[]}
        .tabGroupLabel=${t.properties?.tabGroupLabel}
        .confirmActionL10n=${r}
        .actionType=${n}
        @ai-website-confirmation:submit=${n=>this.#de(n,e.messageId,t.toolCallId,a)}
        @ai-website-confirmation:close=${n=>this.#ie(n,e.messageId,t.toolCallId)}
        @ai-website-confirmation:toggle-all=${n=>this.#ae(n,e.messageId,t.toolCallId)}
      ></ai-website-confirmation>
    `}#pe(e){let t=e.toolUIData;return i`
      <ai-website-confirmation
        .tabs=${t.properties?.tabs||[]}
        .confirmActionL10n=${{disabled:`smart-window-confirm-close-tab`,enabled:`smart-window-confirm-close-tabs`}}
        .actionType=${`close_tabs`}
        @ai-website-confirmation:submit=${n=>this.#re(n,e.messageId,t.toolCallId)}
        @ai-website-confirmation:close=${n=>this.#ie(n,e.messageId,t.toolCallId)}
        @ai-website-confirmation:toggle-all=${n=>this.#ae(n,e.messageId,t.toolCallId)}
      ></ai-website-confirmation>
    `}#me(e){let{messageId:n,toolUIData:r}=e,a=r.properties?.confirmedData||{},o=a.wasRestored||!1,s=a.actionType;if(!s)return t;let c=this.#$(a,o),l=a.operationIds??[],u=G[s],d=!o&&!!l.length&&!!u;r.properties?.undoDismissed&&(d=!1);let f=d&&u?()=>this.#ye({messageId:n,toolCallId:r.toolCallId,updateType:u,updateData:{operationIds:l,selectedTabs:a.selectedTabs||[],actionTimestamp:a.actionTimestamp}}):void 0,p=this.#he(a,o);return i`
      <ai-action-confirmation
        .labelL10nId=${c.labelL10nId}
        .labelL10nArgs=${c.labelL10nArgs}
        .items=${p}
        .rowTemplate=${e=>i`
          <ai-action-confirmation-tab-row
            .tab=${e}
          ></ai-action-confirmation-tab-row>
        `}
        .canUndo=${d}
        .isExpanded=${this.#l.get(n)??!1}
        @action-confirmation-toggle=${e=>this.#l.set(n,e.detail.isExpanded)}
        @action-confirmation-undo=${f}
      ></ai-action-confirmation>
    `}#he(e,t){let n=e.originalClosedTabs;return t?e.actionType===`group_tabs`&&(n=e.originalGroupedTabs):n=e.selectedTabs,(n??[]).map(e=>({url:e.url,title:e.title,iconSrc:e.iconSrc||(e.url?`page-icon:${e.url}`:``)}))}#ge(){return i`<div data-l10n-id="smart-window-cancelled-label"></div>`}#_e(e){let t=e.toolUIData?.properties?.cancelledUiType,n=q[t]||`smartwindow-nl-retry-message`,r=e.toolUIData,a=r.properties?.originalUserPrompt||``;return i`
      <div>
        <p data-l10n-id=${n}></p>
        <moz-button
          class="tool-retry-button"
          @click=${()=>this.#ve(e.messageId,r.toolCallId,a)}
          data-l10n-id="smartwindow-nl-retry-tool-button"
        ></moz-button>
      </div>
    `}#ve=(e,t,n)=>{this.#ye({messageId:e,toolCallId:t,updateType:U.RETRY_PROMPT,updateData:{prompt:n}})};#ye(e){this.dispatchEvent(new CustomEvent(`AIChatContent:ToolUIUpdate`,{bubbles:!0,composed:!0,detail:e}))}#be(e,r){if(!e)return t;let a=e.role===`assistant`,o=e.parts??[e],s=e=>e.toolUIData?.uiType===H.RETRY_COMPONENT;return i`<div
      class=${`chat-bubble chat-bubble-${e.role}`}
      data-ordinal=${n(e.role===`user`?e.ordinal:void 0)}
    >
      ${r?.length?i`<website-chip-container
            class="chat-bubble-chips"
            shouldGroupChips
            .websites=${r}
          ></website-chip-container>`:t}
      <div class="chat-bubble-inner">
        ${a?o.filter(s).map(e=>this.#te(e)):t}
        <ai-chat-message
          .message=${e.body}
          .messageL10n=${e.messageL10n}
          .role=${e.role}
          .messageId=${e.messageId}
          .complete=${e.role===`assistant`&&!!e.isFinalChunk}
          .conversationId=${this.conversationId}
          .seenUrls=${this.seenUrls}
          .historyResults=${e.historyResultsMap}
        ></ai-chat-message>
        ${a?o.filter(e=>e.toolUIData&&!s(e)).map(e=>this.#te(e)):t}
        ${e.role===`assistant`&&e.isFinalChunk&&e.citations?.length?i`<chat-assistant-citations
              .citations=${e.citations}
            ></chat-assistant-citations>`:t}
        ${e.role===`assistant`&&e.isFinalChunk?i`
              <assistant-message-footer
                .messageId=${e.messageId}
                .appliedMemories=${e.appliedMemories}
                .showCallout=${e.showCallout}
                .hideRetry=${o.some(e=>e.toolUIData?.isResumeActivity)}
              ></assistant-message-footer>
            `:t}
      </div>
    </div>`}#xe(){return this.followUpSuggestions?.length?i`<smartwindow-prompts
      .prompts=${this.followUpSuggestions.map(e=>({text:e,type:`followup`}))}
      mode="followup"
    ></smartwindow-prompts>`:t}#Se(e){return!this.assistantIsLoading||e?t:i`<chat-assistant-loader
      .mode=${this.isSearching?`search`:`default`}
    ></chat-assistant-loader>`}#Ce(){return this.errorObj?i`<chat-assistant-error
      .error=${this.errorObj}
    ></chat-assistant-error>`:t}#we(){let e=[],t,n=[],r=[],i,a=!1,o=t=>{let n=e.length?this.#ke(e.at(-1),e.length-1):``;e.push({type:`action-log`,key:`action-log:${n}`,...t})},s=t=>{if(!n.length&&!r.length)return;let s=n[0]?.modelName??r.find(e=>!this.#Te(e))?.modelName;(n.length||s)&&o({msgs:n,modelName:s,isComplete:t||!n.length}),r.length&&e.push({type:`message`,msg:this.#Ee(r),contextPageUrl:i}),n=[],r=[],i=void 0,a=!1};for(let o of this.conversationState){if(!o)continue;if(o.uiType===H.ACTION_LOG){n.push(o),a=!1;continue}if(o.role===`assistant`){let e=r.at(-1);e&&(this.#Te(o)||this.#Te(e))&&s(!0),r.length||(i=t),r.push(o),o.body&&n.length&&(a=!0);continue}s(!0);let c=t;o.role===`user`&&(t=o.pageUrl),e.push({type:`message`,msg:o,contextPageUrl:c})}return s(!this.assistantIsLoading||a),e}#Te(e){return!!e.messageL10n||e.toolUIData?.uiType===H.AGENT_MONITOR}#Ee(e){return e.length===1?e[0]:{...e.at(-1),body:e.map(e=>e.body).filter(Boolean).join(`

`),parts:e}}#De(e,t){let n=e.map(e=>e.row).filter(Boolean);return t?[{labelL10nId:`action-log-picked-model`,labelL10nArgs:{model:t}},...n]:n}#Oe(e){return a(e,(e,t)=>this.#ke(e,t),e=>{let{type:t,msg:n,contextPageUrl:r}=e;if(t===`action-log`)return this.#ee(e);let i=this.#G(n,r);return this.#be(n,i)})}#ke(e,t){if(e.type===`action-log`)return e.key;let{msg:n}=e,{ordinal:r}=n.parts?.[0]??n;return`message:${n.convId??``}:${r??t}`}render(){let e=this.#we(),t=e.some(e=>e.type===`action-log`&&e.isComplete===!1),n=e.at(-1),r=n?.type===`message`&&n.msg?.role===`assistant`&&!!n.msg?.body;return i`
      <link
        rel="stylesheet"
        href="${S}"
      />
      <div class="chat-content-wrapper" tabindex="-1">
        <div class="chat-inner-wrapper">
          ${this.#Oe(e)}
          ${this.#xe()}
          ${this.#Se(t||r)}
          ${this.#Ce()}
        </div>
      </div>
      <div class="fullpage-top-box-shadow"></div>
      <kit-mention variant="sidebar"></kit-mention>
      <div
        class="assistant-response-announcer"
        role="status"
        aria-live="polite"
        aria-atomic="true"
      >
        ${this.assistantResponseAnnouncement}
      </div>
      <moz-button
        class="jump-to-bottom-button"
        data-l10n-id="aiwindow-jump-to-bottom"
        data-l10n-attrs="aria-label,tooltiptext"
        iconsrc="chrome://global/skin/icons/shaft-arrow-down.svg"
        disabled
        type="ghost icon"
      ></moz-button>
    `}},customElements.define(`ai-chat-content`,J)})))()}var se,X,Z,Q,$;function ce(){return(ce=e((()=>{r(),Y(),se={title:`Domain-specific UI Widgets/AI Window/AI Chat Content`,component:`ai-chat-content`,argTypes:{conversationState:{control:{type:`object`}}},parameters:{fluent:`
aiwindow-memories-used =
  .label = Memories used
aiwindow-retry-without-memories =
  .label = Retry without memories
aiwindow-retry =
  .tooltiptext = Retry
aiwindow-copy-message =
  .tooltiptext = Copy
    `}},X=({conversationState:e})=>i`
  <ai-chat-content .conversationState=${e}></ai-chat-content>
`,Z=X.bind({}),Z.args={conversationState:[]},Q=X.bind({}),Q.args={conversationState:[{role:`user`,body:`What is the weather like today?`}]},$=X.bind({}),$.args={conversationState:[{role:`user`,body:`What is the weather like today?`},{role:`assistant`,messageId:`a1`,body:`I don't have access to real-time weather data, but I can help you with other tasks!`,appliedMemories:[]},{role:`user`,body:`Can you help me with coding?`},{role:`assistant`,messageId:`a2`,body:`Yes, I can help you with coding! What programming language or problem are you working on?`,appliedMemories:[`Looking for help with coding`,`Looking for real time weather data`]}]}})))()}ce();export{$ as Conversation,Z as Empty,Q as SingleUserMessage,se as default};