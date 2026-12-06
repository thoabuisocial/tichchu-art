# art team TÍCH CHU. — Xưởng Vẽ & Phòng Tranh Độc Lập

Website trưng bày tranh vẽ cho **art team TÍCH CHU.** theo phong cách xưởng vẽ độc lập (indie art studio) ấm áp, xây dựng bằng HTML, CSS và JavaScript thuần — sẵn sàng triển khai miễn phí trên **Cloudflare Pages**.

## Cấu trúc thư mục

```text
.
├── index.html              # Trang chủ phòng tranh & hộp thoại Lightbox
├── css/
│   └── style.css           # Giao diện tối giản, lưới Masonry thích ứng đa thiết bị
├── js/
│   ├── artworks.js         # Thông tin phòng tranh, liên hệ & danh sách tác phẩm
│   ├── room-preview.js     # Tính năng "Ướm tranh lên tường" (kéo thả, đổi khung, xuất PNG)
│   └── main.js             # Lọc thể loại, Lightbox, thao tác bàn phím/vuốt, form liên hệ
├── images/                 # Thư mục chứa toàn bộ file ảnh tranh
│   └── rooms/              # Ảnh không gian tường mẫu cho tính năng Ướm tranh lên tường
└── scripts/
    └── sync-images.mjs     # Script tự động quét thư mục images/ và cập nhật js/artworks.js
```

## Tùy chỉnh thông tin cá nhân

Mở file `js/artworks.js` và sửa đối tượng `GALLERY_CONFIG`:
- `galleryName`: Tên phòng tranh (ví dụ: `"Minh Anh Art Gallery"`)
- `artistName`: Tên họa sĩ
- `tagline`: Câu giới thiệu ngắn ở đầu trang
- `email`, `facebookUrl`, `facebookHandle`, `instagramUrl`, `instagramHandle`: Thông tin liên hệ của bạn

Để sửa đoạn giới thiệu xưởng vẽ, chỉnh trực tiếp phần `<section id="about">` trong `index.html`. Nếu muốn thêm ảnh tập thể hoặc góc xưởng vẽ, đặt ảnh vào `images/studio-team.jpg` và làm theo hướng dẫn chú thích trong `index.html`.

## Thêm tranh của bạn vào phòng tranh

1. Chép toàn bộ ảnh tranh vào thư mục `images/` (hỗ trợ `.jpg`, `.jpeg`, `.png`, `.webp`, `.avif`).
2. Đặt tên file theo tiền tố thể loại để hệ thống tự động phân loại chính xác:
   - `son-dau-ten-tranh.jpg` → **Sơn dầu** (hoặc chứa `oil`)
   - `mau-nuoc-ten-tranh.jpg` → **Màu nước** (hoặc chứa `watercolor`, `aquarelle`)
   - `ky-hoa-ten-tranh.jpg` → **Ký họa** (hoặc chứa `sketch`, `charcoal`, `ink`, `chi`)
3. Chạy lệnh sau (cần cài sẵn Node.js) để tự động quét toàn bộ ảnh trong `images/` và cập nhật `js/artworks.js`:

```bash
node scripts/sync-images.mjs
```

Sau khi chạy, bạn có thể mở `js/artworks.js` để tinh chỉnh lại tên tranh có dấu, kích thước (`"60 × 80 cm"`), chất liệu hoặc năm sáng tác.

## Đưa lên Cloudflare Pages

### Cách 1: Kéo-thả trực tiếp (Direct Upload — nhanh nhất)
1. Đăng nhập [Cloudflare Dashboard](https://dash.cloudflare.com/) → chọn **Workers & Pages** → **Create** → **Pages** → **Upload assets**.
2. Đặt tên dự án (ví dụ: `ten-ban-art-gallery`).
3. Kéo toàn bộ thư mục dự án này (trừ `scripts/` nếu không cần thiết) hoặc nén thành file `.zip` rồi tải lên.
4. Nhấn **Deploy site** để nhận link `.pages.dev` ngay lập tức.

### Cách 2: Kết nối GitHub (tự động cập nhật khi thêm tranh mới)
1. Đẩy thư mục dự án lên một repository GitHub.
2. Trong Cloudflare Pages, chọn **Connect to Git** → chọn repository.
3. Cấu hình build:
   - **Framework preset**: `None`
   - **Build command**: để trống
   - **Build output directory**: `/` (hoặc `.`)
4. Nhấn **Save and Deploy**.
