# Chinese Learning Hub

Ứng dụng web học tiếng Trung (giáo trình HSK mới) cùng mèo Tiểu Quất: từ vựng, ngữ pháp, bài đọc, tập viết chữ Hán, luyện tập, trò chơi, gia sư, ôn tập theo SRS và thống kê.

Đây là trang tĩnh: mở `index.html` qua một máy chủ web bất kỳ (ví dụ `python3 -m http.server`) hoặc bật GitHub Pages.

Một số tính năng (đồng bộ đám mây, đọc to, nhập bằng giọng nói, gia sư AI) cần chạy trong Claude Artifact; ngoài môi trường đó, tiến độ vẫn lưu trong trình duyệt.

- `chisim.js`: dữ liệu `chi_sim.traineddata` của Tesseract (Apache-2.0) dạng base64, dùng cho OCR.
- Hanzi Writer 3.5.0 được tải từ jsDelivr.
