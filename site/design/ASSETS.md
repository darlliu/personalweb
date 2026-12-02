# Visual assets

## Active abstract artwork

The active hero is `src/components/OceanField.astro`. It draws layered SVG waves, a faint violet glow, and sparse stars over deep navy. Two paths draw once over 2.8 and 3.4 seconds, then remain still. Reduced-motion preferences disable the entrance.

`public/images/social-contours.png` is a raster export for social platforms that require PNG/JPEG. Regenerate it with `python scripts/build-social-preview.py` (Pillow). The site itself retains vector line art.

The owner's original diving photograph remains on the About page.

## Archived photographic direction

The deep-sea hero was generated with the built-in image-generation tool on November 21, 2026. It is atmospheric artwork; the anonymous diver is not presented as a photograph of Yu Liu.

Generated master: `design/deep-sea-original.png`.
Previous optimized asset: `design/archive/deep-sea.webp`.
Previous social derivative: `design/archive/social.jpg`.
The diving photograph `public/images/yu-liu.jpg` is carried over from the original website.

## Final generation prompt

Use case: photorealistic-natural. Asset type: atmospheric hero artwork for a machine-learning engineer's deep-sea-themed personal website. A vast quiet underwater seascape, deep midnight navy water with luminous soft teal sunbeams descending diagonally from the upper right, a very small anonymous scuba diver silhouette in the right third facing into the open blue, distant dark rocky seafloor low in the frame, subtle suspended particles. Cinematic editorial underwater photography, sophisticated and peaceful, rich inky blue and restrained sea-glass turquoise, realistic water optics, no tropical bright coral. Wide landscape 3:2 composition. Left half almost entirely dark open water for the website's separate text overlay. The diver is only 5 percent of the image height and communicates scale. No words, no typography, no logo, no watermark, no border. This is evocative artwork, not a portrait of the website owner.
