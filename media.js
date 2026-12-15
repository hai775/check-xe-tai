// DANH SÁCH ẢNH VÀ VIDEO CHO TỪNG HẠNG MỤC
// Cách thêm: copy một dòng mẫu bên dưới, bỏ dấu // ở đầu dòng, rồi sửa nội dung.
//
// Tên hạng mục (dùng làm khoá):
//   vin, giay-to, cabin, khung, thung, dong-co, hop-so, treo-phanh, lop, noi-that, kinh-den
//
// Phạm vi áp dụng (khoá ngoài cùng), app sẽ lấy theo thứ tự ưu tiên:
//   "Hino|500 Series (FC/FG/FL)"  -> chỉ đúng dòng xe này
//   "Hino"                        -> mọi dòng của hãng Hino
//   "*"                           -> mọi xe
//
// Loại nội dung:
//   { img: "anh/ten-anh.jpg", caption: "Mô tả ngắn" }      -> ảnh trong thư mục anh
//   { youtube: "MÃ_VIDEO", caption: "Mô tả ngắn" }          -> video YouTube (phần sau v= trong link)
//
// Lưu ý: tên file ảnh viết thường, không dấu, không khoảng trắng.

window.MEDIA = {
  "*": {
    // "vin": [ { img: "anh/vi-tri-so-khung.jpg", caption: "Vị trí dập số khung" } ],
  },
  // "Hino": {
  //   "khung": [ { youtube: "abcdEFGhij1", caption: "Cách kiểm tra khung gầm Hino" } ],
  // },
};
