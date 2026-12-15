# MirrorExpand Web Connect

**Wireless browser-based desktop for MirrorExpand Android**

[Open Web Connect](https://access.mirrorexpand.com/) · [Repository](https://github.com/mirrorexpand/MirrorExpand-WebConnect)

Web Connect v1.2 is an experimental companion to MirrorExpand Desktop v2.7 (`com.mirrorexpand`). It streams the app's own desktop workspace to a computer browser and forwards mouse and keyboard input over WebRTC. No desktop software, mandatory account, root access or paid signaling service is required for the intended local-network setup.

## Requirements

- Android phone running MirrorExpand Desktop v2.7 (minimum Android 8.0 / API 26), with updated Android System WebView.
- Computer with a current Chrome or Edge browser (recommended for initial testing).
- Both devices on the same trusted local network, with peer-to-peer traffic permitted. Avoid isolated guest Wi-Fi networks.
- Internet access to load the GitHub Pages client and a trusted private way to exchange pairing messages between devices.

## 1. Website deployment (repository owner)

1. Extract `MirrorExpand-WebConnect-v1.2.zip`.
2. Open the [repository](https://github.com/mirrorexpand/MirrorExpand-WebConnect).
3. Choose **Add file → Upload files** and upload all six files (`index.html`, `style.css`, `client.js`, `ui.js`, `icon.png`, `README.md`) directly to the repository root. Commit the changes to `main`.
4. Open [Settings → Pages](https://github.com/mirrorexpand/MirrorExpand-WebConnect/settings/pages).
5. Under Build and deployment, choose **Deploy from a branch**, `main`, `/ (root)`, then Save. Skip this step if already configured.
6. Wait for the Pages deployment to succeed in the Actions tab. Open the [live website](https://access.mirrorexpand.com/) and confirm that the Generate offer button appears.

```text
MirrorExpand-WebConnect/
├── index.html
├── client.js
├── style.css
├── ui.js
├── icon.png
└── README.md
```

GitHub Pages hosts only the static client. Do not upload Android signing keys, pairing messages or private app data. No separate signaling server, STUN or TURN configuration is used by this release.

## 2. Android setup

1. Obtain the MirrorExpand Desktop v2.7 Android Studio project from the project maintainer. The Android source is not included in this website repository.
2. Extract the Android ZIP and open its project folder in Android Studio.
3. Use JDK 17 and install Android SDK 36. Synchronize Gradle; the project archive includes wrapper properties but not a complete command-line wrapper, so a compatible local Gradle setup may be needed.
4. Build and run on your Android device. To retain existing app data, install over the previous version only if the signing key matches; do not uninstall without backing up important data.
5. Open **Web Connect — browser desktop** from the app home screen, or use the Web Connect control in the existing desktop.

Android compilation and end-to-end device testing of this experimental release have not yet been independently verified.

## 3. Pair the phone and computer

1. Connect both devices to the same trusted LAN.
2. Open https://access.mirrorexpand.com/ on the computer.
3. Click **1. Generate offer / reconnect** and wait for `Offer ready`.
4. Click **Copy offer**. Privately transfer the entire JSON message to your phone (do not use a public post or issue).
5. In the Android Web Connect dialog, paste the message into **Paste browser offer**.
6. Select **720p max** (default), **1080p max** or **480p max**.
7. Tap **Approve and create answer**. Wait for the answer to appear, then tap **Copy answer**.
8. Privately transfer the entire answer to the computer and paste it into **Paste phone answer**.
9. Click **2. Connect** in the browser, then tap **Return to desktop** on the phone. The pairing dialog must be closed for capture and remote input to work.
10. Wait for the browser connection status to indicate connected and for the desktop video to appear. Keep the phone in the desktop activity.

The offer and answer are WebRTC session descriptions, not short pairing codes. Generate a fresh offer for each new connection. Manual exchange replaces a signaling server.

## 4. Desktop controls

| Control | Action |
| --- | --- |
| Left click | Click desktop items |
| Right click | Send a long-press action (context menu where supported) |
| Left-button drag | Move or resize supported desktop items |
| Mouse wheel | Scroll |
| Keyboard | Click the video first to focus it; type into supported fields |
| Navigation keys | Arrows, Tab, Enter, Backspace, Delete, Home, End, Page Up/Down |
| Ctrl / Command + letter | Forward supported Ctrl shortcuts |
| Fullscreen | Click **Fullscreen**; press Esc to exit |
| Disconnect | Click **Disconnect** or use the phone's Web Connect dialog |

Not all browser shortcuts, modifier combinations, IME input or third-party app controls are supported. Alt combinations are not forwarded by this client.

## 5. Resolution and performance

The Android resolution selector caps the stream at approximately 854×480, 1280×720 or 1920×1080 while preserving aspect ratio. It does not change Android's physical or virtual display resolution. Adjust the workspace width separately in the existing desktop settings.

This build uses PixelCopy, JPEG frame transfer and WebRTC canvas capture, targeting roughly 6 frames per second. Actual performance depends on the phone, WebView and network. Start at 480p or 720p if the connection is slow. This is not a hardware-encoded gaming stream.

## 6. Troubleshooting

| Symptom | Suggested action |
| --- | --- |
| Website shows only README or 404 | Confirm index.html and client.js are in the root of main and Pages deployment succeeded. |
| Offer generation fails or ICE gathering times out | Reload the page, try current Chrome/Edge and generate a new offer. |
| Invalid offer or answer | Copy the entire JSON without edits; generate a fresh offer if needed. |
| Sender not ready | Wait briefly, then retry approval in the Android dialog. |
| ICE failed / disconnected | Verify both devices are on the same LAN, disable guest-network isolation if you control the network, and check local firewall rules. Browser mDNS ICE candidates may be incompatible with Android WebView; there is no relay fallback. |
| Connected but black screen | Close the phone pairing dialog using Return to desktop, keep the desktop activity visible and try a lower resolution. Canvas capture or PixelCopy may be unsupported. |
| Keyboard not responding | Click the desktop video first and select a supported editable field. |
| Lag or freezing | Try 480p, reduce competing network traffic and close unnecessary apps. |

To reconnect, click **Generate offer / reconnect**, reopen Web Connect on the phone (Back → Web Connect from the desktop), and repeat the full exchange. Automatic reconnection is not implemented. If wireless mode fails, use the existing wired desktop mode.

## 7. Security and privacy

WebRTC encrypts media and data-channel traffic. Authentication of the intended peer depends on exchanging pairing messages through a trusted private channel and approving only your own computer. Do not share offers or answers publicly. The browser can send remote input while connected; disconnect when finished. GitHub Pages does not relay the desktop stream in this implementation. The client uses local ICE candidates only; internet-wide remote access is not supported.

## 8. Current release status

| Feature | Status |
| --- | --- |
| Desktop video and remote input | Experimental implementation; device testing pending |
| Manual pairing and reconnection | Implemented |
| Fullscreen and stream resolution caps | Implemented |
| Connection / ICE status | Basic diagnostics |
| Six-digit pairing, automatic reconnect | Not implemented |
| STUN/TURN relay, audio streaming | Not implemented |
| Independent virtual display, arbitrary native app capture | Not implemented |
| Hardware video encoding | Not implemented |

## 9. Reporting issues

Use the [GitHub Issues page](https://github.com/mirrorexpand/MirrorExpand-WebConnect/issues). Include Android model and version, MirrorExpand version, browser and WebView versions, network type, selected resolution, connection/ICE status, and steps to reproduce. Remove pairing messages, private IP addresses and personal information from screenshots or logs.

---

**MirrorExpand Project** — Web Connect v1.2 experimental · Companion to MirrorExpand Desktop v2.7.

## Website v1.1

Visual refresh using the Android app icon and desktop palette. Upload all files in this package to the repository root. Compatible with Android v2.7; pairing protocol unchanged.

## v1.2 connection stability

The browser now accepts an answer only while waiting in `have-local-offer`, locks the Connect button during negotiation, and clears old session descriptions after acceptance or disconnect. Generate a fresh offer and phone answer for every new session. A temporary network interruption may recover through ICE; a failed session requires manual pairing again. Diagnostics show signaling, ICE, input channel, video frames and available transport statistics. The pairing panel hides when video starts; Show pairing restores it.

Custom domain: `access.mirrorexpand.com` should be configured in GitHub Pages with HTTPS enforced and a Namecheap CNAME `access` pointing to `mirrorexpand.github.io`. Keep the existing repository CNAME file if present. Relative asset URLs also support the original GitHub Pages project path. No Android code changes are required for the existing v2.7 protocol. Live device compatibility remains unverified.

If the old stable-state error persists, hard refresh (Ctrl+F5), stop the phone session and generate a fresh offer. If ICE connects but video stalls, return to the phone desktop and check decoded frames. Never publish pairing JSON or private network details.
