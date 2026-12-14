# Hướng dẫn sửa nội dung website portfolio

Thư mục web: `portfolio/site/`

| File | Dùng để |
|---|---|
| `content.js` | **Toàn bộ chữ và ảnh.** Chỉ cần sửa file này. |
| `style.css` | Màu sắc, font, bố cục (không cần đụng) |
| `app.js` | Dựng trang từ content.js (không cần đụng) |
| `index.html` | Khung trang chủ |
| `case.html` | Khung trang case study (dùng chung cho mọi dự án, ví dụ `case.html#getfit`) |
| `assets/` | Ảnh, CV, favicon, ảnh chia sẻ link `og.jpg` |

## Sửa chữ
1. Mở `content.js` bằng Notepad, VS Code hoặc ngay trên GitHub (bấm biểu tượng cây bút).
2. Mỗi đoạn có dạng `{ en: "...", vi: "..." }`. Sửa phần chữ trong dấu ngoặc kép.
3. Muốn một cụm chữ hiện màu vàng nghiêng: bọc trong `*dấu sao*`.
4. Trong chữ có dấu ngoặc kép thì gõ `\"` thay vì `"`.
5. Giữ nguyên dấu phẩy, dấu `{ }` và `[ ]`.

## Thay ảnh
1. Bỏ ảnh vào đúng thư mục, ví dụ `assets/work/getfit/cover.jpg`.
2. Trong `content.js`, ở dự án tương ứng, điền đường dẫn: `cover: "assets/work/getfit/cover.jpg"`.
3. Kích thước: `cover` 16:10 (≥ 1600px ngang), `hero` 16:9 (≥ 1920px), `gallery` tùy ý, ảnh About 4:5.
4. Để trống `""` thì web tự hiện khung màu chờ ảnh.

Thư mục ảnh có sẵn: `promotion-handbook`, `transfer-tracker`, `circle-k`, `getfit`, `nai-linkedin`, `refico`, `about`.

## Thêm hoặc bớt dự án
Trong mục `work:` của `content.js`, copy nguyên một khối `{ id: "...", ... },` rồi đổi `id` (viết thường, không dấu, nối bằng gạch ngang). Xóa một khối để bỏ dự án. Thứ tự khối là thứ tự hiển thị.

## Xem thử trên máy
Mở `index.html` bằng trình duyệt. Nút EN/VI ở góc phải để chuyển ngôn ngữ.

## Nguyên tắc nội dung
Không đưa số liệu nội bộ PNJ, link thật của 2 webapp nội bộ hay Facebook cá nhân lên web.
