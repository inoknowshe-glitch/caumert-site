CAUMERT V16.0 — MULTI-PAGE PRODUCT / SIZE SITE

1. Upload the CONTENTS of this folder to the website document root. Keep the directory structure.

Local preview: On Windows, double-click 本地预览_双击启动.bat (Python 3 required); on Mac/Linux run ./本地预览_Mac_Linux.sh. Open http://127.0.0.1:8765/. The preview uses a local static server so root-absolute product links work. Stop the server by closing its terminal window.
2. Keep index.html at the root. Do not upload only that file: the products/, references/, assets/, sitemap.xml and robots.txt are part of the website.
3. Product detail URLs use static index.html directories, for example:
   /products/classical/y-6/y6-ld295/
   /products/narrow/spz/spz-487/
   The actual URL is the folder's index.html, so standard Apache/Nginx static hosting works without a backend router.
4. Canonical URLs and sitemap currently use https://caumert.com. Update BASE_URL in canonical tags, sitemap.xml and the main URL generation if deploying to a different domain/subdirectory.
5. The quote/compare page actions use localStorage key caumert-product-tools-v146 so product pages can pass items into the existing V15.5 inquiry drawer on the home page. This is browser-local only; it is not a server-side CRM or email submission.
6. Data policy: exact catalogue rows retain their source and length basis. PIX interval-grid pages are marked noindex and explicitly state that they are standard-length references, not confirmed manufacturer part numbers or stock SKUs. OEM and interchange pages are separate noindex reference pages, not dimensional product pages.
7. The website contains pages for all exact size records currently in V15.5, plus each explicitly stated PIX interval step. Series with no dimensional rows have a standalone series page showing that dimensions remain pending; no fictitious size pages are created for them.
8. Coverage audit: 243 series pages are generated; 44 currently have at least one imported model/size or standard-grid record, while 199 currently have no individual size rows in the V15.5 source dataset. These 199 series pages are intentionally marked as pending instead of inventing sizes. See series-completion-status.csv / .json for a series-by-series breakdown.
8. Review manufacturer's standards, availability, product dimensions, tolerances and fitment before publishing the catalogue as a final commercial commitment.

Build totals:
- Product families: 23
- Series pages: 243
- Consolidated individual product-size pages: 29659
- PIX standard-grid reference pages: 26970
- OEM application reference pages: 632
- Powersports interchange reference pages: 142
- Indexable URLs in sitemap: 2889

Main files:
- index.html: existing V15.5 site, upgraded with static family/series routes and a global size search link
- products/catalog.html: searchable global index for individual model/size pages
- products/<family>/index.html: family pages
- products/<family>/<series>/index.html: series pages
- products/<family>/<series>/<size>/index.html: independent size detail pages
- product-pages-manifest.json / product-pages-url-index.csv: developer indexes
- sitemap.xml / robots.txt: SEO deployment files
