/* All page copy lives here. Case study text comes from Haley_Cloyd_Case_Studies.docx;
   titles, dates and facts come from the 2026 resume. */

// ASSET_V (added by build.py) holds a short fingerprint per image, so a changed image gets a new URL and browsers fetch it fresh.
const IMG = (n) => `assets/img/${n}` + (typeof ASSET_V !== 'undefined' && ASSET_V[n] ? `?v=${ASSET_V[n]}` : '');

/* figure helpers ------------------------------------------------------- */
const fig = (src, cap, cls = '') =>
  `<figure class="fig ${cls}"><div class="fig-media"><img src="${IMG(src)}" alt="${cap.replace(/"/g, '&quot;')}" loading="lazy"></div><figcaption>${cap}</figcaption></figure>`;
const figPair = (a, b) => `<div class="fig-pair">${a}${b}</div>`;
const placeholder = (label, ratio = '16/9') =>
  `<figure class="fig"><div class="ph" style="aspect-ratio:${ratio}"><span class="ph-tag">Photo placeholder</span><span class="ph-label">${label}</span></div><figcaption>${label}</figcaption></figure>`;
const animFig = (html, cap) => `<figure class="fig"><div class="anim-fig">${html}</div><figcaption>${cap}</figcaption></figure>`;
const stats = (rows) =>
  `<div class="stats">${rows.map(([n, l]) => `<div class="stat"><span class="stat-n">${n}</span><span class="stat-l">${l}</span></div>`).join('')}</div>`;
const pull = (t) => `<blockquote class="pull">${t}</blockquote>`;

/* structure ------------------------------------------------------------ */
const CATEGORIES = {
  'product-design': {
    title: 'Product <em>Design</em>', plain: 'Product Design', band: 'plum',
    blurb: 'Enterprise and SaaS applications, the components inside them, and the research that shapes them.',
    groups: ['applications', 'component-design', 'ux-research'],
  },
  'web-design': {
    title: 'Web <em>Design</em>', plain: 'Web Design', band: 'olive',
    blurb: 'Ecommerce and marketing websites, from merged storefronts to a homebuilder site built around one clear next step.',
    groups: null,
  },
  branding: {
    title: 'Branding <em>&amp;</em> Graphic Design', plain: 'Branding & Graphic Design', band: 'mahogany',
    blurb: 'A logo and woven garment labels for a family-owned luxury menswear brand.',
    groups: null,
  },
};

const GROUPS = {
  applications: { title: 'Applications', cat: 'product-design', blurb: 'Whole products I own end to end: a SaaS platform for home builders and two internal Lowe’s merchandising tools.' },
  'component-design': { title: 'Component Design', cat: 'product-design', blurb: 'Custom components built to follow Lowe’s enterprise UI library, documented down to every state.' },
  'ux-research': { title: 'UX Research', cat: 'product-design', blurb: 'Personas, journey maps and a new way of working, built from interviews with the people doing the work.' },
};

/* case studies --------------------------------------------------------- */
/* Sterling Sewn animated logo, traced from the original Illustrator files.
   The needle slides in, the thread stitches itself along a traced centerline (the mask), then the wordmark rises in. Used by the card, the cover and the case study. */
