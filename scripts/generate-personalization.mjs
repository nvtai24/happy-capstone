import { access, writeFile } from 'node:fs/promises'
import { createServer } from 'vite'

const server = await createServer({ configFile: false, optimizeDeps: { noDiscovery: true, include: [] }, server: { middlewareMode: true, hmr: false } })
try {
  const [{ celebration: config, scenes }, { assets }] = await Promise.all([
    server.ssrLoadModule('/src/data/celebration.config.ts'),
    server.ssrLoadModule('/src/data/assets.manifest.ts'),
  ])
  const assetById = new Map(assets.map((asset) => [asset.id, asset]))
  if (assetById.size !== assets.length) throw new Error('ID tài nguyên bị trùng.')
  await Promise.all(assets.map(({ path }) => access('public' + path)))
  const findAsset = (id) => {
    const asset = assetById.get(id)
    if (!asset) throw new Error('Thiếu tài nguyên ' + id)
    return asset
  }
  const scene = (id) => scenes.find((item) => item.id === id)?.label ?? id
  const code = (value) => '`' + value + '`'
  const imageFormat = 'WebP hoặc JPEG'
  const valueText = (value) => value === '' || value == null ? 'để trống' : Array.isArray(value) ? value.map((line) => '“' + line + '”').join(' / ') : JSON.stringify(value)
  const check = (title, key, value, place, instructions) => '- [ ] **' + title + '** · ' + place + ' · ' + code(key) + ' hiện ' + valueText(value) + '. ' + instructions
  const cfg = (title, key, place, instructions) => check(title, key, key.split('.').reduce((node, segment) => node[segment], config), place, instructions)
  const pathText = (path) => code('public' + path)
  const placeholders = config.memories.filter(({ id }) => assetById.get(id)?.type === 'memory')

  const checklist = [
    '# Checklist cá nhân hóa The Little Creative Stars',
    '',
    'Chỉnh các trường trong ' + code('src/data/celebration.config.ts') + '. Tên minh hoạ và lời chúc mẫu đã sẵn sàng để xem thử. Bạn có thể gửi tặng ngay cả khi chưa có ảnh. Các vị trí ảnh ở mục B đều tùy chọn.',
    '',
    '## A · Nên hoàn thành trước khi gửi tặng',
    '',
    cfg('Tên thật bạn nữ thứ nhất', 'friends.0.name', 'Cả truyện và thiệp', 'Điền tên của bạn thứ nhất. Tên minh hoạ hiện là “' + config.friends[0].fallbackName + '”.'),
    cfg('Tên thật bạn nữ thứ hai', 'friends.1.name', 'Cả truyện và thiệp', 'Điền tên của bạn thứ hai. Tên minh hoạ hiện là “' + config.friends[1].fallbackName + '”.'),
    cfg('Biệt danh nếu muốn sử dụng', 'friends.0.nickname', 'Cả truyện và thiệp', 'Điền biệt danh cho bạn thứ nhất. Biệt danh sẽ được ưu tiên trên giao diện.'),
    cfg('Biệt danh bạn thứ hai nếu muốn sử dụng', 'friends.1.nickname', 'Cả truyện và thiệp', 'Điền biệt danh cho bạn thứ hai nếu có.'),
    cfg('Lời chúc dành cho bạn nữ thứ nhất', 'friends.0.letter', 'Lời chúc', 'Thay từng chuỗi bằng một đoạn thư tiếng Việt.'),
    cfg('Lời chúc dành cho bạn nữ thứ hai', 'friends.1.letter', 'Lời chúc', 'Viết độc lập với lá thư thứ nhất.'),
    '- [ ] **Mật khẩu mở thư** · Lời chúc · Sửa ' + code('letterPassword') + ' để đổi mật khẩu chung cho hai lá thư. Giá trị ban đầu là ' + code('1') + '.',
    cfg('Lời chúc chung', 'sharedMessage', 'Ăn mừng và lời chúc', 'Thay bằng lời chúc chung dành cho hai bạn.'),
    cfg('Chữ ký người gửi', 'senderSignature', 'Lời chúc và thiệp', 'Điền tên hoặc cách xưng hô của bạn.'),
    cfg('Ngày chúc mừng nếu muốn hiển thị', 'celebrationDate', 'Kết và thiệp', 'Điền ngày ở định dạng bạn muốn hiển thị.'),
    cfg('Kiểm tra chế độ gift-ready', 'presentation.mode', 'Cả truyện', 'Chọn ' + code('gift-ready') + ', đặt ' + code('hideUnusedPhotoSlots: true') + ' và ' + code('showPlaceholderLabels: false') + '.'),
    '- [ ] **Kiểm tra giao diện điện thoại** · Cả truyện · Mở bản xem thử từ ' + code('npm run dev') + ' và kiểm tra mục lục, thư và nút tải thiệp trên màn hình hẹp.',
    '- [ ] **Kiểm tra đường link gửi tặng** · Cả truyện · URL do Vercel hoặc Netlify cấp sau khi triển khai. Mở ở cửa sổ riêng trước khi gửi.',
    '',
    '## B · Thêm nếu có thời gian',
    '',
    ...config.friends.map((friend, index) => {
      const asset = findAsset('portrait-0' + (index + 1))
      return check('Ảnh chân dung bạn nữ thứ ' + (index === 0 ? 'nhất' : 'hai'), 'friends.' + index + '.portraitAsset', friend.portraitAsset, 'Ăn mừng và kỷ niệm', 'Minh hoạ xem thử tại ' + pathText(asset.path) + '. Dùng ' + imageFormat + ', ' + asset.dimensions + ', tỷ lệ ' + asset.ratio + '. ' + asset.instructions)
    }),
    ...['Ảnh đi chơi', 'Ảnh bạn bè', 'Ảnh selfie', 'Ảnh những khoảnh khắc hài hước', 'Ảnh kỷ niệm thời sinh viên', 'Ảnh nhóm'].map((title) =>
      '- [ ] **' + title + '** · Kỷ niệm · Chưa có ảnh thật. Chọn bất kỳ mục ' + code('memories[n]') + ' bên dưới rồi cập nhật ' + code('src') + ', ' + code('category') + ' và ' + code('placeholder') + '. Dùng ' + imageFormat + ' theo kích thước của mục đó.'),
    '- [ ] **Caption cho từng ảnh** · Kỷ niệm · Đang dùng chú thích minh hoạ bên dưới. Thay ' + code('memories[n].caption') + ' bằng câu ngắn phù hợp với ảnh thật.',
    '- [ ] **Ngày tháng của ảnh** · Kỷ niệm · Mặc định trống. Điền ' + code('memories[n].date') + ' nếu nhớ ngày.',
    cfg('Những câu nói đùa riêng', 'cozyDialogue', 'Nghỉ ngơi', 'Thay từng câu và giữ thứ tự luân phiên. Tùy chỉnh câu phản ứng trong ' + code('friends[0].dialogue') + ' và ' + code('friends[1].dialogue') + '.'),
    ...config.friends.map((friend, index) => {
      const asset = findAsset('friend-0' + (index + 1))
      return check('Tùy chỉnh tạo hình nhân vật ' + (index + 1), 'friends.' + index + '.characterAsset', friend.characterAsset, 'Cả truyện và thiệp', 'Dùng minh hoạ SVG trong suốt, ' + asset.dimensions + '. Có thể thay đường dẫn để dùng tranh tĩnh hoặc chỉnh các lớp trong ' + code('src/components/characters/CharacterArt.tsx') + ' để giữ chuyển động khớp.')
    }),
    cfg('Nhạc nền', 'audio.music', 'Cả truyện', 'Thêm MP3 hoặc Ogg của bạn vào ' + code('public/assets/audio/') + ', điền đường dẫn và bật ' + code('presentation.enableAudio') + '.'),
    '- [ ] **Hiệu ứng âm thanh** · Các cảnh tương tác · ' + code('audio.effects') + ' dùng ' + Object.keys(config.audio.effects).length + ' đoạn MP3 tự tạo. Thay đường dẫn theo từng hành động hoặc đặt ' + code('audio.effects: {}') + ' để tắt.',
    '',
    '### 30 vị trí ảnh kỷ niệm ban đầu',
    '',
    'Mỗi mục có thể chỉnh trong mảng ' + code('memories') + ' của cấu hình. Mặc định mảng lấy dữ liệu từ ' + code('initialMemories') + ' trong ' + code('src/data/assets.manifest.ts') + '. Bạn có thể chỉnh mục tại nguồn hoặc tạo bản ghi ghi đè theo ID trong cấu hình.',
    '',
    ...placeholders.map((photo) => {
      const asset = findAsset(photo.id)
      const index = config.memories.indexOf(photo)
      const key = 'memories[' + index + ']'
      return '- [ ] **' + photo.id + '** · Kỷ niệm · ' + pathText(asset.path) + ' · ' + imageFormat + ', ' + asset.dimensions + ', ' + asset.ratio + '. ' +
        code(key + '.src') + ' hiện ' + code(photo.src) + '. ' + code(key + '.caption') + ' hiện ' + valueText(photo.caption) + '. ' +
        code(key + '.date') + ' hiện ' + valueText(photo.date) + '. ' + code(key + '.visible') + ' = ' + code(photo.visible) + ', ' +
        code(key + '.placeholder') + ' = ' + code(photo.placeholder) + '. ' + asset.instructions
    }),
    '',
    '## C · Có thể bổ sung sau ngày gửi tặng',
    '',
    'Các mục dưới đây có thể bổ sung sau khi đã gửi website lần đầu.',
    '',
    ...['Ảnh chụp ngày bảo vệ nếu có', 'Ảnh chụp lúc ăn mừng', 'Ảnh nhận hoa', 'Ảnh chụp cùng bạn bè', 'Ảnh kỷ niệm mới'].map((title) =>
      '- [ ] **' + title + '** · Kỷ niệm · Chưa có ảnh thật. Thêm mục mới vào ' + code('memories') + ', dùng ' + imageFormat + ' khoảng 1200 × 900 px. Đặt ' + code('placeholder: false') + ' và ' + code('visible: true') + '.'),
    cfg('Ảnh nhóm cuối website', 'finalGroupPhoto', 'Kết và thiệp', 'Minh hoạ xem thử ở ' + pathText(findAsset('final-group').path) + '. Dùng ' + imageFormat + ', ' + findAsset('final-group').dimensions + ', tỷ lệ 4:3.'),
    '- [ ] **Caption cho những kỷ niệm mới** · Kỷ niệm · Chưa có caption mới. Điền ' + code('memories[n].caption') + ' cho các mục vừa thêm.',
    cfg('Cập nhật tấm thiệp kỷ niệm', 'postcardHeadline', 'Thiệp', 'Chỉnh thêm ngày và chữ ký nếu cần, rồi tải thử PNG.'),
    '- [ ] **Deploy lại website sau khi bổ sung ảnh** · Cả truyện · Chạy ' + code('npm run build') + ', triển khai lại thư mục ' + code('dist/') + ' hoặc đẩy thay đổi lên nhánh đã liên kết.',
    '',
    '## Cá nhân hóa website trong 10 phút',
    '',
    'Nếu đã chuẩn bị sẵn lời chúc, có thể làm theo thứ tự này.',
    '',
    '1. Mở cấu hình, điền ' + code('friends[0].name') + ' và ' + code('friends[1].name') + '.',
    '2. Thay hai mảng ' + code('letter') + ' bằng hai lá thư muốn gửi.',
    '3. Điền ' + code('senderSignature') + ' và ngày nếu muốn.',
    '4. Thêm ảnh có sẵn vào ' + code('public/assets/photos/') + ' và cập nhật đường dẫn. Có thể bỏ qua bước này.',
    '5. Kiểm tra ' + code('presentation.mode') + ' là ' + code('gift-ready') + ' và đọc thử trên điện thoại.',
    '6. Chạy ' + code('npm run build') + ' rồi triển khai theo README.',
    '7. Mở liên kết đã triển khai, kiểm tra lại nội dung và gửi cho hai bạn.',
    '',
  ]
  const manifest = [
    '# Danh mục tài nguyên',
    '',
    'Tài nguyên dưới đây nằm trong **public/**. Tệp nguồn của danh mục là ' + code('src/data/assets.manifest.ts') + '.',
    '',
    '| ID | Đường dẫn | Loại | Cảnh | Tỷ lệ và kích thước | Ảnh mẫu | Cách thay |',
    '| --- | --- | --- | --- | --- | --- | --- |',
    ...assets.map((asset) => '| ' + [code(asset.id), pathText(asset.path), asset.type, scene(asset.scene), asset.ratio + ' · ' + asset.dimensions, asset.placeholder ? 'Có' : '—', asset.instructions].join(' | ') + ' |'),
    '',
    'Sân khấu, khung vườn, hoa và tem được vẽ ngay trong ' + code('src/components/illustrations/TheaterArt.tsx') + '. Phòng nghỉ nằm trong ' + code('src/scenes/CozyRestScene.tsx') + '. Tạo hình tách lớp dùng ở ' + code('src/components/characters/CharacterArt.tsx') + ' và ' + code('src/components/mascots/MascotArt.tsx') + '.',
    '',
  ]
  await Promise.all([
    writeFile('PERSONALIZATION_CHECKLIST.md', checklist.join('\n')),
    writeFile('ASSET_MANIFEST.md', manifest.join('\n')),
  ])
  console.log('Đã kiểm tra ' + assets.length + ' tài nguyên và ghi ' + placeholders.length + ' mục ảnh.')
} finally {
  await server.close()
}
