/* =====================================================================
 * NỘI DUNG THIỆP CƯỚI — chỉ cần sửa file này, không phải đụng vào code.
 * Hiện đang là DỮ LIỆU MẪU. Thay ảnh bằng cách đổi đường dẫn bên dưới.
 * Mỗi khách một link riêng (hiện tên khách dưới "Trân trọng kính mời" và tự điền vào form):
 * ghép link: index.html?khach=Anh%20Minh (tên khách có dấu cách thì viết %20)
 * ===================================================================== */
window.WEDDING = {
  groom: { name: "Thành Đạt", title: "Chú rể", child: "Trưởng Nam" }, // child: hiện hai bên chữ 囍 giữa hai tên ("" cả hai = chỉ hiện dấu &)
  bride: { name: "Thanh Huyền", title: "Cô dâu", child: "Út Nữ" },

  // Ngày giờ tiệc (giờ Việt Nam). Định dạng: YYYY-MM-DD và HH:mm
  date: "2026-12-20",
  time: "09:30",
  lunarText: "", // để trống = tự tính âm lịch từ ngày cưới (khuyến nghị). Điền tay nếu muốn ghi đè.
  eventTitle: "Bữa tiệc chung vui",   // ví dụ: Lễ thành hôn, Lễ vu quy
  eventWhen: "Được tổ chức vào lúc",
  venueLabel: "Tại", // hiện thành "TẠI TƯ GIA NHÀ GÁI"
  venueName: "Hội trường chợ tứ nghi",
  venueAddress: "An Khánh, Hải Phòng",
  mapUrl: "https://maps.app.goo.gl/viAFyzMQJy92kt6U8",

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
    bride: { label: "Nhà gái", father: "Ông Nguyễn Công Hoan", mother: "Bà Phạm Thị Duyên" },
    groom: { label: "Nhà trai", father: "Ông Nguyễn Văn Thạch", mother: "Bà Đỗ Thị Hường" }
  },

  story: {
    title: "Our story",
    // Xuống đoạn bằng \n\n, xuống dòng trong đoạn bằng \n
    text: "Bạn có tin vào định mệnh không?\n\nChúng mình đã từng là hai đường thẳng song song, từng đi qua những vùng trời khác nhau, từng ôm lấy những miền ký ức rất riêng, không một giao điểm.\nCho đến khi định mệnh gõ cửa…\n\nHai năm, từ xa lạ thành quen và thành yêu, chúng mình đã không ngừng học cách thấu hiểu, yêu thương và đồng hành.\n\nNgày hôm nay, chúng mình quyết định viết tiếp tình yêu ấy bằng một lời hẹn ước trọn đời."
  },

  // icon: popper | rings | toast | cloche
  timeline: [
    { icon: "popper", time: "08:00", text: "Đón khách" },
    { icon: "rings",  time: "09:30", text: "Lễ cưới" },
    { icon: "cloche", time: "10:00", text: "Đãi tiệc" }
  ],


  quote: {
    title: "",
    text: ""
  },

  thanks: {
    title: "Thank you",
    text: "Cảm ơn bạn đã dành tình cảm cho chúng mình! Sự hiện diện của bạn chính là món quà ý nghĩa nhất, và chúng mình vô cùng trân quý khi được cùng bạn chia sẻ niềm hạnh phúc trong ngày trọng đại này."
  },

  // Ảnh: nên resize ~1600px chiều rộng, tối đa ~300KB/ảnh. galleryA dùng 3 ảnh, galleryB 8 ảnh.
  images: {
      "cover": "assets/photos/w-cover.jpg",
      "groom": "assets/photos/w-groom.jpg",
      "bride": "assets/photos/w-bride.jpg",
      "galleryA": [
          "assets/photos/w-ga1.jpg",
          "assets/photos/w-ga2.jpg",
          "assets/photos/w-ga3.jpg"
      ],
      "galleryB": [
          "assets/photos/w-gb1.jpg",
          "assets/photos/w-gb2.jpg",
          "assets/photos/w-gb3.jpg",
          "assets/photos/w-gb4.jpg",
          "assets/photos/w-gb5.jpg",
          "assets/photos/w-gb6.jpg",
          "assets/photos/w-gb7.jpg",
          "assets/photos/w-gb8.jpg",
          "assets/photos/w-gb9.jpg",
          "assets/photos/w-gb10.jpg"
      ],
      "thanks": "assets/photos/w-thanks.jpg",
      "saveA": "assets/photos/w-save-r.jpg",
      "saveB": "assets/photos/w-save-l.jpg"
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
    // Dán URL SheetDB (dạng https://sheetdb.io/api/v1/xxxx, xem SHEETDB.md) hoặc URL Web App Apps Script. Để trống = chế độ DEMO.
    endpoint: "https://sheetdb.io/api/v1/sfvfyktmytoso",
    // Lưu ý: phần tử thứ 2 luôn được hiểu là "không tham dự" — đừng đổi thứ tự.
    attendOptions: ["Tôi chắc chắn sẽ đến", "Tiếc rằng không thể góp mặt, xin chung vui online cùng bạn."],
    guestOptions: ["1 mình", "1 người", "2 người", "3 người"]
  },

  gift: {
    note: "Cảm ơn quý khách đã dành thời gian và tình cảm gửi lời chúc phúc đến chúng tôi!",
    accounts: [
      { role: "Chú rể", bank: "MB Bank", accountName: "Nguyễn Thành Đạt", accountNumber: "82807968686", qr: "assets/img/qr-groom.png" },
      { role: "Cô dâu", bank: "TPBank", accountName: "Nguyễn Thanh Huyền", accountNumber: "71751210287", qr: "assets/img/qr-bride.png" }
    ]
  }
};
