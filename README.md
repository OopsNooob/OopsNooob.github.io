# LinkTree — Đỗ Đình Khang (@MelonK)

Trang bio-link cá nhân phong cách **MelonK ("Watermelon Pop") Neo-Brutalist**, chạy trực tiếp trên **GitHub Pages** (zero-build: chỉ HTML/CSS/Vanilla JS, không cần cài Node hay bước build).

## Cách triển khai lên GitHub Pages

1. Push code lên nhánh `main` của repository.
2. Vào **GitHub → Settings → Pages**.
3. Ở mục **Build and deployment → Source**, chọn **Deploy from a branch** → nhánh `main`, thư mục `/ (root)` → bấm **Save**.
4. Chờ ~30–60 giây, trang sẽ chạy tại:
   - `https://oopsnooob.github.io/LinkTree/` (nếu giữ tên repo là `LinkTree`).

### Mẹo dùng URL gốc gọn `https://oopsnooob.github.io/` (không cần `/LinkTree`)

GitHub Pages chỉ cấp URL gốc `https://oopsnooob.github.io/` cho repository có tên trùng với `<username>.github.io`.
- Bạn chỉ cần vào **Settings → General → Repository name** đổi tên repo từ `LinkTree` sang **`OopsNooob.github.io`** (hoặc tạo repo mới tên `OopsNooob.github.io` và đẩy code này lên).
- Toàn bộ đường dẫn trong dự án đều là đường dẫn tương đối (`./`), nên chạy ngay trên cả `/LinkTree/` lẫn root domain mà **không cần sửa bất kỳ dòng code nào**.

## Cách chỉnh sửa link & thông tin cá nhân

Mở duy nhất file [`config.js`](./config.js) (có thể sửa trực tiếp trên web GitHub rồi commit):
- `profile`: Tên hiển thị, dòng phụ đề, tiêu đề nhóm, link GitHub avatar và ảnh chibi cục bộ.
- `links`: Danh sách & thứ tự 6 kênh mạng xã hội (`pinned: true` để gắn ghim 3D pushpin).
- `email`: Tách `user` và `domain` để ghép tự động lúc tải trang, hạn chế bot quét email thô.

## Xem trước cục bộ

```bash
python -m http.server 8765
```

Sau đó mở trình duyệt tại `http://127.0.0.1:8765/`.
