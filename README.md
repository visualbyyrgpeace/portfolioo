# Portfolio

Trang dự án đen trắng theo phong cách Behance. Không cần build, chỉ cần HTML, CSS và JavaScript.

## Cấu trúc

| Thư mục / tệp | Dùng để |
|---|---|
| `index.html` | Khung trang |
| `css/style.css` | Giao diện |
| `js/state.js` | Trạng thái và nạp dữ liệu |
| `js/utils.js` | Hàm tiện ích (nén ảnh, link nhúng) |
| `js/ui.js` | Hộp thoại và vẽ các khối |
| `js/editor.js` | Bảng chỉnh sửa bên trái |
| `js/export.js` | Xuất ZIP (dùng JSZip) |
| `js/main.js` | Khởi chạy |
| `data/project.json` | Nội dung dự án mà người xem thấy |
| `images/` | Ảnh của dự án |
| `.github/workflows/pages.yml` | Tự đăng trang bằng GitHub Actions |

## Cập nhật dự án

1. Mở `https://<tên>.github.io/<repo>/?edit` để vào chế độ chỉnh sửa.
2. Thêm ảnh, văn bản, video… rồi bấm **Xuất ZIP**.
3. Giải nén: chép `project.json` vào `data/`, ảnh vào `images/`, rồi commit.
4. Người xem mở trang bình thường sẽ thấy nội dung mới.

Bản nháp trong chế độ chỉnh sửa chỉ lưu trên trình duyệt của bạn. Có thể sửa tay `data/project.json`, ảnh dùng đường dẫn như `images/ten-anh.jpg`.

## Đăng lên GitHub Pages

Cách 1: Settings → Pages → Source: **GitHub Actions** (dùng workflow có sẵn).
Cách 2: Settings → Pages → Source: **Deploy from a branch**, chọn `main` và `/ (root)`.

Khi mở thử trên máy, hãy chạy server nhỏ (ví dụ `python3 -m http.server`) vì trình duyệt chặn đọc `data/project.json` khi mở thẳng bằng `file://`.
