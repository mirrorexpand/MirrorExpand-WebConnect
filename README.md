# Independent Desktop Edition

Use Android v3.0 and Web Connect v1.5 with the existing Signal Server v1.1. No Cloudflare or DNS changes required. Install Android with the same signing key; upload website files to the existing GitHub Pages repository root, retaining CNAME, then hard refresh.

Open Web Connect from the Android home screen, choose resolution and DPI, create a code, enter it in the browser, compare verification and approve. When Start Desktop is enabled, press it. The phone should show the existing touchpad and the browser should show the independent landscape workspace. Fullscreen targets the screen container; Esc exits.

The wireless workspace uses a private own-content virtual display and the existing DeskPresentation/DeskHost, with PixelCopy of the presentation window and the existing JPEG/canvas WebRTC transport. Native external games are not streamed in wireless mode; wired behavior is unchanged. Android/OEM support for private display windows and PixelCopy must be tested on hardware. The app does not fall back to mirroring if private display creation fails. Keep the phone foreground during streaming. Resolution/DPI changes are applied on Start Desktop; rebuilding the display can reload the workspace.

Test 720p/160 DPI first, then 1080p/120 DPI, touchpad, browser pointer, keyboard, widgets, fullscreen, reconnect, and wired desktop regression. Android compilation and real device/browser streaming have not been verified in the build environment.

## USB Web Connect (v3.0 / v1.5 USB revision)
Connect a USB data cable, enable USB tethering in Android settings, select USB Web Connect on both clients, then pair normally and start desktop. Keep internet access for HTTPS signaling (mobile data may be needed). USB mode uses host ICE candidates only, not STUN. Disable Wi-Fi and other PC network interfaces for a USB-only test. Android interface names and browser selected ICE addresses are diagnostic hints, not proof of USB routing. No WebUSB, ADB, offline signaling or forced interface binding is implemented. USB tethering availability depends on phone and computer OS.
