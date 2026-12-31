import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{f as t,u as n}from"./lit.all-Co4HOUmF.js";import{t as r}from"./chat-assistant-error-B2MJgDGh.js";var i,a,o,s,c,l,u,d,f;function p(){return(p=e((()=>{t(),r(),i={title:`Domain-specific UI Widgets/AI Window/Chat Assistant Error`,component:`chat-assistant-error`,argTypes:{error:{control:`object`},actionButton:{control:`object`},errorText:{control:`object`}},parameters:{fluent:`
smartwindow-assistant-error-generic-header = Something went wrong. Please try again.
smartwindow-assistant-error-budget-header = You’ve reached today’s chat limit.
smartwindow-assistant-error-budget-body = You can still browse in this window. Chat will be available again after midnight ET.
smartwindow-assistant-error-rate-limit-header = Smart Window needs a moment
smartwindow-assistant-error-rate-limit-body = Too many requests right now.
smartwindow-assistant-error-rate-limit-countdown = Trying again in { $seconds } seconds.
smartwindow-assistant-error-guests-disabled-header = AI features are temporarily unavailable without an account
smartwindow-assistant-error-guests-disabled-body = Sign in or create a Mozilla account to keep using this and other AI features. You can still browse in Smart Window.
smartwindow-assistant-error-guest-pool-header = AI features aren’t available without an account right now
smartwindow-assistant-error-guest-pool-body = Try again later, or sign in or create a Mozilla account to keep going now.
smartwindow-assistant-error-guest-budget-header = Daily AI limit reached
smartwindow-assistant-error-guest-budget-body = Without an account, AI features have a daily limit. Try again at { DATETIME($resetTime, hour: "numeric", minute: "numeric") }, or sign in or create a Mozilla account to keep going now.
smartwindow-assistant-error-max-length-header = It’s time to start a new chat. This one’s reached its length limit.
smartwindow-retry-btn = Try Again
smartwindow-clear-btn = New chat
smartwindow-signin-btn = Sign in
    `}},a=({error:e,errorText:t,actionButton:r})=>n`
  <chat-assistant-error
    .error=${e}
    .errorText=${t}
    .actionButton=${r}
  ></chat-assistant-error>
`,o=a.bind({}),o.args={error:{error:`generic error message that is not a number`},errorText:{header:`smartwindow-assistant-error-generic-header`},actionButton:{label:`smartwindow-retry-btn`}},s=a.bind({}),s.args={error:{error:1},errorText:{header:`smartwindow-assistant-error-budget-header`,body:`smartwindow-assistant-error-budget-body`}},c=a.bind({}),c.args={error:{error:2}},l=a.bind({}),l.args={error:{error:15}},u=a.bind({}),u.args={error:{error:11,isGuest:!0}},d=a.bind({}),d.args={error:{error:1,isGuest:!0,resetTime:Date.UTC(2026,0,16,5,20)}},f=a.bind({}),f.args={error:{error:3},errorText:{header:`smartwindow-assistant-error-max-length-header`},actionButton:{label:`smartwindow-clear-btn`}}})))()}p();export{s as Budget,o as Default,d as GuestBudget,u as GuestPool,l as GuestsDisabled,f as MaxLength,c as RateLimit,i as default};