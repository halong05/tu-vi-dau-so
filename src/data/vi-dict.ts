export const STEMS_VI = [
  'Giáp',
  'Ất',
  'Bính',
  'Đinh',
  'Mậu',
  'Kỷ',
  'Canh',
  'Tân',
  'Nhâm',
  'Quý',
] as const;

export const BRANCHES_VI = [
  'Tý',
  'Sửu',
  'Dần',
  'Mão',
  'Thìn',
  'Tỵ',
  'Ngọ',
  'Mùi',
  'Thân',
  'Dậu',
  'Tuất',
  'Hợi',
] as const;

export const HOUR_BRANCH_LABELS = [
  { index: 0, name: 'Giờ Tý', range: '23:00 – 00:59' },
  { index: 1, name: 'Giờ Sửu', range: '01:00 – 02:59' },
  { index: 2, name: 'Giờ Dần', range: '03:00 – 04:59' },
  { index: 3, name: 'Giờ Mão', range: '05:00 – 06:59' },
  { index: 4, name: 'Giờ Thìn', range: '07:00 – 08:59' },
  { index: 5, name: 'Giờ Tỵ', range: '09:00 – 10:59' },
  { index: 6, name: 'Giờ Ngọ', range: '11:00 – 12:59' },
  { index: 7, name: 'Giờ Mùi', range: '13:00 – 14:59' },
  { index: 8, name: 'Giờ Thân', range: '15:00 – 16:59' },
  { index: 9, name: 'Giờ Dậu', range: '17:00 – 18:59' },
  { index: 10, name: 'Giờ Tuất', range: '19:00 – 20:59' },
  { index: 11, name: 'Giờ Hợi', range: '21:00 – 22:59' },
] as const;

export const STEM_MAP: Record<string, string> = {
  '甲': 'Giáp',
  '乙': 'Ất',
  '丙': 'Bính',
  '丁': 'Đinh',
  '戊': 'Mậu',
  '己': 'Kỷ',
  '庚': 'Canh',
  '辛': 'Tân',
  '壬': 'Nhâm',
  '癸': 'Quý',
};

export const BRANCH_MAP: Record<string, string> = {
  '子': 'Tý',
  '丑': 'Sửu',
  '寅': 'Dần',
  '卯': 'Mão',
  '辰': 'Thìn',
  '巳': 'Tỵ',
  '午': 'Ngọ',
  '未': 'Mùi',
  '申': 'Thân',
  '酉': 'Dậu',
  '戌': 'Tuất',
  '亥': 'Hợi',
};

export const PALACE_MAP: Record<string, string> = {
  '命宫': 'Mệnh',
  '命': 'Mệnh',
  '兄弟宫': 'Huynh Đệ',
  '兄弟': 'Huynh Đệ',
  '夫妻宫': 'Phu Thê',
  '夫妻': 'Phu Thê',
  '子女宫': 'Tử Tức',
  '子女': 'Tử Tức',
  '财帛宫': 'Tài Bạch',
  '财帛': 'Tài Bạch',
  '疾厄宫': 'Tật Ách',
  '疾厄': 'Tật Ách',
  '迁移宫': 'Thiên Di',
  '迁移': 'Thiên Di',
  '交友宫': 'Nô Bộc',
  '交友': 'Nô Bộc',
  '仆役宫': 'Nô Bộc',
  '仆役': 'Nô Bộc',
  '奴仆宫': 'Nô Bộc',
  '奴仆': 'Nô Bộc',
  '官禄宫': 'Quan Lộc',
  '官禄': 'Quan Lộc',
  '事业宫': 'Quan Lộc',
  '事业': 'Quan Lộc',
  '田宅宫': 'Điền Trạch',
  '田宅': 'Điền Trạch',
  '福德宫': 'Phúc Đức',
  '福德': 'Phúc Đức',
  '父母宫': 'Phụ Mẫu',
  '父母': 'Phụ Mẫu',
  '身宫': 'Thân',
};

export const PALACE_ORDER_VI = [
  'Mệnh',
  'Huynh Đệ',
  'Phu Thê',
  'Tử Tức',
  'Tài Bạch',
  'Tật Ách',
  'Thiên Di',
  'Nô Bộc',
  'Quan Lộc',
  'Điền Trạch',
  'Phúc Đức',
  'Phụ Mẫu',
] as const;

export const WUXING_JU_MAP: Record<string, string> = {
  '水二局': 'Thủy Nhị Cục',
  '木三局': 'Mộc Tam Cục',
  '金四局': 'Kim Tứ Cục',
  '土五局': 'Thổ Ngũ Cục',
  '火六局': 'Hỏa Lục Cục',
};

export const YINYANG_GENDER_MAP: Record<string, string> = {
  '阳男': 'Dương Nam',
  '阴男': 'Âm Nam',
  '阳女': 'Dương Nữ',
  '阴女': 'Âm Nữ',
};

