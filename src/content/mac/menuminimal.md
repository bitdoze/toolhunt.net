---
title: "MenuMinimal: your Mac menu bar on two lines"
publishedDate: 2027-01-02
logo: "/images/mac/menuminimal-logo.png"
uiImage: "/images/mac/menuminimal-ui.png"
description: "Free MIT menu bar organizer for macOS 26 on Apple silicon that stacks your icons on two rows. Favorites stay on top, the rest hide behind one click, and you drag icons between rows in layout settings."
keyFeatures: [
  "MIT license, free SwiftUI and AppKit app for macOS 26 and later on Apple silicon",
  "Favorite icons stay on the top row, the rest sit behind one click on the ellipsis item",
  "Right-click the ellipsis item for layout settings, drag icons between rows, then Apply",
  "An icon in use pops to the top row while its menu stays open, then settles back",
  "Option-click temporarily exposes the original menu bar items",
  "Version 2.0 ships as a 1.6 MB ZIP that drops into Applications"
]
category: "Utilities"
pricing: "Free"
alternativeTo: "Bartender"
checkItUrl: "https://menuminimal.melvynx.dev"
---

[MenuMinimal](https://menuminimal.melvynx.dev) (MIT, SwiftUI and AppKit) stacks your macOS menu bar icons on two rows. Favorites stay on the top row. Everything else waits behind one click on the ellipsis item. Version 2.0 downloads as a 1.6 MB ZIP for macOS 26 and Apple silicon.

## How does MenuMinimal compare to Bartender?

Bartender charges for hiding menu bar items in one row and switching profiles. MenuMinimal is free under MIT and spends screen space instead: a second row holds the overflow. You drag each icon to its row once, then leave it there.

## Set your two rows

Right-click the ellipsis item and the layout settings open. Drag an icon from one row to the other, hit Apply, and the bar restacks. Click the ellipsis item later and the second row shows its icons. Option-click exposes the original menu bar items for as long as you hold it.

Pick an app on the second row and keep its menu open. Its icon moves up to the top row while you work in that menu. Finish, and the icon settles back into row two. The clock, Control Center, and your daily drivers never move.

## Install it and grant permissions

Unzip the download, drag MenuMinimal into Applications, and launch it. macOS asks for Accessibility and Screen Recording permission. Allow both, then relaunch if macOS asks. Run one copy at a time, since two copies fight over the same bar.

Captured icon images stay in the app support folder in your user library. MenuMinimal keeps the last image for windows it hides. Some icons show their name for a moment while macOS draws them. Changing the main row moves item positions and relaunches Control Center once.

Build from source on a Mac with Xcode 26:

```bash
./build.sh
```

The build script writes a locally signed `build/MenuMinimal.app`.

## What it costs and where it falls short

MenuMinimal is free and open source under MIT. Third-party app icons and the Geist font keep their own licenses. The app needs macOS 26 on Apple silicon, so Intel Macs and older systems stay out. Custom menus and items behind the notch can hit limits, per the README. The repo opened on 1 January 2027, so expect rough edges while the layout settles.

## Who should install MenuMinimal

Install MenuMinimal if twenty menu bar icons crowd your notch MacBook and the favorites still deserve a permanent spot. You get two rows, one click to the rest, and no subscription in the middle.
