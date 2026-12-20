# Release and data checks

Run `npm ci`, `npm test`, `npm run build` and `node scripts/release-policy.mjs` with Node 22. The build produces `dist/`. GitHub Actions publishes the tested build only from main.

Songs live in this browser. Restore reads only a non-empty ID and title, a text progression and a finite tempo from 40 through 240 BPM. It keeps the first 20 distinct valid IDs in library order. Audio tracks are selected locally for playback and are not included in the song record. No fixed audio size limit is set here.

## Verifying production

Run `node scripts/release-policy.mjs --live` on the current main checkout. The production monitor runs daily and can also be started manually. Check workflow results in Actions. A failed post-deploy check requires a release decision and does not roll back a site automatically.

The one-year Strict-Transport-Security header applies to the current host only. It has no preload or subdomain directive. Keep HTTPS and the certificate working even after reverting the application. If HSTS itself has to be retired, serve `max-age=0` over valid HTTPS on that host and update the matching policy check. Removing the header alone does not clear the browser's existing decision.

To recover from a release regression, compare the deployed revision with the tested commit, revert the application change in a pull request and repeat the checks. Preserve the approved response policy when reverting unrelated changes.