const SS_NEEDLE = 'M 205.28 61.28 C 204.46 60.59 216.19 44.55 224.76 34.31 C 231.87 25.83 234.52 22.67 236.34 24.20 C 238.17 25.73 235.53 28.89 228.42 37.37 C 219.84 47.61 206.10 61.97 205.28 61.28 M 239.63 20.29 C 237.46 18.48 234.32 18.69 229.68 24.22 C 224.00 31.00 47.31 247.56 48.42 248.5 C 49.54 249.43 231.82 37.54 237.5 30.76 C 242.36 24.96 241.78 22.09 239.63 20.29 ';
const SS_THREAD = 'M 320.46 90.68 C 312.79 83.80 305.12 77.72 297.19 72.70 C 315.96 47.31 334.74 31.97 351.92 31.97 C 353.51 31.97 354.83 33.56 354.83 35.41 C 354.83 45.46 342.41 66.88 320.46 90.68 M 256.99 142.51 C 269.42 116.07 282.64 92.53 296.13 74.02 C 304.07 79.31 311.73 85.12 319.40 91.74 C 303.27 108.92 282.12 126.91 256.99 142.51 M 216.16 163.35 C 187.89 174.98 156.03 182.44 121.86 182.44 C 94.62 182.44 71.62 178.48 53.90 171.07 C 59.45 140.39 102.55 116.33 154.65 116.33 C 189.56 116.33 228.13 117.87 228.13 136.38 C 228.13 142.46 218.90 142.30 218.90 146.53 C 218.90 146.53 218.86 147.39 219.16 148.21 C 219.58 149.40 220.66 150.87 223.37 150.92 C 225.49 150.92 227.34 149.87 228.92 147.75 C 229.59 146.94 230.78 144.31 230.78 144.31 C 231.57 142.73 231.83 140.87 231.83 138.76 C 231.83 117.87 191.94 114.21 154.65 114.21 C 101.50 114.21 57.86 138.81 52.05 170.28 C 30.10 160.5 17.14 145.16 17.14 124.79 C 17.14 80.89 90.39 41.76 173.69 41.76 C 209.39 41.76 253.82 47.57 294.01 72.70 C 281.32 89.89 269.16 110.25 258.32 130.61 C 255.14 136.43 251.97 141.98 248.26 147.53 C 242.07 150.89 235.87 154.24 229.18 157.35 L 227.62 160.66 C 233.71 157.85 239.77 154.81 245.36 151.76 C 219.17 189.05 177.92 218.67 112.34 218.67 C 78.76 218.67 53.37 202.28 53.37 177.68 C 53.37 176.36 53.64 174.77 53.64 173.45 C 71.62 180.85 94.89 184.56 121.86 184.56 C 157.08 184.56 189.95 176.71 219.17 164.42 L 227.62 160.66 L 230.41 156.78 L 215.97 163.48 M 322.57 92.26 C 344.79 68.46 357.48 46.25 357.48 34.88 C 357.48 31.71 355.10 29.33 352.19 29.33 C 333.68 29.33 313.85 46.78 295.07 71.37 C 254.61 45.99 209.92 39.64 173.69 39.64 C 89.33 39.64 15.03 79.84 15.03 124.79 C 15.03 145.95 28.51 162.34 51.52 172.39 C 51.52 174.25 51.25 175.83 51.25 177.68 C 51.25 206.77 82.99 228.19 142.49 228.19 C 202.52 228.19 228.69 204.66 253.82 149.39 L 255.14 146.21 C 281.85 130.35 304.33 111.57 321.25 93.59 L 327.86 99.93 L 329.45 99.14 C 327.07 96.76 324.96 94.38 322.57 92.26 ';
const SS_LETTERS = ['M 241.20 317.37 C 240.02 316.76 239.12 315.90 238.47 314.79 C 237.83 313.68 237.52 312.41 237.52 310.96 L 237.52 309.69 C 237.52 309.55 237.56 309.43 237.66 309.35 C 237.75 309.26 237.86 309.20 237.99 309.20 L 242.60 309.20 C 242.73 309.20 242.84 309.26 242.94 309.35 C 243.03 309.43 243.08 309.55 243.08 309.69 L 243.08 310.68 C 243.08 311.51 243.28 312.19 243.70 312.69 C 244.12 313.19 244.64 313.44 245.28 313.44 C 245.92 313.44 246.46 313.20 246.88 312.72 C 247.31 312.25 247.52 311.62 247.52 310.85 C 247.52 310.05 247.26 309.36 246.75 308.78 C 246.22 308.22 245.18 307.37 243.63 306.24 C 242.31 305.29 241.23 304.43 240.39 303.68 C 239.57 302.94 238.86 302.03 238.28 300.92 C 237.68 299.82 237.39 298.55 237.39 297.12 C 237.39 294.85 238.10 293.04 239.52 291.67 C 240.93 290.32 242.78 289.64 245.08 289.64 C 247.43 289.64 249.32 290.34 250.76 291.75 C 252.21 293.18 252.92 295.02 252.92 297.31 L 252.92 298.28 C 252.92 298.41 252.87 298.52 252.78 298.61 C 252.69 298.72 252.58 298.74 252.44 298.74 L 247.84 298.74 C 247.71 298.74 247.59 298.72 247.50 298.61 C 247.41 298.52 247.36 298.41 247.36 298.28 L 247.36 297.21 C 247.36 296.38 247.16 295.71 246.75 295.21 C 246.32 294.72 245.77 294.48 245.08 294.48 C 244.44 294.48 243.92 294.71 243.54 295.17 C 243.16 295.64 242.96 296.29 242.96 297.12 C 242.96 297.93 243.20 298.62 243.72 299.23 C 244.23 299.85 245.21 300.71 246.68 301.81 C 248.33 303.01 249.58 303.98 250.42 304.74 C 251.26 305.50 251.92 306.35 252.39 307.28 C 252.85 308.22 253.08 309.32 253.08 310.60 C 253.08 312.96 252.36 314.82 250.92 316.21 C 249.48 317.60 247.60 318.30 245.28 318.30 C 243.73 318.30 242.37 317.98 241.20 317.37 ', 'M 279.48 290.09 C 279.58 290.18 279.62 290.30 279.62 290.43 L 279.62 294.32 C 279.62 294.45 279.58 294.55 279.48 294.66 C 279.39 294.75 279.28 294.80 279.14 294.80 L 274.14 294.80 C 274.01 294.80 273.94 294.86 273.94 295.00 L 273.94 317.49 C 273.94 317.63 273.89 317.74 273.81 317.83 C 273.71 317.92 273.59 317.97 273.46 317.97 L 268.78 317.97 C 268.64 317.97 268.53 317.92 268.43 317.83 C 268.34 317.74 268.29 317.63 268.29 317.49 L 268.29 295.00 C 268.29 294.86 268.22 294.80 268.10 294.80 L 263.29 294.80 C 263.16 294.80 263.04 294.75 262.95 294.66 C 262.85 294.55 262.82 294.45 262.82 294.32 L 262.82 290.43 C 262.82 290.30 262.85 290.18 262.95 290.09 C 263.04 290.00 263.16 289.96 263.29 289.96 L 279.14 289.96 C 279.28 289.96 279.39 290.00 279.48 290.09 ', 'M 304.90 294.66 C 304.81 294.75 304.69 294.80 304.55 294.80 L 296.19 294.80 C 296.05 294.80 296 294.86 296 295.00 L 296 301.33 C 296 301.45 296.05 301.51 296.19 301.51 L 301 301.51 C 301.12 301.51 301.25 301.57 301.33 301.66 C 301.43 301.76 301.48 301.86 301.48 302.00 L 301.48 305.88 C 301.48 306.02 301.43 306.14 301.33 306.22 C 301.25 306.32 301.12 306.36 301 306.36 L 296.19 306.36 C 296.05 306.36 296 306.44 296 306.56 L 296 312.92 C 296 313.06 296.05 313.13 296.19 313.13 L 304.55 313.13 C 304.69 313.13 304.81 313.18 304.90 313.27 C 305 313.36 305.05 313.47 305.05 313.60 L 305.05 317.49 C 305.05 317.63 305 317.74 304.90 317.83 C 304.81 317.92 304.69 317.97 304.55 317.97 L 290.84 317.97 C 290.70 317.97 290.58 317.92 290.49 317.83 C 290.39 317.74 290.35 317.63 290.35 317.49 L 290.35 290.43 C 290.35 290.30 290.39 290.18 290.49 290.09 C 290.58 290.00 290.70 289.96 290.84 289.96 L 304.55 289.96 C 304.69 289.96 304.81 290.00 304.90 290.09 C 305 290.18 305.05 290.30 305.05 290.43 L 305.05 294.32 C 305.05 294.45 305 294.55 304.90 294.66 ', 'M 321.53 295.00 L 321.53 301.81 C 321.53 301.94 321.59 302.00 321.74 302.00 L 323.53 302.00 C 324.37 302.00 325.04 301.67 325.55 301.04 C 326.07 300.40 326.33 299.54 326.33 298.43 C 326.33 297.30 326.07 296.41 325.55 295.76 C 325.04 295.11 324.37 294.80 323.53 294.80 L 321.74 294.80 C 321.59 294.80 321.53 294.86 321.53 295.00 M 326.37 317.57 L 323.29 306.53 C 323.24 306.41 323.17 306.36 323.10 306.36 L 321.74 306.36 C 321.59 306.36 321.53 306.44 321.53 306.56 L 321.53 317.49 C 321.53 317.63 321.48 317.74 321.39 317.83 C 321.30 317.93 321.18 317.97 321.05 317.97 L 316.37 317.97 C 316.24 317.97 316.12 317.93 316.03 317.83 C 315.93 317.74 315.89 317.63 315.89 317.49 L 315.89 290.39 C 315.89 290.26 315.93 290.15 316.03 290.05 C 316.12 289.96 316.24 289.91 316.37 289.91 L 324.45 289.91 C 325.92 289.91 327.23 290.28 328.37 291.00 C 329.53 291.71 330.41 292.72 331.04 293.99 C 331.66 295.27 331.98 296.73 331.98 298.36 C 331.98 299.93 331.67 301.33 331.08 302.52 C 330.47 303.71 329.65 304.67 328.58 305.36 C 328.53 305.39 328.48 305.42 328.46 305.46 C 328.42 305.50 328.42 305.55 328.46 305.60 L 332.14 317.41 L 332.18 317.57 C 332.18 317.84 332.03 317.97 331.74 317.97 L 326.93 317.97 C 326.63 317.97 326.46 317.84 326.37 317.57 ', 'M 342.88 317.83 C 342.79 317.74 342.75 317.63 342.75 317.49 L 342.75 290.43 C 342.75 290.30 342.79 290.18 342.88 290.09 C 342.98 290.00 343.09 289.96 343.23 289.96 L 347.91 289.96 C 348.05 289.96 348.16 290.00 348.25 290.09 C 348.33 290.18 348.39 290.30 348.39 290.43 L 348.39 312.92 C 348.39 313.06 348.46 313.13 348.59 313.13 L 357 313.13 C 357.14 313.13 357.24 313.18 357.33 313.27 C 357.43 313.36 357.48 313.47 357.48 313.60 L 357.48 317.49 C 357.48 317.63 357.43 317.74 357.33 317.83 C 357.24 317.93 357.14 317.97 357 317.97 L 343.23 317.97 C 343.09 317.97 342.98 317.93 342.88 317.83 ', 'M 367.94 317.83 C 367.85 317.74 367.81 317.63 367.81 317.49 L 367.81 290.43 C 367.81 290.30 367.85 290.18 367.94 290.09 C 368.04 290.00 368.15 289.96 368.28 289.96 L 372.97 289.96 C 373.11 289.96 373.21 290.00 373.31 290.09 C 373.40 290.18 373.45 290.30 373.45 290.43 L 373.45 317.49 C 373.45 317.63 373.40 317.74 373.31 317.83 C 373.21 317.93 373.11 317.97 372.97 317.97 L 368.28 317.97 C 368.15 317.97 368.04 317.93 367.94 317.83 ', 'M 385.20 317.83 C 385.10 317.74 385.06 317.63 385.06 317.49 L 385.06 290.43 C 385.06 290.30 385.10 290.18 385.20 290.09 C 385.29 290.00 385.41 289.96 385.53 289.96 L 390.58 289.96 C 390.84 289.96 391.02 290.08 391.09 290.35 L 396.26 305.32 C 396.29 305.41 396.33 305.44 396.41 305.42 C 396.46 305.41 396.50 305.36 396.50 305.29 L 396.50 290.43 C 396.50 290.30 396.55 290.18 396.64 290.09 C 396.73 290.00 396.85 289.96 396.98 289.96 L 401.59 289.96 C 401.72 289.96 401.83 290.00 401.94 290.09 C 402.02 290.18 402.07 290.30 402.07 290.43 L 402.07 317.49 C 402.07 317.63 402.02 317.74 401.94 317.83 C 401.83 317.93 401.72 317.97 401.59 317.97 L 396.50 317.97 C 396.24 317.97 396.06 317.84 395.98 317.57 L 390.82 302.56 C 390.79 302.48 390.75 302.44 390.68 302.44 C 390.61 302.44 390.58 302.48 390.58 302.56 L 390.61 317.49 C 390.61 317.63 390.57 317.74 390.47 317.83 C 390.39 317.93 390.27 317.97 390.14 317.97 L 385.53 317.97 C 385.41 317.97 385.29 317.93 385.20 317.83 ', 'M 415.37 316.23 C 413.91 314.85 413.19 313.03 413.19 310.73 L 413.19 297.20 C 413.19 294.90 413.91 293.08 415.37 291.69 C 416.83 290.32 418.76 289.64 421.16 289.64 C 423.55 289.64 425.49 290.32 426.96 291.71 C 428.44 293.11 429.16 294.95 429.16 297.24 L 429.16 298.76 C 429.16 298.88 429.12 299.00 429.02 299.09 C 428.92 299.19 428.82 299.23 428.68 299.23 L 424.00 299.23 C 423.86 299.23 423.75 299.19 423.65 299.09 C 423.57 299.00 423.52 298.88 423.52 298.76 L 423.52 297.17 C 423.52 296.35 423.32 295.71 422.88 295.21 C 422.45 294.72 421.87 294.48 421.16 294.48 C 420.46 294.48 419.91 294.72 419.49 295.21 C 419.04 295.71 418.83 296.35 418.83 297.17 L 418.83 310.77 C 418.83 311.57 419.04 312.21 419.49 312.71 C 419.91 313.19 420.46 313.44 421.16 313.44 C 421.87 313.44 422.45 313.19 422.88 312.71 C 423.32 312.21 423.52 311.57 423.52 310.77 L 423.52 307.57 C 423.52 307.43 423.45 307.37 423.32 307.37 L 421.55 307.37 C 421.41 307.37 421.32 307.32 421.21 307.22 C 421.12 307.12 421.07 307.03 421.07 306.88 L 421.07 303.33 C 421.07 303.20 421.12 303.07 421.21 302.99 C 421.32 302.87 421.41 302.84 421.55 302.84 L 428.68 302.84 C 428.82 302.84 428.92 302.87 429.02 302.99 C 429.12 303.07 429.16 303.20 429.16 303.33 L 429.16 310.73 C 429.16 313.03 428.44 314.85 426.96 316.23 C 425.49 317.60 423.55 318.30 421.16 318.30 C 418.76 318.30 416.83 317.60 415.37 316.23 ', 'M 458.31 316.33 C 457.07 315.02 456.45 313.32 456.45 311.21 L 456.45 310.23 C 456.45 309.98 456.60 309.85 456.87 309.85 L 458.87 309.85 C 459.14 309.85 459.27 309.98 459.27 310.23 L 459.27 311.08 C 459.27 312.50 459.62 313.64 460.35 314.50 C 461.07 315.38 461.99 315.81 463.10 315.81 C 464.23 315.81 465.17 315.40 465.92 314.57 C 466.66 313.75 467.03 312.65 467.03 311.29 C 467.03 310.38 466.85 309.60 466.49 308.95 C 466.14 308.29 465.66 307.71 465.10 307.22 C 464.51 306.73 463.56 305.97 462.23 304.96 C 460.90 303.98 459.83 303.12 459.07 302.42 C 458.29 301.71 457.67 300.87 457.17 299.89 C 456.66 298.88 456.43 297.73 456.43 296.41 C 456.43 294.32 457.01 292.66 458.22 291.45 C 459.42 290.25 460.99 289.64 462.90 289.64 C 464.92 289.64 466.56 290.29 467.77 291.61 C 468.98 292.94 469.60 294.68 469.60 296.88 L 469.60 297.88 C 469.60 298.14 469.46 298.28 469.19 298.28 L 467.19 298.28 C 466.92 298.28 466.78 298.14 466.78 297.88 L 466.78 296.83 C 466.78 295.42 466.44 294.27 465.73 293.42 C 465.03 292.55 464.09 292.11 462.90 292.11 C 461.84 292.11 460.96 292.48 460.28 293.25 C 459.57 294.01 459.22 295.09 459.22 296.48 C 459.22 297.30 459.39 298.03 459.69 298.66 C 460 299.28 460.45 299.89 461.07 300.44 C 461.68 301.00 462.59 301.74 463.79 302.64 C 465.39 303.81 466.58 304.77 467.37 305.50 C 468.16 306.24 468.76 307.04 469.19 307.91 C 469.62 308.77 469.83 309.82 469.83 311.05 C 469.83 313.23 469.20 314.99 467.95 316.31 C 466.70 317.63 465.08 318.30 463.10 318.30 C 461.14 318.30 459.52 317.64 458.31 316.33 ', 'M 494.37 292.44 L 485.08 292.44 C 484.98 292.44 484.92 292.48 484.92 292.60 L 484.92 302.53 C 484.92 302.63 484.98 302.67 485.08 302.67 L 490.92 302.67 C 491.19 302.67 491.33 302.81 491.33 303.09 L 491.33 304.81 C 491.33 305.06 491.19 305.21 490.92 305.21 L 485.08 305.21 C 484.98 305.21 484.92 305.26 484.92 305.35 L 484.92 315.33 C 484.92 315.43 484.98 315.48 485.08 315.48 L 494.37 315.48 C 494.63 315.48 494.76 315.63 494.76 315.89 L 494.76 317.57 C 494.76 317.84 494.63 317.97 494.37 317.97 L 482.48 317.97 C 482.20 317.97 482.08 317.84 482.08 317.57 L 482.08 290.35 C 482.08 290.08 482.20 289.96 482.48 289.96 L 494.37 289.96 C 494.63 289.96 494.76 290.08 494.76 290.35 L 494.76 292.04 C 494.76 292.30 494.63 292.44 494.37 292.44 ', 'M 510.82 317.61 L 505.54 290.39 L 505.54 290.32 C 505.54 290.07 505.65 289.96 505.89 289.96 L 508.01 289.96 C 508.28 289.96 508.43 290.07 508.46 290.32 L 512.21 311.37 C 512.26 311.42 512.28 311.44 512.30 311.44 C 512.32 311.44 512.36 311.42 512.38 311.37 L 515.63 290.32 C 515.67 290.07 515.80 289.96 516.03 289.96 L 517.86 289.96 C 518.10 289.96 518.25 290.07 518.27 290.32 L 521.67 311.37 C 521.69 311.42 521.72 311.44 521.76 311.44 C 521.77 311.44 521.79 311.42 521.82 311.37 L 525.26 290.32 C 525.33 290.07 525.46 289.96 525.67 289.96 L 527.80 289.96 C 527.92 289.96 528.02 289.99 528.08 290.07 C 528.15 290.14 528.18 290.26 528.15 290.39 L 523.19 317.61 C 523.16 317.85 523.02 317.97 522.75 317.97 L 520.79 317.97 C 520.58 317.97 520.44 317.85 520.38 317.61 L 517.03 296.48 C 517.00 296.42 516.97 296.41 516.93 296.41 C 516.89 296.41 516.87 296.42 516.87 296.48 L 513.58 317.61 C 513.56 317.85 513.43 317.97 513.17 317.97 L 511.25 317.97 C 511.01 317.97 510.88 317.85 510.82 317.61 ', 'M 540.21 317.57 L 540.21 290.35 C 540.21 290.08 540.33 289.96 540.60 289.96 L 542.71 289.96 C 542.94 289.96 543.08 290.06 543.16 290.28 L 551.22 310.44 C 551.24 310.52 551.27 310.57 551.32 310.57 C 551.39 310.57 551.41 310.52 551.41 310.44 L 551.41 290.35 C 551.41 290.08 551.53 289.96 551.80 289.96 L 553.80 289.96 C 554.07 289.96 554.21 290.08 554.21 290.35 L 554.21 317.57 C 554.21 317.84 554.07 317.97 553.80 317.97 L 551.69 317.97 C 551.47 317.97 551.32 317.86 551.25 317.65 L 543.20 297.48 C 543.17 297.40 543.13 297.37 543.08 297.37 C 543.02 297.39 543.00 297.44 543.00 297.51 L 543.05 317.57 C 543.05 317.84 542.91 317.97 542.64 317.97 L 540.60 317.97 C 540.33 317.97 540.21 317.84 540.21 317.57 '];
const SS_PATH = 'M328 99 C322.5 94.5 308.0 80.2 295 72 C282.0 63.8 265.8 55.2 250 50 C234.2 44.8 212.5 42.7 200 41 C187.5 39.3 187.5 39.5 175 40 C162.5 40.5 141.7 40.3 125 44 C108.3 47.7 89.7 55.7 75 62 C60.3 68.3 46.7 73.7 37 82 C27.3 90.3 20.5 104.0 17 112 C13.5 120.0 14.7 123.7 16 130 C17.3 136.3 19.3 143.3 25 150 C30.7 156.7 37.5 164.8 50 170 C62.5 175.2 87.5 178.8 100 181 C112.5 183.2 112.5 183.7 125 183 C137.5 182.3 159.7 180.2 175 177 C190.3 173.8 204.5 169.0 217 164 C229.5 159.0 238.3 153.7 250 147 C261.7 140.3 275.3 133.2 287 124 C298.7 114.8 310.3 102.7 320 92 C329.7 81.3 339.0 69.0 345 60 C351.0 51.0 355.2 43.0 356 38 C356.8 33.0 352.7 31.2 350 30 C347.3 28.8 345.0 28.2 340 31 C335.0 33.8 327.5 40.2 320 47 C312.5 53.8 303.3 61.5 295 72 C286.7 82.5 277.5 97.5 270 110 C262.5 122.5 256.3 136.2 250 147 C243.7 157.8 238.3 166.7 232 175 C225.7 183.3 220.7 189.8 212 197 C203.3 204.2 192.0 213.2 180 218 C168.0 222.8 152.2 225.7 140 226 C127.8 226.3 117.8 222.5 107 220 C96.2 217.5 83.7 216.0 75 211 C66.3 206.0 58.8 196.5 55 190 C51.2 183.5 51.2 177.8 52 172 C52.8 166.2 55.0 161.2 60 155 C65.0 148.8 73.3 140.7 82 135 C90.7 129.3 100.7 124.3 112 121 C123.3 117.7 137.0 115.8 150 115 C163.0 114.2 179.2 114.8 190 116 C200.8 117.2 208.5 119.0 215 122 C221.5 125.0 226.7 130.8 229 134 C231.3 137.2 230.2 139.0 229 141 C227.8 143.0 223.2 145.2 222 146';
const SS_SLASH = 'M 444.31 281.95 C 444.35 281.54 444.58 281.33 445.02 281.37 L 445.96 281.45 C 446.38 281.47 446.58 281.73 446.55 282.16 C 446.55 282.16 441.96 326.74 441.52 326.71 L 441.39 326.69 C 440.97 326.66 444.31 281.95 444.31 281.95 ';
let ssN = 0;
const ssMark = (bg, ink, id = 'ssm' + (ssN++)) => `<div class="cv-stage ss-stage" data-w="620" data-h="400" style="background:${bg};--ss-ink:${ink}">
  <svg viewBox="0 0 620 400" width="620" height="400" role="img" aria-label="Sterling Sewn logo: a needle threaded through a script S, over the Sterling Sewn wordmark">
    <g transform="translate(133.3 22) scale(.95)">
      <mask id="${id}" maskUnits="userSpaceOnUse" x="0" y="0" width="380" height="270"><path class="ss-draw" pathLength="1" d="${SS_PATH}"/></mask>
      <path class="ss-needle" d="${SS_NEEDLE}"/>
      <path class="ss-thread" mask="url(#${id})" d="${SS_THREAD}"/>
    </g>
    <g transform="translate(64.2 125.5) scale(.62)">
      ${SS_LETTERS.map((d, i) => `<path class="ss-l" style="--i:${i < 8 ? i : i + 1}" d="${d}"/>`).join('')}
      <path class="ss-slash" d="${SS_SLASH}"/>
    </g>
  </svg></div>`;

