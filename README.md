# MirrorExpand v3.1 / Web Connect v1.6 — Unified Screen Mirroring (experimental)

The browser is a virtual monitor for the original adapted desktop, not a mirror of the phone touchpad. Pair using the six-digit code and matching verification, then press Start Screen Mirroring on Android. Wi-Fi and USB tethering use the same browser button. Direct ICE is attempted first; existing ICE restart logic enables STUN if needed. Internet is still required for Signal Server v1.1. USB tethering must be enabled manually; the browser cannot guarantee USB preference.

The existing private virtual display now retains the newest RGBA ImageReader frame. The sender copies the surface pixels, handles row padding and sends through the existing JPEG/canvas WebRTC pipeline. PixelCopy remains available automatically when frames are unavailable and manually by clearing the experimental surface checkbox. This is not native zero-copy encoding; hardware encoder use is controlled by WebView. Audio capture and volume controls remain experimental and phone audio may continue. Protected apps and native games are not guaranteed to stream. No new permissions, app ID or signing changes.

## Test
1. Back up v3.0.2 and v1.5.2. Install v3.1 with the same signing key; deploy v1.6 website files and hard refresh.
2. Connect on same Wi-Fi, approve verification and start mirroring. Check desktop, touchpad, widgets, mouse, keyboard, fullscreen and diagnostics. Test 720p/24 FPS first.
3. Repeat with USB tethering enabled and Wi-Fi disabled if practical; maintain internet for signaling. Check selected candidate addresses, not merely connection success.
4. Compare surface capture enabled and disabled; check colors, frame stalls and latency. If black or incorrect, disable surface capture and reconnect.
5. Enable playback capture, grant consent and enable PC audio in browser. Test eligible local media. Check wired desktop separately.

Android build and live device tests are pending. Signal Server v1.1 unchanged. Native direct surface-to-encoder streaming, exclusive PC audio, offline pairing and guaranteed USB routing are not implemented.

## Project
https://access.mirrorexpand.com/ · https://github.com/mirrorexpand/MirrorExpand-WebConnect
