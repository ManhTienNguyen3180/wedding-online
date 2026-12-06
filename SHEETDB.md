# Lưu RSVP vào Google Sheet bằng SheetDB

1. Tạo một Google Sheet. Ở **hàng 1** gõ đúng 5 tên cột này (chữ thường, không dấu):

   | A | B | C | D | E |
   |---|---|---|---|---|
   | `thoi_gian` | `ten` | `tham_du` | `so_nguoi` | `loi_chuc` |

2. Vào https://sheetdb.io, đăng nhập, bấm **Create API**, dán link Google Sheet đó (Sheet cần để chế độ ai có link cũng xem được, hoặc cấp quyền theo hướng dẫn của SheetDB).
3. SheetDB trả về một link dạng `https://sheetdb.io/api/v1/xxxxxxxxxxxx`. Copy link này.
4. Trong `js/config.js`, dán vào `rsvp.endpoint: "https://sheetdb.io/api/v1/xxxxxxxxxxxx"`, rồi commit và push để Vercel deploy.
5. Trong SheetDB, mở API vừa tạo → **Settings → Permissions**, **chỉ bật quyền Create (POST)**, tắt Read, Update, Delete. Link nằm trong code thiệp nên ai cũng thấy được, tắt các quyền kia thì người lạ không đọc hay xoá được danh sách khách.

Kiểm tra: mở thiệp trên link Vercel, điền thử một lần, Sheet có thêm một dòng. Nếu thiệp báo "Gửi chưa được" thì kiểm tra lại link, tên 5 cột ở hàng 1 và quyền Create.

Lưu ý: gói miễn phí của SheetDB có giới hạn số lượt gọi mỗi tháng, xem bảng giá hiện tại trên trang của họ.