export const BRIGHTNESS_MAP: Record<string, { full: string; short: string; level: 'high' | 'mid' | 'low' }> = {
  '庙': { full: 'Miếu', short: 'M', level: 'high' },
  '旺': { full: 'Vượng', short: 'V', level: 'high' },
  '得': { full: 'Đắc', short: 'Đ', level: 'high' },
  '利': { full: 'Lợi', short: 'L', level: 'mid' },
  '平': { full: 'Bình', short: 'B', level: 'mid' },
  '地': { full: 'Địa', short: 'Đđ', level: 'mid' },
  '不': { full: 'Bất', short: 'Bđ', level: 'low' },
  '闲': { full: 'Nhàn', short: 'N', level: 'low' },
  '陷': { full: 'Hãm', short: 'H', level: 'low' },
};

export const SIHUA_MAP: Record<string, { full: string; short: string; key: 'lu' | 'quan' | 'ke' | 'ji' }> = {
  '禄': { full: 'Hóa Lộc', short: 'Lộc', key: 'lu' },
  '权': { full: 'Hóa Quyền', short: 'Quyền', key: 'quan' },
  '科': { full: 'Hóa Khoa', short: 'Khoa', key: 'ke' },
  '忌': { full: 'Hóa Kỵ', short: 'Kỵ', key: 'ji' },
};

export const STAR_MAP: Record<string, string> = {
  // 14 Chính Tinh
  '紫微': 'Tử Vi',
  '天机': 'Thiên Cơ',
  '太阳': 'Thái Dương',
  '武曲': 'Vũ Khúc',
  '天同': 'Thiên Đồng',
  '廉贞': 'Liêm Trinh',
  '天府': 'Thiên Phủ',
  '太阴': 'Thái Âm',
  '贪狼': 'Tham Lang',
  '巨门': 'Cự Môn',
  '天相': 'Thiên Tướng',
  '天梁': 'Thiên Lương',
  '七杀': 'Thất Sát',
  '破军': 'Phá Quân',

  // Lục Cát & Lộc Mã
  '左辅': 'Tả Phù',
  '右弼': 'Hữu Bật',
  '文昌': 'Văn Xương',
  '文曲': 'Văn Khúc',
  '天魁': 'Thiên Khôi',
  '天钺': 'Thiên Việt',
  '禄存': 'Lộc Tồn',
  '天马': 'Thiên Mã',

  // Lục Sát
  '擎羊': 'Kình Dương',
  '陀罗': 'Đà La',
  '火星': 'Hỏa Tinh',
  '铃星': 'Linh Tinh',
  '地空': 'Địa Không',
  '地劫': 'Địa Kiếp',

  // Phụ tinh / Tạp diệu
  '红鸾': 'Hồng Loan',
  '天喜': 'Thiên Hỉ',
  '天刑': 'Thiên Hình',
  '天姚': 'Thiên Diêu',
  '解神': 'Giải Thần',
  '年解': 'Niên Giải',
  '天巫': 'Thiên Vu',
  '天月': 'Thiên Nguyệt',
  '阴煞': 'Âm Sát',
  '台辅': 'Thai Phụ',
  '封诰': 'Phong Cáo',
  '三台': 'Tam Thai',
  '八座': 'Bát Tọa',
  '恩光': 'Ân Quang',
  '天贵': 'Thiên Quý',
  '龙池': 'Long Trì',
  '凤阁': 'Phượng Các',
  '天才': 'Thiên Tài',
  '天寿': 'Thiên Thọ',
  '天空': 'Thiên Không',
  '旬空': 'Tuần Không',
  '副旬': 'Phó Tuần',
  '截空': 'Triệt Không',
  '截路': 'Triệt Lộ',
  '副截': 'Phó Triệt',
  '空亡': 'Không Vong',
  '天官': 'Thiên Quan',
  '天福': 'Thiên Phúc',
  '天哭': 'Thiên Khốc',
  '天虚': 'Thiên Hư',
  '孤辰': 'Cô Thần',
  '寡宿': 'Quả Tú',
  '蜚廉': 'Phi Liêm',
  '破碎': 'Phá Toái',
  '华盖': 'Hoa Cái',
  '咸池': 'Hàm Trì',
  '天德': 'Thiên Đức',
  '月德': 'Nguyệt Đức',
  '龙德': 'Long Đức',
  '天伤': 'Thiên Thương',
  '天使': 'Thiên Sứ',
  '大耗': 'Đại Hao',
  '劫煞': 'Kiếp Sát',
  '天厨': 'Thiên Trù',
  '流霞': 'Lưu Hà',
  '红艳': 'Hồng Diễm',
  '桃花': 'Đào Hoa',
  '天马星': 'Thiên Mã',
  '博士': 'Bác Sĩ',
  '力士': 'Lực Sĩ',
  '青龙': 'Thanh Long',
  '小耗': 'Tiểu Hao',
  '将军': 'Tướng Quân',
  '奏书': 'Tấu Thư',
  '飞廉': 'Phi Liêm',
  '喜神': 'Hỉ Thần',
  '病符': 'Bệnh Phù',
  '伏兵': 'Phục Binh',
  '官府': 'Quan Phủ',
  '官符': 'Quan Phù',
  '岁建': 'Thái Tuế',
  '晦气': 'Thiếu Dương',
  '丧门': 'Tang Môn',
  '贯索': 'Thiếu Âm',
  '岁破': 'Tuế Phá',
  '白虎': 'Bạch Hổ',
  '吊客': 'Điếu Khách',
  '将星': 'Tướng Tinh',
  '攀鞍': 'Phan Án',
  '岁驿': 'Tuế Dịch',
  '息神': 'Tức Thần',
  '灾煞': 'Tai Sát',
  '天煞': 'Thiên Sát',
  '指背': 'Chỉ Bối',
  '月煞': 'Nguyệt Sát',
  '亡神': 'Vong Thần',

  // Vòng Tràng Sinh
  '长生': 'Tràng Sinh',
  '沐浴': 'Mộc Dục',
  '冠带': 'Quan Đới',
  '临官': 'Lâm Quan',
  '帝旺': 'Đế Vượng',
  '衰': 'Suy',
  '病': 'Bệnh',
  '死': 'Tử',
  '墓': 'Mộ',
  '绝': 'Tuyệt',
  '胎': 'Thai',
  '养': 'Dưỡng',
};

