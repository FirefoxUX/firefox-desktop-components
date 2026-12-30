import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{b as t,f as n,u as r}from"./lit.all-Co4HOUmF.js";import{c as i,o as a}from"./iframe-BOTjMrHQ.js";import{n as o}from"./moz-button-jq8dZfzF.js";import{t as s}from"./panel-list-Dpt1nsfl.js";var c;function l(){return(l=e((()=>{c=``+new URL(`smartwindow-more-menu-C9ry2I30.css`,import.meta.url).href})))()}var u,d,f,p,m;function h(){return(h=e((()=>{l(),n(),i(),s(),o(),{AIWINDOW_TOPIC:u}=ChromeUtils.importESModule(`moz-src:///browser/components/aiwindow/ui/modules/AIWindowConstants.sys.mjs`),d=`history-menu`,f=`fullpage-chats-menu`,p=`fullpage-more-menu`,m=class extends a{static properties={mode:{type:String,reflect:!0},recentChats:{type:Array},suggestionsMode:{type:String},view:{type:String,state:!0}};constructor(){super(),this.mode=`sidebar`,this.recentChats=[],this.view=`main`}connectedCallback(){super.connectedCallback(),u&&Services.obs.addObserver(this.#e,u.CONVERSATION_SAVED)}disconnectedCallback(){u&&Services.obs.removeObserver(this.#e,u.CONVERSATION_SAVED),super.disconnectedCallback()}#e=()=>{let e=this.mode===`fullpage`?f:d;this.shadowRoot?.getElementById(e)?.open&&(this.mode===`fullpage`||this.view===`chats`)&&this.#n()};#t(e,t){this.dispatchEvent(new CustomEvent(`smartwindow-more-menu:${e}`,{detail:t,bubbles:!0,composed:!0}))}#n=()=>this.#t(`request-recent-chats`);#r=()=>this.#t(`new-chat`);#i=()=>this.#t(`view-all-chats`);#a=()=>this.#t(`open-settings`);#o(e){this.#t(`open-chat`,{conversationId:e})}#s=()=>{this.view=`main`,this.#n()};#c(e){e.stopPropagation(),this.#n(),this.view=`chats`}#l(e){e.stopPropagation(),this.view=`main`}#u(e){e.stopPropagation(),this.view=`suggestions`}#d(e){let n=e.pageUrl&&!e.pageUrl.startsWith(`about:`),i=n?`page-icon:${e.pageUrl}`:`chrome://browser/content/firefoxview/view-chats.svg`;return r`<panel-item
      icon
      class="history-menu-chat ${n?`chat-overlay`:``}"
      style=${t({"--panel-item-icon-url":`url("${i}")`})}
      @click=${()=>this.#o(e.id)}
      >${e.title}</panel-item
    >`}#f(){return r`
      ${this.recentChats.map(e=>this.#d(e))}
      ${this.recentChats.length?r`<hr />`:``}
      <panel-item
        icon
        style=${t({"--panel-item-icon-url":`url('chrome://browser/skin/history.svg')`})}
        data-l10n-id="aiwindow-history-menu-view-all-chats"
        @click=${this.#i}
      ></panel-item>
    `}#p(){return r`
      <panel-item
        class="history-menu-nav"
        data-l10n-id="aiwindow-history-menu-chat-history"
        @click=${this.#c}
      ></panel-item>
      ${this.suggestionsMode?r`<panel-item
            class="history-menu-nav"
            @click=${this.#u}
            data-l10n-id="smart-actions-placement"
          ></panel-item>`:``}
      <panel-item
        data-l10n-id="aiwindow-history-menu-settings"
        @click=${this.#a}
      ></panel-item>
    `}#m(){return r`
      ${this.#h(`smart-actions-placement`)}
      <hr />
      ${[[`toolbar`,`smart-actions-placement-toolbar`],[`sidebar`,`smart-actions-placement-sidebar`]].map(([e,t])=>r`<panel-item
            ?checked=${this.suggestionsMode===e}
            @click=${()=>this.#t(`set-suggestions`,{mode:e})}
            data-l10n-id=${t}
            type="checkbox"
          ></panel-item>`)}
    `}#h(e){return r`
      <div class="history-menu-header">
        <moz-button
          class="history-menu-back"
          type="ghost icon"
          iconsrc="chrome://global/skin/icons/arrow-left.svg"
          data-l10n-id="aiwindow-history-menu-back"
          data-l10n-attrs="tooltiptext,aria-label"
          @click=${this.#l}
        ></moz-button>
        <span
          class="history-menu-header-title"
          data-l10n-id=${e}
        ></span>
      </div>
    `}#g(){return r`
      ${this.#h(`aiwindow-history-menu-chat-history`)}
      <hr />
      ${this.#f()}
    `}#_(){return r`
      <moz-button
        data-l10n-id="aiwindow-history-menu"
        data-l10n-attrs="tooltiptext,aria-label"
        class="history-menu-button"
        type="ghost icon"
        iconsrc="chrome://global/skin/icons/more.svg"
        .menuId=${d}
      ></moz-button>
      <panel-list
        id=${d}
        class="history-menu"
        @shown=${this.#s}
      >
        ${{chats:()=>this.#g(),suggestions:()=>this.#m()}[this.view]?.()??this.#p()}
      </panel-list>
    `}#v(){return r`
      <moz-button
        class="fullpage-action-button"
        type="ghost"
        size="small"
        iconsrc="chrome://browser/content/aiwindow/assets/new-chat.svg"
        data-l10n-id="aiwindow-fullpage-new-chat"
        @click=${this.#r}
      ></moz-button>
      <moz-button
        class="fullpage-action-button"
        type="ghost"
        size="small"
        iconsrc="chrome://browser/skin/history.svg"
        data-l10n-id="aiwindow-fullpage-chat-history"
        .menuId=${f}
        @click=${this.#n}
      ></moz-button>
      <panel-list id=${f} class="history-menu">
        ${this.#f()}
      </panel-list>
      <moz-button
        class="fullpage-action-button"
        type="ghost"
        size="small"
        iconsrc="chrome://global/skin/icons/more.svg"
        data-l10n-id="aiwindow-fullpage-more"
        .menuId=${p}
      ></moz-button>
      <panel-list id=${p} class="history-menu">
        <panel-item
          data-l10n-id="aiwindow-history-menu-settings"
          @click=${this.#a}
        ></panel-item>
      </panel-list>
    `}render(){return r`
      <link
        rel="stylesheet"
        href="${c}"
      />
      ${this.mode===`fullpage`?this.#v():this.#_()}
    `}},customElements.define(`smartwindow-more-menu`,m)})))()}var g,_,v,y,b;function x(){return(x=e((()=>{n(),h(),g={title:`Domain-specific UI Widgets/AI Window/Smartwindow More Menu`,component:`smartwindow-more-menu`,argTypes:{mode:{options:[`sidebar`,`fullpage`],control:{type:`radio`}},recentChats:{control:`object`}},parameters:{status:`in-development`,fluent:`
aiwindow-history-menu =
    .tooltiptext = More options
    .aria-label = More options
aiwindow-history-menu-chat-history = Chat history
aiwindow-history-menu-back =
    .tooltiptext = Back
    .aria-label = Back
aiwindow-history-menu-view-all-chats = View all chats
aiwindow-history-menu-settings = Smart Window settings
aiwindow-fullpage-new-chat =
    .label = New chat
aiwindow-fullpage-chat-history =
    .label = Chat history
aiwindow-fullpage-more =
    .label = More
    .title = More
    `}},_=({mode:e,recentChats:t})=>r`
  <div style="padding: 40px; position: relative;">
    <smartwindow-more-menu
      mode=${e}
      .recentChats=${t}
    ></smartwindow-more-menu>
  </div>
`,v=[{id:`1`,title:`Eggplant Adobo shopping list`,pageUrl:`https://example.com/`},{id:`2`,title:`Figma tutorials`,pageUrl:`https://figma.com/`},{id:`3`,title:`Trip planning`,pageUrl:null}],y=_.bind({}),y.args={mode:`sidebar`,recentChats:v},b=_.bind({}),b.args={mode:`fullpage`,recentChats:v}})))()}x();export{b as Fullpage,y as Sidebar,g as default};