const WORK = [
/* ===================================================== HOMEFINITI */
{
  id: 'homefiniti', cat: 'product-design', group: 'applications',
  title: 'Homefiniti App', client: 'Oneil Interactive', year: '2026',
  tags: ['SaaS', 'Redesign', 'Design system'],
  kicker: 'Redesigning Homefiniti, the SaaS platform behind hundreds of home builder websites, from its navigation and terminology to a new component-based interface',
  cover: { img: 'hf-overview.webp', pos: 'left top' },
  meta: [
    ['Role', 'Senior Product Designer, Oneil Interactive'],
    ['Team', 'A product lead, developers, project managers, an account manager, and leadership as reviewers'],
    ['Platform', 'Proprietary SaaS web application'],
    ['Users', 'Home builders’ marketing and sales teams, plus Oneil’s account managers, project managers, support staff, and front- and back-end developers'],
  ],
  body: `
<h2>Overview</h2>
<p>Homefiniti is Oneil Interactive’s proprietary SaaS platform for home builders. It runs hundreds of builder websites and sends their listings to Zillow, Realtor.com, Homes.com, and NewHomeSource. Builders use it to manage the communities, plans, and homes for sale on their sites, update website content, manage photos and files, and review leads. Oneil’s own staff use it to build and maintain content for clients.</p>
<p>I lead end-to-end product design for Homefiniti, and I redesigned the entire application: its navigation and information architecture, the names of its pages and features, and a component-based interface that replaces its ten-year-old admin theme. Engineers are now building the new designs. This case study walks through that work, using the navigation and overview page as the main examples.</p>

<h2>The challenge</h2>
<p>The dashboard’s interface came from an admin theme bought about ten years ago, with custom styling added over time by developers. The left navigation held about 25 sections in a flat list, roughly in the order features were built. The overview page was a set of independent panels with no clear priority: large stat tiles, quality scores, red alerts, release notes, and a social group promotion.</p>
<p>The people who use Homefiniti every day mostly skipped the overview page. They didn’t trust its numbers, couldn’t explain its scores, and found its alerts alarming but vague. Project managers skipped the page entirely when training clients.</p>
<p>Three constraints shaped the work. I couldn’t interview clients yet, so research started with the internal people who work with them daily. Development and back-end changes were out of scope unless decided otherwise. And developers add a new dashboard page every week or two, so the design had to work as a system, not a one-time mockup.</p>

<h2>Discovery</h2>
<p>The brief gave me a narrow starting point, so I began with dashboard usability and internal research. I interviewed leadership, developers, project managers, and an account manager, sat through dashboard training, audited the live dashboard, and asked the developers exactly how the stats and quality scores are calculated, since nobody on the client-facing side knew. I recorded everything in a discovery report, a glossary of terms, and a running record of decisions and open questions to review with stakeholders.</p>
<p>Several findings drove the design:</p>
<dl class="findings">
<dt>Clients live in the navigation and detail pages, not the overview.</dt><dd>They come in to edit listings, update website content, and manage media, and they click through the overview to get there. They get traffic and lead data from their own analytics and CRM tools.</dd>
<dt>The stats weren’t trusted.</dt><dd>A “conversion” means a unique request submitted by a lead, which isn’t what a builder means by the word. “Emails sent” was visible only to staff and counted every client’s email, so it didn’t change when you switched clients.</dd>
<dt>The scores measured completeness, not quality.</dt><dd>Each record is scored on whether fields are filled in, and a “20+ images recommended” message appeared in several sections even though the score counted images across the whole page. Without knowing how scores worked, project managers couldn’t explain them.</dd>
<dt>The alerts were intimidating and repetitive.</dt><dd>Every alert was red and said required information was missing without saying what or how to fix it. The same plans appeared again and again across separate alerts for each listing feed.</dd>
<dt>Staff-only and client items were mixed together.</dt><dd>When project managers shared their screens in trainings, clients asked what things were, and staff had no way to see exactly what a client sees.</dd>
<dt>Names were confusing.</dt><dd>Homefiniti has four kinds of records for people, and their names didn’t make clear which are staff and which are the builder’s customers. Even “the dashboard” meant different things to different people: the overview page to some, the whole platform to others.</dd>
</dl>

<h2>Design decisions</h2>
${fig('hf-overview.webp', 'The redesigned overview: navigation grouped by task, the new top bar, and cards for marketing stats, content action items, Content Readiness, and listing feeds. Client names and numbers are hidden.')}
<p><strong>Group the navigation by task, not by build order.</strong> I regrouped the long flat list into a handful of categories, opened the one most people use by default (communities and homes), and let users open as many groups as they like. The navigation scrolls on its own, and staff-only items sit at the bottom. When project managers share their screens, they can say that everything down there is just for staff.</p>
<p><strong>Fix the names.</strong> I renamed the three confusing people pages. Each new name says who the records are about.</p>
<div class="renames" role="table" aria-label="Renamed pages and features">
  <div class="rn-row rn-head" role="row"><span role="columnheader">Before</span><span role="columnheader">After</span></div>
  <div class="rn-row" role="row"><span role="cell"><s>Persons</s></span><span role="cell">Team Directory</span></div>
  <div class="rn-row" role="row"><span role="cell"><s>Users</s></span><span role="cell">User Logins</span></div>
  <div class="rn-row" role="row"><span role="cell"><s>Retail Users</s></span><span role="cell">Customer Accounts</span></div>
  <div class="rn-row" role="row"><span role="cell"><s>Quality Alerts</s></span><span role="cell">Content Action Items</span></div>
  <div class="rn-row" role="row"><span role="cell"><s>Content Quality</s></span><span role="cell">Content Readiness</span></div>
</div>
<p><strong>Put the tools staff and clients ask for in the top bar.</strong> The top bar holds the client and market switcher, a Preview Website button, Reset Site Cache, notifications, help, and the profile menu. Support and the user guide moved under help, where people look for them. I also added a view-as-client toggle for super admins, so staff can show clients exactly what they’ll see.</p>
${fig('hf-topbar.webp', 'The top bar, with the profile menu open. Super admins get the User View toggle to see the dashboard the way a client does.')}
<p><strong>Turn alerts into action items.</strong> The Quality Alerts panel became Content Action Items. Each item names the actual problem and how many records it affects, then explains what it means and how to fix it, with buttons that go as close to the fix as possible. Items are tagged by priority, can be expanded or collapsed, and can be cleared and reviewed later, because a builder who chooses not to send listings to a feed doesn’t need a permanent alarm.</p>
${fig('hf-actions.webp', 'Content Action Items. Each item says what failed, what it means for the builder, and how to fix it, with buttons that go straight to the records.')}
<p><strong>Explain every number or remove it.</strong> I renamed Content Quality to Content Readiness, because the score measures whether content is there, not how good it is. Info icons explain each term. I reorganized marketing stats into visitors, leads, and conversions split into contact forms and tours, and took the confusing Emails Sent stat off the page.</p>
${fig('hf-stats.webp', 'Marketing stats split into visitors, leads, contact forms, and tours, each with its change for the chosen date range. Below, Content Readiness by record type and the status of each listing feed.')}
<p><strong>Give color a consistent meaning.</strong> Status colors now signal only good, warning, and critical, and the old orange tiles are gone. The brand orange is reserved for brand moments, and primary actions use blue.</p>
<p><strong>Replace stacking pop-ups with toasts.</strong> Confirmation messages used to stack on the page and had to be closed one at a time. Now they appear in a consistent spot, close on their own when they’re only informational, and stay in the notifications menu. Errors and warnings stay until dismissed, and errors are announced right away to screen readers.</p>
${animFig(HFT_HTML, 'Toasts with sample copy. Success and Info close on their own; Warning and Error stay until the user closes them.')}

<h2>Building the component system</h2>
<p>The redesign needed components that designers and developers could share. I built a Figma library of design tokens and components: color and type styles, buttons in three sizes and variants with defined states, inputs (text fields, dropdowns, comboboxes, search, date pickers, and date range pickers) in three sizes and seven states, menus and popovers, and toasts.</p>
${fig('hf-buttons.webp', 'Buttons: primary, secondary, and tertiary, with and without icons, in three sizes and every state.', 'fig-scroll')}
${figPair(fig('hf-textfield.webp', 'Text field variants across sizes and states.'), fig('hf-daterange.webp', 'Date range picker variants across sizes and states.'))}
${figPair(fig('hf-checkbox.webp', 'Checkboxes, including indeterminate, across states.'), fig('hf-toggle.webp', 'Toggles across sizes and states.'))}
<p>I structured the library to match how the developers build components in code: one source of variables, spacing set by the parent container, and components that adapt to where they’re placed. Figma and code stay in sync in both directions, and I use Claude Code to bring components from the codebase into Figma, so the library follows the new styling the developers are rolling out instead of duplicating the old theme.</p>
${fig('hf-table.webp', 'The data table, assembled from header, cell, and row components plus a toolbar, bulk actions, and pagination.')}
${fig('hf-color.webp', 'Color styles. Status colors only mean good, warning, or critical, and the brand orange is saved for brand moments.', 'fig-scroll')}
${fig('hf-type.webp', 'The type scale, from display headings down to captions, buttons, and navigation.', 'fig-scroll')}
<p>To keep developer-built pages from drifting, I’m researching a lightweight rule for which new pages need design and which can follow documented patterns. Standard list pages with a filter bar, table, and pager follow written rules. Large or interactive pages come to design.</p>

<h2>What I left out of scope</h2>
<p>Several findings would need development or back-end work, so I recorded them for a scope decision instead of designing around them: breaking conversions out by type, keeping more than one year of analytics, reworking how scores are weighted, notifications that are per user, and remembering each user’s filters and sort order.</p>

<h2>Outcome</h2>
<p>Engineers are now building the redesigned application. I took it from discovery through wireframes, which the product lead and leadership reviewed, to high-fidelity designs and a component library that the developers are building from.</p>

<h2>Reflections</h2>
<p>A lot of Homefiniti’s confusion came down to naming. Renaming three pages and defining what a “conversion” means did more for clarity than any layout change. Talking to the developers early mattered too: once I knew how each stat and score was calculated, I could explain it on the page instead of asking users to trust it. And because the component library matches how the developers already write code, new pages stay consistent even when I’m not in the room.</p>
`},

/* ===================================================== CAPS */
{
  id: 'caps', cat: 'product-design', group: 'applications',
  title: 'Cluster and Assortment Planning Tool', client: 'Lowe’s', year: '2020–2022',
  tags: ['Enterprise', 'Workflows', 'Research'],
  kicker: 'Two years of design ownership of an internal planning tool for the people who decide what goes on the shelves of all 1,748 Lowe’s stores across the country',
  cover: { type: 'CAPS', sub: 'Lowe’s', logo: 'caps-logo.svg' },
  meta: [
    ['Role', 'Digital Product Designer (sole design owner: UX design, research, testing)'],
    ['Team', 'Two product managers, a UX architect'],
    ['Platform', 'Internal web application'],
    ['Users', 'Assortment Planners and Merchants'],
  ],
  body: `
<h2>Overview</h2>
<p>Assortment Planners decide which products belong in which stores at which times. CAPS is the internal suite they use to build, compare, and execute those strategies using store, product, and buyer data. I was the sole design owner on CAPS for about two years, delivering multiple features through repeated handoffs to engineering. This case study covers one of them, which gave planners a way to manage the growing number of working variations in their reviews and commit to a final plan.</p>
<p>CAPS is one of two core internal merchandising products I owned at Lowe’s, alongside the Pricing tool. Planners use it to make high-stakes decisions about what goes on shelves, working with large volumes of store and product data. Because I stayed on the product for about two years, I built lasting relationships with its users and could carry lessons from one release into the next. This case study is about organizing complex work.</p>

<h2>The problem</h2>
<p>Planners worked on several product line reviews at once. Within each, they built multiple versions of workbooks, clustering methods, and assortment plans. At the end of a review, they had to choose the clustering method and plan that best fit the merchant’s goals and maximized sales, then publish that choice as a single stocking plan that downstream teams acted on. The tool made it hard to organize these variations and move from many options to one decision.</p>

<h2>My role and constraints</h2>
<p>As the sole designer, I owned UX design, research, and testing, working with a UX architect and two product managers. We had one quarter to move from discovery to handoff, with no dedicated researcher or content strategist, so we ran research ourselves.</p>

<h2>Discovery</h2>
<p>Because I’d worked on CAPS for a long time, I already had relationships with its users and personas I’d built earlier. That meant I could skip the cold start and focus on the root of this particular problem.</p>
<figure class="fig-wide"><div style="background:#F3F3F1;border-radius:16px;padding:40px;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:20px">${[['Assortment Planner', '#4F7FE0'], ['Merchant', '#2BA59A'], ['Planning Lead', '#7E9EE8']].map(([r, c]) => `<div style="background:#fff;border-radius:14px;padding:22px;display:flex;flex-direction:column;gap:14px;box-shadow:0 1px 2px rgba(16,24,40,.06),0 16px 30px -22px rgba(16,24,40,.3)"><div style="display:flex;gap:12px;align-items:center"><span style="width:44px;height:44px;border-radius:50%;background:${c};opacity:.9;flex:none"></span><span style="display:flex;flex-direction:column;gap:4px"><b style="font:600 15px/1.2 Inter,sans-serif;color:#1C2230">${r}</b><span style="display:block;width:90px;height:7px;border-radius:4px;background:#E2E4E8"></span></span></div>${['Goals', 'Frustrations', 'Tools'].map((h) => `<div style="display:flex;flex-direction:column;gap:7px"><span style="font:600 11px/1 Inter,sans-serif;letter-spacing:.06em;text-transform:uppercase;color:#6B7280">${h}</span><span style="display:block;height:7px;width:92%;border-radius:4px;background:#ECEDF0"></span><span style="display:block;height:7px;width:70%;border-radius:4px;background:#ECEDF0"></span></div>`).join('')}</div>`).join('')}</div><figcaption>CAPS personas I built earlier, which let this project skip the cold start. Details are left out because the personas are internal to Lowe’s.</figcaption></figure>
<p>I interviewed senior planners and planners one on one, using a script organized around three themes:</p>
<dl class="findings">
<dt>Managing variations.</dt><dd>How they handled multiple workbooks, methods, and plans across reviews, and whether they left CAPS to do it.</dd>
<dt>Choosing the final version.</dt><dd>How they decided which variation to commit to, and which high-level metrics mattered when comparing.</dd>
<dt>After publishing.</dt><dd>Whether they tracked what downstream teams did, and whether they still needed their alternatives.</dd>
</dl>
<p>My architect and I pooled our notes into an affinity map of pain points, opportunities, and open questions. After a few follow-ups, I built a current-state user flow that helped us understand the real workflow and align stakeholders on the problem.</p>
${figPair(fig('caps-affinity-map.webp', 'Affinity map of pain points, opportunities and open questions.'), fig('caps-user-flow.webp', 'Current-state user flow used to align stakeholders on the problem.'))}

<h2>Design</h2>
<p>With the pain points mapped, my architect and I held whiteboarding sessions, then worked through ideas with product managers and users. We studied how other internal merchandising tools and outside competitors solved similar problems. Two design moves came out of that work, with a third in support.</p>
<p><strong>Workbooks as the organizing unit.</strong> I reorganized planners’ projects into workbooks, each holding the many versions of plans a planner creates. Instead of scattered, loosely related versions, planners got one place per body of work and a clear way to see how their options related.</p>
<p><strong>End-to-end workflows with dedicated pages.</strong> I designed each stage of the process, from building variations to committing to a final plan and publishing it, as its own page. Planners always knew where they were in the process and what came next.</p>
<p><strong>Data tables built for planning work.</strong> Planners work with large volumes of store and product data, so I designed complex data tables to support dense, detailed analysis without losing the thread of the decision.</p>
<p>I produced low- and high-fidelity mockups and tested them with planners. Research findings led to adjustments before handoff.</p>

<h2>Outcome</h2>
<p>The work went through handoff to engineering, one of several handoffs over the time I owned CAPS. I can’t share the final screens because the product is proprietary.</p>

<h2>Reflections</h2>
<p>Two years with the same planners paid off here. I already had their trust and the personas I’d built earlier, so with no researcher and one quarter, I could go straight to the problem. A focused interview script and a shared affinity map were enough to find it, and mapping how planners actually worked gave stakeholders one picture to agree on before we talked about solutions.</p>
`},

/* ===================================================== PRICING */
{
  id: 'pricing-tool', cat: 'product-design', group: 'applications',
  title: 'Pricing Tool', client: 'Lowe’s', year: '2022–2024',
  tags: ['Enterprise', 'Workflows', 'Data tables'],
  kicker: 'Two years of designing approval and exception workflows for high-volume price changes',
  cover: { type: 'Pricing', sub: 'Lowe’s' },
  meta: [
    ['Role', 'Digital Product Designer (sole design owner for two years)'],
    ['Team', 'UX architect, product managers, engineering teams'],
    ['Platform', 'Internal web application'],
    ['Users', 'Pricing analysts'],
  ],
  body: `
<h2>Overview</h2>
<p>The Pricing tool is an internal application where analysts submit large batches of price changes, resolve problems the system finds, and run price tests. I took over design while the product was new and was its sole design owner for two years, through multiple phases and expansions. When the original design team moved on, I became the continuity for the product, carrying its design decisions forward and bringing a new UX architect up to speed. This case study covers the workflows at its center: how a submission moves from upload to approval, what happens when it’s rejected or needs an override, and how the notification system brings analysts back at the right moments.</p>
<p>The Pricing tool is one of two core internal merchandising products I owned at Lowe’s, alongside CAPS. Analysts rely on it for high-stakes decisions about what products cost, in a data-heavy application where price changes move in volume. Staying on the product for two years let me see which design decisions held up and improve them release over release. This case study is about designing workflows for when things go wrong.</p>

<h2>The problem</h2>
<p>Price changes moved in volume, and plenty could go wrong with a batch: items rejected, files on hold, submissions over a limit, price zones in conflict. Analysts needed to see what happened to each submission, understand why, and act on it without losing time or trust in the system. Every outcome needed a clear state, a clear explanation, and a clear next step.</p>

<h2>My role</h2>
<p>I owned the design of the workflows, notification system, data tables, and component specifications, working with a UX architect, product managers, and engineers. As the sole design owner after the original designers left, the product’s history, and the reasoning behind its patterns, lived with me.</p>

<h2>The workflow: designing for what goes wrong</h2>
<p>Most of the design effort went into the unhappy path. The dashboard alone covers rejected, on-hold, over-limit, zero-change, and multi-reason rejection states, each with its own detail view.</p>
<div class="state-strip" aria-label="Submission states designed for the dashboard">
  <span>Rejected</span><span>On hold</span><span>Over limit</span><span>Zero change</span><span>Multi-reason rejection</span>
</div>
<p><strong>Explain every rejection.</strong> Rejections show their reasons in context, including cases with multiple reasons, with dialogs for entering and reviewing the reason behind a decision.</p>
<p><strong>Make overrides deliberate.</strong> Where analysts could override a result, I designed explicit selection and confirmation steps so a high-stakes action was never one accidental click.</p>
<p><strong>Show progress honestly.</strong> Uploads and processing aren’t instant, so I designed progress and processing states that let analysts know the system was working.</p>
<p><strong>Carry the same logic into approvals.</strong> For price tests, I designed the full life of a test: creating it, watching it process, reviewing it, and approving or denying it with a confirmation step before it completed.</p>

<h2>Notifications: connecting the states</h2>
<p>Because processing happens in the background, analysts can’t watch every submission. I designed a notification panel to bring them back at the right moments, with a dedicated file-processing error workflow and calls to action that took analysts straight to the next step. The panel has <a href="#notification-panel">its own case study</a>.</p>

<h2>Supporting components</h2>
<p>The workflows relied on data tables built for scanning and acting on large lists, and a <a href="#date-range-picker">date range picker with presets</a>, which has its own case study. Every Lowe’s internal product started from the enterprise UI library maintained by the Design Council, where I represented the merchandising product designers. When the Pricing tool needed something the library didn’t cover, I designed a custom component that followed the library’s rules and documented it in a specification library so engineers built it consistently.</p>

<h2>Outcome</h2>
<p>I handed off the workflows, notification system, and components to engineering, then extended them over later phases, including a Canada variant. I can’t share the final screens because the product is proprietary.</p>

<h2>Reflections</h2>
<p>In a workflow tool, the success state is one screen. The rejected, held, and failed states are most of the product, and they’re where analysts decide whether to trust it. Staying on the Pricing tool for two years let me see which patterns held up and fix the ones that didn’t, release after release. Writing specs for every component was a big part of that, because it kept engineering building the same thing the same way as the product grew.</p>
`},

/* ===================================================== NOTIFICATION PANEL */
{
  id: 'notification-panel', cat: 'product-design', group: 'component-design',
  title: 'Notification Panel', client: 'Lowe’s', year: '2022\u20132024',
  tags: ['Component', 'States', 'Prototyping'],
  kicker: 'Designing a notification panel and file-processing workflow that brings analysts back at the right moments',
  cover: { type: 'Notify', sub: 'Lowe’s' },
  meta: [
    ['Role', 'Digital Product Designer'],
    ['Team', 'UX designers on the Merchandise Execution Team, product managers, engineers'],
    ['Platform', 'Internal web application'],
    ['Users', 'Pricing analysts'],
  ],
  body: `
<h2>Overview</h2>
<p>In the Pricing tool, an internal Lowe’s application I owned design for over two years, uploads and processing happen in the background. Analysts can’t sit and watch every file, so I designed a notification panel to tell them what is happening and bring them back when something needs their attention. It’s a custom component, built to follow Lowe’s enterprise UI library. This case study covers the panel, its states, and the file-processing workflow it carries.</p>

<h2>The challenge</h2>
<p>Background work created a trust problem. If analysts couldn’t tell whether a file was still processing, finished, or failed, they kept checking, or they missed something that needed action. Each notification had to say what happened, how recent it was, and what to do next, and the panel had to stay useful as notifications piled up.</p>

<div class="demo-block">
  <div class="demo-copy">
    <p class="eyebrow">Try it</p>
    <p>A working sketch of the panel’s states, rebuilt in the style of the original component. The Lowe’s screens are proprietary, so this shows the behavior, not the product. Retry the failed export, wait for the file to finish, then mark items read or dismiss them all to reach the empty state.</p>
  </div>
  <div id="notif-demo" class="notif-demo"></div>
</div>

<h2>Design decisions</h2>
<p><strong>A panel organized by recency and read status.</strong> Notifications are grouped under headings like Today and Yesterday, then by date. Unread items are marked and counted, an All view shows everything, and each notification can be marked as read or unread, or dismissed. The panel also offers mark all as read and mark all as unread.</p>
<p><strong>Show progress honestly.</strong> A processing notification shows a progress bar with a percentage and an estimate of the time left, so analysts know the system is working and roughly how long it will take.</p>
<p><strong>Give every outcome a next step.</strong> A complete notification says a file is ready to download and offers a button to do it. An error notification says what failed and offers a retry. Clicking retry starts a new processing state with its own message, so the analyst sees that the retry has begun.</p>
<p><strong>A dedicated workflow for processing errors.</strong> I designed the whole file-processing path as a set of connected states: file processing, processing error, retry, retry success, and separate states for export processing and download processing. Each state has its own wording and call to action.</p>
<div class="flow" aria-label="File-processing states">
  <span class="flow-step">File processing</span><span class="flow-arrow" aria-hidden="true"></span>
  <span class="flow-step is-err">Processing error</span><span class="flow-arrow" aria-hidden="true"></span>
  <span class="flow-step">Retry</span><span class="flow-arrow" aria-hidden="true"></span>
  <span class="flow-step is-ok">Retry success</span>
</div>
<p><strong>Calls to action with their own states.</strong> The buttons in notifications have available, hover, and complete states. After an action finishes, the notification updates to say so, for example that a secondary action completed with a link to view details. I prototyped both primary and secondary actions.</p>
<p><strong>Plan for the edges.</strong> The panel has an empty state, “No notifications to display,” and tells users that notifications are stored for up to 30 days, so analysts know why older items disappear. Hover states, a menu for each notification, and a standard panel layout keep it consistent with the rest of the application.</p>

<h2>Process</h2>
<p>I explored several layouts and notification styles before settling on the final designs, then built clickable prototypes: a general prototype for opening and reading notifications, and a separate one for the calls to action. I tested the panel and its actions with analysts before handoff.</p>

<h2>Outcome</h2>
<p>I handed off the notification panel and file-processing workflow to engineering, then extended them over later phases, including a Canada variant. I can’t share the final screens because the product is proprietary.</p>

<h2>Reflections</h2>
<p>The shift that made this work was treating each notification as a state rather than a message: processing, complete, or failed, each with its own wording, progress, and next step. I also designed for a full panel and an empty one, not just the first notification. Testing the action buttons with analysts showed whether the panel actually brought them back to the next step.</p>
`},

/* ===================================================== DATE RANGE PICKER */
{
  id: 'date-range-picker', cat: 'product-design', group: 'component-design',
  title: 'Date Range Picker', client: 'Lowe’s', year: '2022\u20132024',
  tags: ['Component', 'Specs', 'Interaction'],
  kicker: 'Designing a date range picker with presets so analysts can set a single day or a long range in a few clicks',
  cover: { type: 'Dates', sub: 'Lowe’s' },
  meta: [
    ['Role', 'Digital Product Designer'],
    ['Team', 'UX designers on the Merchandise Execution Team, product managers, engineers'],
    ['Platform', 'Internal web application'],
    ['Users', 'Pricing analysts'],
  ],
  body: `
<h2>Overview</h2>
<p>The Pricing tool is an internal Lowe’s application I owned design for over two years. Analysts there work against dates constantly, so I designed a date range picker that handles everything from one day to several weeks. It pairs a calendar with presets for the most common choices. Like the notification panel, it’s a custom component built to follow Lowe’s enterprise UI library, and I documented every state so engineers could build it consistently.</p>

<h2>The challenge</h2>
<p>A date range picker has to do several jobs at once. It has to let a user pick a single day or a range, show clearly what has been selected, and make common choices like “next week” a single click. It also has to behave predictably across every state, from hover to selection, because a mistake in a date can mean a mistake in a price change.</p>

<div class="demo-block">
  <div class="demo-copy">
    <p class="eyebrow">Try it</p>
    <p>A working sketch of the picker’s behavior, rebuilt in the style of the original component. Choose a preset, or click two days on the calendar and watch Custom select itself. Weeks start on Sunday.</p>
  </div>
  <div id="drp-demo" class="drp-demo"></div>
</div>

<h2>Design decisions</h2>
<p><strong>Presets for common cases, with a custom option.</strong> The picker offers Today, Tomorrow, Last Week, Current Week, Next Week, and Custom. Choosing a preset sets the dates for you. For example, Next Week selects all seven days in one click, and Tomorrow selects a single day.</p>
<p><strong>Custom selects itself.</strong> When a user picks a single date on the calendar, the Custom preset is selected automatically, so the presets always reflect what is actually chosen.</p>
<p><strong>Say what is selected.</strong> The picker shows the selection as a count of days, from 0 Days Selected through 1 Day, 7 Days, and 21 Days, alongside the start and end dates. Users can confirm the size of a range at a glance.</p>
<p><strong>Design every state.</strong> I designed the default and focused states, plus hover and click for the start date, the end date, and each preset. Hovering shows what a click would do before the user commits.</p>
<p><strong>Fast navigation through time.</strong> Users can move month by month, jump to a month grid, or open a year view covering 2016 through 2035, so reaching a date far from today doesn’t take dozens of clicks.</p>
<p><strong>Settle the small questions.</strong> I explored longer preset lists, including Yesterday, Last Month, and Next Month, against a shorter set and chose the shorter one for the final design. I also resolved what “Current Week” means by deciding that weeks start on Sunday, and I wrote the answer on the design board so engineering wouldn’t have to guess.</p>

<h2>Specifications</h2>
<p>I documented the component in a specification library: the sizes, borders, text styles, and colors for each kind of date cell, including the current date, default dates, and selected dates, plus the behavior of each state. This is how engineers built the same picker everywhere it appeared.</p>

<h2>Outcome</h2>
<p>I handed off the date range picker to engineering with full specifications, and engineers built it into the Pricing tool. I can’t share the final screens because the product is proprietary.</p>

<h2>Reflections</h2>
<p>Most of the work on this component was small decisions, like which day a week starts on and when Custom turns on. Each one, left for engineering to guess, would have become a bug or an inconsistency. That’s why I documented every state.</p>
`},

/* ===================================================== PERSONAS */
{
  id: 'personas-journey-maps', cat: 'product-design', group: 'ux-research',
  title: 'Personas & Journey Maps', client: 'Oneil Interactive', year: '2026',
  tags: ['Research', 'Synthesis', 'Personas'],
  kicker: 'Turning what our teams knew and what the industry shows into six buyer personas and journey maps that sales and design could both use',
  cover: { type: 'Personas', sub: 'Oneil' },
  meta: [
    ['Role', 'Senior Product Designer, Oneil Interactive (research, synthesis, design)'],
    ['Deliverables', 'Six personas and six journey maps'],
    ['Used by', 'Sales, account and project managers, designers'],
  ],
  body: `
<h2>Overview</h2>
<p>Oneil Interactive designs conversion-focused websites for home builders. I created a set of personas and customer journey maps for the industry. They cover five types of home buyer (first-time, move-up, military and remote, build-on-your-lot, and empty-nester) and the realtor who often shapes the decision. Sales uses them in client discovery kickoffs, and designers use them to guide UX decisions on client websites.</p>

<h2>The problem</h2>
<p>Buyers reach a builder’s website at very different moments. A first-time buyer wonders what she can afford. A soldier with orders to relocate in 90 days needs a home fast. A landowner wants to know whether anyone will build on his lot. A realtor wants to know whether the builder is easy to work with.</p>
<p>Without a shared picture of these people, every kickoff started from scratch, and design decisions leaned on assumptions about who the website was for. The team needed one reference that sales and designers could both pick up and use.</p>

<h2>Discovery</h2>
<p>I interviewed the roles closest to builder clients and their buyers, including project managers and account managers, to learn who the buyers are, what slows them down, and what builders struggle to communicate. I combined those conversations with industry research on how people buy homes. I then took the drafts through revision rounds with the appropriate leaders to confirm the content before it was put to use.</p>

<h2>The personas</h2>
<p>Each persona is a one-page card covering profile, income and price range, goals, concerns, and decision drivers. Three more sections tell a builder what to do next: an urgency profile, the levers a builder can pull, and an opportunity statement. The six personas are:</p>
<div class="personas">
  <article class="persona" style="--pc:#3366E0"><p class="persona-type">First-time buyer</p><h3>Sydney Waters</h3><p class="persona-who">27 · Marketing coordinator · Renting in Cincinnati</p><p aria-hidden="true"><span style="display:block;height:8px;width:96%;border-radius:4px;background:#E6E8EC;margin:6px 0"></span><span style="display:block;height:8px;width:88%;border-radius:4px;background:#E6E8EC;margin:6px 0"></span><span style="display:block;height:8px;width:92%;border-radius:4px;background:#E6E8EC;margin:6px 0"></span><span style="display:block;height:8px;width:60%;border-radius:4px;background:#E6E8EC;margin:6px 0"></span></p><p class="persona-urg"><span>Urgency</span><span style="display:inline-block;width:72px;height:8px;border-radius:4px;background:#E6E8EC"></span></p></article>
  <article class="persona" style="--pc:#7E9EE8"><p class="persona-type">Move-up buyer</p><h3>Alex Malik</h3><p class="persona-who">38 · Project manager · Cambridge, MA</p><p aria-hidden="true"><span style="display:block;height:8px;width:96%;border-radius:4px;background:#E6E8EC;margin:6px 0"></span><span style="display:block;height:8px;width:88%;border-radius:4px;background:#E6E8EC;margin:6px 0"></span><span style="display:block;height:8px;width:92%;border-radius:4px;background:#E6E8EC;margin:6px 0"></span><span style="display:block;height:8px;width:60%;border-radius:4px;background:#E6E8EC;margin:6px 0"></span></p><p class="persona-urg"><span>Urgency</span><span style="display:inline-block;width:72px;height:8px;border-radius:4px;background:#E6E8EC"></span></p></article>
  <article class="persona" style="--pc:#2BA59A"><p class="persona-type">Military &amp; remote buyer</p><h3>Marcus Rivera</h3><p class="persona-who">34 · Army staff sergeant · Fort Campbell to Colorado Springs</p><p aria-hidden="true"><span style="display:block;height:8px;width:96%;border-radius:4px;background:#E6E8EC;margin:6px 0"></span><span style="display:block;height:8px;width:88%;border-radius:4px;background:#E6E8EC;margin:6px 0"></span><span style="display:block;height:8px;width:92%;border-radius:4px;background:#E6E8EC;margin:6px 0"></span><span style="display:block;height:8px;width:60%;border-radius:4px;background:#E6E8EC;margin:6px 0"></span></p><p class="persona-urg"><span>Urgency</span><span style="display:inline-block;width:72px;height:8px;border-radius:4px;background:#E6E8EC"></span></p></article>
  <article class="persona" style="--pc:#4F7FE0"><p class="persona-type">Build-on-your-lot buyer</p><h3>Dale Hutchins</h3><p class="persona-who">47 · Electrician &amp; business owner · Rural Tennessee</p><p aria-hidden="true"><span style="display:block;height:8px;width:96%;border-radius:4px;background:#E6E8EC;margin:6px 0"></span><span style="display:block;height:8px;width:88%;border-radius:4px;background:#E6E8EC;margin:6px 0"></span><span style="display:block;height:8px;width:92%;border-radius:4px;background:#E6E8EC;margin:6px 0"></span><span style="display:block;height:8px;width:60%;border-radius:4px;background:#E6E8EC;margin:6px 0"></span></p><p class="persona-urg"><span>Urgency</span><span style="display:inline-block;width:72px;height:8px;border-radius:4px;background:#E6E8EC"></span></p></article>
  <article class="persona" style="--pc:#5BB8AE"><p class="persona-type">Realtor</p><h3>Michelle Clark</h3><p class="persona-who">42 · Licensed agent · Sedona, AZ</p><p aria-hidden="true"><span style="display:block;height:8px;width:96%;border-radius:4px;background:#E6E8EC;margin:6px 0"></span><span style="display:block;height:8px;width:88%;border-radius:4px;background:#E6E8EC;margin:6px 0"></span><span style="display:block;height:8px;width:92%;border-radius:4px;background:#E6E8EC;margin:6px 0"></span><span style="display:block;height:8px;width:60%;border-radius:4px;background:#E6E8EC;margin:6px 0"></span></p><p class="persona-urg"><span>Urgency</span><span style="display:inline-block;width:72px;height:8px;border-radius:4px;background:#E6E8EC"></span></p></article>
  <article class="persona" style="--pc:#1F4FB8"><p class="persona-type">Empty-nesters</p><h3>Carol &amp; Jim Hensley</h3><p class="persona-who">Retired · Nashville, TN</p><p aria-hidden="true"><span style="display:block;height:8px;width:96%;border-radius:4px;background:#E6E8EC;margin:6px 0"></span><span style="display:block;height:8px;width:88%;border-radius:4px;background:#E6E8EC;margin:6px 0"></span><span style="display:block;height:8px;width:92%;border-radius:4px;background:#E6E8EC;margin:6px 0"></span><span style="display:block;height:8px;width:60%;border-radius:4px;background:#E6E8EC;margin:6px 0"></span></p><p class="persona-urg"><span>Urgency</span><span style="display:inline-block;width:72px;height:8px;border-radius:4px;background:#E6E8EC"></span></p></article>
</div>

<h2>The journey maps</h2>
<p>Every persona has a journey map built on the same structure, so a designer can compare them side by side. Each map runs across six stages: awareness, consideration, research, decision, purchase, and post-purchase. At every stage, the map shows customer actions, thoughts and questions, emotional state, brand touchpoints, pain points, and opportunities. Each persona has its own color across card and map, so they stay distinct side by side.</p>
<div class="journey" aria-label="Journey map structure">
  <div class="journey-grid">
    <span class="j-corner"></span>
    <span class="j-stage">Awareness</span><span class="j-stage">Consideration</span><span class="j-stage">Research</span><span class="j-stage">Decision</span><span class="j-stage">Purchase</span><span class="j-stage">Post-purchase</span>
    <span class="j-row">Customer actions</span><i></i><i></i><i></i><i></i><i></i><i></i>
    <span class="j-row">Thoughts &amp; questions</span><i></i><i></i><i></i><i></i><i></i><i></i>
    <span class="j-row">Emotional state</span><i class="j-emo" style="grid-column: span 6"><svg viewBox="0 0 600 70" preserveAspectRatio="none" aria-hidden="true"><path d="M0 22 C 60 18, 110 18, 150 26 S 230 58, 260 56 S 330 46, 350 58 S 420 30, 450 22 S 560 14, 600 14" fill="none" stroke="currentColor" stroke-width="2.5" vector-effect="non-scaling-stroke"/></svg><span class="j-emo-l" style="left:41%">overwhelmed, uncertain</span><span class="j-emo-l" style="left:58%">anxious</span><span class="j-emo-l" style="left:84%">recovers</span></i>
    <span class="j-row">Touchpoints</span><i></i><i></i><i></i><i></i><i></i><i></i>
    <span class="j-row">Pain points</span><i></i><i></i><i></i><i></i><i></i><i></i>
    <span class="j-row">Opportunities</span><i></i><i></i><i></i><i></i><i></i><i></i>
  </div>
  <p class="j-cap">The shared structure of every map, with Sydney’s emotional curve: it dips through research and decision, then recovers.</p>
</div>

<h2>Design decisions</h2>
<p><strong>Personas built to be acted on.</strong> Urgency profiles and levers turn each card from a description into a brief. Urgency ranges from Marcus’s fixed deadline to Sydney’s no-rush, so what a website should do differs for each.</p>
<p><strong>One structure for every map.</strong> The same six stages and rows make very different journeys comparable and easy to scan in a kickoff.</p>
<p><strong>Emotion as its own layer.</strong> Each map includes an emotional curve with named feelings at every stage. Sydney’s dips through research (overwhelmed, uncertain) and decision (anxious), then recovers. Those dips mark where financing education and low-pressure guidance matter most.</p>
<p><strong>Pain points paired with opportunities.</strong> Each stage’s pain points sit above matching opportunities, so the maps point toward design work. For Dale, “program not clearly advertised” sits beside a dedicated landing page and a “Does this work for my lot?” call to action.</p>
<p><strong>A persona for the realtor.</strong> Michelle isn’t a buyer, but her recommendation shapes where buyers go, so she gets her own map covering registration, commission clarity, and communication.</p>

<h2>Patterns across the maps</h2>
<p>Reading the six maps together surfaced problems that repeat. Pricing that feels incomplete, with base price versus all-in cost, troubles first-time, move-up, build-on-your-lot, and empty-nester buyers. Financing is confusing for first-time buyers, landowners weighing construction loans, and military buyers who need VA loan expertise. And five of the six maps list weak follow-up or slow warranty support after closing as a pain point.</p>

<h2>Outcome</h2>
<p>Sales uses the maps in client discovery kickoffs, giving the team a shared picture of the buyer before design begins. Designers use the personas and maps to guide UX decisions on client websites, so choices about pricing, financing content, and post-close communication start from a buyer’s needs rather than assumptions.</p>

<h2>Reflections</h2>
<p>The personas became useful once they told someone what to do. Adding urgency, levers, and opportunities turned each card into a brief that a salesperson or designer could act on. The revision rounds with leaders mattered as much as the interviews, and using one structure for every map is what made six very different journeys comparable.</p>
`},

/* ===================================================== FIGMA WAY OF WORKING */
{
  id: 'figma-way-of-working', cat: 'product-design', group: 'ux-research',
  title: 'Figma Migration & Design Workflow', client: 'Oneil Interactive', year: '2026',
  tags: ['Process', 'Research', 'Training'],
  kicker: 'Moving an agency from Adobe XD to Figma by designing how designers, account managers, project managers, and developers work together',
  cover: { type: 'Process', sub: 'Oneil' },
  meta: [
    ['Role', 'Senior Product Designer, Oneil Interactive'],
    ['Scope', 'Company-wide process and tooling'],
    ['Audience', 'Designers, account and project managers, developers'],
  ],
  body: `
<h2>Overview</h2>
<p>Oneil Interactive hired me to move the company from Adobe XD to Figma. The tool switch was the smaller part of the job. I researched best practices, learned how each role worked, and designed a single way of working that fit the company and followed industry standards. I made the decisions and wrote the guide that made them usable.</p>
${stats([['30+', 'people trained across roles'], ['22', 'steps, each with a clear owner'], ['4', 'phases from design to handoff']])}

<h2>The challenge</h2>
<p>Designers, account and project managers, clients, and developers all touch a design, and each needed something different from it. Designers needed structure, account and project managers needed to review and share safely, developers needed approved specs, and clients needed a clean view with no unfinished work. A tool change that ignored those differences would just move the same friction into a new product.</p>

<h2>Discovery</h2>
<p>I met with every role to learn how they worked with each other, what they were trying to achieve, and where things went wrong. I combined what I heard with industry best practices to define a process that fit Oneil.</p>

<h2>Design decisions</h2>
<p><strong>One process, four phases.</strong> Design, internal review, client review, and developer handoff, with a clear owner for each of 22 steps, so nobody had to guess who acts next.</p>
${fig('figma-swimlane.webp', 'The process at a glance: four phases, four roles and 22 steps, each with one owner. Client feedback loops back to step 7 until the design is approved.', 'fig-wide')}
<ol class="phases">
  <li><span class="ph-n">Phase 1</span><span class="ph-t">Design</span></li>
  <li><span class="ph-n">Phase 2</span><span class="ph-t">Internal review</span></li>
  <li><span class="ph-n">Phase 3</span><span class="ph-t">Client review</span></li>
  <li><span class="ph-n">Phase 4</span><span class="ph-t">Developer handoff</span></li>
</ol>
<p><strong>Two files per client, one for the team and one for the client.</strong> The working file stays internal, and clients only see a separate review file, so they never encounter raw work or internal comments.</p>
<p><strong>Preserve decision history.</strong> Designers address comments but don’t resolve them, so the record of why decisions were made stays intact.</p>
<p><strong>Version by duplicating pages.</strong> Figma’s built-in version history was hard for designers to navigate, so each batch gets its own page with consistent naming. This keeps context visible and protects the team if a client later questions what was approved.</p>
<p><strong>Don’t force everything through Figma.</strong> I wrote a decision guide separating changes that need design from changes a developer can make directly, such as small visual tweaks or copy updates.</p>
<p><strong>Don’t convert the old XD files.</strong> Existing client sites are imported from the live site, and active XD projects continue until a natural break, with higher-priority work migrating sooner.</p>
<p><strong>Make adoption cheap.</strong> Account and project managers use free view seats, and each role gets its own quick-reference page and training track, so no one has to read the whole guide.</p>

<h2>Rollout</h2>
<p>I created a template project so every new client starts from the same structure, standardized page setup and naming, and chose a small set of plugins and wireframing kits to support the workflow.</p>
${fig('figma-guide.webp', 'The Figma Way of Working guide, with a quick reference for each role.', 'fig-wide')}

<h2>Outcome</h2>
<p>The workflow, templates, and documentation are now used by the entire team. I trained 30+ people across roles, using role-specific instructions so each person learned only what their job needed.</p>

<h2>Reflections</h2>
<p>The tool was the easy part. The migration worked because I designed it around how each role actually works, tied every convention to a problem someone described, and gave each role its own starting point so no one had to read the whole guide.</p>
`},

/* ===================================================== HHHUNT HOMES */
{
  id: 'hhhunt', cat: 'web-design', group: null,
  title: 'HHHunt Homes', client: 'Oneil Interactive', year: '2026',
  tags: ['Website', 'Homebuilder', 'Homefiniti'],
  kicker: 'Redesigning a regional homebuilder’s website so every page leads buyers to one clear next step',
  cover: { img: 'hh/home.webp' },
  meta: [
    ['Role', 'Senior Product Designer, Oneil Interactive'],
    ['Team', 'A project manager, developers, and HHHunt’s marketing team'],
    ['Platform', 'Marketing website on Homefiniti'],
    ['Status', 'Designs approved, in development'],
  ],
  body: `
<h2>Overview</h2>
<p>HHHunt Homes builds single-family homes, townhomes, and condominiums across Virginia and North Carolina. Their website was nearly ten years old and hard for their team to update. As a client of Oneil Interactive, HHHunt is moving its site to Homefiniti, and I designed the new site from discovery through high-fidelity page designs. Engineers are building it now.</p>

<h2>The challenge</h2>
<p>The old site had been patched for years. Quick fixes like a sticky navigation bar and a text option helped, but the team needed a rebuild.</p>
<p>Buyers had other problems too. There were too many steps and too many competing buttons between interest and an appointment. Pricing and move-in dates weren’t clear. Interactive floor plans were hard to use. And the brand felt more corporate than the warm, established builder HHHunt wanted to be.</p>

<h2>Discovery</h2>
<p>I worked from the kickoff meetings, HHHunt’s discovery workbook, and a visual A/B quiz where their team chose between design directions. A few answers shaped everything:</p>
<ul>
<li><strong>Homes first.</strong> Asked what a visitor should do first on the homepage, HHHunt picked “View available homes,” not “Contact sales.”</li>
<li><strong>A faster path.</strong> Their #1 wish was a simpler, faster path from interest to an appointment.</li>
<li><strong>Warm, not corporate.</strong> They wanted warm, modern, trustworthy, and refined, with big photography, and nothing that looked like a national production builder.</li>
<li><strong>Photography over brand colors.</strong> They called their own blue and gold harsh and wanted photography to lead, with a softer tan.</li>
<li><strong>Calm community pages.</strong> Community pages had to be easy to scan, with less text and no clutter.</li>
</ul>

<h2>Design decisions</h2>
<p><strong>One clear next step on every page.</strong> I mapped each page template to what the buyer is thinking on that page, then gave it one primary action and only one or two lower-commitment options. The homepage leads to available homes, a community page to that community’s homes, and a home’s page to scheduling a tour. Texting stays one click away everywhere.</p>
${fig('hh/community.webp', 'A community page: key facts in one row, the New Home Advisor beside the description, and Schedule a Tour pinned in the section bar.', 'fig-scroll')}
<p><strong>Start with two questions.</strong> Instead of a contact form, the homepage asks when the buyer wants to move and where. Each answer narrows the homes they see next, so the first click is a choice, not a commitment.</p>
<p><strong>Search that finishes your sentence.</strong> Search sits in the header on every page and suggests markets, communities, and floor plans as you type. List pages pair filters for location, price, size, home type, and status with a map.</p>
<figure class="fig hh-fig"><div class="hh-anim dz" style="aspect-ratio:820/520"><div class="dz-in" data-w="820" style="width:820px;height:520px"><div class="hh-srch" style="height: 520px; border-radius: 14px; overflow: hidden; background: #EAE6E0; display: flex; justify-content: center; padding-top: 64px; box-sizing: border-box;">
      <div style="width: 560px; font-family: 'Instrument Sans', Inter, sans-serif; color: #1F2A37;">
        <div style="height: 56px; border: 1.5px solid #1F2A37; border-radius: 12px; background: #FFFFFF; display: flex; align-items: center; padding: 0 18px; gap: 12px; font-size: 18px;">
          <span class="hh-ty" style="display: flex; align-items: center;"><b class="hh-t1" style="font-weight: 400;">W</b><b class="hh-t2" style="font-weight: 400;">i</b><b class="hh-t3" style="font-weight: 400;">l</b><i class="hh-caret" style="width: 1.5px; height: 22px; background: #1F2A37; margin-left: 2px;"></i></span>
          <span class="hh-ph" style="color: #8A8F96;">Search communities, plans and cities</span>
          <svg style="margin-left: auto;" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#1F2A37" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"></circle><path d="M20 20l-3.5-3.5"></path></svg>
        </div>
        <div class="hh-dd" style="margin-top: 10px; background: #FFFFFF; border-radius: 12px; box-shadow: 0 14px 40px rgba(31,42,55,0.14); padding: 10px 0; font-size: 16px;">
          <div class="hh-r hh-r1" style="padding: 8px 20px 4px; font-size: 11px; letter-spacing: 0.14em; color: #6B6B6B;">MARKETS</div>
          <div class="hh-r hh-r2 hh-hl1" style="padding: 10px 20px;"><b>Wil</b>mington, NC</div>
          <div class="hh-r hh-r3" style="padding: 12px 20px 4px; font-size: 11px; letter-spacing: 0.14em; color: #6B6B6B;">COMMUNITIES</div>
          <div class="hh-r hh-r4 hh-hl2" style="padding: 10px 20px; display: flex; justify-content: space-between;"><span>Fawn Valley</span><span style="color: #6B6B6B; font-size: 14px;"><b>Wil</b>mington, NC</span></div>
          <div class="hh-r hh-r5 hh-hl3" style="padding: 10px 20px; display: flex; justify-content: space-between;"><span>McQuillan Pines</span><span style="color: #6B6B6B; font-size: 14px;"><b>Wil</b>mington, NC</span></div>
          <div class="hh-r hh-r6" style="padding: 12px 20px 4px; font-size: 11px; letter-spacing: 0.14em; color: #6B6B6B;">FLOOR PLANS</div>
          <div class="hh-r hh-r7" style="padding: 10px 20px; display: flex; justify-content: space-between;"><span>Grayson, Buckley, Brook</span><span style="color: #6B6B6B; font-size: 14px;">Fawn Valley</span></div>
        </div>
      </div>
    </div></div></div><figcaption>Search suggests markets, communities and floor plans as you type, grouped by type.</figcaption></figure>
<p><strong>Tell the community’s story without a wall of text.</strong> HHHunt said community stories felt like too much text. The new pages show it instead, with short area highlights and photos grouped by category.</p>
<figure class="fig hh-fig"><div class="hh-anim dz" style="aspect-ratio:1600/1055;background:#F6F5F1;border-radius:var(--radius)"><div class="dz-in" data-w="1600" style="position:relative;width:1600px;height:1055px"><img src="${IMG('hh/area-head.webp')}" alt="Life in Wilmington has a lot to offer" style="position: absolute; left: 120px; top: 100px; width: 1360px; height: 140px;"><img src="${IMG('hh/area-left.png')}" alt="" style="position: absolute; left: 68px; top: 417px; width: 32px; height: 20px;"><img src="${IMG('hh/area-right.png')}" alt="" style="position: absolute; left: 1500px; top: 417px; width: 32px; height: 20px;"><div style="position: absolute; left: 140px; top: 271px; width: 1320px; height: 729px; overflow: hidden;"><div class="hh-car" style="display: flex; gap: 24px;"><img src="${IMG('hh/area-card1.webp')}" alt="" style="display: block; flex: none; width: 312px; height: 729px;"><img src="${IMG('hh/area-card2.webp')}" alt="" style="display: block; flex: none; width: 312px; height: 729px;"><img src="${IMG('hh/area-card3.webp')}" alt="" style="display: block; flex: none; width: 312px; height: 729px;"><img src="${IMG('hh/area-card4.webp')}" alt="" style="display: block; flex: none; width: 312px; height: 729px;"><img src="${IMG('hh/area-card1.webp')}" alt="" style="display: block; flex: none; width: 312px; height: 729px;"><img src="${IMG('hh/area-card2.webp')}" alt="" style="display: block; flex: none; width: 312px; height: 729px;"><img src="${IMG('hh/area-card3.webp')}" alt="" style="display: block; flex: none; width: 312px; height: 729px;"><img src="${IMG('hh/area-card4.webp')}" alt="" style="display: block; flex: none; width: 312px; height: 729px;"></div></div></div></div><figcaption>Area highlights by category. The cards slide sideways, one at a time.</figcaption></figure>
<p><strong>Details that open in place.</strong> Longer content sits in accordions so pages stay calm. Only one item opens at a time and takes the whole panel, and the section keeps its height so the page never jumps.</p>
<figure class="fig hh-fig"><div class="hh-anim dz" style="aspect-ratio:1600/679;background:#ECE7E1;border-radius:var(--radius)"><div class="dz-in" data-w="1600" style="position:relative;width:1600px;height:679px"><img src="${IMG('hh/values-photo.webp')}" alt="A family carrying boxes into their new home" style="position: absolute; left: 0; top: 0; width: 679px; height: 679px; object-fit: cover;"><div style="position: absolute; left: 679px; top: 0; width: 921px; height: 679px; background: #ECE7E1;"><img src="${IMG('hh/values-head.webp')}" alt="A brand you can trust" style="position: absolute; left: 109px; top: 134px; width: 450px; height: 98px;"><div style="position: absolute; left: 109px; top: 276px; width: 703px; height: 241px; overflow: hidden;"><div class="hh-ar hh-ar1" style="overflow: hidden;"><div style="position: relative; height: 32px;"><img src="${IMG('hh/values-t1.webp')}" alt="Employee centered" style="display: block; width: 641px; height: 32px;"><span style="position: absolute; right: 6px; top: 6px; width: 20px; height: 20px;"><i style="position: absolute; left: 0; top: 9.25px; width: 20px; height: 1.5px; background: #1A1A1A;"></i><i class="hh-av hh-av1" style="position: absolute; left: 9.25px; top: 0; width: 1.5px; height: 20px; background: #1A1A1A;"></i></span></div><div class="hh-ab hh-ab1" style="overflow: hidden;"><p style="margin: 0; padding-top: 20px; max-width: 600px; font-family: 'Instrument Sans', Inter, sans-serif; font-size: 18px; line-height: 30px; color: #1A1A1A;">A culture of respect and trust that inspires and empowers every team member.</p></div><div style="height: 16px;"></div><div style="height: 1px; background: #1A1A1A;"></div><div style="height: 15px;"></div></div><div class="hh-ar hh-ar2" style="overflow: hidden;"><div style="position: relative; height: 32px;"><img src="${IMG('hh/values-t2.webp')}" alt="Customer focused" style="display: block; width: 641px; height: 32px;"><span style="position: absolute; right: 6px; top: 6px; width: 20px; height: 20px;"><i style="position: absolute; left: 0; top: 9.25px; width: 20px; height: 1.5px; background: #1A1A1A;"></i><i class="hh-av hh-av2" style="position: absolute; left: 9.25px; top: 0; width: 1.5px; height: 20px; background: #1A1A1A;"></i></span></div><div class="hh-ab hh-ab2" style="overflow: hidden;"><p style="margin: 0; padding-top: 20px; max-width: 600px; font-family: 'Instrument Sans', Inter, sans-serif; font-size: 18px; line-height: 30px; color: #1A1A1A;">Homes designed and built for every stage and phase of life, because no two buyers are alike.</p></div><div style="height: 16px;"></div><div style="height: 1px; background: #1A1A1A;"></div><div style="height: 15px;"></div></div><div class="hh-ar hh-ar3" style="overflow: hidden;"><div style="position: relative; height: 32px;"><img src="${IMG('hh/values-t3.webp')}" alt="Quality provider" style="display: block; width: 641px; height: 32px;"><span style="position: absolute; right: 6px; top: 6px; width: 20px; height: 20px;"><i style="position: absolute; left: 0; top: 9.25px; width: 20px; height: 1.5px; background: #1A1A1A;"></i><i class="hh-av hh-av3" style="position: absolute; left: 9.25px; top: 0; width: 1.5px; height: 20px; background: #1A1A1A;"></i></span></div><div class="hh-ab hh-ab3" style="overflow: hidden;"><p style="margin: 0; padding-top: 20px; max-width: 600px; font-family: 'Instrument Sans', Inter, sans-serif; font-size: 18px; line-height: 30px; color: #1A1A1A;">Consistent quality, in-house architecture, and personalized design options.</p></div><div style="height: 16px;"></div><div style="height: 1px; background: #1A1A1A;"></div><div style="height: 15px;"></div></div><div class="hh-ar hh-ar4" style="overflow: hidden;"><div style="position: relative; height: 32px;"><img src="${IMG('hh/values-t4.webp')}" alt="Community partner" style="display: block; width: 641px; height: 32px;"><span style="position: absolute; right: 6px; top: 6px; width: 20px; height: 20px;"><i style="position: absolute; left: 0; top: 9.25px; width: 20px; height: 1.5px; background: #1A1A1A;"></i><i class="hh-av hh-av4" style="position: absolute; left: 9.25px; top: 0; width: 1.5px; height: 20px; background: #1A1A1A;"></i></span></div><div class="hh-ab hh-ab4" style="overflow: hidden;"><p style="margin: 0; padding-top: 20px; max-width: 600px; font-family: 'Instrument Sans', Inter, sans-serif; font-size: 18px; line-height: 30px; color: #1A1A1A;">Building value and enriching the lives of employees, customers, and community partners.</p></div><div style="height: 16px;"></div><div style="height: 1px; background: #1A1A1A;"></div><div style="height: 15px;"></div></div></div></div></div></div><figcaption>The About page’s values open one at a time. The open item takes the whole panel, so the section never changes height.</figcaption></figure>
<p><strong>A warmer, photography-led look.</strong> Large lifestyle photos lead. The brand blue is kept for type and the footer, and a soft sage and tan replace the harsh blue and gold blocks. Serif headings add warmth, and motion only responds to what the visitor does.</p>
<figure class="fig hh-fig"><div class="hh-anim hh-map"><div style="border: 1px solid var(--line); border-radius: var(--radius); overflow: hidden; background: #FFFFFF;">
      <div style="height: 36px; display: flex; align-items: center; gap: 8px; padding: 0 16px; border-bottom: 1px solid #E5E5E5; background: #F4F4F2;"><i style="width: 10px; height: 10px; border-radius: 50%; background: #CFCFCB;"></i><i style="width: 10px; height: 10px; border-radius: 50%; background: #CFCFCB;"></i><i style="width: 10px; height: 10px; border-radius: 50%; background: #CFCFCB;"></i><span style="margin-left: 16px; font-size: 12px; color: #6B6B6B;">hhhunthomes.com/communities</span></div>
      <div style="position: relative;"><img src="${IMG('hh/map-base.webp')}" alt="Community list beside a map of Wilmington" style="display: block; width: 100%;"><img class="hh-lm-pop" src="${IMG('hh/map-pop.webp')}" alt="Hovering a map pin shows that community's card" style="position: absolute; left: 69.0625%; top: 26.2274%; width: 20%;"><svg class="hh-lm-cur" width="22" height="22" viewBox="0 0 24 24" aria-hidden="true" style="position: absolute; left: 58%; top: 88%; filter: drop-shadow(0 1px 2px rgba(0,0,0,0.35));"><path d="M4 2l15 9.5-6.6 1.4 3.9 7.6-2.9 1.5-3.9-7.7L4 19z" fill="#FFFFFF" stroke="#111111" stroke-width="1.4" stroke-linejoin="round"></path></svg></div>
    </div></div><figcaption>Hovering a pin on the map shows that community’s photo, price, and key facts without leaving the list.</figcaption></figure>
<p><strong>Words that sound like HHHunt.</strong> “New Home Advisor” instead of “sales team,” “Text us” instead of “chat,” and “Calculate my payment” instead of “mortgage calculator.”</p>

<h2>Outcome</h2>
<p>HHHunt approved the designs, and engineers are building the new site on Homefiniti. It connects to their CRM and home-building systems, keeps the tools buyers rely on (texting, interactive floor plans, virtual tours, community maps, and the payment calculator), and sends listings to Zillow, Realtor.com, Homes.com, and NewHomeSource.</p>

<h2>Reflections</h2>
<p>The most useful thing I did was decide what each page is for before designing it. Once every template had one job, the layouts got simpler, and conversations with HHHunt moved from “can we add another button” to “which action matters most here.”</p>
`},

/* ===================================================== SCENTBRIDGE */
{
  id: 'scentbridge', cat: 'web-design', group: null,
  title: 'ScentBridge', client: 'Southbound Digital', year: '2024',
  tags: ['Ecommerce', 'B2B', 'Website'],
  kicker: 'Merging a B2B marketing site and an ecommerce site into one website that serves both audiences',
  cover: { img: 'scentbridge-product.webp' },
  meta: [
    ['Role', 'UX/UI Designer, Southbound Digital Marketing & Branding Solutions'],
    ['Tools', 'Sketch, Photoshop, Illustrator'],
    ['Year', '2024'],
  ],
  body: `
<h2>Overview</h2>
<p>ScentBridge had two separate websites: a B2B marketing site and an ecommerce site. I redesigned them as one website that could serve both audiences, with a more contemporary look and a better shopping and checkout experience.</p>
${fig('scentbridge-nav.webp', 'One navigation for both audiences: shopping and business solutions side by side.', 'fig-wide')}

<h2>The challenge</h2>
<p>Two audiences with different goals were split across two sites. The work was to merge them without making either audience work harder, elevate the web aesthetic to better reflect a contemporary brand identity, and improve the user experience in shopping and checkout.</p>

<h2>What I delivered</h2>
<p>I produced low- and high-fidelity mockups for cross-functional team review and detailed developer notes for handoff, and I designed an operational online ordering workflow.</p>
${fig('scentbridge-product.webp', 'Product detail page for a fragrance cartridge.', 'fig-wide')}
${figPair(fig('scentbridge-business.webp', 'Business solutions page.', 'fig-scroll'), fig('scentbridge-tech.webp', 'Technology page.', 'fig-scroll'))}

<h2>Outcome</h2>
<p>We launched the new ScentBridge website, and it increased both ecommerce sales conversions and marketing conversions.</p>
${fig('scentbridge-cart.webp', 'The cart drawer, part of the redesigned ordering workflow.', 'fig-wide')}
`},

/* ===================================================== MENSUITS */
{
  id: 'mensuits', cat: 'web-design', group: null,
  title: 'MenSuits', client: 'Southbound Digital', year: '2024',
  tags: ['Ecommerce', 'Mobile', 'Website'],
  kicker: 'Recreating a menswear store’s website to reflect a sophisticated brand and make shopping and checkout easier',
  cover: { img: 'mensuits-home.webp' },
  meta: [
    ['Role', 'UX/UI Designer, Southbound Digital Marketing & Branding Solutions'],
    ['Tools', 'Sketch, Photoshop, Illustrator'],
    ['Year', '2024'],
  ],
  body: `
<h2>Overview</h2>
<p>I recreated the MenSuits website with three points of focus: elevate the web aesthetic to better reflect a sophisticated brand identity, improve the user experience in shopping and checkout, and support a successful product launch.</p>
${stats([['+71%', 'monthly revenue from online orders']])}
${fig('mensuits-home.webp', 'The new homepage.', 'fig-wide')}

<h2>What I delivered</h2>
<p>I produced low- and high-fidelity mockups for cross-functional team review, including desktop and mobile views of the cart and filtering experiences, plus detailed developer notes for handoff and an operational online ordering workflow.</p>
${fig('mensuits-filter-desktop.webp', 'Filtering on desktop.', 'fig-wide')}
${fig('mensuits-cart-desktop.webp', 'The cart on desktop.', 'fig-wide')}
${figPair(fig('mensuits-filter-mobile.webp', 'Filtering on mobile.', 'fig-phone'), fig('mensuits-cart-mobile.webp', 'The cart on mobile.', 'fig-phone'))}

<h2>Outcome</h2>
<p>We launched the new website and its products, and online orders grew monthly revenue by 71%.</p>
${figPair(fig('mensuits-photoshoot.webp', 'From the product launch photoshoot.'), fig('mensuits-portrait.webp', 'Launch photography.'))}
`},

/* ===================================================== STERLING LOGO */
{
  id: 'sterling-sewn-logo', cat: 'branding', group: null,
  title: 'Sterling Sewn Logo', client: 'Southbound Digital', year: '2024',
  tags: ['Logo', 'Brand guide'],
  kicker: 'Redesigning a luxury menswear brand’s logo so its identity matches its values',
  cover: { img: 'sterling-lockup.webp' },
  meta: [
    ['Role', 'UX/UI Designer, Southbound Digital Marketing & Branding Solutions'],
    ['Tools', 'Adobe Illustrator'],
    ['Year', '2024'],
  ],
  body: `
<h2>Overview</h2>
<p>Sterling Sewn is a family-owned luxury menswear brand. I redesigned its logo so the brand’s visual identity reflects its intended identity and values.</p>
<p>This was the first of two projects I did for Sterling Sewn. <a href="#sterling-sewn-labels">The garment label design</a> followed.</p>
<div class="media cv ss-fig">${ssMark('#2E2E2E', '#EAE5DD')}</div>

<h2>The challenge</h2>
<p>During the review process, it became clear that the original logo, created when the brand began, inadvertently resembled imagery tied to harmful extremist symbolism. The resemblance was unintentional, but addressing it was essential. The brand’s values stand in direct opposition to those associations, so the redesign had to make that clear.</p>

<h2>What I delivered</h2>
<p>I delivered the final logo design as packaged design files, along with an updated brand style guide.</p>
${fig('sterling-brand-kit.webp', 'The updated brand style guide: logo, wordmarks and type.')}

<h2>Outcome</h2>
<p>The client was thrilled with the new logo and was excited to design new garment labels, tags, and marketing materials.</p>
`},

/* ===================================================== STERLING LABELS */
{
  id: 'sterling-sewn-labels', cat: 'branding', group: null,
  title: 'Sterling Sewn Garment Labels', client: 'Southbound Digital', year: '2025',
  tags: ['Print', 'Textile', 'Packaging'],
  kicker: 'Designing woven brand labels and trims for a new line of suits',
  cover: { img: 'sterling-label-in-suit.webp', pos: '50% 82%' },
  meta: [
    ['Role', 'UX/UI Designer, Southbound Digital Marketing & Branding Solutions'],
    ['Tools', 'Adobe Illustrator'],
    ['Year', '2025'],
  ],
  body: `
<h2>Overview</h2>
<p>Sterling Sewn was launching a new line of suits called The Heritage Collection. I designed the woven brand labels and supporting trims for it.</p>
<p>Sterling Sewn is a family-owned luxury menswear brand. This project followed <a href="#sterling-sewn-logo">my redesign of its logo</a>.</p>
${fig('sterling-tag-collage.webp', 'Woven labels and trims for The Heritage Collection, in every size and format.', 'fig-wide')}

<h2>The challenge</h2>
<p>The collection needed labels and trims in many sizes and formats, so I designed a system that worked across all of them and stayed consistent with the brand.</p>

<h2>What I delivered</h2>
<p>I delivered print-ready, packaged design files.</p>

<h2>Outcome</h2>
<p>The client was pleased with the garment tags. Sterling Sewn manufactured them and sold them with The Heritage Collection.</p>
${figPair(fig('sterling-label-in-suit.webp', 'The finished label, sewn into a Heritage Collection jacket.'), fig('mensuits-detail.webp', 'The Heritage Collection.'))}
`},
];

