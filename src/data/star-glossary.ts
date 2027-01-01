export interface AuxStarGlossary {
  name: string;
  group: 'Lục Cát' | 'Lộc Mã' | 'Lục Sát' | 'Tuần – Triệt' | 'Phụ tinh cát' | 'Phụ tinh lưu ý' | 'Thập Nhị Thần';
  shortTag: string;
  meaning: string;
  practicalTip: string;
}

export interface ConceptGlossary {
  id: string;
  title: string;
  category: 'Thiên Bàn' | 'Cấu trúc lá số' | 'Sao & Độ sáng' | 'Tứ Hóa & Vận hạn';
  shortDesc: string;
  detail: string;
  example?: string;
}

export interface BrightnessGlossary {
  full: string;
  short: string;
  summary: string;
  detail: string;
}

export interface NayinInfo {
  name: string;
  element: 'Kim' | 'Mộc' | 'Thủy' | 'Hỏa' | 'Thổ';
  note: string;
}

// 30 cặp Nạp Âm (60 Hoa Giáp: cặp index = floor(sexagenaryIndex / 2))
const NAYIN_30: NayinInfo[] = [
  { name: 'Hải Trung Kim', element: 'Kim', note: 'Vàng dưới biển — nội lực ẩn sâu, càng mài giũa càng quý.' },
  { name: 'Lư Trung Hỏa', element: 'Hỏa', note: 'Lửa trong lò — nhiệt huyết bền bỉ, cần môi trường rèn luyện đúng chỗ.' },
  { name: 'Đại Lâm Mộc', element: 'Mộc', note: 'Cây rừng lớn — sức sống mạnh, hợp làm việc cộng đồng và phát triển đường dài.' },
  { name: 'Lộ Bàng Thổ', element: 'Thổ', note: 'Đất ven đường — thực tế, dễ hòa nhập, thích nghi tốt với nhiều hoàn cảnh.' },
  { name: 'Kiếm Phong Kim', element: 'Kim', note: 'Vàng mũi kiếm — sắc bén, quyết đoán, trưởng thành qua thử thách.' },
  { name: 'Sơn Đầu Hỏa', element: 'Hỏa', note: 'Lửa đầu núi — sáng tỏ, thẳng thắn, giàu lý tưởng và dễ tạo ấn tượng.' },
  { name: 'Giản Hạ Thủy', element: 'Thủy', note: 'Nước khe suối — tinh tế, linh hoạt, tư duy uyển chuyển.' },
  { name: 'Thành Đầu Thổ', element: 'Thổ', note: 'Đất tường thành — vững vàng, có nguyên tắc, đáng tin cậy.' },
  { name: 'Bạch Lạp Kim', element: 'Kim', note: 'Vàng sáp ong — cần qua chọn lọc, rèn luyện chuyên sâu sẽ tỏa sáng.' },
  { name: 'Dương Liễu Mộc', element: 'Mộc', note: 'Gỗ cây dương liễu — mềm dẻo, khéo léo, giàu cảm xúc và gu thẩm mỹ.' },
  { name: 'Tuyền Trung Thủy', element: 'Thủy', note: 'Nước trong suối — trong trẻo, giàu trí tuệ, cần định hướng kỷ luật để chảy mạnh.' },
  { name: 'Ốc Thượng Thổ', element: 'Thổ', note: 'Đất nóc nhà — trọng chuẩn mực, thích sự ngăn nắp, có tinh thần che chở.' },
  { name: 'Tích Lịch Hỏa', element: 'Hỏa', note: 'Lửa sấm sét — phản ứng nhanh, quyết liệt, giàu năng lượng bứt phá.' },
  { name: 'Tùng Bách Mộc', element: 'Mộc', note: 'Gỗ tùng bách — kiên cường, bền gan, càng gặp khó càng vững.' },
  { name: 'Trường Lưu Thủy', element: 'Thủy', note: 'Nước sông dài — tầm nhìn rộng, bền bỉ, hợp những kế hoạch dài hơi.' },
  { name: 'Sa Trung Kim', element: 'Kim', note: 'Vàng trong cát — tài năng thực chất, cần kiên trì đãi lọc để lộ giá trị.' },
  { name: 'Sơn Hạ Hỏa', element: 'Hỏa', note: 'Lửa dưới núi — ấm áp, tinh tế, tỏa sáng đều khi có mục tiêu rõ.' },
  { name: 'Bình Địa Mộc', element: 'Mộc', note: 'Cây đồng bằng — ôn hòa, dễ gần, phát triển ổn định theo nền tảng.' },
  { name: 'Bích Thượng Thổ', element: 'Thổ', note: 'Đất trên vách — tỉ mỉ, có trách nhiệm, giỏi hoàn thiện và bảo vệ thành quả.' },
  { name: 'Kim Bạch Kim', element: 'Kim', note: 'Vàng pha bạc — tinh xảo, trọng thẩm mỹ, sáng dạ và cầu toàn.' },
  { name: 'Phú Đăng Hỏa', element: 'Hỏa', note: 'Lửa đèn lớn — soi sáng cho người khác, giàu lòng nhiệt thành và trí tuệ.' },
  { name: 'Thiên Hà Thủy', element: 'Thủy', note: 'Nước sông Ngân — tư duy bay bổng, giàu ý tưởng và tầm nhìn bao quát.' },
  { name: 'Đại Trạch Thổ', element: 'Thổ', note: 'Đất nền nhà lớn — bao dung, phóng khoáng, thích xây nền tảng rộng.' },
  { name: 'Thoa Xuyến Kim', element: 'Kim', note: 'Vàng trang sức — tinh tế, khéo giao tiếp, đề cao chất lượng và vẻ đẹp.' },
  { name: 'Tang Đố Mộc', element: 'Mộc', note: 'Gỗ cây dâu — dẻo dai, thực tế, biết biến hóa thích nghi hoàn cảnh.' },
  { name: 'Đại Khê Thủy', element: 'Thủy', note: 'Nước khe lớn — mạnh mẽ, dồi dào sinh lực, thích chinh phục không gian rộng.' },
  { name: 'Sa Trung Thổ', element: 'Thổ', note: 'Đất pha cát — linh hoạt, đa năng, giỏi kết nối nhiều yếu tố khác nhau.' },
  { name: 'Thiên Thượng Hỏa', element: 'Hỏa', note: 'Lửa trên trời — quang minh, lý tưởng lớn, có sức lan tỏa mạnh.' },
  { name: 'Thạch Lựu Mộc', element: 'Mộc', note: 'Gỗ thạch lựu — cứng cỏi, kiên trì, chịu áp lực tốt.' },
  { name: 'Đại Hải Thủy', element: 'Thủy', note: 'Nước biển lớn — tâm hồn rộng mở, chí lớn, không chịu bó hẹp trong khuôn nhỏ.' },
];

export function getNayinByYear(stemIndex: number, branchIndex: number): NayinInfo {
  // Tìm chỉ số 0..59 trong chu kỳ 60 Hoa Giáp sao cho i % 10 === stem && i % 12 === branch
  for (let i = 0; i < 60; i++) {
    if (i % 10 === stemIndex && i % 12 === branchIndex) {
      return NAYIN_30[Math.floor(i / 2)] ?? NAYIN_30[0];
    }
  }
  return NAYIN_30[0];
}

export function getElementFromJu(wuxingJu: number): 'Kim' | 'Mộc' | 'Thủy' | 'Hỏa' | 'Thổ' {
  switch (wuxingJu) {
    case 2:
      return 'Thủy';
    case 3:
      return 'Mộc';
    case 4:
      return 'Kim';
    case 5:
      return 'Thổ';
    case 6:
      return 'Hỏa';
    default:
      return 'Thổ';
  }
}

export interface ElementRelation {
  label: string;
  tone: 'good' | 'neutral' | 'challenge';
  explanation: string;
}

