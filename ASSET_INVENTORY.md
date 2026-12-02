# Asset Inventory — Jim Valley & Rainbow Planet

## Extraction Summary

- **Official Websites Crawled:**
  - `https://jimvalley.com/` (13 pages crawled, 38 image URLs discovered)
  - `https://rainbowplanet.com/` (79 pages crawled, 134 image URLs discovered)
- **Total Relevant Images Processed:** **153** unique official images (excluding third-party tracking pixels, payment badges, CAPTCHA images, and tiny social/iTunes badges).
- **Duplicate Images Skipped:** **2** (identical SHA-256 hashes across both domains: `jim-age15.gif`, `don-and-the-goodtimes2.gif`).
- **Failed Downloads:** **1** (`https://jimvalley.com/images/The%20Viceroys%20at%20Granny` — HTTP 404 on the live website due to a truncated filename in `bio.html`).
- **Genuine 4K Source Assets (≥ 3840px):** **0** (all source website assets are archival web-resolution files ranging from `70×70` to `1042×754`).
- **Enhanced & Optimized Assets:** **153** WebP files + **153** AVIF files + **153** untouched originals preserved in `public/assets/optimized/originals/`.
- **Total Storage Used (`public/assets/`):** **79.29 MB** (including untouched originals, categorized WebP files, WebP mirror, AVIF mirror, and Stitch hero/coloring assets).
  - Untouched originals total: ~17.4 MB (`17,395,591` bytes)
  - Enhanced WebP total: ~19.2 MB (`19,235,346` bytes)

## Enhancement Methodology

- Upscaled using **Lanczos3** resampling (preserving exact original aspect ratios, capped at 3× or target edge `2000px` for albums/products and `2500px` for portraits/photographs).
- Applied mild unsharp masking (`sigma: 0.65`) to restore edge crispness without altering facial features, typography, or original album artwork.
- Preserved untouched originals in `public/assets/optimized/originals/<brand>/`.
- Full per-file metadata (dimensions, sizes, source URLs, and enhancement status) is recorded in [`public/assets/asset-manifest.json`](public/assets/asset-manifest.json).

## Copyright & Ownership Notice

All downloaded photographs, album covers, illustrations, and children's artwork belong to Jim Valley / Rainbow Planet and respective contributors. Before public or commercial distribution, confirm explicit permission with the copyright owner (`JimValley@Comcast.net`).
