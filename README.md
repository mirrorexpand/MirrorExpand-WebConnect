# MirrorExpand — Web Connect

**Your Android desktop, in your browser.**

[![Web Connect](https://img.shields.io/badge/Web%20Connect-v1.5.2-2F6FED)](https://access.mirrorexpand.com/)
![Android](https://img.shields.io/badge/Android-v3.0.2-3DDC84)
![Status](https://img.shields.io/badge/Status-Experimental-orange)

**Performance & Audio Edition** · [Open Web Connect](https://access.mirrorexpand.com/)

MirrorExpand extends an Android device into a desktop-style workspace. Web Connect displays the independent landscape workspace in a computer browser while the phone acts as a touchpad. The original wired external-display mode remains available in the Android app.

## Current versions

| Component | Version |
| --- | --- |
| MirrorExpand Desktop | 3.0.2 (version code 27) |
| Web Connect | 1.5.2 |
| Signal Server | 1.1 |

Local network and USB tethering were confirmed working by the developer on Android 3.0.1 / Web Connect 1.5.1. This newer performance and audio build is experimental and requires regression testing.

## Features

- Independent landscape desktop using an app-owned Android virtual display, with adjustable resolution and DPI.
- Phone touchpad, browser mouse and keyboard, original desktop widgets, dock and app drawer.
- Automatic six-digit pairing with verification and explicit phone approval; no manual SDP exchange.
- USB tethering, local network and STUN-assisted automatic connection modes.
- Clean container fullscreen without native video playback controls; press Esc to exit.
- Single rendered desktop cursor inside the browser workspace.
- Selectable 24, 30 and 60 FPS targets, adaptive video bitrate, capture backpressure and thermal throttling.
- Experimental eligible Android playback audio streaming, browser volume and mute controls.
- Connection diagnostics including ICE route, RTT, FPS, jitter and audio received bytes.

## Requirements

- MirrorExpand Desktop 3.0.2 installed on a compatible Android device (minimum Android 8; playback capture requires Android 10 or newer).
- A modern WebRTC-capable desktop browser, such as Chrome or Edge.
- A trusted local network or a USB data cable with USB tethering support.
- Internet access for the hosted website and signaling service, even when media uses a local route.

## Connect your desktop

| Mode | Setup |
| --- | --- |
| Local network | Connect both devices to the same reachable Wi-Fi/LAN. Select Local network only in the browser. |
| USB Web Connect | Connect a USB data cable, enable USB tethering in Android settings, and select USB Web Connect (tethering) in the browser. |
| Automatic | Select Automatic (STUN assisted) for network discovery and fallback. |
| Wired display | Connect a compatible HDMI or USB-C display directly to the phone; the browser is not required. |

1. Open Web Connect on the phone and choose desktop resolution, DPI and frame rate. Start with 720p, 160 DPI and 24 FPS.
2. Create a six-digit pairing code on the phone.
3. Open [access.mirrorexpand.com](https://access.mirrorexpand.com/) on the computer, select the desired network mode, enter the pairing code and click **Connect with code**. The phone follows the browser's mode.
4. Compare the verification codes and approve the computer in the phone popup. Do not type the verification code into the phone.
5. Wait until the connection is ready, then press **Start Desktop** on the phone.
6. Click the browser desktop to focus keyboard input. Use **Fullscreen** for the immersive workspace and Esc to exit. Disconnect when finished.

Local and USB retries can enable STUN-assisted discovery. USB tethering is a network transport, not direct WebUSB or ADB. To test a USB-only route, disconnect Wi-Fi and other computer network links while keeping internet access through tethering if available. Check the selected ICE route; interface names alone do not prove USB routing.

## PC speaker audio (experimental)

1. Select **Stream eligible playback audio to PC** on the phone before Start Desktop.
2. Grant Android recording and capture consent; choose entire screen if offered.
3. Click **Enable PC audio** in the browser and adjust the volume.
4. Test an unprotected local music file and check audio received bytes in diagnostics.
5. Stop the session or use the Android capture notification to end capture.

The service captures eligible application playback, not microphone audio. Protected content or apps that prohibit capture may be silent. Phone speakers may continue playing while PC audio is enabled. Exclusive PC speaker routing is not implemented. Leave capture disabled for phone-only playback, or mute the browser to silence PC output.

## Performance and troubleshooting

| Symptom | Suggested action |
| --- | --- |
| Pairing fails | Confirm matching versions, internet access and verification approval. Create a fresh pairing code. |
| ICE fails | Check candidate-pair diagnostics, network reachability, AP isolation and applicable firewall rules. Do not disable the firewall globally. Try Automatic mode. |
| USB fails | Verify the cable supports data, USB tethering is enabled and the computer has a tethering network interface. |
| Desktop lags | Start at 720p/24 FPS; compare USB and LAN, check RTT, jitter and actual FPS. |
| No PC audio | Check Android consent, browser Enable PC audio, volume and audio received bytes; test eligible local media. |
| No independent desktop | Check Android display compatibility and diagnostics. The app does not silently fall back to phone mirroring. |
| Old interface | Hard refresh with Ctrl+F5 after deploying all website files together. |

FPS values are targets, not guaranteed throughput. Severe thermal status (3 or above) limits capture to 15 FPS. Keep the phone foreground during streaming. Resolution and DPI changes apply when starting the desktop and may reload the workspace.

## Architecture and privacy

The existing DeskPresentation/DeskHost renders the workspace on a private virtual display. PixelCopy captures the presentation window; JPEG frames are decoded into a WebView canvas and transmitted using WebRTC. Eligible playback PCM from AudioRecord is bridged through Web Audio to a WebRTC audio track. Cloudflare handles signaling, not desktop media relay. Use trusted networks and approve only your own computer. No account is required. Capture requires explicit Android consent.

## Deployment

### GitHub Pages

Upload the complete Web Connect 1.5.2 website files to the root of [MirrorExpand-WebConnect](https://github.com/mirrorexpand/MirrorExpand-WebConnect). Retain `CNAME` and the existing GitHub Pages configuration. Hard refresh the live website after deployment.

### Android Studio

Open the Android 3.0.2 project with Android Studio, JDK 17 and Android SDK 36. Sync Gradle, build and install using the existing signing key to retain app data. Application ID: `com.mirrorexpand`.

### Signal Server

Keep Signal Server 1.1 at [the existing Worker endpoint](https://mirrorexpand-signal.mirrorexpand-com.workers.dev/). No Cloudflare or DNS changes are required for this release.

## Known limitations and roadmap

- Native hardware-assisted encoding and direct surface streaming are not implemented; the JPEG/WebView pipeline remains.
- Audio and video are independently buffered; precise lip synchronization is not guaranteed.
- Exclusive PC audio routing, offline pairing, forced USB interface binding and direct USB transport remain future work.
- Native external games are not streamed in wireless mode. Android/OEM private display and widget compatibility varies.
- Android compilation, v3.0.2 live audio, latency improvements and connection regression tests have not been verified in the build environment.

## Additional documentation

- [Performance & Audio test guide](PERFORMANCE-AUDIO.md)
- [Local connectivity guide (previous release reference)](LOCAL-PERFORMANCE.md)
- [Smart Connect setup (historical reference)](SMART-CONNECT-SETUP.md)

The instructions in this README supersede older version-specific setup instructions.
