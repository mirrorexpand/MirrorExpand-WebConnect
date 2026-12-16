# Performance & Audio test build

Use Android 3.0.2 and Web Connect 1.5.2 together. Signal Server 1.1 and DNS unchanged.
1. Deploy website, hard refresh, install Android with existing signing key.
2. Pair using known working USB or LAN mode; start with 720p/24 FPS.
3. Select Stream eligible playback audio to PC before Start Desktop. Grant RECORD_AUDIO and Android capture consent (choose entire screen if offered). The service captures playback only, not microphone.
4. Click Enable PC audio in browser, adjust volume. Test with an unprotected media file. Browser mute or leaving phone audio capture unchecked gives phone-only playback. Phone may still play while PC audio is enabled; exclusive PC routing is not implemented. Stop session or use Android capture notification to stop capture.
5. Check audio received bytes, FPS, jitter buffer, RTT and selected route. Compare with v3.0.1. Thermal status >=3 limits capture to 15 FPS.

Experimental: AudioRecord PCM is bridged to Web Audio and a WebRTC audio track. Android 10+ and capture-eligible apps only; protected content may be silent. Audio/video are independently buffered, no measured lip-sync guarantee. Native hardware encoder/direct surface pipeline not implemented; existing JPEG/WebView engine retained. Adaptive bitrate uses RTT, available bitrate and thermal state; not a measured latency guarantee. Offline pairing not implemented. No Android SDK/device test performed.
