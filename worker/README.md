# Quant Path - chat proxy (Cloudflare Worker)

The static site can't hold an API key, so this tiny Worker is the chatbot's brain.
It keeps `ANTHROPIC_API_KEY` as an encrypted Cloudflare secret and streams Claude's
answer back to the page.

- Model: `claude-sonnet-5`
- Thinking: adaptive, `display: "omitted"` (reasoning hidden - answers only)
- Effort: `high`
- Grounding: the page sends the currently-open lesson text; the Worker anchors the answer on it.

## Deploy (one time)

From this `worker/` folder:

```bash
# 1. Log in to your Cloudflare account (opens a browser)
npx wrangler login

# 2. Store the Claude API key as an encrypted secret (paste when prompted).
#    It is never written to any file or committed.
npx wrangler secret put ANTHROPIC_API_KEY

# 3. Store the shared client token (abuse speed-bump). Paste any random string;
#    you'll put the SAME string into assets/chat.js below.
npx wrangler secret put CLIENT_TOKEN

# 4. Deploy
npx wrangler deploy
```

`wrangler deploy` prints a URL like:

```
https://quant-path-chat.<your-subdomain>.workers.dev
```

## Wire the URL into the page

Open `assets/chat.js` and replace the placeholder:

```js
var ENDPOINT = window.QP_CHAT_ENDPOINT ||
  "https://quant-path-chat.YOUR-SUBDOMAIN.workers.dev";  // <- your deployed URL

var CLIENT_TOKEN = window.QP_CHAT_TOKEN ||
  "CHANGE-ME-any-random-string";  // <- SAME string you gave to `wrangler secret put CLIENT_TOKEN`
```

Then commit + push the site. Done - the "Ask the tutor" button appears bottom-right.

## Notes

- CORS is locked to `ALLOWED_ORIGINS` in `wrangler.toml` (default: your GitHub Pages origin).
  Add more origins comma-separated if you also serve the page elsewhere (e.g. a local dev URL).
- To rotate the key: re-run `npx wrangler secret put ANTHROPIC_API_KEY`.
- Cost control lives in `src/index.js`: `MAX_TOKENS`, `MAX_LESSON_CHARS`, `MAX_TURNS`.
