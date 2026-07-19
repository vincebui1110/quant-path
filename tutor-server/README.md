# Quant Path tutor server

The "brain" behind the in-page chatbot. A standalone Q&A tutor that runs the
Claude Agent SDK using this machine's logged-in Claude, so it bills against your
**subscription** (no pay-as-you-go API credits).

- Port `8788`, own public tunnel hostname, passphrase-gated.
- **Isolated:** `settingSources: []` (does not load your global `~/.claude`
  config) + `allowedTools: []` (no file/bash access) → it only knows general
  quant-finance knowledge + the lesson text the page sends. It cannot reach any
  other project on this machine.
- The chatbot only lives while this machine is on (subscription auth needs the
  local Claude login).

Files: `src/quant.ts` (tutor), `src/quant-server.ts` (server), `start-quant.sh`,
`.quant.env` (your secret, gitignored). Deployed via
`~/Library/LaunchAgents/com.vince.quant-tutor.plist`.

## Install

```bash
cd tutor-server
npm install
```

## Configure the passphrase

```bash
cp .quant.env.example .quant.env
# edit .quant.env -> set QUANT_TUTOR_TOKEN to a strong random string
```

That string is the passphrase the learner types once in the chat widget.

## Run (launchd - survives reboot)

```bash
launchctl unload ~/Library/LaunchAgents/com.vince.quant-tutor.plist 2>/dev/null
launchctl load  ~/Library/LaunchAgents/com.vince.quant-tutor.plist
sleep 3 && curl -s http://localhost:8788/quant/health   # -> {"ok":true,...}
```

## Tunnel (public hostname, no Cloudflare Access)

Ingress in `~/.cloudflared/config.yml`: `quant.nicada.tokyo -> localhost:8788`.
Create the DNS record + restart the tunnel:

```bash
cloudflared tunnel route dns 5bc87ba4-88ca-4240-b39c-99d5111c9849 quant.nicada.tokyo
launchctl kickstart -k gui/$(id -u)/com.vince.team-em-cloudflared
```

Do NOT put a Cloudflare Access app on this hostname - the passphrase protects it,
so the public learning page can reach it cross-origin.

## Frontend wiring

`assets/chat.js` points `ENDPOINT` at `https://quant.nicada.tokyo/quant/chat`.

## Notes
- Change the passphrase: edit `.quant.env` -> `launchctl kickstart -k gui/$(id -u)/com.vince.quant-tutor`.
- Model: `QUANT_MODEL` in `.quant.env` (default `claude-sonnet-5`).
- Logs: `~/Library/Logs/quant-tutor.out.log` / `.err.log`.