/* resume --------------------------------------------------------------- */
const RESUME = {
  summary: 'Senior Product Designer with 9+ years of experience designing B2B SaaS platforms and enterprise applications. Currently leads design for Homefiniti, a SaaS platform that powers hundreds of home builder websites and their Zillow and Realtor.com listings. Previously spent four years designing Lowe’s internal merchandising tools, used daily by thousands of employees. Grounds complex workflow design in user research, journey mapping, and usability testing, and partners closely with product and engineering, using Claude Code to build Figma component libraries that mirror production code so designs ship as intended.',
  jobs: [
    { co: 'Oneil Interactive', where: 'Baltimore, MD', role: 'Senior Product Designer', dates: '03/2026 – Present', points: [
      'Lead end-to-end product design for Homefiniti, Oneil Interactive’s B2B SaaS platform behind hundreds of home builder websites, owning its UX strategy and shaping roadmap priorities with product and engineering partners',
      'Redesign and optimize the entire Homefiniti application, replacing a legacy admin theme with a modern, component-based UI and restructuring its information architecture, navigation, and terminology; engineers now build from these designs',
      'Conduct stakeholder and user interviews, UX audits, and industry research, synthesizing findings into personas, journey maps, user flows, and design decisions',
      'Build a Figma component library and map its design tokens to developers’ CSS, keeping components and interaction patterns in sync between Figma and code, and generate components with Claude Code',
      'Design, prototype, and usability-test high-fidelity interfaces in Figma, presenting design rationale to stakeholders and partnering with engineering through Agile sprints, handoff, and design QA',
      'Lead company-wide migration from Adobe XD to Figma, training 30+ people and creating the workflow, templates, and role-specific documentation the entire team now uses',
      'Create buyer personas and journey maps, validate them with leadership, and equip sales to use them in client kickoffs and designers to guide UX decisions',
    ]},
    { co: 'Southbound Digital Marketing & Branding Solutions', where: 'Columbia, SC', role: 'UX/UI Designer', dates: '04/2024 – 03/2026', points: [
      'Designed and built responsive Shopify ecommerce websites for a range of client brands, including MenSuits, ScentBridge, Giorgio Men’s Wear, WeddingSuits.com, and Sticky Fingers',
      'Designed digital assets for client websites in Adobe Creative Suite, from page graphics and product imagery to brand elements',
      'Redesigned ecommerce experiences on desktop and mobile, including carts and product filtering, helping grow MenSuits’ monthly online revenue 71%',
      'Created logos and brand style guides, including a new identity for luxury menswear brand Sterling Sewn',
    ]},
    { co: 'Lowe’s Companies, Inc.', where: 'Charlotte, NC', role: 'Digital Product Designer', dates: '04/2020 – 03/2024', points: [
      'Owned design as the sole designer for two internal merchandising applications that thousands of employees relied on, the Cluster and Assortment Planning Tool and the Pricing Tool, two years each',
      'Carried each product’s design decisions through multiple releases and handoffs, including the Pricing Tool’s expansion to Canada',
      'Designed and shipped complex workflows, data tables, and notification features across multiple releases, taking work from wireframes and prototypes through engineering handoff',
      'Conducted one-on-one user interviews and discovery research, synthesizing findings into personas, affinity maps, swim lanes, and current-state user flows',
      'Facilitated ideation, prioritization, and alignment workshops with product managers, UX architects, and users, and tested low- and high-fidelity prototypes with users before handoff',
      'Represented all merchandising product UX designers on Lowe’s Design Council, ensuring new components and workflows aligned with the enterprise UI library while designing custom components for each product, such as a notification center, dynamic data tables, and data visualization tools',
      'Established a design critique and peer-review process among UX designers and architects, and mentored and onboarded new team members, including a new UX architect',
    ]},
    { co: 'Ecomdash', where: 'Charlotte, NC', role: 'UX/UI Designer', dates: '05/2017 – 04/2020', points: [
      'Led end-to-end design and front-end development of the company’s WordPress marketing website, from wireframes and high-fidelity mockups in Adobe XD through HTML and CSS to launch',
      'Redesigned the site based on A/B test results from Google Optimize and behavior data from Google Analytics and Hotjar, reducing bounce rate 18%, increasing session duration 16%, and growing traffic 8% year over year',
      'Partnered with the product UX Director in Figma on a design system and component specs, making the move from marketing websites to software design',
      'Led UI design improvements for the Ecomdash product, presenting recommendations to development teams to inform the product roadmap',
    ]},
  ],
  education: { school: 'University of South Carolina', where: 'Columbia, SC', degree: 'Bachelor of Arts in Visual Communications, <em>cum laude</em>', year: '2015' },
  skills: [
    ['Design', 'Product Design, User-Centered Design (UCD), User Experience (UX) Design, User Interface (UI) Design, Interaction Design, Visual Design, Brand Design, Ecommerce Design, UX Best Practices, Information Architecture, Mobile Design, Responsive Design, Native Mobile App Design, B2B SaaS Design, Enterprise Software Design, Data-Dense Interface Design, Analytics Products, Dashboard Design, Data Tables, Data Visualization, Form Design, Complex Workflows, Error States & Edge Cases, Microinteractions & UI Animation, Motion Design, Iconography & Illustration, Content Design & UX Writing, Accessibility (WCAG 2.2)'],
    ['Design Systems', 'Enterprise Design Systems, Component Libraries, Design Tokens, Interaction Patterns, Design Specifications, Design Documentation, Design QA, Design Handoff'],
    ['Research', 'User Research, User Interviews, Stakeholder Interviews, Contextual Inquiry, Usability Testing, Heuristic Evaluation, UX Audits, Card Sorting, Tree Testing, Personas, Journey Mapping, Storyboarding, Affinity Mapping, Competitive Analysis, A/B Testing, Data-Informed Design'],
    ['Process', 'Design Sprints, Workshop Facilitation, Lean UX, MVP Definition, Wireframing, Prototyping, User Flows, Design Thinking, Agile Methodologies, Cross-Functional Collaboration, Stakeholder Communication, Product Strategy, Mentoring, AI-Assisted Design, Generative AI'],
    ['Web', 'Web Design, HTML & CSS, Content Management Systems (CMS)'],
    ['Software', 'Figma, FigJam, Miro, Sketch, Adobe XD, Adobe Creative Suite (Illustrator, Photoshop, InDesign), InVision, Abstract, UserTesting, JIRA, Confluence, ClickUp, WordPress, Shopify, Squarespace, Git/GitHub, Netlify, Hotjar, AI Design Tools (Claude, Claude Code, Figma Make, ChatGPT)'],
    ['Certifications', 'Google Analytics, Claude Code'],
  ],
};

