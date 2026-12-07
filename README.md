# Life Admin for iPhone

This is the iPhone version of Life Admin. It is kept completely separate from the web app (djayres/life-admin-app), so nothing here can break wearelifeadmin.com.

It carries its own copy of the app in `www/`. To refresh that copy from the web app, run `npm run sync-web` and then `npx cap sync ios`.

Every push to main is built on a GitHub Mac to check it compiles. Signing and TestFlight are added once the Apple Developer account is approved.

Versions start at iPhone 1.0. Each save has its own folder with a RESTORE.md.
