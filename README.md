# Web Connect v1.4

For automatic pairing and deployment see [SMART-CONNECT-SETUP.md](SMART-CONNECT-SETUP.md). The older instructions below describe manual fallback.

# MirrorExpand Web Connect v1.3

Experimental companion for MirrorExpand Desktop v2.8 (`com.mirrorexpand`). Official portal: https://access.mirrorexpand.com/.

## Deploy
Upload index.html, style.css, client.js, ui.js, icon.png and README.md to the root of the GitHub repository `mirrorexpand/MirrorExpand-WebConnect`. Keep the existing CNAME file. Deploy main / root in GitHub Pages and enforce HTTPS. Refresh with Ctrl+F5 after deployment.

## Connect
1. Put the PC (Ethernet or Wi-Fi) and phone (Wi-Fi) on the same trusted LAN. Open the portal on PC and Web Connect on the phone.
2. Generate a fresh browser offer, copy the entire JSON privately to the phone, paste it and approve. Wait for ICE gathering to finish (up to 30 seconds).
3. Copy or share the phone answer privately. Return to MirrorExpand; do not close it or swipe it away. Paste the answer into the PC and click Connect once.
4. Wait for both devices to report readiness, then press Start Desktop on the phone. Keep the desktop visible on the phone for capture. Click video to focus keyboard; fullscreen is optional.
5. Disconnect when finished. On failure reset both sides and exchange fresh messages.

## Diagnostics
Stable signaling only means SDP exchange succeeded. ICE connected and an open data channel are required for readiness. Check candidate types and route in browser diagnostics and local IP / ICE status on phone. If ICE fails, try same non-guest Wi-Fi, disable VPN temporarily, check router client isolation and firewall rules for local WebRTC traffic. Do not disable the firewall globally. Compare results with split-screen during pairing. Do not publish SDP or private addresses.

## Limits and privacy
Uses Google public STUN to assist candidate discovery; no TURN relay or cloud signaling. STUN can see network address metadata, but does not carry desktop frames. Direct connection is not guaranteed. Manual pairing only; no accounts. WebRTC encrypts traffic; exchange SDP privately with a trusted peer. Temporary app switching no longer explicitly destroys the session, but Android can suspend or kill the process; no foreground service or guaranteed background connection. Streaming pauses while the activity is stopped. PixelCopy/JPEG/canvas streaming remains experimental, about 6 FPS target. Only MirrorExpand's own workspace is captured. No independent virtual display. Android build and real-device WebRTC tests remain pending.

## v1.3.1 / Android v2.8.2
Choose matching Local network or STUN assisted mode on both devices. Generate a fresh offer, paste on phone, generate and copy answer promptly, paste on PC and Connect. If ICE fails, reset both and repeat; no automatic ICE restart or TURN relay is provided. Keep phone visible during negotiation where possible. Deploy all files to repository root and retain CNAME.
