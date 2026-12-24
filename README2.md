# Setup

## 1. Telegram bot
1. Message @BotFather, send /newbot, copy the token.
2. Send any message to your new bot.
3. Open https://api.telegram.org/bot<TOKEN>/getUpdates and copy chat.id.

## 2. Cloudflare Worker (free plan)
1. Workers & Pages > Create > Worker. Replace the code with worker.js and deploy.
2. Settings > Variables and Secrets: add BOT_TOKEN, CHAT_ID, SITE.
   SITE is only the origin, with no path or trailing slash: https://yourname.github.io
3. Put the Worker URL in config.js.

Never put the bot token in this repository.

## 3. GitHub Pages
Upload all the files to the root of the repository. Settings > Pages > Deploy from branch > main / root.
Send a test order.

## Editing prices
Change them in both script.js and worker.js.
