# AuthHarbor

[English](README.md) | [简体中文](README.zh-CN.md)

Save and switch browser authentication snapshots for the current site. AuthHarbor is a Chrome extension built for developers who work with multiple roles and test accounts.

[Website](https://authharbor.i5lin.top) · [Download](https://github.com/AaronConlon/authharbor/releases/latest) · [Privacy policy](https://authharbor.i5lin.top/privacy.html)

## Install

1. Download the extension ZIP from [Releases](https://github.com/AaronConlon/authharbor/releases/latest) and extract it, or clone this repository.
2. Open `chrome://extensions` and enable Developer mode.
3. Select **Load unpacked** and choose the extracted folder (or this repository's `extension` folder).
4. Open an HTTP or HTTPS page and select the AuthHarbor extension.

## Use

Sign in to an account, name the snapshot and select **保存** (Save). Save multiple snapshots for the same origin and select **切换** (Switch) to replace the current page's storage and matching cookies, then refresh. Rename or delete snapshots in the popup. To update a snapshot, delete it and save a new one. The current popup interface is in Chinese.

Snapshots are grouped by complete origin: scheme, hostname or IP, and port. For example, `http://localhost:3000` and `http://localhost:3001` have separate lists. Browser cookies do not isolate by port; parent-domain cookies may also affect other subdomains.

## Privacy and limitations

- Snapshots are stored in `chrome.storage.local` in the current browser profile and can contain authentication tokens and HttpOnly cookies. Use only on a trusted device.
- Only the top-level page's localStorage and sessionStorage and cookies matching its current URL are captured. Cookies exclusive to other paths, iframe storage, IndexedDB, Cache Storage and server-side state are not included.
- sessionStorage is specific to the current tab. Expired or invalidated server sessions cannot necessarily be restored.
- Switching makes multiple browser changes. If it fails, AuthHarbor attempts to roll back, but rollback cannot be guaranteed.

## Project structure

- `extension/` — the unpacked Chrome extension and ZIP contents.
- `website/` — the Cloudflare Worker and website.
- `assets/` — branding source assets.
- `store/` — Chrome Web Store listing materials.

## Website deployment

Run `npx wrangler dev` or `npx wrangler deploy` from `website/`. To enable Slokit analytics, set `SLOKIT_TRACKING_ID` in `website/wrangler.jsonc`. Create an app-specific feedback credential in Slokit and configure it with `npx wrangler secret put SLOKIT_FEEDBACK_TOKEN`. Never commit credentials. Analytics and feedback are unavailable until their respective settings are configured.
