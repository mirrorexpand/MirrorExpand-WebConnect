# MirrorExpand v3.3 / Web Connect v1.8 — Audio Sync Preview

Based on v3.2 / v1.7. Signal Server v1.1 unchanged. Existing JPEG/WebView compatibility streaming remains the only engine.

## Audio
Before starting mirroring choose Phone only, Both devices, or PC only (manual experiment) in Android. Approve playback capture for the latter two. In the browser select Both devices or PC only to enable playback; Phone only mutes browser audio. PC-only is NOT exclusive routing: manually lower Android media volume after confirming PC audio, and restore it if capture becomes silent. No automatic system volume changes. No global audio disable is claimed. Capture is limited to eligible apps and Android 10+.

Browser attaches audio and video tracks to one media element to allow browser synchronization; exact lip sync is not guaranteed. Sender discards excessive queued audio and cancels scheduled sources on flush. Audio jitter diagnostics added. Instant PC cursor checked by default; existing hover-based remote cursor behavior retained.

## Test
Install Android v3.3 with existing signing key; deploy all website files, refresh browser. Pair as before. Test Phone only, Both devices, manual PC-only experiment, video lip sync, reconnect, wired display, USB and Wi-Fi. Restore phone media volume manually after experiment. Compare audio jitter and RTT in diagnostics.

## Limits
No native GPU/WebRTC rewrite, exclusive PC routing, native PCM-to-Opus integration, precise A/V clock correction or new adaptive FPS profiles. Android compilation and device tests not performed. Browser JS and sender JS syntax checked; ZIP integrity checked.

## Previous release notes

# MirrorExpand Desktop 3.2 / Web Connect 1.7 — Low Latency Preview

This is a partial performance update based on the working 3.1 / 1.6 projects, not a native GPU streaming release. Signal Server 1.1 is unchanged. The original virtual desktop, ImageReader / PixelCopy fallback, app ID and resources are retained.

## Changes
- Move HTTPS signaling off the WebView JavaScript bridge thread using a dedicated executor and asynchronous callbacks with timeout.
- Add an unordered, non-retransmitting WebRTC motion channel for hover movement; drag, click and keyboard remain on the reliable channel. Older senders can use the reliable channel.
- Optional Instant PC cursor checkbox: show the browser cursor and hide the rendered desktop cursor while hovering. Disable if duplicate cursors or phone touchpad issues occur.
- Audio capture reads 20 ms stereo PCM chunks instead of 40 ms; lower requested recording buffer and JS scheduling lead/queue cap. Actual Android minimum buffer may be larger. Audio is still captured with consent and sent via Web Audio / WebRTC, not a new native Opus pipeline.
- Add 15 FPS low-load option, retain adaptive bitrate and thermal FPS limit. Browser diagnostics include motion channel, input queue, video decode time and dropped frames.

## Install and test
Open the Android project in Android Studio, sync and build with SDK 36 and JDK 17. Install with the existing signing key. Deploy all website files to the existing GitHub Pages repository and hard refresh. No DNS or Worker changes. Start with 720p / 24 FPS and audio off. Pair and approve normally, start screen mirroring. Test mouse hover, drag, click and typing; enable Instant PC cursor and test pointer entry/exit. Test phone touchpad and wired display. Repeat over USB tethering and Wi-Fi. Enable audio before starting the desktop, grant Android capture consent, then enable PC audio in browser. Test with eligible local media. Compare diagnostics and perceived latency against 3.1; test 15 FPS if overloaded. Keep 3.1/1.6 backups.

## Not implemented / not verified
Native WebRTC GPU surface capture, explicit hardware H.264 encoding, elimination of JPEG/WebView, native Opus injection, precise A/V sync, exclusive PC audio routing and network-driven adaptive capture FPS are not implemented. Phone playback may continue. Browser codec selection remains negotiated. Android compilation and device tests were not available; JS syntax and archive integrity were checked. No measured latency improvement is claimed. Instant cursor and new motion channel require device validation.
