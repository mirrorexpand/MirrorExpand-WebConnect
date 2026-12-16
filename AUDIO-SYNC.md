# MirrorExpand v3.3 / Web Connect v1.8 — Audio Sync Preview

Based on v3.2 / v1.7. Signal Server v1.1 unchanged. Existing JPEG/WebView compatibility streaming remains the only engine.

## Audio
Before starting mirroring choose Phone only, Both devices, or PC only (manual experiment) in Android. Approve playback capture for the latter two. In the browser select Both devices or PC only to enable playback; Phone only mutes browser audio. PC-only is NOT exclusive routing: manually lower Android media volume after confirming PC audio, and restore it if capture becomes silent. No automatic system volume changes. No global audio disable is claimed. Capture is limited to eligible apps and Android 10+.

Browser attaches audio and video tracks to one media element to allow browser synchronization; exact lip sync is not guaranteed. Sender discards excessive queued audio and cancels scheduled sources on flush. Audio jitter diagnostics added. Instant PC cursor checked by default; existing hover-based remote cursor behavior retained.

## Test
Install Android v3.3 with existing signing key; deploy all website files, refresh browser. Pair as before. Test Phone only, Both devices, manual PC-only experiment, video lip sync, reconnect, wired display, USB and Wi-Fi. Restore phone media volume manually after experiment. Compare audio jitter and RTT in diagnostics.

## Limits
No native GPU/WebRTC rewrite, exclusive PC routing, native PCM-to-Opus integration, precise A/V clock correction or new adaptive FPS profiles. Android compilation and device tests not performed. Browser JS and sender JS syntax checked; ZIP integrity checked.
