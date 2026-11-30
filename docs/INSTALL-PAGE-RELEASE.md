# iPhone / iPad installation showcase

Both localized installation pages use the same responsive device illustrations:
- `apps/web/public/images/install/lampy-ipad.webp`: supplied iPad design reference, converted to WebP without cropping.
- `apps/web/public/images/install/lampy-iphone.webp`: generated iPhone illustration matching the supplied reference, converted to WebP without cropping.

These are interface illustrations, not device screenshots. Both locales disclose this. Personal records stay on the local device; the page does not imply cross-device personal syncing.

## Current beta

Keep `NEXT_PUBLIC_IOS_INSTALL_CHANNEL=testflight`. The working TestFlight button remains visible; the App Store entry is a non-interactive “Coming soon” placeholder.

## Public App Store release

After the real public listing is available, set Vercel environment variables:

```
NEXT_PUBLIC_IOS_INSTALL_CHANNEL=app-store
NEXT_PUBLIC_IOS_APP_URL=<the real https://apps.apple.com/.../id... listing URL>
```

Redeploy (the site is statically exported). Both localized install pages then show only the App Store download button and release instructions; all TestFlight controls and beta notes disappear. An invalid release URL fails the build rather than publishing a broken download button. The homepage iOS entry still opens the installation landing page; Android release flags and universal-link association paths remain unchanged.

Check `/zh-cn/install` and `/en/install` at phone and desktop widths. Confirm both images load, there is no horizontal overflow, the App Store link opens the actual listing, and the existing Open Lampy / Home Screen fallback remains available. To roll back, select testflight and redeploy.
