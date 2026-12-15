# Automatic Connect Stability Edition

Deploy server v1.1 first: extract, open terminal, run `npm install`, `npx wrangler login` (if needed), `npx wrangler deploy`. Keep existing Worker name and SIGNAL binding/migration. Verify root JSON version 1.1. Upload website v1.4.1 files to GitHub Pages root, preserve CNAME, hard refresh. Build Android v2.9.1 in Android Studio using existing signing key. Open Web Connect, choose Automatic on both devices, create code, enter on PC, compare verification and approve. Start Desktop only when enabled.

Automatic uses STUN plus host candidates; Local network only disables STUN. No TURN relay. If ICE fails, check Ethernet/Wi-Fi subnet, guest network isolation, VPN and firewall. mDNS candidate acceptance is logged; no browser privacy settings are bypassed. Send diagnostics from both sides, including Sent/ack, Accepted remote and Rejected remote. Do not share session tokens. Manual pairing removed. Two ICE restart attempts; new code required after session expiration.

Experimental: syntax checks only for clients; Android compilation and live WebRTC not verified.
