import { curtainSoundPath, effectPaths, initialMemories, openingSoundPath } from './assets.manifest'
import type { FriendProfile, MemoryPhoto, SceneId } from './types'

export const scenes: { id: SceneId; label: string }[] = [
  { id: 'opening', label: 'Mở màn' },
  { id: 'celebration', label: 'Ăn mừng' },
  { id: 'cozy', label: 'Nghỉ ngơi' },
  { id: 'memories', label: 'Kỷ niệm' },
  { id: 'letters', label: 'Lời chúc' },
  { id: 'finale', label: 'Tạm biệt' },
]

export const celebration = {
  title: 'The Little Creative Stars',
  subtitle: 'A Day to Remember',
  vietnameseTitle: 'Hai ngôi sao nhỏ tỏa sáng',
  friends: [
    {
      id: 'strawberry',
      name: '',
      fallbackName: 'Cô gái Dâu Tây',
      nickname: '',
      description: '',
      themeColor: '#FFB7CE',
      characterAsset: '/assets/characters/friend-01.svg',
      portraitAsset: '',
      portraitPlaceholder: '/assets/photos/portraits/friend-01.svg',
      dialogue: ['Ủa, bảo vệ xong thật rồi hả?', 'Đi ăn mừng thôiii!', 'Đứng yên để tui chụp một tấm nào!', 'Bấm nữa là tui nhảy đó!'],
      letter: [
        'Chúc mừng cậu nhé!',
        'Vậy là cậu đã hoàn thành thêm một cột mốc thật lớn rồi.',
        'Mong rằng hôm nay cậu sẽ dành chút thời gian để tự hào về bản thân, về những cố gắng và những điều mình đã làm được.',
        'Cứ vui vẻ, tự tin và tỏa sáng theo cách riêng của mình nhé.',
        'Chúc những ngày sắp tới có thật nhiều niềm vui, cơ hội mới và những điều đáng mong chờ. Còn hôm nay thì cứ ăn ngon, ngủ thật đã và tận hưởng niềm vui này nhé!',
      ],
    },
    {
      id: 'lavender',
      name: '',
      fallbackName: 'Cô gái Lavender',
      nickname: '',
      description: '',
      themeColor: '#C9B8F4',
      characterAsset: '/assets/characters/friend-02.svg',
      portraitAsset: '',
      portraitPlaceholder: '/assets/photos/portraits/friend-02.svg',
      dialogue: ['Hai đứa mình làm được rồi!', 'Cho tui ngủ thêm năm phút…', 'Trà sữa đâu rồi ta?', 'Tự hào về chúng mình quá đi!'],
      letter: [
        'Chúc mừng cô gái tuyệt vời!',
        'Cuối cùng cũng đến ngày có thể mỉm cười và nói rằng mình đã làm được rồi!',
        'Mong rằng cậu sẽ luôn nhớ cảm giác tự hào của ngày hôm nay.',
        'Phía trước còn nhiều điều mới mẻ đang chờ đợi. Chúc cậu luôn giữ được sự vui vẻ, tự tin và nguồn năng lượng đáng yêu của mình.',
        'Hy vọng những giấc mơ nhỏ sẽ dần trở thành những điều thật lớn. Hôm nay là ngày của cậu. Hãy tận hưởng nó thật trọn vẹn nhé!',
      ],
    },
  ] satisfies [FriendProfile, FriendProfile],
  cozyDialogue: ['Ê, bảo vệ xong rồi á!', 'Vậy giờ được ngủ chưa?', 'Đi ăn mừng trước đã!', 'Cho tui nằm thêm năm phút…'],
  openingTitle: 'Psst… Hai cô gái ơi!',
  openingMessage: 'Hôm nay có một điều đặc biệt dành riêng cho hai cậu.',
  sharedMessage: 'Hai cô gái nhỏ đã hoàn thành một cột mốc thật lớn. Hôm nay là ngày để tự hào về chính mình.',
  finalMessage: [
    'Một cột mốc đã hoàn thành.',
    'Những điều tuyệt vời vẫn còn đang chờ phía trước.',
    'Chúc hai cậu luôn vui vẻ, tự tin, sáng tạo và rực rỡ theo cách riêng của mình.',
    'Và đừng quên tự hào về bản thân nhé!',
  ],
  memories: initialMemories as MemoryPhoto[],
  groupAlbum: {
    title: 'Album ảnh nhóm',
    showPreview: true,
    photos: [] as MemoryPhoto[],
  },
  finalGroupPhoto: '',
  finalGroupPlaceholder: '/assets/photos/finale/group-photo.svg',
  celebrationDate: '',
  senderSignature: 'Một người bạn luôn cổ vũ hai cậu',
  letterPassword: '1',
  postcardHeadline: 'Hai cô gái nhỏ, một cột mốc thật lớn!',
  postcardFooter: 'Made with a little magic and a lot of friendship.',
  audio: { music: '/assets/audio/little-stars-music-box.mp3', opening: openingSoundPath, curtain: curtainSoundPath, effects: effectPaths },
  theme: {
    strawberry: '#FFB7CE', lavender: '#C9B8F4', cream: '#FFF3DF', mint: '#CDEBD9', butter: '#FFE29A',
    peach: '#FFD6BA', sky: '#CBE7FA', line: '#79564B', ink: '#59453F', paper: '#FFFCF8',
  },
  presentation: {
    mode: 'gift-ready' as 'gift-ready' | 'development-preview',
    showPlaceholderLabels: false,
    hideUnusedPhotoSlots: true,
    showIllustratedFallbacks: true,
    enableCharacterInteractions: true,
    enableAudio: true,
    enablePostcardDownload: true,
  },
}

export const displayName = (friend: FriendProfile) => friend.nickname.trim() || friend.name.trim() || friend.fallbackName