export const SHIER_SHEN_VI: Record<string, string> = {
  // Vòng Tướng Tiền
  '将星': 'Tướng Tinh',
  '攀鞍': 'Phan Án',
  '岁驿': 'Tuế Dịch',
  '息神': 'Tức Thần',
  '华盖': 'Hoa Cái',
  '劫煞': 'Kiếp Sát',
  '灾煞': 'Tai Sát',
  '天煞': 'Thiên Sát',
  '指背': 'Chỉ Bối',
  '咸池': 'Hàm Trì',
  '月煞': 'Nguyệt Sát',
  '亡神': 'Vong Thần',
  // Vòng Tuế Tiền (Thái Tuế)
  '岁建': 'Thái Tuế',
  '晦气': 'Hối Khí',
  '丧门': 'Tang Môn',
  '贯索': 'Quán Sách',
  '官符': 'Quan Phù',
  '小耗': 'Tiểu Hao',
  '岁破': 'Tuế Phá',
  '龙德': 'Long Đức',
  '白虎': 'Bạch Hổ',
  '天德': 'Thiên Đức',
  '吊客': 'Điếu Khách',
  '病符': 'Bệnh Phù',
  // Vòng Bác Sĩ
  '博士': 'Bác Sĩ',
  '力士': 'Lực Sĩ',
  '青龙': 'Thanh Long',
  '将军': 'Tướng Quân',
  '奏书': 'Tấu Thư',
  '飞廉': 'Phi Liêm',
  '喜神': 'Hỉ Thần',
  '大耗': 'Đại Hao',
  '伏兵': 'Phục Binh',
  '官府': 'Quan Phủ',
};

export const ELEMENT_VI: Record<string, string> = {
  '金': 'Kim',
  '木': 'Mộc',
  '水': 'Thủy',
  '火': 'Hỏa',
  '土': 'Thổ',
};

export function translateStar(zh: string): string {
  if (!zh) return '';
  return STAR_MAP[zh] ?? SHIER_SHEN_VI[zh] ?? zh;
}

export function translatePalace(zh: string): string {
  if (!zh) return '';
  return PALACE_MAP[zh] ?? zh.replace('宫', '');
}

export function translateGanZhi(gz: string): string {
  if (!gz || gz.length < 2) return gz;
  const s = STEM_MAP[gz[0]] ?? gz[0];
  const b = BRANCH_MAP[gz[1]] ?? gz[1];
  return `${s} ${b}`;
}

export function translateBrightness(zh?: string) {
  if (!zh) return null;
  return BRIGHTNESS_MAP[zh] ?? null;
}

export function translateSiHua(zh?: string) {
  if (!zh) return null;
  return SIHUA_MAP[zh] ?? null;
}

export function translateShen(zh: string): string {
  return SHIER_SHEN_VI[zh] ?? STAR_MAP[zh] ?? zh;
}

export function translateWuxingJu(zh: string): string {
  return WUXING_JU_MAP[zh] ?? zh;
}

export function translateYinYangGender(zh?: string): string {
  if (!zh) return '';
  return YINYANG_GENDER_MAP[zh] ?? zh;
}

export function getBranchElement(branch: number): string {
  // Tý/Hợi: Thủy, Dần/Mão: Mộc, Tỵ/Ngọ: Hỏa, Thân/Dậu: Kim, Sửu/Thìn/Mùi/Tuất: Thổ
  const map = ['Thủy', 'Thổ', 'Mộc', 'Mộc', 'Thổ', 'Hỏa', 'Hỏa', 'Thổ', 'Kim', 'Kim', 'Thổ', 'Thủy'];
  return map[((branch % 12) + 12) % 12];
}