const CONTACT = {
  email: 'haleyacloyd@gmail.com',
  mailto: 'mailto:haleyacloyd@gmail.com?subject=Saw%20your%20portfolio%2C%20let%E2%80%99s%20talk',
  linkedin: 'https://www.linkedin.com/in/haleycloyd',
  location: 'Asheville, NC',
};

/* hero stats. Set tbd: true on any number still to confirm; it shows with a dashed outline until filled in. */
const STATS = [
  { n: '9+', l: 'Years designing software' },
  { n: '5+', l: 'Years designing internal products' },
  { n: '100+', l: 'Websites powered by the platform I design' },
  { n: '30+', l: 'People I trained on a new Figma workflow' },
];

/* top skills, shown over the photo band before the case studies */
const SKILLS = [
  ['UX research & synthesis', 'Interviews, audits, personas and journey maps that turn into design decisions.'],
  ['Information architecture', 'Navigation, naming and flows for complex, data-heavy tools.'],
  ['Complex workflows', 'Multi-step flows, approvals and exceptions, designed for when things go wrong.'],
  ['Interaction & UI design', 'Workflows, states and edge cases, prototyped and tested with real users.'],
  ['Design systems', 'Figma libraries and tokens that mirror production code, so designs ship as intended.'],
];

/* logo strip under the hero */
const LOGOS = [
  { src: 'logos/lowes.png', name: 'Lowe\u2019s', h: 40, w: 87 },
  { src: 'logos/sterling-script.png', name: 'Sterling Sewn', h: 52, w: 78 },
  { src: 'logos/homefiniti.png', name: 'Homefiniti', h: 24, w: 130 },
  { src: 'logos/mensuits.png', name: 'MenSuits', h: 40, w: 88 },
  { src: 'logos/southbound.png', name: 'Southbound', h: 26, w: 190 },
  { src: 'logos/sticky-fingers.png', name: 'Sticky Fingers Smokehouse', h: 44, w: 91 },
  { src: 'logos/sterling-sewn.png', name: 'Sterling Sewn wordmark', h: 34, w: 88 },
  { src: 'logos/giorgio.png', name: 'Giorgio Men\u2019s Wear', h: 42, w: 96 },
];

/* skills and tools section */
/* skills highlight on the homepage (the full list lives on the resume) */
const HIGHLIGHTS = [
  ['Complex workflows', 'Enterprise & SaaS'],
  ['Design systems', 'Figma in sync with code'],
  ['User research', 'From interviews to decisions'],
  ['Information architecture', 'Navigation & naming'],
  ['Prototyping & testing', 'With the people who use it'],
  ['Design leadership', 'Process, critique & mentoring'],
];
const TOOLS_LINE = ['Figma', 'FigJam', 'Miro', 'Claude Code', 'Jira'];
