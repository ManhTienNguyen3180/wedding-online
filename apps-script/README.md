# Lưu RSVP vào Google Sheet

1. Tạo một Google Sheet mới (đặt tên tùy ý, ví dụ "RSVP Thiệp cưới").
2. Menu **Tiện ích mở rộng → Apps Script**.
3. Xóa code mặc định, dán toàn bộ nội dung file `Code.gs` vào, bấm **Lưu**.
4. Bấm **Triển khai → Tùy chọn triển khai mới**:
   - Loại: **Ứng dụng web**
   - Thực thi dưới tên: **Tôi**
   - Ai có quyền truy cập: **Bất kỳ ai**
   - Bấm **Triển khai**, cấp quyền khi được hỏi.
5. Copy **URL ứng dụng web** (dạng `https://script.google.com/macros/s/.../exec`).
6. Dán URL vào `js/config.js` → `rsvp.endpoint`.
7. Mở thiệp, gửi thử một lời xác nhận → sheet `RSVP` sẽ có thêm một dòng.

Lưu ý:
- Mỗi lần sửa `Code.gs` phải **Triển khai → Quản lý triển khai → Sửa → Phiên bản mới** thì thay đổi mới có hiệu lực.
- URL này ai có cũng gửi dữ liệu vào được; đừng đưa nó vào nơi công khai ngoài thiệp.
- Để trống `endpoint` thì form chạy chế độ demo (chỉ lưu tạm trong trình duyệt).
