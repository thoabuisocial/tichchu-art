window.GALLERY_CONFIG = {
  galleryName: 'art team TÍCH CHU.',
  artistName: 'art team TÍCH CHU.',
  tagline: 'Xưởng vẽ độc lập lưu giữ ánh sáng, sắc màu và những câu chuyện đời thường qua từng bức tranh thủ công nguyên bản.',
  email: 'thoa.bui.social@gmail.com',
  facebookUrl: 'https://facebook.com/artteamtichchu',
  facebookHandle: 'fb.com/artteamtichchu',
  instagramUrl: 'https://instagram.com/artteam.tichchu',
  instagramHandle: '@artteam.tichchu'
};

window.CATEGORIES = {
  all: 'Tất cả',
  'son-dau': 'Sơn dầu',
  'mau-nuoc': 'Màu nước',
  'ky-hoa': 'Ký họa'
};

window.SAMPLE_ROOMS = [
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
];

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

window.ARTWORKS = [
  {
    id: 'son-dau-hoang-hon-bien-lang',
    src: 'images/son-dau-hoang-hon-bien-lang.jpg',
    title: 'Hoàng hôn biển lặng',
    category: 'son-dau',
    medium: 'Sơn dầu trên toan',
    dimensions: '80 × 60 cm',
    year: 2026,
    status: 'Còn tranh',
    description: 'Ánh nắng cuối ngày tan nhẹ trên mặt biển tĩnh, hòa quyện giữa sắc vàng đất ấm và xanh lam trầm.'
  },
  {
    id: 'mau-nuoc-pho-co-sau-mua',
    src: 'images/mau-nuoc-pho-co-sau-mua.jpg',
    title: 'Phố cổ sau mưa',
    category: 'mau-nuoc',
    medium: 'Màu nước trên giấy Arches 300gsm',
    dimensions: '40 × 55 cm',
    year: 2025,
    status: 'Còn tranh',
    description: 'Bức tường vàng rêu phong soi bóng xuống mặt đường còn ướt sau cơn mưa chiều tĩnh lặng.'
  },
  {
    id: 'ky-hoa-goc-ca-phe-cu',
    src: 'images/ky-hoa-goc-ca-phe-cu.jpg',
    title: 'Góc cà phê cũ',
    category: 'ky-hoa',
    medium: 'Mực sắt & than chì trên giấy mỹ thuật',
    dimensions: '35 × 35 cm',
    year: 2025,
    status: 'Còn tranh',
    description: 'Ký họa trực tiếp trước khung cửa gỗ và giàn dây leo bên hiên quán nhỏ buổi sáng sớm.'
  },
  {
    id: 'son-dau-tinh-vat-hoa-cuc',
    src: 'images/son-dau-tinh-vat-hoa-cuc.jpg',
    title: 'Tĩnh vật hoa cúc',
    category: 'son-dau',
    medium: 'Sơn dầu trên toan',
    dimensions: '60 × 80 cm',
    year: 2026,
    status: 'Còn tranh',
    description: 'Bình gốm mộc cùng những cánh cúc trắng và hổ phách dưới nguồn sáng tự nhiên dịu nhẹ.'
  },
  {
    id: 'mau-nuoc-sen-som',
    src: 'images/mau-nuoc-sen-som.jpg',
    title: 'Sen sớm',
    category: 'mau-nuoc',
    medium: 'Màu nước trên giấy cotton 300gsm',
    dimensions: '60 × 45 cm',
    year: 2026,
    status: 'Bộ sưu tập riêng',
    description: 'Những đóa sen hồng phấn khẽ hé trong làn sương mai, giữ trọn độ trong trẻo của kỹ thuật loang ướt.'
  },
  {
    id: 'ky-hoa-chan-dung-tram-tu',
    src: 'images/ky-hoa-chan-dung-tram-tu.jpg',
    title: 'Chân dung trầm tư',
    category: 'ky-hoa',
    medium: 'Than chì & chì mềm trên giấy kem',
    dimensions: '38 × 50 cm',
    year: 2025,
    status: 'Còn tranh',
    description: 'Nghiên cứu ánh sáng và biểu cảm tĩnh tại qua những nét chì buông lơi giàu nhịp điệu.'
  }
];
