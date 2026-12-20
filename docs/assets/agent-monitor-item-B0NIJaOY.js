import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{_ as t,f as n,h as r,u as i}from"./lit.all-Co4HOUmF.js";import{c as a,o}from"./iframe-DtKw16LL.js";import{n as s}from"./moz-input-text-CCQA4TzD.js";import{t as c}from"./moz-input-url-DbGq4xAi.js";import{t as l}from"./moz-textarea-BGyvxbxW.js";import{t as u}from"./moz-select-DjVKkIBl.js";import{n as d}from"./moz-button-BpiePGkp.js";import{t as f}from"./smartwindow-chip-BY3TYk4M.js";var p;function m(){return(m=e((()=>{p=``+new URL(`agent-monitor-item-CPcOto14.css`,import.meta.url).href})))()}var h;function g(){return(g=e((()=>{h=``+new URL(`monitors-display-8Y_BmBuh.css`,import.meta.url).href})))()}var _;function v(){return(v=e((()=>{g(),n(),a(),_=class extends o{static properties={size:{type:String,reflect:!0}};constructor(){super(),this.size=`large`}render(){return i`
      <link
        rel="stylesheet"
        href="${h}"
      />

      <div class="icon-container" aria-hidden="true">
        <span class="icon"></span>
      </div>
    `}},customElements.define(`monitor-icon`,_)})))()}var y,b;function x(){return(x=e((()=>{g(),n(),a(),y={watching:`smartwindow-tasks-status-active`,paused:`smartwindow-tasks-status-paused`},b=class extends o{static properties={kind:{type:String,reflect:!0}};render(){let e=y[this.kind];return i`
      <link
        rel="stylesheet"
        href="${h}"
      />
      ${e?i`<span data-l10n-id=${e}></span>`:t}
    `}},customElements.define(`monitor-status-chip`,b)})))()}function S(e){return C[e]??w}var C,w;function T(){return(T=e((()=>{C=Object.freeze({network_error:`smartwindow-tasks-history-error-network`,timeout:`smartwindow-tasks-history-error-timeout`,budget_exceeded:`smartwindow-tasks-history-error-budget`,rate_limit:`smartwindow-tasks-history-error-rate-limit`,request_too_large:`smartwindow-tasks-history-error-too-large`,max_users_reached:`smartwindow-tasks-history-error-capacity`,upstream_rate_limit:`smartwindow-tasks-history-error-upstream-rate-limit`,fastly_rate_limit:`smartwindow-tasks-history-error-connection-blocked`,request_blocked:`smartwindow-tasks-history-error-request-blocked`,invalid_model:`smartwindow-tasks-history-error-request`,invalid_request:`smartwindow-tasks-history-error-request`,global_budget_exceeded:`smartwindow-tasks-history-error-service-budget`,guest_budget_exceeded:`smartwindow-tasks-history-error-service-budget`,max_guests_reached:`smartwindow-tasks-history-error-capacity`,auth_error:`smartwindow-tasks-history-error-auth`,content_extraction_error:`smartwindow-tasks-history-error-content-extraction`,page_timeout:`smartwindow-tasks-history-error-timeout`,canceled:`smartwindow-tasks-history-error-canceled`,interrupted:`smartwindow-tasks-history-error-interrupted`,model_error:`smartwindow-tasks-history-error-model`,prompt_load_error:`smartwindow-tasks-history-error-prompt-load`,unknown_error:`smartwindow-tasks-history-error-unknown`,active_limit_reached:`smartwindow-tasks-error-active-limit`}),w=C.unknown_error})))()}function E(){let{locale:e,timeZone:t}=new Intl.DateTimeFormat().resolvedOptions();if(L?.locale===e&&L.timeZone===t)return L;let n=new Intl.DateTimeFormat(void 0,{timeStyle:`short`,timeZone:`UTC`}),r=Array.from({length:P},(e,t)=>{let r=t*N,i=Math.floor(r/j),a=r%j;return{value:`${String(i).padStart(2,`0`)}:${String(a).padStart(2,`0`)}`,label:n.format(F+r*I)}}),i=new Intl.Locale(e).getWeekInfo?.().firstDay??7,a=i===7?0:i;return L={locale:e,timeZone:t,timeOptions:r,weekdays:[...A.slice(a),...A.slice(0,a)],checkedAtFormat:new Intl.DateTimeFormat(void 0,{dateStyle:`medium`,timeStyle:`short`})},L}function D(){return E().timeOptions}function O(){return E().weekdays}function k(){return E().checkedAtFormat}function ee(e=new Date){let t=D(),n=e.getHours()*j+e.getMinutes(),r=Math.ceil(n/N);return r>=t.length?t[0].value:t[r].value}var A,j,M,N,P,F,I,L;function R(){return(R=e((()=>{A=[{value:0,ftlId:`smartwindow-tasks-form-weekday-sunday`},{value:1,ftlId:`smartwindow-tasks-form-weekday-monday`},{value:2,ftlId:`smartwindow-tasks-form-weekday-tuesday`},{value:3,ftlId:`smartwindow-tasks-form-weekday-wednesday`},{value:4,ftlId:`smartwindow-tasks-form-weekday-thursday`},{value:5,ftlId:`smartwindow-tasks-form-weekday-friday`},{value:6,ftlId:`smartwindow-tasks-form-weekday-saturday`}],j=60,M=1440,N=30,P=M/N,F=Date.UTC(2e3,0,1),I=6e4,L=null})))()}function z(e){if(!e?.scheduleTime)return e;let{scheduleTime:t,weekday:n,...r}=e,[i,a]=t.split(`:`).map(Number),o=new Date;return o.setHours(i,a,0,0),n!==void 0&&o.setDate(o.getDate()+(n-o.getDay()+7)%7),{...r,time:o.getTime()}}var B,V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{m(),n(),a(),s(),c(),l(),u(),d(),v(),x(),f(),T(),R(),B=Object.freeze({MET:`met`,NOT_MET:`not-met`,COULD_NOT_CHECK:`could-not-check`}),V=Object.freeze({[B.MET]:`smartwindow-tasks-history-match`,[B.NOT_MET]:`smartwindow-tasks-history-no-match`,[B.COULD_NOT_CHECK]:`smartwindow-tasks-history-could-not-check`}),H=Object.freeze({[B.MET]:`smartwindow-tasks-last-result-match`,[B.NOT_MET]:`smartwindow-tasks-last-result-no-match`,[B.COULD_NOT_CHECK]:`smartwindow-tasks-last-result-could-not-check`}),U=Object.freeze({DAILY:`daily`,WEEKLY:`weekly`}),W=`chrome://browser/skin/calendar-24.svg`,G=`chrome://browser/skin/history-20.svg`,K=5,q=250,J=6e4,Y=45e3,X=`chrome://global/skin/icons/highlights.svg`,Z=`chrome://global/skin/icons/loading.svg`,Q=class extends o{static properties={agent:{type:Object},draft:{type:Object},mode:{type:String,reflect:!0},expanded:{type:Boolean,reflect:!0},editing:{type:Boolean,reflect:!0},showLastResult:{type:Boolean},maxWatchUrls:{type:Number},selfContained:{type:Boolean,reflect:!0,attribute:`self-contained`},canResume:{type:Boolean},hasChatContext:{type:Boolean},canSuggest:{type:Boolean},checkFrequency:{type:String,state:!0},scheduleTime:{type:String,state:!0},scheduleWeekday:{type:Number,state:!0},alertDescription:{type:String,state:!0},pageUrls:{type:Array,state:!0},pendingUrl:{type:String,state:!0},pendingUrlError:{type:Object,state:!0},fieldErrors:{type:Object,state:!0},resolvedTitles:{type:Object,state:!0},suggesting:{type:Boolean,state:!0},suggested:{type:Boolean,state:!0},suggestionError:{type:Object,state:!0}};constructor(){super(),this.agent={},this.draft=null,this.mode=`display`,this.expanded=!1,this.editing=!1,this.showLastResult=!1,this.maxWatchUrls=K,this.selfContained=!0,this.canResume=!0,this.hasChatContext=!1,this.canSuggest=!0,this.checkFrequency=U.DAILY,this.scheduleTime=ee(),this.scheduleWeekday=1,this.alertDescription=``,this.pageUrls=[],this.pendingUrl=``,this.pendingUrlError=null,this.fieldErrors={name:null,condition:null,pages:null},this.resolvedTitles={},this.suggesting=!1,this.suggested=!1,this.suggestionError=null,this.#e=null,this.addEventListener(`agent-monitor-item:titles-resolved`,e=>{this.resolvedTitles={...this.resolvedTitles,...e.detail?.titles}}),this.addEventListener(`agent-monitor-item:suggestion`,e=>this.#v(e.detail))}#e;#t=null;#n=new Set;#r=null;#i=null;#a=null;#o=0;#s=!1;#c=[];willUpdate(e){e.has(`agent`)&&(this.#w(),this.#C()),(e.has(`agent`)||e.has(`draft`))&&this.#T(),e.has(`mode`)&&this.mode!==`create`&&(this.#p(),this.#m(),this.suggestionError=null),!this.#u&&(this.suggesting||this.suggestionError)&&(this.#p(),this.suggestionError=null)}updated(e){(e.has(`pageUrls`)||e.has(`mode`)||e.has(`editing`))&&this.#y()}#l(){!this.suggesting&&this.mode===`create`&&this.#u&&(this.#s=this.shadowRoot.activeElement===this.#d,this.suggesting=!0,this.suggestionError=null,this.#a=++this.#o,this.#i=setTimeout(()=>this.#g(),Y),this.#A(`agent-monitor-item:request-suggestion`,{requestId:this.#a,watchUrls:[...this.pageUrls],previousDrafts:this.#c.map(e=>({...e}))}))}get#u(){return this.canSuggest&&(!!this.pageUrls.length||this.hasChatContext)}get#d(){return this.shadowRoot?.querySelector(`.suggest-button`)}get#f(){return this.suggesting?`smartwindow-tasks-form-suggest-generating-button`:this.suggested?`smartwindow-tasks-form-suggest-retry-button`:`smartwindow-tasks-form-suggest-button`}#p(){this.#i&&=(clearTimeout(this.#i),null),this.#a=null,this.#s=!1,this.suggesting=!1}#m(){this.suggested=!1,this.#c=[]}#h(e){this.suggestionError&&!e.target.closest(`.create-top`)&&(this.suggestionError=null)}#g(){let e=this.#s;this.#p(),this.suggestionError={id:`smartwindow-tasks-form-error-suggestion-failed`},e&&this.#_()}async#_(){await this.updateComplete;let e=this.#d;await e?.updateComplete;let t=this.ownerDocument,n=t.activeElement;!e||this.suggesting||n&&n!==t.body&&n!==t.documentElement||e.focus()}#v({requestId:e,title:t,condition:n}={}){if(this.#a===null||e!==this.#a)return;if(!t&&!n){this.#g();return}let r=this.#s;this.#p(),this.suggested=!0,this.#c=[...this.#c,{title:t||``,condition:n||``}].slice(-3),t&&(this.#e=t,this.#F(`name`)),n&&(this.alertDescription=n,this.#F(`condition`)),this.requestUpdate(),this.#E(),r&&this.#_()}#y(){if(this.mode!==`create`&&!this.editing)return;let e=this.pageUrls.filter(e=>!this.#b(e)&&!this.#n.has(e));e.length&&(e.forEach(e=>this.#n.add(e)),this.#A(`agent-monitor-item:resolve-titles`,{urls:e}))}#b(e){return this.resolvedTitles[e]||this.agent?.watchUrlTitles?.[e]}connectedCallback(){super.connectedCallback(),this.#C()}disconnectedCallback(){this.#t&&this.#D(),this.#S(),this.#p(),super.disconnectedCallback()}get#x(){let e=this.agent?.checkLimit;return e?.until>Date.now()?e:null}#S(){this.#r&&=(clearTimeout(this.#r),null)}#C(){this.#S();let e=this.agent?.checkLimit?.until;if(!this.isConnected||!(e>Date.now()))return;let t=Math.min(e-Date.now(),J);this.#r=setTimeout(()=>{this.#r=null,this.agent?.checkLimit?.until>Date.now()?this.#C():this.requestUpdate()},t)}#w(){this.#e=null,this.#m(),this.#n.clear();let{watchUrls:e,url:t,condition:n,expanded:r}=this.agent??{},i=[];e?.length?i=e:t&&(i=[t]),this.pageUrls=i.filter(e=>e?.trim().length),this.alertDescription=n??``,this.pendingUrl=``,this.pendingUrlError=null,this.fieldErrors={name:null,condition:null,pages:null},r!==void 0&&(this.expanded=r);let a=this.agent?.schedule;if(a){this.checkFrequency=a.frequency??this.checkFrequency,this.scheduleTime=a.time??this.scheduleTime;let e=parseInt(a.weekday,10);this.scheduleWeekday=Number.isInteger(e)?e:this.scheduleWeekday}}#T(){if(!this.draft)return;let{editing:e,monitorName:t,condition:n,watchUrls:r,pendingUrl:i,schedule:a,suggested:o,previousDrafts:s}=this.draft;e&&(this.editing=!0,this.expanded=!0),t!==void 0&&(this.#e=t),n!==void 0&&(this.alertDescription=n),r&&(this.pageUrls=[...r]),i!==void 0&&(this.pendingUrl=i),o!==void 0&&(this.suggested=!!o),Array.isArray(s)&&(this.#c=s.map(e=>({title:String(e?.title??``),condition:String(e?.condition??``)})).slice(-3)),a?.frequency&&(this.checkFrequency=a.frequency),a?.time&&(this.scheduleTime=a.time),a?.weekday!==void 0&&(this.scheduleWeekday=Number(a.weekday))}#E({debounce:e=!1}={}){(this.mode===`create`||this.editing)&&(this.#k(),e?this.#t=setTimeout(()=>this.#D(),q):this.#D())}#D(){this.#k(),this.#A(`agent-monitor-item:draft-change`,{draft:{editing:this.editing,monitorName:this.#j,condition:this.alertDescription,watchUrls:[...this.pageUrls],pendingUrl:this.pendingUrl,schedule:{frequency:this.checkFrequency,time:this.scheduleTime,weekday:this.scheduleWeekday},suggested:this.suggested,previousDrafts:this.#c}})}#O(){this.#k(),this.#A(`agent-monitor-item:draft-change`,{draft:null})}#k(){this.#t&&=(clearTimeout(this.#t),null)}#A(e,t){this.dispatchEvent(new CustomEvent(e,{detail:t,bubbles:!0,composed:!0}))}get#j(){return this.#e??this.agent?.monitorName??``}get#M(){return this.pageUrls.length>=this.maxWatchUrls}focusName(){this.shadowRoot?.querySelector(`.monitor-name-input`)?.focus()}#N(e){return this.selfContained?e:t}#P(){this.#M?this.pendingUrlError=null:this.pendingUrl.trim()&&this.#K();let e={name:null,condition:null,pages:null};this.mode===`create`&&!this.#j.trim()&&(e.name={id:`smartwindow-tasks-form-error-name-required`}),this.alertDescription?.trim()||(e.condition={id:`smartwindow-tasks-form-error-condition-required`}),this.pageUrls.length||(e.pages={id:`smartwindow-tasks-form-error-no-pages`}),this.fieldErrors=e;let t=[`name`,`condition`,`pages`].filter(t=>e[t]);return this.pendingUrlError&&!t.includes(`pages`)&&t.push(`pages`),t}#F(e){this.fieldErrors[e]&&(this.fieldErrors={...this.fieldErrors,[e]:null})}#I(e){let t={name:`.monitor-name-input`,condition:`.monitor-condition-input`,pages:`.page-url-input`}[e];this.shadowRoot.querySelector(t)?.focus()}#L(e){this.#e=e.target.value,this.#F(`name`),this.#E({debounce:e.type===`input`})}#R(e){e.target.closest(`button, moz-button`)||this.#z(e)}#z(){this.expanded=!this.expanded,this.#A(`agent-monitor-item:toggle`,{expanded:this.expanded})}#B(){this.editing=!this.editing,this.editing?this.#E():this.#O(),this.#A(`agent-monitor-item:edit-toggle`,{editing:this.editing})}#V(e){this.alertDescription=e.target.value,this.#F(`condition`),this.#E({debounce:e.type===`input`})}#H(e){this.alertDescription=e,this.#F(`condition`),this.#E()}#U(e){let t=e.trim();if(!t)return``;let n=t.includes(`://`)?t:`https://${t}`;try{let{protocol:e,hostname:t}=new URL(n);if((e===`http:`||e===`https:`)&&t)return new URL(n).href}catch{}return``}#W(e,t){try{return new URL(e).href===new URL(t).href}catch{return e===t}}#G(e){let t=this.#U(e);return t?{valid:!0,error:null,normalized:t}:{valid:!1,error:{id:`smartwindow-tasks-form-error-invalid-url`},normalized:``}}#K(){if(!this.pendingUrl.trim())return;let{valid:e,error:t,normalized:n}=this.#G(this.pendingUrl);e?this.pageUrls.some(e=>this.#W(e,n))?this.pendingUrlError={id:`smartwindow-tasks-form-error-duplicate-url`}:this.#M?this.pendingUrlError={id:`smartwindow-tasks-form-error-max-urls`,args:{maxUrls:this.maxWatchUrls}}:(this.pageUrls=[...this.pageUrls,n],this.pendingUrl=``,this.pendingUrlError=null,this.#F(`pages`),this.#E()):this.pendingUrlError=t}async#q(){this.#K(),this.#M&&(await this.updateComplete,this.#I(`pages`))}#J(e){this.pageUrls=this.pageUrls.filter(t=>t!==e),this.#E()}#Y(e){try{return new URL(e).hostname}catch{return e}}#X(e){this.pendingUrl=e.target.value,this.pendingUrlError&&=null,this.#E({debounce:!0})}#Z(e){e.key===`Enter`&&(e.preventDefault(),this.#K())}#Q(){this.#k(),this.#p(),this.#m(),this.#A(`agent-monitor-item:cancel`,{})}async#$(){this.suggestionError=null;let e=this.#P();if(e.length){await this.updateComplete,this.#I(e[0]);return}this.#k(),this.#p(),this.#m();let t=this.mode===`create`;this.#A(`agent-monitor-item:submit`,{mode:this.mode,id:this.agent?.id,monitorName:this.#j,condition:this.alertDescription.trim(),watchUrls:[...this.pageUrls],schedule:{frequency:this.checkFrequency,time:this.scheduleTime,weekday:this.scheduleWeekday},autoExpandAndCheck:t}),this.editing&&(this.editing=!1,this.#A(`agent-monitor-item:edit-toggle`,{editing:!1}))}#ee(){return i`<monitor-status-chip
      kind=${this.agent?.status?.kind??t}
    ></monitor-status-chip>`}#te(){let[e]=this.agent?.history??[],n=e?this.#oe(e):null;return n?i`<span
      class="last-result ${e.conditionMet?`match`:`not-match`}"
      data-l10n-id=${H[n.resultState]}
    ></span>`:t}#ne(e){return e?i`<div
          class="error-message"
          data-l10n-id=${e.id}
          data-l10n-args=${e.args?JSON.stringify(e.args):t}
        ></div>`:t}#re(){let e=this.agent?.conditionPresets??[];return i`
      <div class="field">
        <moz-textarea
          class="monitor-condition-input"
          data-l10n-id="smartwindow-tasks-form-condition"
          data-l10n-attrs="placeholder,label,description"
          required
          ?invalid=${!!this.fieldErrors.condition}
          .value=${r(this.alertDescription)}
          @input=${this.#V}
          @change=${this.#V}
        ></moz-textarea>
        ${this.#ne(this.fieldErrors.condition)}
        ${e.length?i`<div class="chip-row">
              ${e.map(e=>i`<moz-button
                    class="chip ${e===this.alertDescription?`selected`:``}"
                    label=${e}
                    @click=${()=>this.#H(e)}
                  ></moz-button>`)}
            </div>`:t}
      </div>
    `}#ie(){return i`
      <div class="field">
        <div class="pages-container">
          <div class="page-input-row">
            <moz-input-url
              class="form-input page-url-input"
              required
              ?invalid=${!!this.pendingUrlError||!!this.fieldErrors.pages}
              data-l10n-id="smartwindow-tasks-form-pages"
              data-l10n-attrs="placeholder,label"
              data-l10n-args=${JSON.stringify({maxPages:this.maxWatchUrls})}
              .value=${this.pendingUrl}
              @input=${this.#X}
              @keydown=${this.#Z}
            ></moz-input-url>
            ${this.#M?t:i`<moz-button
                  size="small"
                  type="icon ghost"
                  class="add-page-btn"
                  iconsrc="chrome://global/skin/icons/plus.svg"
                  data-l10n-id="smartwindow-tasks-form-add-page"
                  data-l10n-attrs="aria-label"
                  @click=${()=>this.#q()}
                ></moz-button>`}
          </div>
          ${this.#ne(this.pendingUrlError??this.fieldErrors.pages)}
          ${this.pageUrls.length?i`<div class="page-pills-row">
                ${this.pageUrls.map(e=>i`<smartwindow-chip
                      type="source"
                      removable
                      label=${this.#b(e)||this.#Y(e)}
                      .iconSrc=${`page-icon:${e}`}
                      title=${e}
                      @smartwindow-chip:remove=${()=>this.#J(e)}
                    ></smartwindow-chip>`)}
              </div>`:t}
        </div>
      </div>
    `}#ae(e){return!!e.checkedAt&&!Number.isNaN(new Date(e.checkedAt).getTime())}#oe(e){return this.#ae(e)?e.status===`error`?{resultState:B.COULD_NOT_CHECK,note:``,noteL10nId:S(e.errorCode),status:e.status,low:!0}:e.conditionMet?{resultState:B.MET,note:e.resultExplanation||``,status:e.status,low:!1}:{resultState:B.NOT_MET,note:e.resultExplanation||``,noteL10nId:e.resultExplanation?null:`smartwindow-tasks-chat-history-no-match`,status:e.status,low:!0}:null}#se(){let e=this.agent?.history??[];if(!e.length)return t;let n=k();return i`
      <div
        class="section-toggle"
        data-l10n-id="smartwindow-tasks-details-history"
      ></div>
      <div class="history">
        ${e.map(e=>{let r=this.#oe(e);if(!r)return t;let a=n.format(new Date(e.checkedAt));return i`<div class="history-item">
            <span class="when">${a}</span>
            <span
              class="condition-badge ${r.resultState}"
              data-l10n-id=${V[r.resultState]}
            ></span>
            ${r.noteL10nId?i`<span
                  data-l10n-id=${r.noteL10nId}
                ></span>`:r.note?i`<span>${r.note}</span>`:t}
          </div>`})}
      </div>
      <div class="history-note">
        <p data-l10n-id="smartwindow-tasks-details-history-description"></p>
      </div>
    `}#ce(e){this.checkFrequency=e.target.value,this.#E()}#le(e){this.scheduleTime=e.target.value,this.#E()}#ue(e){this.scheduleWeekday=Number(e.target.value),this.#E()}#de(){let e=this.agent?.schedule;if(!e)return t;let[n,r]=e.time.split(`:`).map(Number),a=new Date;if(a.setHours(n,r,0,0),e.frequency===U.WEEKLY){let t=[`smartwindow-tasks-details-schedule-weekly-sunday`,`smartwindow-tasks-details-schedule-weekly-monday`,`smartwindow-tasks-details-schedule-weekly-tuesday`,`smartwindow-tasks-details-schedule-weekly-wednesday`,`smartwindow-tasks-details-schedule-weekly-thursday`,`smartwindow-tasks-details-schedule-weekly-friday`,`smartwindow-tasks-details-schedule-weekly-saturday`][e.weekday];if(t)return i`<div class="monitor-row">
          <span
            class="val"
            data-l10n-id=${t}
            data-l10n-args=${JSON.stringify({time:a.getTime()})}
          ></span>
        </div>`}return i`
      <span
        class="val"
        data-l10n-id="smartwindow-tasks-details-schedule-daily"
        data-l10n-args=${JSON.stringify({time:a.getTime()})}
      ></span>
    `}#fe(){return i`<div class="form-section-half">
      <label
        class="form-label"
        data-l10n-id="smartwindow-tasks-form-time-label"
      ></label>

      <moz-select
        class="form-select"
        .value=${this.scheduleTime}
        @change=${this.#le}
      >
        ${D().map(e=>i`<moz-option
              value=${e.value}
              label=${e.label}
              iconsrc=${this.#N(G)}
            ></moz-option>`)}
      </moz-select>
    </div>`}#pe(){return i`
      <div class="form-row">
        <div class="schedule-container">
          <div class="form-section-half">
            <label
              class="form-label"
              data-l10n-id="smartwindow-tasks-form-frequency-label"
            ></label>
            <moz-select
              class="form-select"
              .value=${this.checkFrequency}
              @change=${this.#ce}
            >
              <moz-option
                value=${U.DAILY}
                data-l10n-id="smartwindow-tasks-form-schedule-daily"
                iconsrc=${this.#N(W)}
              ></moz-option>
              <moz-option
                value=${U.WEEKLY}
                data-l10n-id="smartwindow-tasks-form-schedule-weekly"
                iconsrc=${this.#N(W)}
              ></moz-option>
            </moz-select>
          </div>
          ${this.checkFrequency===U.WEEKLY?i`<div class="form-section-half">
                <label
                  class="form-label"
                  data-l10n-id="smartwindow-tasks-form-day-label"
                ></label>
                <moz-select
                  class="form-select"
                  value=${this.scheduleWeekday}
                  @change=${this.#ue}
                >
                  ${O().map(e=>i`<moz-option
                        value=${e.value}
                        data-l10n-id=${e.ftlId}
                        iconsrc=${this.#N(W)}
                      ></moz-option>`)}
                </moz-select>
              </div>`:t}
        </div>
        ${this.#fe()}
      </div>
    `}#me(){return i`
      <div
        class="monitor-card"
        @focusin=${this.#h}
        @input=${this.#h}
      >
        ${this.selfContained||this.#u?i`<div class="create-top">
              <div class="create-header">
                ${this.selfContained?i`<div class="title-container">
                      <monitor-icon size="small"></monitor-icon>
                      <h2
                        class="monitor-card-state-title"
                        data-l10n-id="smartwindow-tasks-form-title"
                      ></h2>
                    </div>`:t}
                ${this.#u?i`<moz-button
                      class="suggest-button ${this.suggesting?`suggesting`:``}"
                      size="small"
                      type="default"
                      iconsrc=${this.suggesting?Z:X}
                      data-l10n-id=${this.#f}
                      data-l10n-attrs="label"
                      ?disabled=${this.suggesting}
                      @click=${this.#l}
                    ></moz-button>`:t}
              </div>
              ${this.#u?i`<div class="suggest-status" aria-live="polite">
                    ${this.suggesting?i`<span
                          class="sr-only"
                          data-l10n-id="smartwindow-tasks-form-suggest-generating-button"
                        ></span>`:this.#ne(this.suggestionError)}
                  </div>`:t}
            </div>`:t}
        <div class="monitor-card-head">
          <div class="monitor-name-field">
            <moz-input-text
              class="monitor-name-input"
              data-l10n-id="smartwindow-tasks-form-name"
              data-l10n-attrs="label"
              required
              ?invalid=${!!this.fieldErrors.name}
              .value=${r(this.#j)}
              @input=${this.#L}
              @change=${this.#L}
            ></moz-input-text>
            ${this.#ne(this.fieldErrors.name)}
          </div>
        </div>
        ${this.#re()} ${this.#ie()}
        ${this.#pe()}

        <p
          class="required-note"
          data-l10n-id="smartwindow-tasks-form-required-note"
        ></p>

        <div class="monitor-card-actions">
          <span class="spacer"></span>
          <moz-button
            id="cancel-create-button"
            type="default"
            data-l10n-id="smartwindow-tasks-form-cancel-button"
            data-l10n-attrs="label"
            @click=${this.#Q}
          ></moz-button>
          <moz-button
            type="primary"
            data-l10n-id="smartwindow-tasks-form-create-button"
            data-l10n-attrs="label"
            @click=${this.#$}
          ></moz-button>
        </div>
      </div>
    `}#he(){let e=this.agent??{};return i`
      <div class="monitor-card chatcard" @click=${this.#R}>
        <div class="monitor-card-head">
          <div class="monitor-card-head-left">
            ${this.#ee()}
            <span class="monitor-card-title">
              <span
                class="monitor-card-name"
                title=${e.monitorName||t}
                data-l10n-id=${e.monitorName?t:`smartwindow-tasks-chat-default-name`}
                .textContent=${e.monitorName||``}
              ></span>
            </span>
          </div>
          <div class="monitor-card-head-right">
            ${this.showLastResult?this.#te():t}
            <button
              type="button"
              class="chev"
              aria-expanded=${this.expanded}
              data-l10n-id="smartwindow-tasks-show-details"
              data-l10n-attrs="aria-label"
              @click=${this.#z}
            ></button>
          </div>
        </div>
        ${this.expanded?this.#ge():t}
      </div>
    `}#ge(){let e=this.agent??{},n=this.#x;return i`
      <div class="watch-expand" @click=${e=>e.stopPropagation()}>
        ${this.editing?i`${this.#re()} ${this.#ie()}
            ${this.#pe()}`:i`<div class="task-section">
                <div
                  class="task-header"
                  data-l10n-id="smartwindow-tasks-details-condition"
                ></div>
                <div class="task-content">${e.condition}</div>
              </div>
              ${e.watchUrls?.length?i`<div class="url-section">
                    <div
                      class="section-toggle"
                      data-l10n-id="smartwindow-tasks-details-pages"
                    ></div>
                    <div class="url-chips">
                      ${e.watchUrls.map(t=>i`<smartwindow-chip
                            type="source"
                            label=${e.watchUrlTitles?.[t]??this.#Y(t)}
                            .iconSrc=${`page-icon:${t}`}
                            title=${t}
                            .href=${t}
                          ></smartwindow-chip>`)}
                    </div>
                  </div>`:t}
              <div class="monitor-row">${this.#de()}</div>`}
        ${this.editing?t:this.#se()}
        ${!this.editing&&n?i`<p
              id="check-limit-reason"
              class="check-limit-reason"
              data-l10n-id=${S(n.errorCode)}
            ></p>`:t}

        <div class="monitor-card-actions">
          ${this.editing?t:i`<moz-button
                  id="edit-button"
                  type="default"
                  @click=${this.#B}
                  data-l10n-id="smartwindow-tasks-edit-button"
                  data-l10n-attrs="label"
                ></moz-button>
                <moz-button
                  id="pause-button"
                  type="default"
                  ?disabled=${e.status?.kind===`paused`&&!this.canResume}
                  @click=${()=>{let t=e.status?.kind===`paused`;this.#A(`agent-monitor-item:pause`,{id:e.id,paused:!t})}}
                  data-l10n-id=${e.status?.kind===`paused`?`smartwindow-tasks-resume-button`:`smartwindow-tasks-pause-button`}
                  data-l10n-attrs="label"
                ></moz-button>
                <moz-button
                  id="check-now-button"
                  type="default"
                  ?disabled=${!!n}
                  @click=${()=>this.#A(`agent-monitor-item:check-now`,{id:e.id})}
                  data-l10n-id="smartwindow-tasks-check-now-button"
                  data-l10n-attrs="label"
                ></moz-button>`}

          <span class="spacer"></span>
          ${this.editing?i` <moz-button
                  id="cancel-edit-button"
                  type="secondary"
                  @click=${this.#B}
                  data-l10n-id="smartwindow-tasks-form-cancel-button"
                  data-l10n-attrs="label"
                ></moz-button
                ><moz-button
                  type="primary"
                  @click=${this.#$}
                  data-l10n-id="smartwindow-tasks-form-save-button"
                  data-l10n-attrs="label"
                ></moz-button>`:i`
                <moz-button
                  class="delete-button"
                  type="icon"
                  iconsrc="chrome://global/skin/icons/delete.svg"
                  data-l10n-id="smartwindow-tasks-delete-button"
                  data-l10n-attrs="aria-label"
                  @click=${()=>this.#A(`agent-monitor-item:delete`,{id:e.id})}
                ></moz-button>
              `}
        </div>
      </div>
    `}render(){return i`
      <link
        rel="stylesheet"
        href="${p}"
      />
      ${this.mode===`create`?this.#me():this.#he()}
    `}},customElements.define(`agent-monitor-item`,Q)})))()}export{z as n,$ as t};