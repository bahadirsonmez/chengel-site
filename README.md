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

The hero shows Google's official "Get it on Google Play" badge next to the App Store badge:
`assets/google-play-badge.png`, downloaded unmodified from
`https://play.google.com/intl/en_us/badges/static/images/badges/en_badge_web_generic.png`
(646x250; the artwork is 564x168 inside a 41px transparent clear-space margin). `styles.css`
(`.store-badge.google-play img`) scales it so the artwork is as tall as the App Store badge
(`--badge-h`: 60px, 50px on phones) and pulls the margin back with a negative margin; keep the gap
between the badges at least that margin. The footer carries Google's trademark line. `/get` keeps
plain text links: it is a redirect page, seen only for a moment or without JavaScript.
The menu's "Get Chengel" scrolls to these buttons (`#download`) instead of linking to `/get`, so
desktop visitors are not bounced through `/get` and counted there.
`_launch-day.py` predates Android and does not touch any of this.

## Ad landing pages: /tr/ and /es/

`tr/index.html` (Turkish) and `es/index.html` (Mexican Spanish) are where the Meta ads point, because
Meta's Traffic objective does not accept a Google Play link. Same template, styles in `styles.css`
(`.landing`). Everyone gets the same page: no redirect, nothing that depends on the device. They are
`noindex`, not in the sitemap and not linked from the site.

The inline script copies `utm_source`, `utm_medium`, `utm_campaign` and `utm_content` from the page address
into the Play link's `referrer`. A value has to be 1-40 characters of `[a-z0-9_-]` (lowercase), otherwise it
is dropped. Without a valid `utm_source` it is `site_tr` / `site_es`, which is also the link without
JavaScript. Keep the script identical in both files.

The badges are Google's official ones (`tr_badge_web_generic.png`, `es-419_badge_web_generic.png` from the
same address as the English badge), unmodified. `assets/screens/puzzle-{tr,es}-en.jpg` are frames from the
new year ad videos.

## iPhone ad landing page: /tr/iphone/

`tr/iphone/index.html` is `/tr/` for the iPhone ad: same template and text, with the App Store badge instead of the
Google Play one. Same rules: everyone gets the same page, no redirect, `noindex`, not in the sitemap. Its canonical
is `/tr/`. The button is a plain link without campaign parameters: App Store campaign links need a provider token
(`pt`), and the site has none. `assets/screens/iphone-puzzle-tr-en.jpg` is cropped from the iPhone App Store capture
(`chengel-ios/docs/app-store-screens/raw/cpp/en/tr/01-game.png`).
`assets/download-on-the-app-store-tr.svg` is Apple's official Turkish badge, unmodified, from
`https://toolbox.marketingtools.apple.com/api/v2/badges/download-on-the-app-store/black/tr-tr`.
