# CalTracker Staging v0.5.0

This branch is a disposable test-only snapshot of feature/v0.5.0-food-energy at 16af8f995aabcc5fb6005f832bccaf01a15062f0. Never merge it into main or develop. It is not a release.

## Isolation
Use a separate HTTPS origin (e.g. a new dedicated Vercel project) and never deploy to axbestinwza.github.io. Staging changes the four localStorage keys to caltracker-staging-* and cache prefix to caltracker-staging:. It has a staging banner, separate PWA name and staging backup file names. No production data is copied or synchronized. Use synthetic data only; explicit JSON import can still copy data between environments. Robots/noindex are not access control.

## Build/deploy
Create a NEW dedicated static Vercel project, configure this staging branch as the project's production branch (not the application production website), framework Other, root ., build command node scripts/build-staging.cjs, output dist. Do not connect or change the GitHub Pages production deployment. Alternatively download caltracker-staging-v0.5.0 from this branch's successful CI run and manually upload the extracted static files to a separate HTTPS hosting site. Build only includes runtime files; no tests/docs or secrets. No publishing credentials are stored here. Verify returned hostname differs from axbestinwza.github.io, staging banner, manifest, offline, storage isolation, and main SHA before inviting testers.

Local: node scripts/build-staging.cjs then python -m http.server 8000 --directory dist. Tests: same baseline and browser smoke, with sentinel production keys unchanged. CI packages the site only after both jobs pass; it does not deploy.
