# Live website backup

Source: https://asas-empat.com
Captured: 2026-12-23T07:41:37.007558+00:00

## Verified capture

- 65 deployed files, 4685464 bytes.
- All file hashes verified using SHA256SUMS in GitHub Actions.
- Browser restore checks passed for: /.
- Restored page text matches live; no broken images, local HTTP failures or JavaScript errors in tested pages.
- Dynamic asset discovery and repository filename hints supplemented the initial public crawl. File content was retrieved from the live website.

## Restore

Follow RESTORE.md. Deploy only the domain-named directory. wrangler.restore.example.jsonc includes clean HTML URLs and 404-page handling. Test on a separate hostname before any production changes.

## Evidence and boundaries

manifest.json and restore-audit-full.json are the current records. restore-audit.json, download.log and download-exit-code.txt document the INITIAL capture, before missing files were added, and are retained as historical evidence.

Google Maps and Cloudflare analytics remain external internet services. Private original source, authenticated Cloudflare project configuration, full DNS zone, secrets, provider bindings and databases are not exported by this public-web capture. A public crawl cannot prove absence of completely unlinked files; this is a verified backup of all successfully discovered deployed static assets, not a certified inventory from the Cloudflare account.

Existing repository files outside live-snapshot are retained, but are not asserted to match the deployed version.
