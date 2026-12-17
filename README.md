# Web Connect sound fix — Desktop 3.6 / website 2.3

- The Sound choice on the computer now controls the phone too (no need to set it on both).
- "Computer only": the phone mutes its own media sound once sound is playing, and unmutes when you switch back or disconnect. If a phone stops sharing sound while muted, the app notices within about 1.5 s, unmutes, and tells the computer to turn the phone volume down instead.
- Turning sound on from the computer shows the "Start now" sound permission on the phone the first time in a session.
- Signal server unchanged (1.2).

---

# Web Connect website 2.2 — tablets as monitors

Works with MirrorExpand Desktop 3.5 and signal server 1.2 (no app or server change needed).
On touch screens (tablets, touch laptops) the desktop can be used by touching it:
- tap = click, drag = drag, hold for half a second = right-click
- two-finger swipe = scroll, two-finger tap = right-click
- the round ⌨ button (bottom right, also in fullscreen) opens the tablet's own keyboard; typing, Backspace and Enter go to the desktop. Predictive keyboards send each word when it's finished.
- the page doesn't scroll or zoom while touching the desktop.
A mouse and keyboard work as before. On a borrowed tablet, untick "Remember this computer" when approving.

---

# Web Connect — MirrorExpand Desktop 3.5 / website 2.1 / signal server 1.2

## New in 3.5 / 2.1 / 1.2
**Hardware video (H.264).** When the computer's browser can decode H.264 (Chrome, Edge, Safari 16.4+, recent Firefox),
the private desktop display draws straight into the phone's hardware H.264 encoder (MediaCodec, Baseline, low latency).
The encoded video goes once, unchanged, over a WebRTC data channel ("h264", ordered, 60 KB pieces) and the browser
decodes it with WebCodecs, then shows it in the same video element (so mouse, keyboard, fullscreen and sound work as
before). No screenshots, no JPEG, no second compression. 6 Mbps at 1280 × 720, 10 Mbps at 1920 × 1080, 60% when hot.
- Falls back to the picture path by itself when the browser can't decode H.264, the phone's encoder can't do the size,
  or decoding keeps failing. Turn it off in Advanced › Hardware video.
- If the network or the computer falls behind, frames are skipped up to the next key frame (asked for at once), so the
  picture never lags further and further behind.
- 854 × 480 became 848 × 477 (encoders like sizes divisible by 16).

**Trusted computers.** When approving a computer, "Remember this computer" (on by default) makes the phone send that
browser a secret over the encrypted channel. Next time: open Web Connect on the phone (it waits for its computers by
itself), then press **Connect to (phone)** in the browser. No code, no approval. The server only sees a hash of a random
phone id (the "room") and a one-time HMAC proof of a random challenge; the phone checks the proof itself. Remove
computers on the phone, or Forget the phone in the browser. Only one computer at a time; a room can't be joined with a
code.

**Deploy in this order:** 1) signal server 1.2 (`npx wrangler deploy`, check the root page says 1.2; 1.1 clients keep
working), 2) website 2.1 files to GitHub Pages (keep CNAME), hard refresh, 3) app 3.5 (versionCode 32).

**Test:** pair with a code (leave Remember ticked) → Advanced › Connection details should show "Remembered …",
"Hardware video (H.264)" and "Video codec avc1…"; in the browser, Connection details show "Video path: hardware H.264".
Disconnect, reopen Web Connect on the phone ("Waiting for your computers…"), press Connect to (phone) in the browser.

---

# Earlier: MirrorExpand Desktop 3.4 / Web Connect website 2.0

Rebuilt on MirrorExpand Desktop 2.6 (app widgets, organized right-click menu) with the Web Connect feature from 3.3, improved.
Signal server 1.1 is unchanged. Web Connect website 1.8 still works with this app; website 2.0 is recommended.

## What changed from 3.3 / 1.8
**Pairing screen (phone)**
- Three steps, a big pairing code, plain status messages and two buttons: Create code and Start mirroring.
- Resolution, text size, smoothness, sound, fast capture, USB tethering and connection details moved under **Advanced settings** and are remembered.
- **Start mirroring by itself** (on by default): mirroring starts as soon as the computer is approved and ready.
- Clearer errors (code expired, too many tries, no internet).

**Picture**
- One reused bitmap and buffer instead of a new 3.7 MB buffer per frame (less heat, fewer stutters).
- Frames that didn't change are not sent; a still desktop sends one frame every 2 seconds.
- While things move, pictures are lighter (JPEG 70); once the desktop is still for 0.35 s, one sharp picture (JPEG 90) is sent so text is crisp.
- Frames and sound go to the sender page as binary data through a message port (androidx.webkit) instead of Base64 text, and are decoded with createImageBitmap. Older WebViews fall back to the 3.3 text path automatically.
- The video track is marked as text content and the encoder keeps resolution under load (up to 6 Mbps) for sharper text.

**Sound**: PCM goes as bytes instead of Base64 text; same consent-based playback capture.

**Website 2.0**: plain steps and status messages, accepts the code with a space ("123 456"), quieter stall warning.

## Test
1. Install 3.4 over 3.3 (versionCode 31) with the same signing key. Upload the website 2.0 files to the GitHub Pages repo (keep CNAME), hard refresh.
2. Phone: Web Connect › Create code. Browser: type the code › Connect. Phone: Approve. Mirroring should start by itself.
3. Check: text sharpness when still, smoothness when dragging windows, mouse/keyboard, widgets, fullscreen. Connection details (Advanced) should say "Fast binary frames: on" and show "Frames sent …, unchanged skipped …".
4. If the picture is black: Advanced › turn off Fast capture, reconnect.
5. Sound: Advanced › Sound › Phone and computer, accept Android's prompt, choose the same on the website.
6. Wired monitor desktop: check it still works as in 2.6.

## Not done yet
Offline pairing (no internet). Not compiled with the Android SDK or tested on a device here; the H.264 path was tested in a browser with a real H.264 stream, and the server with its tests.
