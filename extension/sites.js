// Selectors per platform. If a site redesigns and stops blurring, edit its line here.
const FAAH_SITES = {
  "web.whatsapp.com": '#pane-side [role="row"], #pane-side [role="listitem"], #main [data-id], #main .message-in, #main .message-out',
  "web.telegram.org": '.chatlist-chat, .bubble-content, .ListItem.chat-item-clickable, .message-content',
  "messenger.com": '[role="row"], [role="grid"] [role="gridcell"]',
  "facebook.com": '[role="grid"] [role="row"], [aria-label^="Messages in"] [role="row"]',
  "instagram.com": '[role="row"], [role="listbox"] [role="option"], [role="listitem"]',
  "discord.com": '[id^="chat-messages-"], a[href^="/channels/@me/"]',
  "app.slack.com": '.c-message_kit__gutter, .p-channel_sidebar__channel',
  "teams.microsoft.com": '[data-tid="chat-pane-message"], [data-tid="chat-list-item"], [role="treeitem"]',
  "teams.live.com": '[data-tid="chat-pane-message"], [data-tid="chat-list-item"], [role="treeitem"]',
  "teams.cloud.microsoft": '[data-tid="chat-pane-message"], [data-tid="chat-list-item"], [role="treeitem"]',
  "chat.google.com": '[data-topic-id], [data-group-id]',
  "messages.google.com": 'mws-message-wrapper, mws-conversation-list-item',
  "x.com": '[data-testid="messageEntry"], [data-testid="conversation"], [data-testid^="dm-"]',
  "linkedin.com": '.msg-s-event-listitem, .msg-conversation-listitem',
  "snapchat.com": '[role="listitem"]'
};
const FAAH_GENERIC = '[role="row"], [role="listitem"], [class*="message" i]';
const FAAH_AI = {
  "chatgpt.com": "[data-message-author-role], [data-testid^=\"conversation-turn\"], nav a[href^=\"/c/\"]",
  "claude.ai": "[data-testid=\"user-message\"], .font-claude-response, .font-claude-message, a[href^=\"/chat/\"]",
  "gemini.google.com": "user-query, model-response, [data-test-id=\"conversation\"]",
  "perplexity.ai": ".prose, a[href^=\"/search/\"]",
  "copilot.microsoft.com": "[data-content=\"user-message\"], [data-content=\"ai-message\"]",
  "chat.deepseek.com": ".ds-message, .ds-markdown",
  "grok.com": ".message-bubble, a[href^=\"/c/\"]",
  "chat.mistral.ai": "[data-message-author-role], .prose",
  "poe.com": "[class*=\"Message_\"]",
  "meta.ai": "[dir=\"auto\"]"
};
const FAAH_PAGE = 'p, li, h1, h2, h3, h4, h5, h6, a, span, td, th, pre, blockquote, label, button, img, video, canvas, svg, input, textarea, iframe, div:not(:has(div))';
