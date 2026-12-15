# MirrorExpand Signal Server v1.0 — experimental

Deploy from Windows PowerShell or Command Prompt with Node.js LTS installed. Extract this ZIP, open a terminal in the folder containing wrangler.toml, then run:

```
npm install
npx wrangler login
npx wrangler whoami
npx wrangler deploy
```

Choose the Cloudflare account with the existing mirrorexpand-signal Worker. Wrangler deploys the Worker and creates its SQLite Durable Object binding SIGNAL via the v1 migration. Do not manually add a binding first. Keep the existing workers.dev URL and Namecheap/GitHub Pages settings. Visit https://mirrorexpand-signal.mirrorexpand-com.workers.dev/ and expect JSON with service MirrorExpand Signal and version 1.0. In Cloudflare dashboard check Bindings for SIGNAL. If deployment fails, keep the error and do not delete the existing Worker.

Upload website v1.4 files to GitHub Pages root, preserving CNAME. Install Android v2.9. Choose matching network modes (Local first; STUN assisted if needed). Create a code on phone, enter on PC, compare the verification string, approve on phone, wait for readiness, then Start Desktop. No Messenger needed. Reset both sides to create a fresh session if necessary.

Security: HTTPS, random 256-bit role tokens, phone approval with verification string, six-digit code, per-IP and global join limits, per-token request limits, five-minute signaling expiry, bounded queues, no account. SDP/ICE may contain IP addresses; temporary messages are stored in Cloudflare SQLite and removed on close or expiry cleanup. Do not log request bodies or share tokens. Disable detailed request logging if not needed. Public beta only: abuse controls are basic; single Durable Object is a capacity bottleneck. No TURN relay. Polling exchanges candidates incrementally (~1.2 seconds plus network latency), not WebSocket push. ICE restart is limited to two attempts while signaling session is alive. After expiry, direct streaming can continue but fresh pairing is needed for recovery. Free tier quotas apply; monitor dashboard usage. No guarantee of background WebView execution or cross-network connectivity.
