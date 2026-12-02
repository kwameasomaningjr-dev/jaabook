const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const OUTPUT_DIR = path.join(__dirname, 'public/images/books');
const IMAGES_DIR = path.join(__dirname, 'public/images');

// Ensure output directories exist
if (!fs.existsSync(OUTPUT_DIR)) {
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
}
if (!fs.existsSync(IMAGES_DIR)) {
  fs.mkdirSync(IMAGES_DIR, { recursive: true });
}

// Color palette
const BROWN = '#382418';
const CREAM = '#F2E8DA';
const BABY_BLUE = '#BEC5FF';
const DARK_CREAM = '#E8DCC8';

async function generateBookCover(slug, title, price, format, color) {
  const width = 400;
  const height = 600;

  // Create a gradient background with the book's theme color
  const svg = `
    <svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style="stop-color:${color};stop-opacity:1" />
          <stop offset="100%" style="stop-color:${BROWN};stop-opacity:1" />
        </linearGradient>
        <linearGradient id="shine" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" style="stop-color:rgba(255,255,255,0.1);stop-opacity:1" />
          <stop offset="50%" style="stop-color:rgba(255,255,255,0.05);stop-opacity:1" />
          <stop offset="100%" style="stop-color:rgba(255,255,255,0.1);stop-opacity:1" />
        </linearGradient>
      </defs>
      <rect width="${width}" height="${height}" fill="url(#bg)"/>
      <rect x="20" y="20" width="${width-40}" height="${height-40}" fill="none" stroke="${CREAM}" stroke-width="2" opacity="0.3" rx="8"/>

      <!-- Title area -->
      <rect x="40" y="60" width="${width-80}" height="180" fill="url(#shine)" rx="4"/>

      <!-- Author line -->
      <text x="${width/2}" y="280" font-family="Georgia, serif" font-size="16" fill="${CREAM}" text-anchor="middle" opacity="0.8">Jeremiah A.A. Kwame Asomaning Jr.</text>

      <!-- Title -->
      <text x="${width/2}" y="340" font-family="Georgia, serif" font-size="28" font-weight="bold" fill="${CREAM}" text-anchor="middle">${title.split(' ').join(' ')}</text>

      <!-- Decorative line -->
      <line x1="${width/2 - 60}" y1="370" x2="${width/2 + 60}" y2="370" stroke="${BABY_BLUE}" stroke-width="3"/>

      <!-- Price -->
      <text x="${width/2}" y="420" font-family="Inter, sans-serif" font-size="36" font-weight="bold" fill="${BABY_BLUE}" text-anchor="middle">GH₵${price}</text>

      <!-- Format badge -->
      <rect x="${width/2 - 50}" y="460" width="100" height="30" fill="${format === 'both' ? BABY_BLUE : (format === 'physical' ? BROWN : CREAM)}" rx="15" stroke="${CREAM}" stroke-width="1"/>
      <text x="${width/2}" y="482" font-family="Inter, sans-serif" font-size="12" font-weight="600" fill="${format === 'physical' ? CREAM : BROWN}" text-anchor="middle" text-transform="uppercase">${format}</text>

      <!-- Bottom accent -->
      <circle cx="${width/2}" cy="${height - 80}" r="3" fill="${BABY_BLUE}" opacity="0.6"/>
      <circle cx="${width/2 - 20}" cy="${height - 80}" r="2" fill="${BABY_BLUE}" opacity="0.4"/>
      <circle cx="${width/2 + 20}" cy="${height - 80}" r="2" fill="${BABY_BLUE}" opacity="0.4"/>
    </svg>
  `;

  await sharp(Buffer.from(svg))
    .resize(width, height)
    .jpeg({ quality: 85 })
    .toFile(path.join(OUTPUT_DIR, `${slug}.jpg`));

  console.log(`Generated: ${slug}.jpg`);
}

