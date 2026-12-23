# Restore deployed static website

Source: https://asas-empat.com

1. Check out the backup branch.
2. From live-snapshot run: sha256sum -c SHA256SUMS
3. Serve/deploy only asas-empat.com/ as the document root, not the repo root.
4. Use clean URLs: /pdf resolves to /pdf.html; missing routes use 404.html.
5. Cloudflare Pages Direct Upload: choose the site directory. Workers: use the example asset config, with a separate new Worker name for testing.
6. Verify every route in restore-audit-full.json before changing production DNS.

This is deployed output, not original source. Cloudflare settings, DNS, permissions, secrets and private databases are not exported. Google Maps needs internet. Example configuration is a restore aid, not an account export.
