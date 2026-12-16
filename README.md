# Web Connect — MirrorExpand Desktop 3.4 / Web Connect website 2.0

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
Hardware H.264 encoding straight from the virtual display (the biggest remaining improvement), trusted computers (needs a signal server change), offline pairing. Not compiled with the Android SDK or tested on a device here.
