# The Little Creative Stars

**Hai ngôi sao nhỏ tỏa sáng** là một cuốn truyện tương tác bằng tiếng Việt dành tặng hai người bạn vừa bảo vệ đồ án thành công. Sáu cảnh đưa hai bạn từ màn chào của Dâu Tây và Lavender đến khu vườn ăn mừng, phòng nghỉ, album kỷ niệm, hai lá thư và ngọn đồi cuối truyện. Ở cảnh cuối có thể tải thiệp PNG 1600 × 1080.

## Chạy trên máy

Dùng Node.js 22 trở lên.

```sh
npm ci
npm run dev
```

Mở địa chỉ Vite in ra. Bạn có thể xem trước bản build tĩnh bằng hai lệnh sau.

```sh
npm run build
npm run preview
```

## Chỉnh tên, lời chúc và chữ ký

Mở [src/data/celebration.config.ts](src/data/celebration.config.ts). Điền `friends[0].name` và `friends[1].name`. Nếu điền `nickname`, giao diện ưu tiên biệt danh. Mỗi phần tử trong `friends[n].letter` là một đoạn của lá thư. Có thể chỉnh `cozyDialogue`, `friends[n].dialogue`, `sharedMessage`, `senderSignature`, `celebrationDate`, `finalMessage` và `postcardHeadline` trong cùng tệp.

Hai lá thư dùng chung mật khẩu ở trường `letterPassword`, mặc định là `'1'`. Đổi trường này rồi build và triển khai lại. Đây là khóa giao diện. Nội dung thư và mật khẩu vẫn nằm trong mã của website tĩnh.

Xem [checklist cá nhân hóa](PERSONALIZATION_CHECKLIST.md) để chuẩn bị trước khi gửi và [danh mục tài nguyên](ASSET_MANIFEST.md) để tra ID, đường dẫn và kích thước. Chạy `npm run docs:generate` để kiểm tra đường dẫn trong danh mục và tạo lại hai tệp theo cấu hình hiện hành.

## Chọn chế độ xem

| `presentation.mode` | Dùng khi | Hiển thị |
| --- | --- | --- |
| `gift-ready` | Gửi tặng | Ảnh thật đã bật, album minh họa khi chưa có ảnh, và nhân vật minh họa khi chưa có ảnh chân dung hoặc ảnh nhóm. |
| `development-preview` | Xem thử bố cục | 30 tranh giữ chỗ, tranh chân dung và tranh nhóm. Có thể bật `showPlaceholderLabels` để hiện nhãn xem thử. |

Cấu hình mặc định là `gift-ready`, `hideUnusedPhotoSlots: true` và `showIllustratedFallbacks: true`.

## Thêm ảnh

1. Đặt ảnh WebP hoặc JPEG trong `public/assets/photos/memories/`. Album dùng khung 4:3 theo mặc định và chấp nhận `aspectRatio` riêng.
2. Tìm ID trong checklist. Giữ các mục gốc trong `initialMemories` và tạo bản ghi ghi đè trong cấu hình khi thêm ảnh. Đoạn mã sau ghi đè mục memory-01.

   ```ts
   memories: initialMemories.map((photo) => photo.id === 'memory-01'
     ? {
         ...photo,
         src: '/assets/photos/memories/ban-be.webp',
         caption: 'Một dòng dành cho bức ảnh',
         date: '',
         category: 'Những kỷ niệm cùng nhau',
         placeholder: false,
         visible: true,
       }
     : photo),
   ```

3. Với ảnh mới sau ngày bảo vệ, thêm bản ghi vào cuối mảng với ID riêng, `src`, `visible: true` và `placeholder: false`. Có thể dùng `order` để sắp vị trí và để trống ngày.
4. Đặt `visible: false` để ẩn một mục. Đặt `friends[n].portraitAsset` và `finalGroupPhoto` khi có ảnh chân dung hoặc ảnh nhóm. Đường dẫn trong cấu hình bắt đầu bằng `/assets/`. Tên tệp phải khớp chính xác cách viết hoa và viết thường và phần mở rộng.

