# Báo cáo triển khai The Little Creative Stars

## Tính năng

- Ứng dụng tĩnh React, TypeScript, Vite và Tailwind CSS gồm sáu cảnh kể chuyện bằng tiếng Việt. Có mục lục, liên kết trực tiếp đến từng cảnh, dấu tiến độ, điều khiển giảm chuyển động và tải chậm các cảnh sau.
- Hai nhân vật SVG phân lớp và bốn linh vật. Hai nhân vật có các động tác thở, chớp mắt, vẫy tay, đi, chạy, nhảy, nhảy múa, đỏ mặt, ngủ, đập tay, cầm hoa, ăn mừng, chụp ảnh, uống trà sữa và ăn bánh. Cảnh ăn mừng phối hợp đập tay, tia sao, bó hoa, máy ảnh và confetti. Cảnh phòng nghỉ có hội thoại, bánh, trà sữa, hoa và Mochi tương tác.
- Bộ ảnh minh họa gồm 30 ảnh kỷ niệm, hai ảnh chân dung và một ảnh nhóm. Chế độ gửi tặng mặc định dùng một trang album minh họa hoàn chỉnh khi chưa có ảnh thật. Album ảnh hỗ trợ lọc theo danh mục, phân trang, ngày và chú thích tùy chọn, xem lớn, phím mũi tên và vuốt.
- Hai lá thư có nội dung riêng, mở bằng phong thư, đọc lại hoặc bỏ qua chuyển động. Cảnh cuối chuyển từ hoàng hôn sang đêm, có pháo hoa phát lại, ảnh nhóm tùy chọn và thiệp PNG 1600 × 1080.
- 43 SVG cục bộ gồm các tranh giữ chỗ, bản tĩnh của hai nhân vật và bốn linh vật, vườn thư, ngọn đồi, bó hoa và favicon. Sân khấu, phòng nghỉ và các đạo cụ tương tác được vẽ thêm bằng SVG nội tuyến.
- Cấu hình tập trung ở [src/data/celebration.config.ts](src/data/celebration.config.ts). [Checklist cá nhân hóa](PERSONALIZATION_CHECKLIST.md) và [danh mục tài nguyên](ASSET_MANIFEST.md) được tạo từ dữ liệu triển khai. Có cấu hình build tĩnh cho Vercel và Netlify.

## Kiểm tra đã chạy

- TypeScript, build Vite, và kiểm tra 43 đường dẫn tài nguyên. Cả 43 SVG phân tích được dưới dạng XML. Checklist có đủ 30 ô ảnh riêng.
- Chromium trên máy tính và giả lập điện thoại, gồm chiều rộng 320, 390 và 1440 px. Đã kiểm tra mở màn, đập tay và tia sao, nhảy múa, ảnh Polaroid, trà sữa, hội thoại, mục lục, liên kết sâu và cuộn đến cảnh cuối.
- Gallery với 0, 1, 2, 5, 10, 20, 30 và 33 ảnh. Đã kiểm tra ảnh lỗi, nhóm ảnh, phân trang, ảnh giữ chỗ, thao tác phím, sự kiện vuốt và đưa tiêu điểm về nơi mở ảnh.
- Hai lá thư đã được kiểm tra riêng, gồm đóng bằng Escape, bỏ qua hiệu ứng và điều hướng. Cảnh cuối đã được kiểm tra với ảnh nhóm được cấu hình, ảnh thiếu và tranh minh họa mặc định. Đã mở và xem trực quan PNG xuất ra với và không có ảnh, gồm dấu tiếng Việt.
- Edge headless đã kiểm tra 19 trường hợp hoạt họa và việc tạm dừng khi cảnh không hoạt động. Đã kiểm tra giảm chuyển động theo hệ thống và theo tùy chọn, âm thanh chỉ phát sau khi bật, cùng mức âm lượng được lưu. Thử âm thanh dùng đoạn mẫu tạo trong phiên kiểm tra.

## Trước khi gửi tặng

Tên, thư, hội thoại và chữ ký hiện vẫn là nội dung mẫu. Ảnh thật và ngày chúc mừng để trống. Nhạc nền dùng đoạn nhạc hộp demo tự tạo. Có 12 hiệu ứng ngắn cho tương tác, với công tắc riêng. Website được chuẩn bị để triển khai tĩnh và chưa có liên kết công khai. Kiểm tra điện thoại dùng giả lập Chromium, chưa chạy trên thiết bị thật hoặc trình duyệt nhúng trong ứng dụng nhắn tin.
