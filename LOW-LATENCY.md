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