export function compareJuAndMenh(
  juElement: 'Kim' | 'Mộc' | 'Thủy' | 'Hỏa' | 'Thổ',
  menhElement: 'Kim' | 'Mộc' | 'Thủy' | 'Hỏa' | 'Thổ'
): ElementRelation {
  const generates: Record<string, string> = {
    Kim: 'Thủy',
    Thủy: 'Mộc',
    Mộc: 'Hỏa',
    Hỏa: 'Thổ',
    Thổ: 'Kim',
  };
  const overcomes: Record<string, string> = {
    Kim: 'Mộc',
    Mộc: 'Thổ',
    Thổ: 'Thủy',
    Thủy: 'Hỏa',
    Hỏa: 'Kim',
  };

  if (juElement === menhElement) {
    return {
      label: `Cục và Mệnh Tỷ hòa (cùng hành ${menhElement})`,
      tone: 'good',
      explanation:
        'Bản thân và môi trường xung quanh đồng điệu nhịp sống. Bạn dễ tìm được cộng đồng cùng tần số và phát triển ổn định.',
    };
  }
  if (generates[juElement] === menhElement) {
    return {
      label: `Cục sinh Mệnh (${juElement} sinh ${menhElement})`,
      tone: 'good',
      explanation:
        'Hoàn cảnh bên ngoài có xu hướng nâng đỡ bản thân. Thường gặp thời cơ thuận lợi, dễ được môi trường hoặc người xung quanh tạo điều kiện phát triển.',
    };
  }
  if (generates[menhElement] === juElement) {
    return {
      label: `Mệnh sinh Cục (${menhElement} sinh ${juElement})`,
      tone: 'neutral',
      explanation:
        'Bạn hay chủ động cống hiến, bỏ công sức chăm lo cho tập thể hoặc người xung quanh trước. Nên giữ ranh giới sức lực để tránh cho đi quá nhiều mà quên nạp lại cho mình.',
    };
  }
  if (overcomes[menhElement] === juElement) {
    return {
      label: `Mệnh khắc Cục (${menhElement} khắc ${juElement})`,
      tone: 'neutral',
      explanation:
        'Bạn có ý chí tự chủ mạnh, thích tự định hình hoàn cảnh theo cách của mình. Tuy cần bỏ nhiều nỗ lực để mở đường nhưng khi đã kiểm soát được thì thành quả rất rõ nét.',
    };
  }
  return {
    label: `Cục khắc Mệnh (${juElement} khắc ${menhElement})`,
    tone: 'challenge',
    explanation:
      'Môi trường thường đặt ra nhiều khuôn khổ, yêu cầu cao hoặc thử thách khiến giai đoạn đầu phải gồng mình thích nghi. Chính áp lực đó lại rèn cho bạn sức bền và bản lĩnh vững vàng về sau.',
  };
}

export const BRIGHTNESS_GLOSSARY: Record<string, BrightnessGlossary> = {
  'Miếu': {
    full: 'Miếu',
    short: 'M',
    summary: 'Sáng mạnh nhất',
    detail:
      'Sao ở vị trí đắc địa nhất, giống như người tài được đặt đúng sân khấu. Ưu điểm phát huy tối đa, kể cả sát tinh ở Miếu cũng dễ chuyển hóa thành nghị lực và quyết đoán.',
  },
  'Vượng': {
    full: 'Vượng',
    short: 'V',
    summary: 'Rất sáng và dồi dào sức lực',
    detail:
      'Sao đang ở độ sung sức, dễ phát huy năng lực rõ rệt, tạo nhiều thuận lợi cho cung mà nó đóng.',
  },
  'Đắc': {
    full: 'Đắc',
    short: 'Đ',
    summary: 'Sáng vừa phải, ổn định',
    detail:
      'Sao đứng đúng chỗ, phát huy tốt mặt tích cực ở mức cân bằng và bền vững.',
  },
  'Lợi': {
    full: 'Lợi',
    short: 'L',
    summary: 'Khá thuận lợi',
    detail:
      'Sao ở trạng thái hài hòa, dễ phối hợp với các sao khác trong cung và Tam Phương.',
  },
  'Bình': {
    full: 'Bình',
    short: 'B',
    summary: 'Trung tính, tùy sao đi kèm',
    detail:
      'Sao không quá mạnh cũng không yếu; tốt hay cần lưu ý phụ thuộc lớn vào cát tinh, sát tinh và Tứ Hóa đi cùng.',
  },
  'Địa': {
    full: 'Địa',
    short: 'Đđ',
    summary: 'Mức trung bình ổn định',
    detail:
      'Trạng thái bình hòa, sức ảnh hưởng thể hiện đều đặn và thực tế.',
  },
  'Bất': {
    full: 'Bất',
    short: 'Bđ',
    summary: 'Hơi yếu thế',
    detail:
      'Sao chưa phát huy hết sở trường tự nhiên, cần thêm nỗ lực cá nhân hoặc cát tinh trợ lực.',
  },
  'Nhàn': {
    full: 'Nhàn',
    short: 'N',
    summary: 'Trầm lắng, ít bộc lộ',
    detail:
      'Năng lượng của sao ở mức nhẹ, ít tạo biến động rõ rệt nếu không có Tứ Hóa kích hoạt.',
  },
  'Hãm': {
    full: 'Hãm',
    short: 'H',
    summary: 'Yếu thế hoặc nhiều áp lực',
    detail:
      'Sao đứng ở vị trí không thuận, ưu điểm khó bộc lộ ngay và dễ phát sinh mặt trái hoặc vất vả hơn bình thường. Không có nghĩa là "xấu tuyệt đối" — khi gặp Hóa Lộc/Khoa/Quyền hoặc rèn kỷ luật đúng cách vẫn tỏa sáng theo chiều sâu.',
  },
};