Ảnh trong `public/` có thể tải trực tiếp từ hosting, kể cả khi mục ảnh đang ẩn. Chỉ đặt tại đó những ảnh được phép chia sẻ. Xóa ảnh riêng tư khỏi thư mục triển khai và kiểm tra mã nguồn hoặc lịch sử Git sẽ được gửi lên trước khi công khai.

## Thêm ảnh nhóm

**Album ảnh nhóm** nằm trong cảnh Kỷ niệm và hiển thị dưới dạng một chồng ảnh. Khi chưa có ảnh thật, album dùng 30 tranh mẫu. Dùng hai nút mũi tên để lật chồng hoặc bấm tấm trên cùng để xem lớn. Trong chế độ xem lớn có thể dùng phím mũi tên hoặc vuốt để chuyển ảnh.

Đặt ảnh nhóm vào `public/assets/photos/` và thêm từng mục vào `groupAlbum.photos` trong cấu hình. Mỗi mục có thể viết theo mẫu sau.

```ts
{ id: 'nhom-01', src: '/assets/photos/nhom-01.webp', visible: true, placeholder: false }
```

Mỗi ảnh dùng một `id` riêng. Có thể thêm `caption`, `date` và `order`. Khi có ảnh thật đang hiển thị, chúng tự thay bộ tranh mẫu. Đặt `groupAlbum.showPreview: false` để ẩn bản xem thử khi chưa có ảnh.

## Âm thanh và minh họa

- Mở **Âm thanh** trên thanh đầu trang để bật **Nhạc nền**, bật **Hiệu ứng** hoặc chỉnh **Âm lượng**. Nhạc hộp và hiệu ứng có công tắc riêng. Khi bật hiệu ứng, các nút tương tác phát âm thanh ngắn tương ứng với động tác. Trang ghi nhớ mức âm lượng chung.
- Để thay nhạc, cập nhật `audio.music`. Để thay từng tiếng, dùng đường dẫn MP3 trong `audio.effects`, chẳng hạn `shutter` cho máy ảnh và `meow` cho Mochi. Tắt toàn bộ hiệu ứng bằng `audio.effects: {}` hoặc ẩn bảng âm thanh bằng `presentation.enableAudio: false`.
- `friends[n].characterAsset` có thể trỏ đến SVG trong suốt của bạn cho tranh tĩnh. Để đổi hình dáng và giữ các động tác, chỉnh `src/components/characters/CharacterArt.tsx` cùng bản SVG trong `public/assets/characters/` dùng trên thiệp. Cần giữ tỷ lệ 240 × 285 và các nhóm chuyển động.
- Đổi các màu ở `theme` cho những thành phần dùng biến chủ đề. Họa tiết SVG có bảng màu riêng để tạo sắc độ.

## Triển khai và cập nhật

- **Vercel**. Nhập repo, chọn Vite, chạy `npm run build` và dùng thư mục đầu ra `dist`. Tệp `vercel.json` chứa các thiết lập này.
- **Netlify**. Nhập repo với `netlify.toml`, hoặc tải thư mục `dist` sau khi build qua giao diện triển khai thủ công.
- Sau khi cập nhật tên, thư hay ảnh, build và triển khai lại. Với repo được liên kết, đẩy thay đổi vào nhánh triển khai. Mở liên kết trên điện thoại và tải thử thiệp trước khi gửi.

## Kiểm tra

`npm run typecheck` kiểm tra kiểu dữ liệu và `npm run build` tạo bản tĩnh. `npm run docs:generate` xác nhận đường dẫn tài nguyên còn tồn tại. Xem [báo cáo kiểm tra](IMPLEMENTATION_REPORT.md) để biết các luồng đã chạy trên trình duyệt.
