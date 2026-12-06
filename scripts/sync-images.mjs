#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

const rootDir = process.cwd();
const imagesDir = path.join(rootDir, 'images');
const artworksFile = path.join(rootDir, 'js', 'artworks.js');
const supportedExts = new Set(['.jpg', '.jpeg', '.png', '.webp', '.avif', '.gif', '.svg']);
const checkOnly = process.argv.includes('--check');

function inferCategory(filename) {
  const normalized = filename.toLowerCase();
  if (/(mau-nuoc|maunuoc|watercolor|aquarelle)/.test(normalized)) return 'mau-nuoc';
  if (/(ky-hoa|kyhoa|sketch|charcoal|ink|chi)/.test(normalized)) return 'ky-hoa';
  if (/(son-dau|sondau|oil)/.test(normalized)) return 'son-dau';
  return 'son-dau';
}

function defaultMediumFor(category) {
  if (category === 'mau-nuoc') return 'Màu nước trên giấy mỹ thuật';
  if (category === 'ky-hoa') return 'Than chì & mực trên giấy mỹ thuật';
  return 'Sơn dầu trên toan';
}

function titleFromFilename(filename) {
  const base = path.basename(filename, path.extname(filename));
  const stripped = base
    .replace(/^(son-dau|sondau|mau-nuoc|maunuoc|ky-hoa|kyhoa|oil|watercolor|sketch)[-_]+/i, '')
    .replace(/[-_]+/g, ' ')
    .trim();
  const raw = stripped || base.replace(/[-_]+/g, ' ').trim();
  return raw.charAt(0).toUpperCase() + raw.slice(1);
}

function loadExistingData() {
  const fallback = {
    GALLERY_CONFIG: {
      galleryName: 'art team TÍCH CHU.',
      artistName: 'art team TÍCH CHU.',
      tagline: 'Xưởng vẽ độc lập lưu giữ ánh sáng, sắc màu và những câu chuyện đời thường qua từng bức tranh thủ công nguyên bản.',
      email: 'thoa.bui.social@gmail.com',
      facebookUrl: 'https://facebook.com/artteamtichchu',
      facebookHandle: 'fb.com/artteamtichchu',
      instagramUrl: 'https://instagram.com/artteam.tichchu',
      instagramHandle: '@artteam.tichchu'
    },
    CATEGORIES: {
      all: 'Tất cả',
      'son-dau': 'Sơn dầu',
      'mau-nuoc': 'Màu nước',
      'ky-hoa': 'Ký họa'
    },
    SAMPLE_ROOMS: [
      {
        id: 'room-living-warm',
        name: 'Phòng khách ấm áp',
        src: 'images/rooms/room-living-warm.svg'
      },
      {
        id: 'room-studio-minimal',
        name: 'Không gian tối giản',
        src: 'images/rooms/room-studio-minimal.svg'
      }
    ],
    ARTWORKS: []
  };

  if (!fs.existsSync(artworksFile)) return fallback;

  const source = fs.readFileSync(artworksFile, 'utf8');
  const context = { window: {} };
  vm.createContext(context);
  vm.runInContext(source, context);

  return {
    GALLERY_CONFIG: context.window.GALLERY_CONFIG || fallback.GALLERY_CONFIG,
    CATEGORIES: context.window.CATEGORIES || fallback.CATEGORIES,
    SAMPLE_ROOMS: Array.isArray(context.window.SAMPLE_ROOMS) ? context.window.SAMPLE_ROOMS : fallback.SAMPLE_ROOMS,
    ARTWORKS: Array.isArray(context.window.ARTWORKS) ? context.window.ARTWORKS : []
  };
}

if (!fs.existsSync(imagesDir)) {
  console.error('Không tìm thấy thư mục images/.');
  process.exit(1);
}

const files = fs
  .readdirSync(imagesDir, { withFileTypes: true })
  .filter((entry) => entry.isFile())
  .map((entry) => entry.name)
  .filter((name) => {
    if (name.startsWith('.') || /^(artist|logo|favicon|artboard|og-cover|apple-touch-icon)/i.test(name)) return false;
    return supportedExts.has(path.extname(name).toLowerCase());
  })
  .sort((a, b) => a.localeCompare(b, 'vi'));

const existing = loadExistingData();
const existingBySrc = new Map(existing.ARTWORKS.map((item) => [item.src, item]));

// Preserve existing order for retained files, append new files at the end
const orderedSrcs = [];
const fileSet = new Set(files.map((name) => `images/${name}`));

for (const item of existing.ARTWORKS) {
  if (fileSet.has(item.src) && !orderedSrcs.includes(item.src)) {
    orderedSrcs.push(item.src);
  }
}

for (const name of files) {
  const src = `images/${name}`;
  if (!orderedSrcs.includes(src)) {
    orderedSrcs.push(src);
  }
}

const nextArtworks = orderedSrcs.map((src) => {
  const prev = existingBySrc.get(src);
  if (prev) return prev;

  const filename = path.basename(src);
  const category = inferCategory(filename);
  const id = path.basename(filename, path.extname(filename)).toLowerCase().replace(/[^a-z0-9-]+/g, '-');

  return {
    id,
    src,
    title: titleFromFilename(filename),
    category,
    medium: defaultMediumFor(category),
    dimensions: 'Đang cập nhật',
    year: new Date().getFullYear(),
    status: 'Còn tranh',
    description: ''
  };
});

const output = `window.GALLERY_CONFIG = ${JSON.stringify(existing.GALLERY_CONFIG, null, 2)};

window.CATEGORIES = ${JSON.stringify(existing.CATEGORIES, null, 2)};

window.SAMPLE_ROOMS = ${JSON.stringify(existing.SAMPLE_ROOMS, null, 2)};

window.inferCategoryFromFilename = function inferCategoryFromFilename(filename) {
  const normalized = String(filename || '').toLowerCase();
  if (/(mau-nuoc|maunuoc|watercolor|aquarelle)/.test(normalized)) {
    return 'mau-nuoc';
  }
  if (/(ky-hoa|kyhoa|sketch|charcoal|ink|chi)/.test(normalized)) {
    return 'ky-hoa';
  }
  if (/(son-dau|sondau|oil)/.test(normalized)) {
    return 'son-dau';
  }
  return 'son-dau';
};

window.ARTWORKS = ${JSON.stringify(nextArtworks, null, 2)};
`;

if (checkOnly) {
  console.log(`Đã kiểm tra ${nextArtworks.length} ảnh trong images/ (chế độ --check, không ghi file).`);
  process.exit(0);
}

fs.writeFileSync(artworksFile, output, 'utf8');
console.log(`Đã đồng bộ ${nextArtworks.length} tác phẩm từ thư mục images/ vào js/artworks.js.`);