export const AUX_STAR_GLOSSARY: Record<string, AuxStarGlossary> = {
  // === Lục Cát ===
  'Tả Phù': {
    name: 'Tả Phù',
    group: 'Lục Cát',
    shortTag: 'Trợ lực · Cộng sự',
    meaning:
      'Sao trợ tá hàng đầu, tượng cho người giúp sức, đồng nghiệp ăn ý và khả năng tổ chức đội nhóm. Giúp tăng sức nặng cho chính tinh đi cùng.',
    practicalTip: 'Làm việc theo nhóm, hợp tác chia việc sẽ hiệu quả gấp đôi làm một mình.',
  },
  'Hữu Bật': {
    name: 'Hữu Bật',
    group: 'Lục Cát',
    shortTag: 'Hỗ trợ · Khéo léo',
    meaning:
      'Sao phò tá mang tính linh hoạt, mềm mỏng, giúp xử lý các mối quan hệ êm đẹp và mở ra phương án dự phòng thông minh.',
    practicalTip: 'Kết hợp sức mạnh Tả Phù – Hữu Bật bằng cách giữ mạng lưới cộng sự lâu dài.',
  },
  'Văn Xương': {
    name: 'Văn Xương',
    group: 'Lục Cát',
    shortTag: 'Học thuật · Logic · Văn bản',
    meaning:
      'Chủ tư duy mạch lạc, khả năng viết lách, thi cử, chứng chỉ và xử lý văn bản – hợp đồng chuẩn chỉnh.',
    practicalTip: 'Rèn kỹ năng viết, ghi chép hệ thống và xây dựng kiến thức bài bản.',
  },
  'Văn Khúc': {
    name: 'Văn Khúc',
    group: 'Lục Cát',
    shortTag: 'Nghệ thuật · Giao tiếp · Tinh tế',
    meaning:
      'Chủ sự lanh lợi, tài ăn nói, gu thẩm mỹ, sáng tạo nghệ thuật và năng lực nắm bắt tâm lý người khác.',
    practicalTip: 'Phát huy thế mạnh thuyết trình, thiết kế, truyền thông hoặc sáng tạo nội dung.',
  },
  'Thiên Khôi': {
    name: 'Thiên Khôi',
    group: 'Lục Cát',
    shortTag: 'Quý nhân lộ diện · Đề bạt',
    meaning:
      'Sao quý nhân dương (thường là cấp trên, người lớn tuổi hoặc cơ hội rõ ràng), hay giúp bạn lọt vào mắt xanh khi thi cử, ứng tuyển hoặc thăng tiến.',
    practicalTip: 'Chủ động thể hiện năng lực với người dẫn dắt và giữ phong thái đĩnh đạc.',
  },
  'Thiên Việt': {
    name: 'Thiên Việt',
    group: 'Lục Cát',
    shortTag: 'Quý nhân ngầm · Dẫn lối',
    meaning:
      'Sao quý nhân âm, thường giúp đỡ âm thầm đúng lúc gặp nút thắt, mang lại cơ duyên và mối kết nối quý giá.',
    practicalTip: 'Giữ thái độ biết ơn và chân thành với những người từng hỗ trợ mình.',
  },

  // === Lộc Mã ===
  'Lộc Tồn': {
    name: 'Lộc Tồn',
    group: 'Lộc Mã',
    shortTag: 'Tài lộc tích lũy · Cẩn trọng',
    meaning:
      'Sao tài lộc thực chất và bền vững, giúp giải ách và tích tụ của cải. Vì hai bên Lộc Tồn luôn có Kình Dương và Đà La kẹp cạnh nên người có Lộc Tồn thường thận trọng và đôi khi hơi cô độc trong công việc.',
    practicalTip: 'Tận dụng năng lực tích lũy đều đặn, đồng thời cởi mở chia sẻ để tránh tự thu mình.',
  },
  'Thiên Mã': {
    name: 'Thiên Mã',
    group: 'Lộc Mã',
    shortTag: 'Dịch chuyển · Năng động · Đi xa',
    meaning:
      'Sao của sự chuyển động, công tác xa, đổi mới môi trường và mở rộng thị trường. Càng chủ động di chuyển, kết nối bên ngoài càng dễ sinh cơ hội.',
    practicalTip: 'Tránh giam mình ở một chỗ quá lâu; sự thay đổi có chủ đích là nguồn năng lượng tốt.',
  },

  // === Lục Sát ===
  'Kình Dương': {
    name: 'Kình Dương',
    group: 'Lục Sát',
    shortTag: 'Quyết liệt · Va chạm · Xung kích',
    meaning:
      'Mang khí thế mạnh mẽ, thẳng thắn, dám làm dám chịu và chịu áp lực tốt. Mặt trái là dễ nóng nảy, nói thẳng gây mất lòng hoặc dễ va quệt, trầy xước.',
    practicalTip: 'Chuyển sự quyết liệt vào kỷ luật chuyên môn; hít thở chậm lại trước khi tranh luận.',
  },
  'Đà La': {
    name: 'Đà La',
    group: 'Lục Sát',
    shortTag: 'Bền bỉ · Trì hoãn · Ám ảnh chi tiết',
    meaning:
      'Tính chất chậm mà chắc, đào sâu vấn đề đến tận cùng. Mặt trái là hay chần chừ, kéo dài tiến độ hoặc suy nghĩ quẩn quanh chuyện cũ.',
    practicalTip: 'Đặt mốc thời gian hoàn thành rõ ràng để không bị sa đà vào việc chỉnh sửa vô tận.',
  },
  'Hỏa Tinh': {
    name: 'Hỏa Tinh',
    group: 'Lục Sát',
    shortTag: 'Bùng nổ · Nhanh nhạy · Nóng vội',
    meaning:
      'Tốc độ phản ứng rất nhanh, có sức bật đột ngột và lòng nhiệt thành cao. Mặt trái là dễ nóng ruột, bốc đồng hoặc nhanh chán nếu kết quả đến chậm.',
    practicalTip: 'Tận dụng sức bật để khởi động dự án nhanh, nhưng luôn kiểm tra lại trước khi chốt quyết định lớn.',
  },
  'Linh Tinh': {
    name: 'Linh Tinh',
    group: 'Lục Sát',
    shortTag: 'Sắc sảo ngầm · Bền lửa · Nhạy cảm',
    meaning:
      'Khác với Hỏa Tinh phát ra ngoài, Linh Tinh âm ỉ bên trong: mưu trí, kiên trì và có khả năng bứt phá bất ngờ. Mặt trái là hay giữ bực bội trong lòng.',
    practicalTip: 'Giải tỏa căng thẳng bằng trao đổi thẳng thắn hoặc vận động thay vì dồn nén.',
  },
  'Địa Không': {
    name: 'Địa Không',
    group: 'Lục Sát',
    shortTag: 'Sáng tạo đột phá · Tư duy khác biệt',
    meaning:
      'Phá vỡ lối mòn suy nghĩ cũ, cực kỳ hợp sáng tạo, công nghệ, thiết kế và triết học. Về vật chất/tài chính dễ gây biến động nếu chạy theo kế hoạch thiếu nền tảng.',
    practicalTip: 'Dùng sức sáng tạo vào sản phẩm trí tuệ; về tài chính luôn giữ quỹ dự phòng an toàn.',
  },
  'Địa Kiếp': {
    name: 'Địa Kiếp',
    group: 'Lục Sát',
    shortTag: 'Thử thách thực tế · Biến động nhanh',
    meaning:
      'Chủ những bước ngoặt bất ngờ và bài học thực tế về quản trị rủi ro. Giúp người trải qua trở nên bản lĩnh, không còn ngây thơ trước sóng gió.',
    practicalTip: 'Luôn chia nhỏ rủi ro, không "tất tay" vào một thương vụ hay kỳ vọng duy nhất.',
  },

  // === Tuần – Triệt ===
  'Tuần Không': {
    name: 'Tuần Không',
    group: 'Tuần – Triệt',
    shortTag: 'Chậm nhịp · Bảo vệ · Giảm sát',
    meaning:
      'Tuần Không như lớp đệm làm chậm tốc độ phát huy của sao trong cung nhưng cũng giúp giảm bớt tính hung hãn của sát tinh. Ảnh hưởng kéo dài nhẹ suốt đời.',
    practicalTip: 'Kiên nhẫn xây nền tảng chắc; đừng sốt ruột khi giai đoạn đầu tiến độ chậm hơn kỳ vọng.',
  },
  'Phó Tuần': {
    name: 'Phó Tuần',
    group: 'Tuần – Triệt',
    shortTag: 'Nhánh phụ của Tuần Không',
    meaning:
      'Cung còn lại trong cặp hai cung chịu ảnh hưởng của Tuần Không, tính chất tương tự Tuần Không nhưng mức độ mềm hơn.',
    practicalTip: 'Ưu tiên bước đi chắc chắn và kiểm tra kỹ các chi tiết trước khi mở rộng.',
  },
  'Triệt Không': {
    name: 'Triệt Không',
    group: 'Tuần – Triệt',
    shortTag: 'Cản mạnh tiền vận · Mở dần sau 30 tuổi',
    meaning:
      'Triệt Lộ Không Vong giống cánh cổng chặn mạnh ở giai đoạn trẻ (trước 30 tuổi), khiến mọi việc ở cung đó cần tự lực gấp đôi. Sau 30 tuổi sức cản giảm rõ rệt; nếu đóng ở cung có sát tinh lại có tác dụng khóa sát rất tốt.',
    practicalTip: 'Xem khó khăn tuổi trẻ ở cung này là giai đoạn tích lũy; sau tuổi 30 vận sẽ thông thoáng hơn hẳn.',
  },
  'Triệt Lộ': {
    name: 'Triệt Lộ',
    group: 'Tuần – Triệt',
    shortTag: 'Cản mạnh tiền vận · Mở dần sau 30 tuổi',
    meaning:
      'Tên gọi đầy đủ của Triệt Không — cản nhịp ban đầu ở cung tọa thủ để rèn sức tự lập, về trung vận giảm mạnh ảnh hưởng.',
    practicalTip: 'Đầu tư vào kỹ năng lõi thay vì nóng vội hái quả sớm.',
  },
  'Phó Triệt': {
    name: 'Phó Triệt',
    group: 'Tuần – Triệt',
    shortTag: 'Nhánh phụ của Triệt Không',
    meaning:
      'Cung thứ hai trong cặp Triệt Không, tác động cản trở nhẹ hơn Triệt chính và cũng tan dần theo tuổi tác.',
    practicalTip: 'Giữ kế hoạch dự phòng khi triển khai việc liên quan tới cung này.',
  },
  'Không Vong': {
    name: 'Không Vong',
    group: 'Tuần – Triệt',
    shortTag: 'Khoảng trống · Tối giản',
    meaning: 'Giảm bớt tính bám chấp vật chất, tăng chiều sâu tư duy độc lập.',
    practicalTip: 'Tập trung vào giá trị thực chất thay vì hình thức bên ngoài.',
  },

  // === Phụ tinh cát ===
  'Hồng Loan': {
    name: 'Hồng Loan',
    group: 'Phụ tinh cát',
    shortTag: 'Duyên dáng · Nhân duyên · Tin vui',
    meaning: 'Chủ sự thu hút tự nhiên, gu thẩm mỹ đẹp, tin vui về tình cảm, hôn nhân hoặc được nhiều người yêu mến.',
    practicalTip: 'Tận dụng sự thiện cảm trong giao tiếp để mở rộng quan hệ tích cực.',
  },
  'Thiên Hỉ': {
    name: 'Thiên Hỉ',
    group: 'Phụ tinh cát',
    shortTag: 'Niềm vui · Lạc quan · Hỉ sự',
    meaning: 'Mang lại tinh thần vui vẻ, dễ gặp chuyện mừng, tin tốt về gia đình, con cái hoặc sự kiện đáng nhớ.',
    practicalTip: 'Duy trì thái độ cởi mở giúp thu hút thêm nhân duyên và cơ hội tốt.',
  },
  'Long Trì': {
    name: 'Long Trì',
    group: 'Phụ tinh cát',
    shortTag: 'Tài hoa · Thẩm mỹ · Tinh xảo',
    meaning: 'Chủ sự tinh tế trong nghệ thuật, kiến trúc, thiết kế, âm thanh hoặc không gian sống đẹp.',
    practicalTip: 'Rất hợp các công việc đòi hỏi gu thẩm mỹ và độ hoàn thiện cao.',
  },
  'Phượng Các': {
    name: 'Phượng Các',
    group: 'Phụ tinh cát',
    shortTag: 'Thanh lịch · Khí chất · Nghệ thuật',
    meaning: 'Đi cặp với Long Trì, tăng nét tao nhã, khả năng cảm thụ cái đẹp và có duyên với nhà cửa khang trang.',
    practicalTip: 'Chăm chút không gian làm việc gọn đẹp sẽ giúp nâng hiệu suất đáng kể.',
  },
  'Tam Thai': {
    name: 'Tam Thai',
    group: 'Phụ tinh cát',
    shortTag: 'Đĩnh đạc · Nâng bậc vị thế',
    meaning: 'Hỗ trợ uy tín, phong thái chững chạc và sự tiến bộ từng nấc trong công việc.',
    practicalTip: 'Xây dựng hình ảnh chuyên nghiệp, nhất quán từ tác phong đến sản phẩm.',
  },
  'Bát Tọa': {
    name: 'Bát Tọa',
    group: 'Phụ tinh cát',
    shortTag: 'Vững chãi · Trọng uy tín',
    meaning: 'Đi đôi với Tam Thai, mang lại cảm giác vững vàng, đáng tin cậy và chỗ đứng ổn định trong tập thể.',
    practicalTip: 'Giữ vững cam kết và tiến độ để củng cố vị thế lâu dài.',
  },
  'Ân Quang': {
    name: 'Ân Quang',
    group: 'Phụ tinh cát',
    shortTag: 'Ghi nhận · Vinh dự · Giải ách',
    meaning: 'Chủ sự được công nhận công sức, gặp người nâng đỡ vì chữ tín và dễ hóa giải khúc mắc êm đẹp.',
    practicalTip: 'Làm việc tử tế, minh bạch — uy tín tích lũy sẽ tự mở cửa cơ hội.',
  },
  'Thiên Quý': {
    name: 'Thiên Quý',
    group: 'Phụ tinh cát',
    shortTag: 'Quý trọng · Thanh cao · Trợ giúp',
    meaning: 'Đi cặp với Ân Quang, thể hiện nhân cách đàng hoàng, dễ được người có vị thế tôn trọng và giúp đỡ.',
    practicalTip: 'Giữ sự điềm tĩnh và tôn trọng đối tác trong mọi cuộc trao đổi.',
  },
  'Thai Phụ': {
    name: 'Thai Phụ',
    group: 'Phụ tinh cát',
    shortTag: 'Khen thưởng · Danh tiếng',
    meaning: 'Hỗ trợ danh dự, bằng cấp, chứng nhận chuyên môn và sự công nhận trong tổ chức.',
    practicalTip: 'Đừng ngại tham gia các kỳ thi, chứng chỉ hoặc giải thưởng chuyên môn.',
  },
  'Phong Cáo': {
    name: 'Phong Cáo',
    group: 'Phụ tinh cát',
    shortTag: 'Vinh danh · Bằng cấp · Quyền hạn',
    meaning: 'Chủ sự đề bạt, ghi nhận thành tích chính thức và uy tín gia đình/tổ chức.',
    practicalTip: 'Lưu giữ hồ sơ thành tích rõ ràng (portfolio, chứng chỉ) để dễ tiến xa.',
  },
  'Thiên Quan': {
    name: 'Thiên Quan',
    group: 'Phụ tinh cát',
    shortTag: 'Phúc lộc công danh · Chính trực',
    meaning: 'Tăng tinh thần trách nhiệm, ngay thẳng và duyên thuận lợi trong công việc hành chính, chuyên môn.',
    practicalTip: 'Giữ tác phong công tâm sẽ giúp bạn được giao việc quan trọng.',
  },
  'Thiên Phúc': {
    name: 'Thiên Phúc',
    group: 'Phụ tinh cát',
    shortTag: 'Phúc hậu · May mắn hóa giải',
    meaning: 'Mang lại tâm tính lương thiện, hay gặp may mắn bất ngờ giúp vượt qua tình huống khó.',
    practicalTip: 'Sống thiện lành và sẵn sàng hỗ trợ người khác khi có thể.',
  },
  'Thiên Tài': {
    name: 'Thiên Tài',
    group: 'Phụ tinh cát',
    shortTag: 'Thông minh · Tài lẻ · Nhanh trí',
    meaning: 'Tăng sự lanh lợi, năng khiếu chuyên biệt và khả năng học kỹ năng mới rất nhanh.',
    practicalTip: 'Mài sắc một kỹ năng mũi nhọn để tài năng tạo ra giá trị thực tế.',
  },
  'Thiên Thọ': {
    name: 'Thiên Thọ',
    group: 'Phụ tinh cát',
    shortTag: 'Bền bỉ · Chín chắn · Trường thọ',
    meaning: 'Tăng sức bền, sự điềm đạm, suy nghĩ chín chắn và nền tảng sức khỏe tốt.',
    practicalTip: 'Ưu tiên chiến lược phát triển bền vững thay vì chạy nước rút kiệt sức.',
  },
  'Giải Thần': {
    name: 'Giải Thần',
    group: 'Phụ tinh cát',
    shortTag: 'Hóa giải · Giảm nhẹ rắc rối',
    meaning: 'Có tác dụng xoa dịu xung đột, giảm nhẹ áp lực và giúp tháo gỡ rắc rối khi gặp chuyện không như ý.',
    practicalTip: 'Giữ bình tĩnh tìm giải pháp thay vì phản ứng vội vàng.',
  },
  'Niên Giải': {
    name: 'Niên Giải',
    group: 'Phụ tinh cát',
    shortTag: 'Gỡ nút · Hóa giải nhẹ nhàng',
    meaning: 'Tương tự Giải Thần, giúp chuyển hóa chuyện lớn thành nhỏ, hỗ trợ tâm lý bình an hơn.',
    practicalTip: 'Chủ động trao đổi sớm khi thấy vướng mắc để giải quyết gọn.',
  },
  'Thiên Đức': {
    name: 'Thiên Đức',
    group: 'Phụ tinh cát',
    shortTag: 'Đức độ · Che chở',
    meaning: 'Sao cát lành giúp tăng phúc khí, giảm hung sát và tạo thiện cảm từ xung quanh.',
    practicalTip: 'Giữ cách hành xử tử tế là "lá chắn" tốt nhất trước thị phi.',
  },
  'Nguyệt Đức': {
    name: 'Nguyệt Đức',
    group: 'Phụ tinh cát',
    shortTag: 'Hiền hòa · Êm đẹp',
    meaning: 'Hỗ trợ sự hòa thuận, xoa dịu căng thẳng và tăng nhân duyên tốt.',
    practicalTip: 'Dùng sự mềm mỏng và lắng nghe khi giải quyết mâu thuẫn.',
  },
  'Long Đức': {
    name: 'Long Đức',
    group: 'Phụ tinh cát',
    shortTag: 'Nhân hậu · Gặp dữ hóa lành',
    meaning: 'Chủ lòng bao dung, ít tranh đấu hơn thua nên thường được quý nhân âm thầm hỗ trợ.',
    practicalTip: 'Chọn cách hợp tác cùng thắng thay vì đối đầu gay gắt.',
  },
  'Thiên Trù': {
    name: 'Thiên Trù',
    group: 'Phụ tinh cát',
    shortTag: 'Ẩm thực · Đủ đầy · Hưởng thụ',
    meaning: 'Có duyên với ẩm thực, cuộc sống đủ đầy; nếu nằm ở cung Tật Ách thì cần chú ý chế độ ăn uống điều độ.',
    practicalTip: 'Cân bằng dinh dưỡng và tránh ăn khuya khi làm việc căng thẳng.',
  },
  'Thiên Vu': {
    name: 'Thiên Vu',
    group: 'Phụ tinh cát',
    shortTag: 'Kế thừa · Nhạy bén trực giác',
    meaning: 'Chủ khả năng thừa hưởng kinh nghiệm, tài sản hoặc cơ hội thăng tiến; trực giác khá nhạy.',
    practicalTip: 'Biết tiếp thu nền tảng của người đi trước để đi nhanh hơn.',
  },
  'Hoa Cái': {
    name: 'Hoa Cái',
    group: 'Phụ tinh cát',
    shortTag: 'Cốt cách riêng · Nghệ thuật · Chiêm nghiệm',
    meaning: 'Có gu riêng, thích sự độc đáo, nghệ thuật, triết học hoặc đời sống tinh thần sâu sắc; đôi lúc hơi thích ở một mình.',
    practicalTip: 'Nuôi dưỡng chiều sâu cá nhân nhưng vẫn giữ kết nối gần gũi với mọi người.',
  },

  // === Phụ tinh lưu ý ===
  'Cô Thần': {
    name: 'Cô Thần',
    group: 'Phụ tinh lưu ý',
    shortTag: 'Độc lập · Khép kín cảm xúc',
    meaning: 'Tạo tính tự lập mạnh, thích tự xoay xở hơn là nhờ vả. Đôi khi giữ khoảng cách nội tâm khiến người khác khó hiểu hết lòng mình.',
    practicalTip: 'Tập chia sẻ suy nghĩ với người tin cậy thay vì gánh hết một mình.',
  },
  'Quả Tú': {
    name: 'Quả Tú',
    group: 'Phụ tinh lưu ý',
    shortTag: 'Thận trọng · Giữ ranh giới',
    meaning: 'Đi cặp với Cô Thần, chủ sự kín đáo, tiết chế và kỹ tính. Ở cung Tài Bạch hoặc Điền Trạch lại có ưu điểm là rất biết giữ của.',
    practicalTip: 'Phát huy sự thận trọng trong tài chính, nhưng cởi mở hơn trong tình cảm.',
  },
  'Thiên Hình': {
    name: 'Thiên Hình',
    group: 'Phụ tinh lưu ý',
    shortTag: 'Kỷ luật · Nguyên tắc · Pháp lý',
    meaning: 'Rất mạnh về tính kỷ luật, chuẩn mực, hợp nghề luật, kiểm định, y khoa, kỹ thuật chính xác. Mặt trái là dễ cứng nhắc hoặc vướng tranh chấp nếu thiếu giấy tờ rõ ràng.',
    practicalTip: 'Mọi thỏa thuận quan trọng nên minh bạch bằng văn bản; giữ thái độ mềm mỏng hơn khi góp ý.',
  },
  'Thiên Diêu': {
    name: 'Thiên Diêu',
    group: 'Phụ tinh lưu ý',
    shortTag: 'Thu hút · Tò mò · Đa tình',
    meaning: 'Tăng sức hấp dẫn giao tiếp, khiếu nghệ thuật và sự tò mò với cái mới (kể cả huyền học, thiết kế). Cần tránh cả nể hoặc vướng chuyện tình cảm phức tạp.',
    practicalTip: 'Đặt ranh giới rõ ràng trong quan hệ xã giao và hướng sức hút vào công việc sáng tạo.',
  },
  'Hàm Trì': {
    name: 'Hàm Trì',
    group: 'Phụ tinh lưu ý',
    shortTag: 'Đào hoa · Cảm xúc nhạy',
    meaning: 'Sao đào hoa tăng sức lôi cuốn và sự nhạy cảm với cái đẹp, nghệ thuật; cần giữ sự tỉnh táo trong chuyện tình cảm.',
    practicalTip: 'Ưu tiên mối quan hệ chân thành, rõ ràng thay vì chạy theo cảm xúc nhất thời.',
  },
  'Đào Hoa': {
    name: 'Đào Hoa',
    group: 'Phụ tinh lưu ý',
    shortTag: 'Nhân duyên · Sức hút xã hội',
    meaning: 'Dễ gây thiện cảm, hợp ngành dịch vụ, nghệ thuật, truyền thông; cần tỉnh táo để tránh hiểu lầm tình cảm.',
    practicalTip: 'Biến duyên giao tiếp thành lợi thế xây dựng mạng lưới công việc.',
  },
  'Thiên Không': {
    name: 'Thiên Không',
    group: 'Phụ tinh lưu ý',
    shortTag: 'Tư duy bay bổng · Dễ hao nếu chủ quan',
    meaning: 'Thích ý tưởng mới lạ, không thích gò bó. Khi đi với tiền bạc dễ có cảm giác đến nhanh đi nhanh nếu thiếu kế hoạch khóa vốn.',
    practicalTip: 'Kiểm chứng ý tưởng bằng bước thử nhỏ trước khi bỏ vốn lớn.',
  },
  'Thiên Khốc': {
    name: 'Thiên Khốc',
    group: 'Phụ tinh lưu ý',
    shortTag: 'Nhạy cảm · Dễ lo âu · Chiều sâu',
    meaning: 'Dễ xúc động, hay suy tư nhiều về điều chưa hoàn hảo; khi đắc địa lại tăng sức truyền cảm trong lời nói và nghệ thuật.',
    practicalTip: 'Tránh tự dằn vặt chuyện đã qua; tập trung vào việc kiểm soát được hôm nay.',
  },
  'Thiên Hư': {
    name: 'Thiên Hư',
    group: 'Phụ tinh lưu ý',
    shortTag: 'Phản biện · Kỳ vọng cao · Hay bồn chồn',
    meaning: 'Hay đi kèm Tuế Phá, tạo đầu óc phản biện và kỳ vọng lớn. Mặt trái là dễ thấy trống trải hoặc hay chê cái cũ chưa đủ tốt.',
    practicalTip: 'Đi đôi giữa phản biện và đề xuất giải pháp thực tế.',
  },
  'Đại Hao': {
    name: 'Đại Hao',
    group: 'Phụ tinh lưu ý',
    shortTag: 'Chi tiêu lớn · Lưu chuyển dòng tiền',
    meaning: 'Chủ khoản chi lớn, hay đầu tư/mua sắm mạnh tay hoặc phát sinh chi phí ngoài dự tính. Nếu chi cho tích sản hoặc nâng cấp bản thân thì lại có ích.',
    practicalTip: 'Lập ngân sách dự phòng 10–15% cho các khoản chi lớn như nhà cửa, dự án.',
  },
  'Tiểu Hao': {
    name: 'Tiểu Hao',
    group: 'Phụ tinh lưu ý',
    shortTag: 'Chi lặt vặt · Hao nhẹ',
    meaning: 'Hay phát sinh nhiều khoản chi nhỏ lẻ hoặc thích mua sắm đồ tiện ích.',
    practicalTip: 'Theo dõi chi tiêu định kỳ hàng tháng để không thất thoát lặt vặt.',
  },
  'Phi Liêm': {
    name: 'Phi Liêm',
    group: 'Phụ tinh lưu ý',
    shortTag: 'Tin đồn · Nhanh nhẹn · Thị phi nhẹ',
    meaning: 'Làm việc nhanh nhưng đôi lúc dễ gặp lời ra tiếng vào hoặc hiểu lầm từ người không rõ chuyện.',
    practicalTip: 'Giữ thông tin rõ ràng, tránh bận tâm quá mức vào tin đồn vô căn cứ.',
  },
  'Phá Toái': {
    name: 'Phá Toái',
    group: 'Phụ tinh lưu ý',
    shortTag: 'Lắt nhắt · Dễ gián đoạn nhỏ',
    meaning: 'Dễ gặp vài trục trặc nhỏ lặp lại hoặc tốn công xử lý chi tiết vụn vặt.',
    practicalTip: 'Chuẩn hóa quy trình và kiểm tra checklist trước khi bàn giao việc.',
  },
  'Âm Sát': {
    name: 'Âm Sát',
    group: 'Phụ tinh lưu ý',
    shortTag: 'Nhạy cảm tâm lý · Tiểu nhân ngầm',
    meaning: 'Trực giác mạnh nhưng dễ nghi ngờ hoặc mệt mỏi nếu ở môi trường nhiều năng lượng tiêu cực.',
    practicalTip: 'Giữ nếp sống sáng sủa, tránh suy diễn khi chưa có bằng chứng rõ ràng.',
  },
  'Thiên Nguyệt': {
    name: 'Thiên Nguyệt',
    group: 'Phụ tinh lưu ý',
    shortTag: 'Nhạy thời tiết · Chú ý sức khỏe',
    meaning: 'Nhắc nhở chăm sóc thể trạng khi thay đổi thời tiết hoặc làm việc quá sức.',
    practicalTip: 'Duy trì giấc ngủ đều và khám sức khỏe định kỳ.',
  },
  'Kiếp Sát': {
    name: 'Kiếp Sát',
    group: 'Phụ tinh lưu ý',
    shortTag: 'Áp lực bất ngờ · Cảnh giác rủi ro',
    meaning: 'Nhắc nhở đề phòng trục trặc đột xuất về đồ đạc, tiến độ hoặc va chạm nhỏ.',
    practicalTip: 'Luôn sao lưu dữ liệu, giữ cẩn thận giấy tờ và dự phòng thời gian.',
  },
  'Thiên Thương': {
    name: 'Thiên Thương',
    group: 'Phụ tinh lưu ý',
    shortTag: 'Hao tổn tâm sức (cố định cung Nô Bộc)',
    meaning: 'Luôn đóng tại cung Nô Bộc, nhắc rằng các mối quan hệ xã giao cần chọn lọc kỹ để tránh tốn công sức cho người không phù hợp.',
    practicalTip: 'Đầu tư thời gian cho nhóm bạn bè/đồng nghiệp chất lượng thay vì dàn trải.',
  },
  'Thiên Sứ': {
    name: 'Thiên Sứ',
    group: 'Phụ tinh lưu ý',
    shortTag: 'Thử thách sức khỏe/nghiệp quả (cố định Tật Ách)',
    meaning: 'Luôn đóng tại cung Tật Ách, nhắc nhở lắng nghe tín hiệu cơ thể và không chủ quan trước dấu hiệu quá tải.',
    practicalTip: 'Chủ động nghỉ ngơi sớm khi thấy cơ thể báo hiệu căng thẳng.',
  },

  // === Vòng Thái Tuế & Bác Sĩ & Tướng Tinh ===
  'Thái Tuế': {
    name: 'Thái Tuế',
    group: 'Thập Nhị Thần',
    shortTag: 'Trọng tâm · Nguyên tắc · Chính trực',
    meaning: 'Đứng đầu vòng Thái Tuế, đại diện cho sự nghiêm túc, có chính kiến, đề cao lẽ phải và là điểm nhấn quan trọng của vận trình.',
    practicalTip: 'Giữ sự thẳng thắn đi kèm thái độ lắng nghe để thuyết phục người khác dễ hơn.',
  },
  'Hối Khí': {
    name: 'Hối Khí',
    group: 'Thập Nhị Thần',
    shortTag: 'Dễ hiểu lầm nhẹ · Cần minh bạch',
    meaning: 'Nhắc giữ sự rõ ràng trong lời nói và giấy tờ để tránh hiểu nhầm nhỏ.',
    practicalTip: 'Xác nhận lại thông tin quan trọng thay vì đoán ý.',
  },
  'Tang Môn': {
    name: 'Tang Môn',
    group: 'Thập Nhị Thần',
    shortTag: 'Trăn trở · Muốn đổi mới',
    meaning: 'Nằm trong tam hợp Tang – Tuế – Điếu: hay suy nghĩ sâu, lo xa và không chịu bằng lòng với hiện trạng cũ.',
    practicalTip: 'Biến nỗi trăn trở thành động lực cải tiến thay vì lo lắng kéo dài.',
  },
  'Quán Sách': {
    name: 'Quán Sách',
    group: 'Thập Nhị Thần',
    shortTag: 'Ràng buộc · Kỷ luật',
    meaning: 'Dễ cảm thấy bị vướng bận trách nhiệm hoặc thủ tục; đòi hỏi sự kiên nhẫn tháo gỡ từng nút.',
    practicalTip: 'Giải quyết dứt điểm từng việc nhỏ để tránh dồn ứ.',
  },
  'Quan Phù': {
    name: 'Quan Phù',
    group: 'Thập Nhị Thần',
    shortTag: 'Lý lẽ · Pháp lý · Chuẩn mực',
    meaning: 'Thuộc tam hợp Thái Tuế – Quan Phù – Bạch Hổ: đề cao công bằng, tư duy chặt chẽ, chú trọng quy định.',
    practicalTip: 'Luôn nắm rõ luật chơi và quy trình khi làm việc lớn.',
  },
  'Tuế Phá': {
    name: 'Tuế Phá',
    group: 'Thập Nhị Thần',
    shortTag: 'Phản biện · Không theo lối mòn',
    meaning: 'Đối xung Thái Tuế, tượng cho tinh thần dám chất vấn cái cũ và tự tìm lối đi riêng.',
    practicalTip: 'Khai thác góc nhìn phản biện để tạo đột phá, tránh tranh cãi vì cái tôi.',
  },
  'Bạch Hổ': {
    name: 'Bạch Hổ',
    group: 'Thập Nhị Thần',
    shortTag: 'Bản lĩnh · Áp lực · Quyết đoán',
    meaning: 'Thuộc tam hợp Thái Tuế: nghị lực mạnh, chịu khó, làm việc quyết liệt nhưng dễ căng thẳng thần kinh hoặc áp lực.',
    practicalTip: 'Giữ kỷ luật nghỉ ngơi và kiểm soát an toàn khi đi lại, vận động.',
  },
  'Điếu Khách': {
    name: 'Điếu Khách',
    group: 'Thập Nhị Thần',
    shortTag: 'Nhiệt tình · Giao thiệp · Dễ cả nể',
    meaning: 'Thuộc tam hợp Tang – Tuế – Điếu: hòa đồng, hay tham gia hoạt động bên ngoài và dễ tốn công vì chuyện người khác.',
    practicalTip: 'Biết nói "không" đúng lúc để giữ thời gian và ngân sách cho mục tiêu chính.',
  },
  'Bệnh Phù': {
    name: 'Bệnh Phù',
    group: 'Thập Nhị Thần',
    shortTag: 'Dễ mệt mỏi · Nhắc dưỡng sức',
    meaning: 'Nhắc chú ý năng lượng cơ thể, tránh làm việc quá sức hoặc thức khuya triền miên.',
    practicalTip: 'Ưu tiên giấc ngủ chất lượng và vận động nhẹ mỗi ngày.',
  },
  'Bác Sĩ': {
    name: 'Bác Sĩ',
    group: 'Thập Nhị Thần',
    shortTag: 'Thông tuệ · Giải ách',
    meaning: 'Đứng đầu vòng Bác Sĩ (luôn đi cùng Lộc Tồn), chủ sự thông minh, ham học hỏi và khả năng xử lý vấn đề sáng suốt.',
    practicalTip: 'Dùng tri thức và phân tích điềm tĩnh để tháo gỡ khó khăn.',
  },
  'Lực Sĩ': {
    name: 'Lực Sĩ',
    group: 'Thập Nhị Thần',
    shortTag: 'Sức bền · Nỗ lực thực thi',
    meaning: 'Chủ sự chăm chỉ, có sức bật hành động và không ngại việc nặng.',
    practicalTip: 'Làm việc thông minh kết hợp nỗ lực để tối ưu kết quả.',
  },
  'Thanh Long': {
    name: 'Thanh Long',
    group: 'Thập Nhị Thần',
    shortTag: 'Thuận lợi · Tin vui · Hanh thông',
    meaning: 'Sao cát thuộc vòng Bác Sĩ, giúp mọi việc trôi chảy hơn, dễ có tin vui và hóa giải căng thẳng.',
    practicalTip: 'Tận dụng đà thuận lợi để đẩy nhanh các kế hoạch quan trọng.',
  },
  'Tướng Quân': {
    name: 'Tướng Quân',
    group: 'Thập Nhị Thần',
    shortTag: 'Chủ động · Uy phong · Cương trực',
    meaning: 'Tính tự chủ cao, thích cầm trịch và quyết đoán; tránh bảo thủ khi người khác góp ý.',
    practicalTip: 'Kết hợp sự quyết đoán với thái độ cởi mở để dễ dẫn dắt tập thể.',
  },
  'Tấu Thư': {
    name: 'Tấu Thư',
    group: 'Thập Nhị Thần',
    shortTag: 'Ngôn ngữ · Hồ sơ · Thuyết phục',
    meaning: 'Thuận lợi cho viết lách, trình bày, ký kết hồ sơ và các công việc liên quan đến truyền đạt.',
    practicalTip: 'Chuẩn bị tài liệu và bài trình bày chỉn chu sẽ ghi điểm rất cao.',
  },
  'Hỉ Thần': {
    name: 'Hỉ Thần',
    group: 'Thập Nhị Thần',
    shortTag: 'Hoãn nhẹ · Vui vẻ',
    meaning: 'Mang lại tâm trạng thoải mái nhưng đôi lúc làm nhịp việc hơi chậm lại một chút rồi mới chốt xong.',
    practicalTip: 'Đừng nóng vội; việc đến chậm một nhịp thường lại chín chắn hơn.',
  },
  'Phục Binh': {
    name: 'Phục Binh',
    group: 'Thập Nhị Thần',
    shortTag: 'Cẩn trọng yếu tố ẩn · Đọc kỹ chi tiết',
    meaning: 'Nhắc đề phòng yếu tố chưa lường hết phía sau hậu trường hoặc cạnh tranh ngầm.',
    practicalTip: 'Đọc kỹ điều khoản và kiểm chứng thông tin trước khi tin hoàn toàn.',
  },
  'Quan Phủ': {
    name: 'Quan Phủ',
    group: 'Thập Nhị Thần',
    shortTag: 'Thủ tục · Giấy tờ · Rõ ràng',
    meaning: 'Liên quan đến giấy tờ, hành chính, quy định; làm chuẩn ngay từ đầu sẽ rất thuận.',
    practicalTip: 'Giữ hóa đơn, hợp đồng và quy trình minh bạch.',
  },
  'Tướng Tinh': {
    name: 'Tướng Tinh',
    group: 'Thập Nhị Thần',
    shortTag: 'Khí chất dẫn đầu · Bản lĩnh',
    meaning: 'Đứng đầu vòng Tướng Tiền, tăng tinh thần chủ động và khả năng gánh vác trọng trách.',
    practicalTip: 'Mạnh dạn nhận vai trò điều phối khi có cơ hội.',
  },
  'Phan Án': {
    name: 'Phan Án',
    group: 'Thập Nhị Thần',
    shortTag: 'Thăng tiến · Nắm bắt cơ hội',
    meaning: 'Tượng leo lên yên ngựa — dễ đạt bước tiến mới về vị trí hoặc danh tiếng.',
    practicalTip: 'Chuẩn bị sẵn năng lực để bước lên nấc thang mới.',
  },
  'Tuế Dịch': {
    name: 'Tuế Dịch',
    group: 'Thập Nhị Thần',
    shortTag: 'Đi lại · Công tác · Mở rộng',
    meaning: 'Tương đồng với Thiên Mã, chủ sự di chuyển và thay đổi môi trường tích cực.',
    practicalTip: 'Chủ động mở rộng không gian hoạt động bên ngoài.',
  },
  'Tức Thần': {
    name: 'Tức Thần',
    group: 'Thập Nhị Thần',
    shortTag: 'Tĩnh tâm · Phục hồi',
    meaning: 'Nhắc dành thời gian nghỉ ngơi, tái tạo năng lượng tinh thần.',
    practicalTip: 'Đừng bỏ qua thời gian thư giãn giữa các giai đoạn cao điểm.',
  },
  'Tai Sát': {
    name: 'Tai Sát',
    group: 'Thập Nhị Thần',
    shortTag: 'Cảnh giác rủi ro khách quan',
    meaning: 'Nhắc chuẩn bị phương án dự phòng trước sự cố bất ngờ.',
    practicalTip: 'Chú ý an toàn đi lại và bảo mật thông tin.',
  },
  'Thiên Sát': {
    name: 'Thiên Sát',
    group: 'Thập Nhị Thần',
    shortTag: 'Áp lực từ hoàn cảnh',
    meaning: 'Tác động nhẹ từ yếu tố ngoại cảnh khiến kế hoạch cần điều chỉnh linh hoạt.',
    practicalTip: 'Giữ phương án B cho các mốc quan trọng.',
  },
  'Chỉ Bối': {
    name: 'Chỉ Bối',
    group: 'Thập Nhị Thần',
    shortTag: 'Đề phòng lời bàn tán sau lưng',
    meaning: 'Dễ gặp nhận xét trái chiều phía sau; tập trung vào kết quả thực chất là câu trả lời tốt nhất.',
    practicalTip: 'Hạn chế chia sẻ kế hoạch dang dở với người chưa thật sự tin cậy.',
  },
  'Nguyệt Sát': {
    name: 'Nguyệt Sát',
    group: 'Thập Nhị Thần',
    shortTag: 'Trở ngại nhỏ theo chu kỳ',
    meaning: 'Trục trặc nhỏ ngắn hạn, xử lý bình tĩnh sẽ qua nhanh.',
    practicalTip: 'Không vội kết luận trong lúc tâm trạng đang mệt.',
  },
  'Vong Thần': {
    name: 'Vong Thần',
    group: 'Thập Nhị Thần',
    shortTag: 'Dễ quên chi tiết · Mưu sâu',
    meaning: 'Tư duy sâu sắc nhưng đôi khi mải suy nghĩ mà quên mất đồ đạc hoặc việc vặt.',
    practicalTip: 'Dùng danh sách nhắc việc cho các chi tiết nhỏ hàng ngày.',
  },
};

