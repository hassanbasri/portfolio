# Muhammad Hassan — portfolio

Source of my portfolio site: **https://muhammadhassan.web.app**

I'm an independent developer in Helsinki. I build practical apps for small farms, small businesses and everyday life: tools that help small farmers keep breeding and production records, contractors price jobs, inspectors write site reports, and teachers teach Quran reading online. I build, publish and support each app myself, and I now build and ship with Grok Bot.

- Live site: https://muhammadhassan.web.app
- Google Play: https://play.google.com/store/apps/dev?id=4957096291964364761
- App Store: https://apps.apple.com/us/developer/muhammad-hassan/id1249312001

## Stack

Static site: HTML, CSS and vanilla JavaScript, hosted on Firebase Hosting.

## Layout

- `public/index.html` — landing page and app list
- `public/js/apps-data.js` — app catalogue
- `public/js/main.js` — filters, theme and support form
- `public/css/styles.css` — styles
- `public/support.html`, `public/privacy.html`, `public/terms.html` — support and policy pages

To view locally, serve the `public/` folder, for example `python3 -m http.server -d public 5050`.
