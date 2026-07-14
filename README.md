# Swipe-Back Navigation Demo

A standalone repro + fix harness for the touchscreen "edge-swipe triggers browser
back/forward" problem: on touchscreens (Chromebooks, tablets, some phones), a horizontal
swipe near the screen edge can be interpreted by the OS/browser as a back/forward gesture,
navigating away mid-flow and silently discarding in-progress state.

This app is a fake multi-step checkout wizard whose state is deliberately **not persisted**,
so an accidental swipe-back visibly resets it to zero. It has four independent, toggleable
defense layers so you can test each one in isolation (and in combination) on real hardware.

This is a throwaway test harness for a blog post, not a product — plain CSS, no UI library,
no backend.

## Routes

- `/` — landing page, "Start Checkout" link
- `/checkout` — the wizard: step counter (Cart → Shipping → Payment → Review → Processing,
  auto-advancing every 3s), a pulsing "processing payment" badge with an elapsed-seconds
  counter once it reaches the last step, a progress bar, and a floating settings drawer with
  the four defense-layer toggles (all default **ON**)
- `/confirmation` — reached only via the explicit "Complete Order" button; not covered by any
  guard

## The four defense layers (toggle independently in the checkout settings drawer)

1. **`overscroll-behavior-x: none`** — CSS toggled as a class on `<html>`, asks the browser to
   suppress horizontal overscroll-triggered navigation.
2. **`touch-action: manipulation`** — CSS toggled as a separate class on `<html>`, restricts
   gesture handling to pan/pinch/tap and drops swipe-navigation gestures.
3. **History stack guard** — pushes a dummy `history` entry when checkout mounts, and
   re-pushes on every `popstate`, so a single back gesture pops the dummy entry instead of
   leaving the route.
4. **`react-router` `useBlocker`** — blocks in-app `navigate()`/`<Link>` transitions away from
   `/checkout` while it's active (the transition to `/confirmation` via "Complete Order" is
   explicitly exempted).

An on-screen debug log (fixed panel, bottom of the screen, last 15 entries, newest on top)
timestamps `popstate` events, `pushState` calls, `useBlocker` block/allow decisions, and
route mount/unmount — because devtools console isn't accessible while swipe-testing on a
tablet.

## Running it

```bash
npm install
npm run dev
```

`npm run dev` runs `vite --host`, which binds to your LAN interfaces, not just `localhost`.
The terminal output will print both a `localhost` URL and a `Network` URL
(e.g. `http://192.168.1.23:5173/`) — open the **Network** URL on your phone/tablet/Chromebook
while it's on the same Wi-Fi network as your dev machine.

If the Network URL doesn't show up, your OS firewall may be blocking incoming connections to
the dev server's port — allow it, or find your machine's LAN IP manually (`ipconfig getifaddr
en0` on macOS Wi-Fi, `ip addr` on Linux, `ipconfig` on Windows) and open
`http://<that-ip>:5173/`.

## ⚠️ You must test this on a real touchscreen

**Chrome DevTools device-mode / touch emulation does NOT reproduce this bug.** DevTools
emulation simulates touch *events* for your web app's own JS, but it does not reproduce the
underlying OS/browser edge-swipe-to-navigate gesture — that gesture is recognized at the
OS/browser-chrome level, below the layer DevTools emulation operates at. Testing this in
DevTools' responsive/device mode will tell you nothing about whether swipe-back is actually
happening or actually blocked. You need a real touchscreen device (Chromebook, tablet, or
touchscreen laptop/phone) with a real edge-swipe gesture to validate any of this.

**Caveat: trackpad three-finger swipe is a different gesture path.** On desktop Chrome, a
precision-touchpad three-finger horizontal swipe can also trigger back/forward navigation, but
it goes through a different OS/browser gesture-recognition path than a touchscreen edge-swipe.
Behavior (and which of the four layers stop it) may differ. If that gesture matters to you,
test it as a separate case rather than assuming touchscreen results carry over.