async function generateOGImage() {
  const width = 1200;
  const height = 630;

  const svg = `
    <svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style="stop-color:${BROWN};stop-opacity:1" />
          <stop offset="100%" style="stop-color:#1a1008;stop-opacity:1" />
        </linearGradient>
      </defs>
      <rect width="${width}" height="${height}" fill="url(#bg)"/>

      <!-- Pattern overlay -->
      <g opacity="0.05">
        <rect x="0" y="0" width="${width}" height="${height}" fill="url(#grid)"/>
      </g>
      <defs>
        <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
          <path d="M 40 0 L 0 0 0 40" fill="none" stroke="${CREAM}" stroke-width="0.5"/>
        </pattern>
      </defs>

      <!-- Logo area -->
      <circle cx="200" cy="315" r="80" fill="none" stroke="${BABY_BLUE}" stroke-width="3"/>
      <text x="200" y="325" font-family="Georgia, serif" font-size="48" font-weight="bold" fill="${CREAM}" text-anchor="middle">J</text>

      <!-- Title -->
      <text x="350" y="250" font-family="Georgia, serif" font-size="56" font-weight="bold" fill="${CREAM}" text-anchor="start">JAABOOK</text>
      <text x="350" y="310" font-family="Georgia, serif" font-size="28" fill="${BABY_BLUE}" text-anchor="start">Inspiring Books by Kwame Asomaning Jr.</text>

      <!-- Tagline -->
      <text x="350" y="380" font-family="Inter, sans-serif" font-size="20" fill="${DARK_CREAM}" text-anchor="start">Physical and Digital - Order via WhatsApp</text>

      <!-- Divider -->
      <line x1="350" y1="410" x2="850" y2="410" stroke="${BABY_BLUE}" stroke-width="2" opacity="0.5"/>

      <!-- CTA -->
      <text x="350" y="460" font-family="Inter, sans-serif" font-size="18" fill="${BABY_BLUE}" text-anchor="start">[WhatsApp] Chat with us on WhatsApp</text>
      <text x="350" y="490" font-family="Inter, sans-serif" font-size="18" fill="${DARK_CREAM}" text-anchor="start">+233 59 561 9329</text>

      <!-- Decorative books at bottom right -->
      <g transform="translate(900, 400)">
        <rect x="0" y="0" width="120" height="180" fill="${BROWN}" stroke="${CREAM}" stroke-width="2" rx="4"/>
        <rect x="20" y="20" width="80" height="40" fill="${BABY_BLUE}" rx="2"/>
        <rect x="30" y="80" width="60" height="8" fill="${CREAM}" opacity="0.5"/>
        <rect x="30" y="100" width="50" height="8" fill="${CREAM}" opacity="0.3"/>
      </g>
      <g transform="translate(1000, 420)">
        <rect x="0" y="0" width="100" height="150" fill="${BROWN}" stroke="${CREAM}" stroke-width="2" rx="4"/>
        <rect x="15" y="15" width="70" height="35" fill="${BABY_BLUE}" rx="2"/>
      </g>
    </svg>
  `;

  await sharp(Buffer.from(svg))
    .resize(width, height)
    .jpeg({ quality: 90 })
    .toFile(path.join(IMAGES_DIR, 'og-default.jpg'));

  console.log('Generated: og-default.jpg');
}

async function generateHeroPattern() {
  const width = 800;
  const height = 600;

  const svg = `
    <svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <pattern id="dots" width="60" height="60" patternUnits="userSpaceOnUse">
          <circle cx="30" cy="30" r="1.5" fill="${BABY_BLUE}" opacity="0.3"/>
        </pattern>
        <pattern id="cross" width="80" height="80" patternUnits="userSpaceOnUse">
          <path d="M 0 40 L 80 40 M 40 0 L 40 80" fill="none" stroke="${BABY_BLUE}" stroke-width="0.5" opacity="0.15"/>
        </pattern>
      </defs>
      <rect width="${width}" height="${height}" fill="${CREAM}"/>
      <rect width="${width}" height="${height}" fill="url(#dots)"/>
      <rect width="${width}" height="${height}" fill="url(#cross)"/>

      <!-- Subtle gradient overlay -->
      <defs>
        <linearGradient id="fade" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" style="stop-color:${CREAM};stop-opacity:1" />
          <stop offset="100%" style="stop-color:${CREAM};stop-opacity:0" />
        </linearGradient>
      </defs>
      <rect width="${width}" height="${height}" fill="url(#fade)"/>
    </svg>
  `;

  await sharp(Buffer.from(svg))
    .resize(width, height)
    .toFile(path.join(IMAGES_DIR, 'hero-pattern.svg'));

  console.log('Generated: hero-pattern.svg');
}

