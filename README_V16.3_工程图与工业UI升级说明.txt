CAUMERT V16.3 — ENGINEERING PROFILE DRAWINGS & INDUSTRIAL UI UPGRADE

BASE
- Built on CAUMERT V16.2 complete deployment package.
- Existing URLs, product taxonomy, model/size records, canonical tags, noindex states, application pages and source records are retained.

WHAT CHANGED
1. All 29,659 individual product/reference detail pages now display a vector technical profile or length-reference drawing at the top of the page.
2. Exact catalogue pages show cross-section schematics; numeric dimension callouts appear only when the corresponding value exists in that page's source record.
3. Catalogue interval-grid pages are clearly treated as length reference pages, not confirmed manufacturer SKUs. Their drawings show the printed length basis and explicitly state that section geometry is not supplied in that record.
4. Banded V-belt and curvilinear timing-belt pages show a profile schematic without invented dimensions where the record only supplies designation/length/part number.
5. Replaced AI/editorial hero images on individual product pages with inline SVG drawings. No AI-generated images are used in product-detail hero panels.
6. Added a restrained shared industrial UI layer across homepage, product catalogue, series pages, application pages and product details: deep teal, warm gray, fine grid, square-edged cards, consistent spacing, restrained red accent, responsive navigation and print styles.
7. Rebuilt the homepage hero into a two-column engineering layout with a three-photo Pexels scene montage; replaced the previous mixed supplier/marketplace photo references in the homepage visual-reference gallery with credited Pexels scenes.
8. Added Pexels-sourced real-world industrial/harvesting/machine-tool/automotive/textile scene photos in application context and below the equipment-use section of each individual detail page. Captions identify these as representative external scene references, not CAUMERT factory/product photos. Image author/source list is included.

IMPORTANT DATA COUNT DISTINCTION
- 2,689 catalogue SKU/detail records (some may remain noindex where original data rules require).
- 26,970 catalogue interval/grid reference pages. These are useful size lookup references but are not all confirmed manufacturer part numbers or stock SKUs.
- 29,659 total individual detail/reference pages.
- 2,622 indexable SKU pages preserved from the existing manifest; noindex pages remain noindex.

DRAWING LIMITATIONS
- SVG drawings are technical profile/length reference diagrams, not certified manufacturing drawings or tolerance-controlled CAD drawings.
- The drawing only labels dimensions explicitly present in that page's source record. It does not infer missing width, height, angle, pitch, tolerance, material or compatibility.
- Where a family page has only a profile designation, the drawing is marked NOT TO SCALE.

SCENE PHOTO LICENSING / ATTRIBUTION
- Scene images are sourced from Pexels pages marked Free. Each image caption links to the original Pexels page and credits the photographer.
- Images are remote CDN URLs; the deployed site needs internet access to load them. For long-term production stability, the company/developer should download and self-host the images under the terms of the applicable Pexels license and keep the attribution file.
- These images are illustrative application context only. They must not be described as CAUMERT's own factory, machines, products or customers.

DEPLOYMENT
- Upload the complete contents of this folder to the website document root, preserving /assets, /products, /applications, /references, sitemap.xml and robots.txt.
- Do not upload only index.html or only the new CSS.
- After deployment, submit https://caumert.com/sitemap.xml in Google Search Console and run a URL inspection sample for both indexable SKU pages and noindex reference pages.
- Static inquiry actions remain local-browser interactions; production inquiry routing requires the existing/backend CRM or quote API integration.