export const CONCEPT_GLOSSARY: ConceptGlossary[] = [
  {
    id: 'am-duong-thuan-nghich',
    title: 'Âm Dương Nam Nữ & Thuận / Nghịch lý',
    category: 'Thiên Bàn',
    shortDesc: 'Xác định chiều chạy Đại Hạn và độ đồng điệu với hoàn cảnh',
    detail:
      'Dựa vào Thiên Can năm sinh (Giáp, Bính, Mậu, Canh, Nhâm là Dương; Ất, Đinh, Kỷ, Tân, Quý là Âm) kết hợp giới tính sẽ ra Dương Nam, Âm Nam, Dương Nữ, Âm Nữ. Nếu Dương đóng cung Mệnh Dương (Tý, Dần, Thìn, Ngọ, Thân, Tuất) hoặc Âm đóng cung Mệnh Âm (Sửu, Mão, Tỵ, Mùi, Dậu, Hợi) gọi là Âm Dương Thuận Lý (dễ thuận nhịp); ngược lại là Nghịch Lý (thường phải nỗ lực tự khẳng định sớm hơn).',
  },
  {
    id: 'ngu-hanh-cuc',
    title: 'Ngũ Hành Cục & Quan hệ Cục – Mệnh',
    category: 'Thiên Bàn',
    shortDesc: 'Quyết định tuổi khởi Đại Hạn và mức độ nâng đỡ từ hoàn cảnh',
    detail:
      'Có 5 cục: Thủy Nhị Cục (Đại hạn đầu từ 2 tuổi), Mộc Tam Cục (3 tuổi), Kim Tứ Cục (4 tuổi), Thổ Ngũ Cục (5 tuổi), Hỏa Lục Cục (6 tuổi). So sánh hành của Cục (môi trường) với hành Bản Mệnh Nạp Âm (bản thân): Cục sinh Mệnh hoặc Tỷ hòa thì dễ gặp thời; Cục khắc Mệnh thì môi trường đặt nhiều thử thách giúp rèn bản lĩnh sâu.',
  },
  {
    id: 'cung-menh-than',
    title: 'Cung Mệnh & Cung An Thân',
    category: 'Cấu trúc lá số',
    shortDesc: 'Mệnh là cốt cách gốc; Thân là xu hướng chuyển biến ở hậu vận',
    detail:
      'Cung Mệnh (nhãn đỏ) phản ánh tính cách bẩm sinh, nền tảng tư duy và nửa đầu cuộc đời. Cung An Thân (nhãn đen) luôn đóng trùng vào 1 trong 6 cung (Mệnh, Phúc Đức, Quan Lộc, Thiên Di, Tài Bạch, Phu Thê), cho biết từ sau tuổi 30–35 bạn sẽ chuyển trọng tâm sang lĩnh vực nào và thay đổi thái độ sống ra sao.',
  },
  {
    id: 'tam-phuong-tu-chinh',
    title: 'Tam Phương Tứ Chính (Đường đỏ & nét đứt xanh)',
    category: 'Cấu trúc lá số',
    shortDesc: '4 cung luôn tác động qua lại khi đọc bất kỳ 1 cung nào',
    detail:
      'Trong Tử Vi không bao giờ đọc đơn lẻ 1 ô. Khi bạn bấm vào 1 cung, đường liền màu đỏ nối tới Đối cung (Xung chiếu — tác động trực diện mạnh nhất), còn tam giác nét đứt màu xanh nối 2 cung Tam hợp (nâng đỡ lẫn nhau). Bộ 4 cung này gọi là Tam Phương Tứ Chính.',
    example: 'Đọc cung Mệnh phải nhìn cùng Tài Bạch, Quan Lộc (Tam hợp) và Thiên Di (Đối cung).',
  },
  {
    id: 'vo-chinh-dieu',
    title: 'Cung Vô Chính Diệu (Mượn sao đối cung)',
    category: 'Cấu trúc lá số',
    shortDesc: 'Cung không có chính tinh — linh hoạt và chịu ảnh hưởng môi trường',
    detail:
      'Vô Chính Diệu KHÔNG phải cung xấu. Cung không có 14 chính tinh sẽ mượn chính tinh từ Đối cung chiếu sang để luận nền tảng. Điểm đặc trưng là tính thích nghi cao, mềm dẻo và chịu ảnh hưởng rõ rệt từ môi trường, bạn đồng hành và các phụ tinh đang đóng tại cung.',
  },
  {
    id: 'tu-tru',
    title: 'Tứ Trụ (Năm · Tháng · Ngày · Giờ)',
    category: 'Thiên Bàn',
    shortDesc: '4 cặp Can Chi của thời điểm sinh (còn gọi là Bát Tự)',
    detail:
      'Mỗi thời điểm sinh tương ứng với 4 trụ Can Chi: Năm, Tháng, Ngày và Giờ. Trên lá số Tử Vi, Tứ Trụ giúp đối chiếu thêm mùa sinh, ngũ hành và ranh giới tiết khí.',
  },
  {
    id: 'gio-thai-duong-thuc',
    title: 'Giờ Thái Dương thực & Giờ Tý muộn',
    category: 'Thiên Bàn',
    shortDesc: 'Hiệu chỉnh giờ đồng hồ theo kinh độ nơi sinh và quỹ đạo Mặt Trời',
    detail:
      'Đồng hồ Việt Nam dùng chung kinh tuyến chuẩn 105°Đ (UTC+7), nhưng vị trí Mặt Trời thực tế ở Điện Biên, Hà Nội, TP.HCM hay Khánh Hòa chênh lệch vài phút đến gần 20 phút, cộng thêm Phương trình thời gian theo ngày trong năm. Hiệu chỉnh giờ Thái Dương thực giúp chọn đúng canh giờ khi sinh gần mốc giao giờ. Quy tắc giờ Tý muộn (23:00–23:59) tính sang ngày hôm sau theo chuẩn phổ biến.',
  },
  {
    id: 'menh-chu-than-chu',
    title: 'Mệnh Chủ & Thân Chủ',
    category: 'Thiên Bàn',
    shortDesc: 'Hai sao chủ quản ngầm cho nội tâm (Mệnh) và hành động (Thân)',
    detail:
      'Mệnh Chủ được tra theo Địa Chi cung Mệnh, thể hiện sắc thái tiềm ẩn bên trong con người bạn. Thân Chủ tra theo Địa Chi năm sinh, bổ trợ cho cách hành xử và định hướng hậu vận.',
  },
  {
    id: 'do-sang-sao',
    title: 'Độ sáng sao (M · V · Đ · L · B · H)',
    category: 'Sao & Độ sáng',
    shortDesc: 'Đo mức độ phát huy ưu điểm hay áp lực của ngôi sao tại cung đó',
    detail:
      'Thứ tự sức sáng từ mạnh đến yếu: Miếu (M) > Vượng (V) > Đắc (Đ) > Lợi (L) > Bình (B) > Bất (Bđ) > Hãm (H). Miếu/Vượng nghĩa là sao đứng đúng vị trí thuận lợi; Hãm nghĩa là gặp nhiều áp lực hoặc phải tự nỗ lực nhiều hơn mới phát huy được giá trị.',
  },
  {
    id: 'tu-hoa-3-tang',
    title: 'Tứ Hóa 3 tầng (Lộc · Quyền · Khoa · Kỵ)',
    category: 'Tứ Hóa & Vận hạn',
    shortDesc: 'Công tắc kích hoạt cơ hội (Lộc), chủ động (Quyền), quý nhân (Khoa) và nút thắt (Kỵ)',
    detail:
      'Trên lá số có 3 tầng Tứ Hóa: (1) Nền đặc là Bản mệnh (suốt đời theo Can năm sinh); (2) Viền liền ĐH là Đại hạn 10 năm (theo Can cung Đại hạn); (3) Viền nét đứt LN là Lưu niên từng năm (theo Can năm đang xem). Khi nhiều tầng Lộc/Khoa trùng vào 1 cung thì vận rất vượng; khi trùng Kỵ thì cần cẩn trọng hơn.',
  },
  {
    id: 'tu-hoa-xuat',
    title: 'Tự Hóa (ký hiệu mũi tên ↗)',
    category: 'Tứ Hóa & Vận hạn',
    shortDesc: 'Cung tự kích hoạt Tứ Hóa lên chính ngôi sao bên trong nó',
    detail:
      'Khi Thiên Can của một cung tạo ra Tứ Hóa rơi đúng vào ngôi sao đang tọa thủ trong chính cung đó, gọi là Tự Hóa (hiện ký hiệu ↗). Năng lượng Tự Hóa thường bộc lộ tự phát rất rõ (như Tự Hóa Lộc rất hào phóng, Tự Hóa Quyền rất tự chủ), nhưng cũng dễ tiêu tán nhanh nếu không biết giữ nhịp ổn định.',
  },
  {
    id: 'dai-han-luu-nien',
    title: 'Đại Hạn (10 năm) & Lưu Niên (từng năm)',
    category: 'Tứ Hóa & Vận hạn',
    shortDesc: 'Bản đồ thời gian giúp biết giai đoạn nào nên tiến, lúc nào nên thủ',
    detail:
      'Mỗi ô cung mang một khoảng tuổi Đại Hạn 10 năm (góc dưới phải ô, tính theo tuổi mụ). Khi chuyển tầng Đại Hạn hoặc Lưu Niên, 12 cung sẽ xoay vai trò (hiện thẻ xanh dương ĐH và xanh lá LN) để cho biết trong 10 năm đó hoặc riêng năm đó, cung nào đang đóng vai Mệnh, Tài Bạch hay Quan Lộc của vận trình.',
  },
  {
    id: 'vong-thai-tue',
    title: 'Vòng Thái Tuế & Thập Nhị Thần',
    category: 'Sao & Độ sáng',
    shortDesc: '3 vòng sao nhỏ ở dòng chân mỗi cung: Bác Sĩ · Thái Tuế · Tướng Tinh',
    detail:
      'Nam Phái đặc biệt coi trọng vị trí cung Mệnh rơi vào tam hợp nào của vòng Thái Tuế: (1) Thái Tuế – Quan Phù – Bạch Hổ: chính trực, tự tin, làm chủ luật chơi; (2) Tang Môn – Tuế Phá – Điếu Khách: trăn trở, không chịu an phận, mạnh về đổi mới và bứt phá; (3) Thiếu Dương – Tử Phù – Phúc Đức: khéo léo, nhường nhịn nhưng thông minh; (4) Thiếu Âm – Long Đức – Trực Phù: hiền hòa, chịu nhịn tốt để thắng đường dài.',
  },
];

export function lookupAnyStarGlossary(starName: string): {
  title: string;
  group: string;
  tag: string;
  meaning: string;
  tip: string;
} | null {
  const aux = AUX_STAR_GLOSSARY[starName];
  if (aux) {
    return {
      title: aux.name,
      group: aux.group,
      tag: aux.shortTag,
      meaning: aux.meaning,
      tip: aux.practicalTip,
    };
  }
  return null;
}
