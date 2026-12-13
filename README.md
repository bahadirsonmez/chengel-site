# chengel.bahadirsonmez.com

Static site for Chengel, served by GitHub Pages from `main` (custom domain in `CNAME`).

## Launch day: App Store links

Until Chengel is on the App Store the site shows "Coming soon" and has no App Store link.
On launch day it is one step:

```sh
python3 _launch-day.py
```

The script puts every App Store link back (App Store id `6819309538`,
`https://apps.apple.com/app/id6819309538`) in `index.html` and changes nothing else:

- the `apple-itunes-app` Smart App Banner meta in `<head>`
- `downloadUrl` in the JSON-LD
- the menu pill (`Get Chengel`)
- the hero kicker (`Free · iPhone & iPad`), the hero button (`Download on the App Store`)
  and the meta description wording
- the FAQ answer (`Get Chengel on the App Store`)

Each replacement has to match exactly once or the script stops without writing, so it is safe to
run. The links were taken out in commit `4c3a607`; a plain `git revert 4c3a607` no longer applies
cleanly because the Android line now sits next to the hero kicker.
The leading underscore keeps GitHub Pages from publishing the script.

Check `curl -sI https://apps.apple.com/app/id6819309538` no longer returns 404 before pushing.
The trailer (`assets/promo/chengel-promo-v2.mp4` and its poster) also says "Coming soon" on its
closing card since commit `a0c39d4`; re-render it from `chengel-promo/trailer.html` on the same day.
The other sites (bahadirsonmez.com, the app sites' "More apps" footers, the blog) list Chengel as
"coming soon" too; update those on the same day.

## Android (on Google Play since 2026-12-13)

Chengel for Android is a native app on Google Play:
`https://play.google.com/store/apps/details?id=com.bahadirovski.chengel` (Android 11 or later).
The site names it next to the Apple platforms ("iPhone, iPad, Mac & Android") in:

- `index.html`: meta description, JSON-LD (`description`, `downloadUrl` with both stores,
  `operatingSystem`), the hero kicker, the hero buttons, the devices feature card and the FAQ
  (devices, account/sync, `<details id="android">` "Is Chengel on Android?")
- `get/index.html`: Android user agents go to Google Play with `referrer=utm_source%3Dget`
  (Firebase sees it as the install source); iPhone/iPad go to the App Store, everything else home
- `privacy.html` and `terms.html`: both cover iOS and Android

There is no official Google Play badge on the site: the hero has a plain text button
("Get it on Google Play", `.button.store-text` in `styles.css`, as tall as the App Store badge).
The menu's "Get Chengel" scrolls to these buttons (`#download`) instead of linking to `/get`, so
desktop visitors are not bounced through `/get` and counted there.
`_launch-day.py` predates Android and does not touch any of this.
