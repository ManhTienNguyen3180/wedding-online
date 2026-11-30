/* =====================================================================
 * NỘI DUNG THIỆP CƯỚI — chỉ cần sửa file này, không phải đụng vào code.
 * Hiện đang là DỮ LIỆU MẪU. Thay ảnh bằng cách đổi đường dẫn bên dưới.
 * Mỗi khách một link riêng (hiện tên khách dưới "Trân trọng kính mời" và tự điền vào form):
 * dùng trang tao-link.html để tạo link hàng loạt, hoặc ghép tay: index.html?khach=Anh%20Minh
 * ===================================================================== */
window.WEDDING = {
  groom: { name: "Thành Đạt", title: "Chú rể" },
  bride: { name: "Thanh Huyền", title: "Cô dâu" },

  // Ngày giờ tiệc (giờ Việt Nam). Định dạng: YYYY-MM-DD và HH:mm
  date: "2026-12-20",
  time: "11:00",
  lunarText: "", // để trống = tự tính âm lịch từ ngày cưới (khuyến nghị). Điền tay nếu muốn ghi đè.
  familyHeading: "Trân trọng kính mời quý khách đến chung vui cùng gia đình chúng tôi", // để "" nếu muốn bỏ
  eventTitle: "Bữa tiệc chung vui",   // ví dụ: Lễ thành hôn, Lễ vu quy
  eventWhen: "Được tổ chức vào lúc",
  venueLabel: "Tại", // hiện thành "TẠI TƯ GIA NHÀ GÁI"
  venueName: "Tư gia nhà gái",
  venueAddress: "Số nhà 12, ngõ 34, đường Nguyễn Huệ, phường Trung Tâm, Thành phố Mẫu",
  mapUrl: "https://www.google.com/maps/search/?api=1&query=Ho+Chi+Minh+City",

  // Trang đầu "Save our date" (phong bì + dấu sáp). Chữ cái trên dấu sáp lấy từ tên cô dâu chú rể.
  cover: {
    title: "Save our date",
    hint: "Chạm vào dấu sáp để mở thiệp"
  },

  invite: {
    heading: "Trân trọng kính mời",
    line: "Đến dự bữa cơm thân mật chung vui cùng gia đình chúng tôi",
    // Hiện dưới "Trân trọng kính mời" khi khách mở link chung (không có tên riêng). Để "" nếu muốn bỏ trống.
    guestDefault: "Quý khách"
  },

  families: {
    bride: { label: "Nhà gái", father: "Ông Nguyễn Văn A", mother: "Bà Trần Thị B" },
    groom: { label: "Nhà trai", father: "Ông Lê Văn C", mother: "Bà Phạm Thị D" }
  },

  story: {
    title: "Our story",
    text: "Câu chuyện của chúng tôi bắt đầu từ một cuộc gặp gỡ tưởng chừng như cơn gió thoảng qua. Hôm nay, chúng tôi cùng nhau bước vào dấu mốc thiêng liêng nhất của cuộc đời, với tất cả yêu thương và biết ơn."
  },

  // icon: popper | rings | toast | cloche
  timeline: [
    { icon: "popper", time: "08:00", text: "Đón khách cho Lễ Vow tại sảnh tiệc trung tâm" },
    { icon: "rings",  time: "09:00", text: "Lễ Vow" },
    { icon: "toast",  time: "11:00", text: "Tiệc rượu và chụp hình kỷ niệm" },
    { icon: "cloche", time: "12:00", text: "Ăn tiệc" }
  ],


  quote: {
    title: "Forever stars with YOU",
    text: "Tình yêu không chỉ là cái nắm tay, nụ hôn hay lời hứa, mà còn là sự đồng điệu, tin tưởng, đồng hành và cam kết"
  },

  thanks: {
    title: "Thank you",
    text: "Cảm ơn bạn đã dành tình cảm cho chúng mình! Sự hiện diện của bạn chính là món quà ý nghĩa nhất, và chúng mình vô cùng trân quý khi được cùng bạn chia sẻ niềm hạnh phúc trong ngày trọng đại này."
  },

  // Ảnh: nên resize ~1600px chiều rộng, tối đa ~300KB/ảnh. galleryA dùng 3 ảnh, galleryB 8 ảnh.
  images: {
      "cover": "assets/photos/cover.jpg",
      "groom": "assets/photos/story-groom.jpg",
      "bride": "assets/photos/story-bride.jpg",
      "galleryA": [
          "assets/photos/ga1.jpg",
          "assets/photos/ga2.jpg",
          "assets/photos/ga3.jpg"
      ],
      "galleryB": [
          "assets/photos/gb1.jpg",
          "assets/photos/gb2.jpg",
          "assets/photos/gb3.jpg",
          "assets/photos/gb4.jpg",
          "assets/photos/gb5.jpg",
          "assets/photos/gb6.jpg",
          "assets/photos/ga2.jpg",
          "assets/photos/ga3.jpg"
      ],
      "thanks": "assets/photos/thanks.jpg",
      "saveA": "assets/photos/ga2.jpg",
      "saveB": "assets/photos/ga3.jpg"
  },

  // Font gốc của mẫu (font thương mại — cần bạn có file hợp lệ). Bỏ file vào assets/fonts/ rồi bỏ dấu // ở dòng tương ứng.
  // Xem assets/fonts/README.md để biết tên font thật và nơi lấy. Không khai báo thì dùng font miễn phí gần giống.
  fonts: {
    // ralsihten: "assets/fonts/Ralsihten.ttf",   // Our love story / Timeline / Thank you!
    // hoatay: "assets/fonts/UVN-HoaTay1.ttf",    // tên viết tay dưới ảnh, tên khách
    // destiny: "assets/fonts/DestinyGorgeous.ttf", // tên ở đầu trang
    // bugalo: "assets/fonts/Bugalo.ttf",         // tên lớn + giờ/ngày
    // sparkling: "assets/fonts/SparklingValentine.ttf", // dấu &
    // astrite: "assets/fonts/AstriteLinery.ttf", // The wedding of
    // bordemile: "assets/fonts/NVN-Bordemile.ttf", // ngày 08 08 26
    // glamora: "assets/fonts/Glamora.ttf",       // TƯ GIA NHÀ GÁI
    // hastegi: "assets/fonts/Hastegi.otf",       // đếm ngược, CHÚ RỂ/CÔ DÂU, thông tin ngân hàng
    // ergisa: "assets/fonts/Ergisa.otf",         // COUNTDOWN
    // modis: "assets/fonts/SVN-ModisFrame.otf"   // Heart in heart / Hand in hand
  },

  // Nhạc nền (mp3/ogg). Để "" nếu không dùng.
  music: "assets/music.mp3",

  rsvp: {
    intro: "Hãy xác nhận sự có mặt của quý khách để chúng tôi chuẩn bị đón tiếp một cách chu đáo nhất. Trân trọng!",
    // Dán URL Web App của Google Apps Script (xem apps-script/README.md). Để trống = chế độ DEMO.
    endpoint: "",
    // Lưu ý: phần tử thứ 2 luôn được hiểu là "không tham dự" — đừng đổi thứ tự.
    attendOptions: ["Tôi chắc chắn sẽ đến", "Xin lỗi tôi bận rồi"],
    guestOptions: ["1 mình", "1 người", "2 người", "3 người"]
  },

  gift: {
    role: "Cô dâu",
    bank: "Vietcombank",
    accountName: "Nguyễn Thanh Huyền",
    accountNumber: "0123456789",
    qr: "assets/img/qr.svg",
    note: "Cảm ơn quý khách đã dành thời gian và tình cảm gửi lời chúc phúc đến chúng tôi!"
  }
};
