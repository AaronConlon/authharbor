# Chrome Web Store listing — AuthHarbor

## Short description
Save and switch login snapshots for local development and testing.

## Detailed description

Switch between test accounts without repeatedly signing out and back in. AuthHarbor saves a named snapshot of a site's current browser storage and matching cookies, then restores it when you need that identity again.

- Save multiple named snapshots for each origin.
- Restore a snapshot and refresh the current tab in one action.
- Rename and delete snapshots in the extension popup.
- Use different snapshots for localhost ports, IP addresses and regular HTTP(S) sites.
- Keep snapshots in local extension storage in your browser profile.

AuthHarbor reads the current top-level page's localStorage and sessionStorage, and cookies matching the current URL, including HttpOnly cookies. Snapshots can contain credentials. Cookie scope is controlled by the website and may extend across ports or subdomains. Cookies limited to other paths, iframe storage, IndexedDB and server-side sessions are not included. Restoring an expired or invalidated session may not work. The popup supports Chinese, Japanese and English. It requests site icons from a.favicon.im using the site hostname, skipping IP addresses and common local hosts.

Privacy policy: https://authharbor.i5lin.top/privacy.html
Support: https://github.com/AaronConlon/authharbor/issues

## Permission justifications

- `storage`: stores named snapshots on the user's device.
- `cookies`: saves and restores matching cookies, including HttpOnly authentication cookies.
- `scripting`: reads and restores localStorage and sessionStorage in the active page.
- `tabs`: identifies the active page and refreshes it after switching.
- HTTP(S) host access: lets the user save and restore data on the selected site, including local development hosts.

## Publication notes

The package root must contain `manifest.json`. The 128px PNG is in `extension/icons/`; the small promo tile is in this directory. The 1280×800 screenshot is a rendering of the actual popup with local mock records and contains no real credentials. Verify it still matches the final extension before submitting. Complete the Chrome Web Store privacy practices questionnaire accurately, and review the current policies before submission.