async function generateFavicon() {
  // Generate multiple sizes for favicon.ico
  const sizes = [16, 32, 48];
  const buffers = [];

  for (const size of sizes) {
    const svg = `
      <svg width="${size}" height="${size}" xmlns="http://www.w3.org/2000/svg">
        <rect width="${size}" height="${size}" rx="${size * 0.2}" fill="${BROWN}"/>
        <text x="${size/2}" y="${size * 0.65}" font-family="Georgia, serif" font-size="${size * 0.5}" font-weight="bold" fill="${CREAM}" text-anchor="middle">J</text>
      </svg>
    `;
    const buffer = await sharp(Buffer.from(svg))
      .resize(size, size)
      .png()
      .toBuffer();
    buffers.push(buffer);
  }

  // Sharp doesn't directly create .ico, so we'll save as PNG and use the largest as apple-touch-icon
  // For favicon.ico, we can use the 32x32 PNG and rename
  await sharp(buffers[1]) // 32x32
    .toFile(path.join(__dirname, 'public/favicon.ico'));

  // Also save as 32x32 PNG
  await sharp(buffers[1])
    .toFile(path.join(__dirname, 'public/favicon-32x32.png'));

  await sharp(buffers[0])
    .toFile(path.join(__dirname, 'public/favicon-16x16.png'));

  console.log('Generated: favicon.ico, favicon-16x16.png, favicon-32x32.png');
}

async function generateAppleTouchIcon() {
  const size = 180;
  const svg = `
    <svg width="${size}" height="${size}" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style="stop-color:${BROWN};stop-opacity:1" />
          <stop offset="100%" style="stop-color:#1a1008;stop-opacity:1" />
        </linearGradient>
      </defs>
      <rect width="${size}" height="${size}" rx="${size * 0.2}" fill="url(#bg)"/>
      <text x="${size/2}" y="${size * 0.6}" font-family="Georgia, serif" font-size="${size * 0.5}" font-weight="bold" fill="${CREAM}" text-anchor="middle">J</text>
      <text x="${size/2}" y="${size * 0.8}" font-family="Inter, sans-serif" font-size="${size * 0.1}" fill="${BABY_BLUE}" text-anchor="middle" font-weight="600">JAABOOK</text>
    </svg>
  `;

  await sharp(Buffer.from(svg))
    .resize(size, size)
    .png()
    .toFile(path.join(__dirname, 'public/apple-touch-icon.png'));

  console.log('Generated: apple-touch-icon.png');
}

async function generateManifest() {
  const manifest = {
    name: "JAABOOK",
    short_name: "JAABOOK",
    description: "Inspiring books by Jeremiah A.A. Kwame Asomaning Jr. Physical and digital copies available. Order via WhatsApp.",
    start_url: "/",
    display: "standalone",
    background_color: "#F2E8DA",
    theme_color: "#382418",
    orientation: "portrait-primary",
    icons: [
      {
        src: "/favicon-16x16.png",
        sizes: "16x16",
        type: "image/png"
      },
      {
        src: "/favicon-32x32.png",
        sizes: "32x32",
        type: "image/png"
      },
      {
        src: "/apple-touch-icon.png",
        sizes: "180x180",
        type: "image/png",
        purpose: "any maskable"
      }
    ],
    categories: ["books", "shopping", "education"],
    lang: "en-GH",
    dir: "ltr"
  };

  fs.writeFileSync(
    path.join(__dirname, 'public/manifest.json'),
    JSON.stringify(manifest, null, 2)
  );

  console.log('Generated: manifest.json');
}

async function main() {
  console.log('Generating JAABOOK images...\n');

  // Book covers
  const books = [
    { slug: 'journey-within', title: 'The Journey Within', price: 85, format: 'both', color: '#4a3728' },
    { slug: 'wisdom-of-the-ancestors', title: 'Wisdom of the Ancestors', price: 95, format: 'physical', color: '#5d4a35' },
    { slug: 'digital-dreams', title: 'Digital Dreams', price: 45, format: 'digital', color: '#3a4a6b' },
    { slug: 'roots-and-wings', title: 'Roots and Wings', price: 110, format: 'both', color: '#4d5a3a' },
    { slug: 'the-art-of-listening', title: 'The Art of Listening', price: 65, format: 'physical', color: '#5a3a4d' },
    { slug: 'becoming-whole', title: 'Becoming Whole', price: 75, format: 'digital', color: '#3a5a5a' },
  ];

  for (const book of books) {
    await generateBookCover(book.slug, book.title, book.price, book.format, book.color);
  }

  await generateOGImage();
  await generateHeroPattern();
  await generateFavicon();
  await generateAppleTouchIcon();
  await generateManifest();

  console.log('\n✅ All images generated successfully!');
}

main().catch(console.error);