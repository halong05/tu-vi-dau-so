import type { ViChart, ViPalace } from './ziwei-vi';
import {
  compareJuAndMenh,
  getElementFromJu,
  getNayinByYear,
  type ElementRelation,
  type NayinInfo,
} from '../data/star-glossary';
import { MAJOR_STAR_KNOWLEDGE } from '../data/tianji-knowledge';
import { suiQianShenName } from './raw/shier-shen';
import { translateShen } from '../data/vi-dict';

export interface ChartReport5Parts {
  // Part 1: Tổng quan cốt cách
  amDuongThuanLy: {
    isThuan: boolean;
    label: string;
    detail: string;
  };
  nayin: NayinInfo;
  juMenhRelation: ElementRelation;
  shenCungSummary: {
    palaceName: string;
    ganZhi: string;
    detail: string;
  };
  thaiTueTriad: {
    groupName: string;
    mingShenName: string;
    detail: string;
  };
  mainArchetype: string;

  // Part 2: Trục chính
  axes: {
    menhTaiQuanDi: Array<{ palaceName: string; ganZhi: string; headline: string; summary: string }>;
    phucPhuDi: Array<{ palaceName: string; ganZhi: string; headline: string; summary: string }>;
    otherHighlights: Array<{ palaceName: string; ganZhi: string; summary: string }>;
  };

  // Part 3: Điểm mạnh - Điểm yếu & Nhị hợp / Giáp cung
  strengths: string[];
  cautions: string[];
  nhiHopNote: string;
  giapMenhNote: string;

  // Part 4: Nhịp điệu Đại vận
  currentDaXianSummary: string;
  daXianTimeline: Array<{
    ages: string;
    years: string;
    palaceName: string;
    ganZhi: string;
    starsText: string;
    tag: 'Hiện tại' | 'Thuận lợi' | 'Cần vững tay' | 'Ổn định';
    note: string;
  }>;

  // Part 5: Định hướng hành động
  careerDirections: string[];
  financeStrategy: string;
  mindsetActions: string[];
}

// Nhị hợp Địa Chi: Tý(0)-Sửu(1), Dần(2)-Hợi(11), Mão(3)-Tuất(10), Thìn(4)-Dậu(9), Tỵ(5)-Thân(8), Ngọ(6)-Mùi(7)
const NHI_HOP_PAIR: Record<number, number> = {
  0: 1,
  1: 0,
  2: 11,
  11: 2,
  3: 10,
  10: 3,
  4: 9,
  9: 4,
  5: 8,
  8: 5,
  6: 7,
  7: 6,
};

function formatStarsBrief(p: ViPalace): string {
  if (p.majorStars.length === 0) {
    return p.borrowedStars.length > 0
      ? `Vô Chính Diệu (mượn ${p.borrowedStars.join(', ')})`
      : 'Vô Chính Diệu';
  }
  return p.majorStars
    .map((s) => {
      const b = s.brightnessFull ? ` (${s.brightnessFull})` : '';
      const h = s.natalSiHua ? ` · ${s.natalSiHua.full}` : '';
      return `${s.name}${b}${h}`;
    })
    .join(', ');
}

function describePalaceCompact(p: ViPalace): string {
  const parts: string[] = [];
  if (p.majorStars.length > 0) {
    const first = p.majorStars[0];
    const kb = MAJOR_STAR_KNOWLEDGE[first.name];
    if (kb) {
      parts.push(
        first.brightnessLevel === 'low' ? kb.dimTrait : kb.brightTrait
      );
    }
  } else {
    parts.push(
      `Cung Vô Chính Diệu (mượn ${p.borrowedStars.join(', ') || 'sao đối cung'}), linh hoạt và chịu ảnh hưởng rõ của môi trường bên ngoài.`
    );
  }

  const notableLucky = p.luckyStars
    .filter((s) =>
      ['Tả Phù', 'Hữu Bật', 'Văn Xương', 'Văn Khúc', 'Thiên Khôi', 'Thiên Việt', 'Lộc Tồn', 'Thiên Mã'].includes(
        s.name
      )
    )
    .map((s) => s.name);

  const notableSha = p.shaStars
    .filter((s) =>
      [
        'Kình Dương',
        'Đà La',
        'Hỏa Tinh',
        'Linh Tinh',
        'Địa Không',
        'Địa Kiếp',
        'Tuần Không',
        'Triệt Không',
        'Triệt Lộ',
      ].includes(s.name)
    )
    .map((s) => s.name);

  const sihuaNotes = [...p.majorStars, ...p.luckyStars]
    .filter((s) => s.natalSiHua)
    .map((s) => `${s.name} ${s.natalSiHua!.full}`);

  if (sihuaNotes.length > 0) {
    parts.push(`Tứ Hóa bản mệnh kích hoạt: ${sihuaNotes.join(', ')}.`);
  }
  if (notableLucky.length > 0) {
    parts.push(`Cát tinh nâng đỡ: ${notableLucky.join(', ')}.`);
  }
  if (notableSha.length > 0) {
    parts.push(`Yếu tố thử thách cần lưu ý: ${notableSha.join(', ')}.`);
  }
  return parts.join(' ');
}

function getShenRoleDetail(palaceName: string): string {
  switch (palaceName) {
    case 'Mệnh':
      return 'Mệnh Thân đồng cung: tính cách nhất quán từ trẻ đến lớn, lập trường vững nhưng cần tránh bảo thủ trước thay đổi mới.';
    case 'Tài Bạch':
      return 'Nửa đời sau (từ ~30–35 tuổi) tư duy thực tế hơn hẳn, coi trọng tự chủ tài chính, hiệu quả thực chất và giá trị tích lũy.';
    case 'Quan Lộc':
      return 'Hậu vận gắn chặt với sự nghiệp, vị thế nghề nghiệp và trách nhiệm công việc; càng trưởng thành càng chú trọng thành tựu chuyên môn.';
    case 'Thiên Di':
      return 'Nửa đời sau gắn nhiều với di chuyển, môi trường bên ngoài hoặc phát triển xa quê; càng mở rộng không gian sống càng phát huy năng lực.';
    case 'Phu Thê':
      return 'Tình cảm, hôn nhân và người bạn đời có ảnh hưởng rất lớn tới tâm thế sống và hướng phát triển sự nghiệp từ trung vận trở đi.';
    case 'Phúc Đức':
      return 'Càng trưởng thành càng đề cao đời sống tinh thần, sự an yên, giá trị gia đình và chiều sâu nội tâm hơn là chạy theo ồn ào bên ngoài.';
    default:
      return 'Cung An Thân cho thấy trọng tâm chuyển biến rõ rệt ở giai đoạn từ sau 30 tuổi.';
  }
}

function classifyThaiTueTriad(natalShenAtMing: string): { groupName: string; detail: string } {
  if (['Thái Tuế', 'Quan Phù', 'Bạch Hổ'].includes(natalShenAtMing)) {
    return {
      groupName: 'Thái Tuế – Quan Phù – Bạch Hổ',
      detail:
        'Cốt cách ngay thẳng, có chính kiến rõ ràng, đề cao nguyên tắc và thích tự làm chủ luật chơi thay vì dựa dẫm.',
    };
  }
  if (['Tang Môn', 'Tuế Phá', 'Điếu Khách'].includes(natalShenAtMing)) {
    return {
      groupName: 'Tang Môn – Tuế Phá – Điếu Khách',
      detail:
        'Tâm thế không chịu an phận, luôn trăn trở muốn đổi mới và cải thiện hiện trạng; có sức bật tốt khi bước ra khỏi lối mòn cũ.',
    };
  }
  if (['Hối Khí', 'Tiểu Hao', 'Long Đức'].includes(natalShenAtMing)) {
    return {
      groupName: 'Thiếu Dương – Tử Phù – Phúc Đức (nhóm mềm dẻo)',
      detail:
        'Khéo léo, nhanh nhạy, biết chọn cách tiếp cận ôn hòa và linh hoạt để đạt mục tiêu dài hạn.',
    };
  }
  return {
    groupName: 'Thiếu Âm – Long Đức – Trực Phù (nhóm điềm đạm)',
    detail:
      'Điềm tĩnh, kiên nhẫn, biết lùi một bước để tiến hai bước, lấy sự bền bỉ và thiện chí làm lợi thế.',
  };
}

export function generateChartReport(chart: ViChart): ChartReport5Parts {
  const byBranch = new Map<number, ViPalace>();
  const byName = new Map<string, ViPalace>();
  chart.palaces.forEach((p) => {
    byBranch.set(p.branch, p);
    byName.set(p.name, p);
  });

  const ming = byBranch.get(chart.mingGongBranch) ?? chart.palaces[0];
  const shen = byBranch.get(chart.shenGongBranch) ?? ming;
  const tai = byName.get('Tài Bạch')!;
  const quan = byName.get('Quan Lộc')!;
  const di = byName.get('Thiên Di')!;
  const phuc = byName.get('Phúc Đức')!;
  const phu = byName.get('Phu Thê')!;
  const dien = byName.get('Điền Trạch')!;
  const huynh = byName.get('Huynh Đệ')!;

  // 1. Âm Dương Thuận/Nghịch lý
  const isYangStem = chart.raw.lunarInfo.yearStem % 2 === 0;
  const isYangBranch = chart.mingGongBranch % 2 === 0; // Tý(0), Dần(2)... là Dương
  const isThuan = isYangStem === isYangBranch;
  const amDuongThuanLy = {
    isThuan,
    label: isThuan ? 'Âm Dương Thuận Lý' : 'Âm Dương Nghịch Lý',
    detail: isThuan
      ? `${chart.yinYangGender} đóng cung Mệnh tại ${ming.ganZhi} (${isYangBranch ? 'cung Dương' : 'cung Âm'}): khí chất bản thân dễ đồng điệu với nhịp vận hành bên ngoài, phát triển thuận đà.`
      : `${chart.yinYangGender} đóng cung Mệnh tại ${ming.ganZhi} (${isYangBranch ? 'cung Dương' : 'cung Âm'}): thường có chí tự lập sớm, hay phải tự xoay xở vượt qua sự lệch nhịp ban đầu trước khi làm chủ hoàn cảnh.`,
  };

  // Nạp âm & Cục – Mệnh
  const nayin = getNayinByYear(chart.raw.lunarInfo.yearStem, chart.raw.lunarInfo.yearBranch);
  const juElement = getElementFromJu(chart.raw.wuxingJu);
  const juMenhRelation = compareJuAndMenh(juElement, nayin.element);

  // Vòng Thái Tuế bản mệnh tại cung Mệnh
  const natalMingThaiTue = translateShen(
    suiQianShenName(chart.raw.lunarInfo.yearBranch, chart.mingGongBranch)
  );
  const tt = classifyThaiTueTriad(natalMingThaiTue);

  // Bộ sao chủ đạo Tam hợp Mệnh-Tài-Quan
  const triadMajorNames = [ming, tai, quan, di]
    .flatMap((p) => (p.majorStars.length > 0 ? p.majorStars.map((s) => s.name) : p.borrowedStars));
  const uniqueTriad = Array.from(new Set(triadMajorNames));
  let mainArchetype = `Tổ hợp ${uniqueTriad.slice(0, 4).join(' – ')}`;
  if (uniqueTriad.some((n) => ['Thất Sát', 'Phá Quân', 'Tham Lang'].includes(n))) {
    mainArchetype = `Nhóm Sát – Phá – Lang (${uniqueTriad.slice(0, 4).join(', ')}): giàu tính khai phá, chủ động đổi mới và tạo bước ngoặt.`;
  } else if (uniqueTriad.some((n) => ['Tử Vi', 'Thiên Phủ', 'Vũ Khúc', 'Thiên Tướng'].includes(n))) {
    mainArchetype = `Nhóm Tử – Phủ – Vũ – Tướng (${uniqueTriad.slice(0, 4).join(', ')}): vững vàng, thiên về quản trị, tổ chức và xây dựng giá trị thực.`;
  } else if (uniqueTriad.some((n) => ['Thiên Cơ', 'Thái Âm', 'Thiên Đồng', 'Thiên Lương'].includes(n))) {
    mainArchetype = `Nhóm Cơ – Nguyệt – Đồng – Lương / Nhật Nguyệt (${uniqueTriad.slice(0, 4).join(', ')}): thiên về trí tuệ, chuyên môn, phân tích, tư vấn và phát triển bền vững.`;
  }

  // 2. Axes
  const menhTaiQuanDi = [ming, tai, quan, di].map((p) => ({
    palaceName: p.name + (p.isShenGong ? ' (kiêm Thân)' : ''),
    ganZhi: p.ganZhi,
    headline: formatStarsBrief(p),
    summary: describePalaceCompact(p),
  }));

  const phucPhuDi = [phuc, phu, di].map((p) => ({
    palaceName: p.name + (p.isShenGong ? ' (kiêm Thân)' : ''),
    ganZhi: p.ganZhi,
    headline: formatStarsBrief(p),
    summary: describePalaceCompact(p),
  }));

  const otherNames = ['Điền Trạch', 'Phụ Mẫu', 'Huynh Đệ', 'Tử Tức', 'Nô Bộc', 'Tật Ách'];
  const otherHighlights = otherNames
    .map((nm) => byName.get(nm))
    .filter((p): p is ViPalace => Boolean(p))
    .map((p) => ({
      palaceName: p.name,
      ganZhi: p.ganZhi,
      summary: `${formatStarsBrief(p)}. ${describePalaceCompact(p)}`,
    }));

  // 3. Điểm mạnh, điểm yếu, Nhị hợp, Giáp cung
  const nhiHopPalace = byBranch.get(NHI_HOP_PAIR[ming.branch]);
  const nhiHopNote = nhiHopPalace
    ? `Cung Mệnh (${ming.branchName}) nhị hợp với cung ${nhiHopPalace.name} (${nhiHopPalace.ganZhi}) có ${formatStarsBrief(
        nhiHopPalace
      )}. Đây là nguồn hỗ trợ ngầm tác động trực tiếp đến tâm thế và hậu phương của cung Mệnh.`
    : '';

  const prevPalace = byBranch.get((ming.branch + 11) % 12);
  const nextPalace = byBranch.get((ming.branch + 1) % 12);
  const giapMenhNote =
    prevPalace && nextPalace
      ? `Hai cung giáp Mệnh là ${prevPalace.name} (${formatStarsBrief(
          prevPalace
        )}) và ${nextPalace.name} (${formatStarsBrief(
          nextPalace
        )}), tạo nên môi trường kề cận hỗ trợ hoặc tạo áp lực lên cung Mệnh.`
      : '';

  const strengths: string[] = [];
  if (chart.patterns.some((p) => p.category === 'Thượng cách' || p.category === 'Phú quý')) {
    const goodPats = chart.patterns
      .filter((p) => p.category === 'Thượng cách' || p.category === 'Phú quý')
      .slice(0, 3)
      .map((p) => p.name);
    strengths.push(`Hội tụ các cách cục tốt: ${goodPats.join(', ')}.`);
  }
  const luPalace = chart.palaces.find((p) =>
    [...p.majorStars, ...p.luckyStars].some((s) => s.natalSiHua?.key === 'lu')
  );
  const khoaPalace = chart.palaces.find((p) =>
    [...p.majorStars, ...p.luckyStars].some((s) => s.natalSiHua?.key === 'ke')
  );
  if (luPalace) {
    strengths.push(
      `Hóa Lộc bản mệnh (${chart.natalSiHua.lu}) đóng tại cung ${luPalace.name}: dễ sinh cơ hội, sự thuận lợi và cảm hứng phát triển ở lĩnh vực này.`
    );
  }
  if (khoaPalace) {
    strengths.push(
      `Hóa Khoa bản mệnh (${chart.natalSiHua.ke}) đóng tại cung ${khoaPalace.name}: có uy tín, sự sáng suốt và năng lực hóa giải êm đẹp khi gặp vướng mắc.`
    );
  }
  if (strengths.length === 0) {
    strengths.push('Cấu trúc lá số cân bằng, không lệch cực đoan, dễ phát huy ổn định khi chọn đúng chuyên môn.');
  }

  const cautions: string[] = [];
  const jiPalace = chart.palaces.find((p) =>
    [...p.majorStars, ...p.luckyStars].some((s) => s.natalSiHua?.key === 'ji')
  );
  if (jiPalace) {
    cautions.push(
      `Hóa Kỵ bản mệnh (${chart.natalSiHua.ji}) đóng tại cung ${jiPalace.name}: đây là nơi bạn đặt nhiều tâm huyết nhưng cũng dễ cầu toàn, lo âu hoặc gặp nút thắt cần bình tĩnh xử lý.`
    );
  }
  const trietPalaces = chart.palaces
    .filter((p) => p.shaStars.some((s) => s.name === 'Triệt Không' || s.name === 'Triệt Lộ'))
    .map((p) => p.name);
  if (trietPalaces.length > 0) {
    cautions.push(
      `Triệt Không đóng tại cung ${trietPalaces.join(', ')}: giai đoạn trước 30 tuổi lĩnh vực này thường tiến chậm hơn kỳ vọng, đòi hỏi kiên trì tích lũy trước khi mở thông ở trung vận.`
    );
  }
  const kongKiepPalaces = chart.palaces
    .filter((p) => p.shaStars.some((s) => s.name === 'Địa Không' || s.name === 'Địa Kiếp'))
    .map((p) => p.name);
  if (kongKiepPalaces.length > 0) {
    cautions.push(
      `Địa Không / Địa Kiếp tác động tại cung ${kongKiepPalaces.join(', ')}: giàu ý tưởng đột phá nhưng cần quản trị rủi ro và tránh quyết định cảm tính.`
    );
  }

  // 4. Nhịp điệu Đại Vận (6 đại vận đầu: từ tuổi nhỏ đến ~65 tuổi)
  const daXianTimeline = chart.daXians.slice(0, 6).map((dx) => {
    const p = byBranch.get(dx.palaceBranch);
    const hasHighMajor = p ? p.majorStars.some((s) => s.brightnessLevel === 'high') : false;
    const shaCount = p
      ? p.shaStars.filter((s) =>
          ['Kình Dương', 'Đà La', 'Hỏa Tinh', 'Linh Tinh', 'Địa Không', 'Địa Kiếp'].includes(s.name)
        ).length
      : 0;
    const isNow = dx.index === chart.selectedDaXianIndex;

    let tag: 'Hiện tại' | 'Thuận lợi' | 'Cần vững tay' | 'Ổn định' = 'Ổn định';
    if (isNow) tag = 'Hiện tại';
    else if (hasHighMajor && shaCount <= 1) tag = 'Thuận lợi';
    else if (shaCount >= 2 || (p && p.majorStars.some((s) => s.natalSiHua?.key === 'ji'))) tag = 'Cần vững tay';

    const note = isNow
      ? `Đại vận đang đi qua (tuổi ${dx.startAge}–${dx.endAge}): trọng tâm xoay quanh cung ${dx.palaceName} (${p ? formatStarsBrief(p) : ''}).`
      : hasHighMajor && shaCount <= 1
      ? `Chính tinh sáng vượng tại cung ${dx.palaceName}, thuận lợi để bứt phá, mở rộng vị thế và gặt hái thành quả rõ nét.`
      : shaCount >= 2
      ? `Cung ${dx.palaceName} có nhiều sát tinh kích động — có thể tạo biến động hoặc cơ hội đột phá mạnh, nên giữ kỷ luật tài chính và phòng thủ rủi ro.`
      : `Giai đoạn củng cố nền tảng tại cung ${dx.palaceName}, phát triển đều theo chuyên môn đã tích lũy.`;

    return {
      ages: `${dx.startAge}–${dx.endAge} tuổi`,
      years: `${dx.startYear}–${dx.endYear}`,
      palaceName: dx.palaceName,
      ganZhi: dx.ganZhi,
      starsText: p ? formatStarsBrief(p) : '',
      tag,
      note,
    };
  });

  const activeDx = chart.daXians[chart.selectedDaXianIndex] ?? chart.daXians[0];
  const currentDaXianSummary = activeDx
    ? `Ở năm ${chart.selectedYear} (${chart.selectedYearAge} tuổi mụ), bạn đang ở Đại vận ${activeDx.startAge}–${activeDx.endAge} tuổi tại cung ${activeDx.palaceName} (${activeDx.ganZhi}).`
    : '';

  // 5. Định hướng hành động
  const careerDirections: string[] = [];
  const starSet = new Set(uniqueTriad);
  if (starSet.has('Thiên Cơ') || starSet.has('Cự Môn') || starSet.has('Thái Âm')) {
    careerDirections.push(
      'Công nghệ, thiết kế sản phẩm (UI/UX), phân tích dữ liệu, nghiên cứu hoặc tư vấn chuyên môn sâu.'
    );
  }
  if (starSet.has('Thái Dương') || starSet.has('Thiên Lương') || starSet.has('Văn Xương')) {
    careerDirections.push(
      'Giáo dục, đào tạo, pháp lý, kiểm định, quản trị dự án hoặc truyền thông – đối ngoại.'
    );
  }
  if (starSet.has('Tử Vi') || starSet.has('Thiên Phủ') || starSet.has('Vũ Khúc') || starSet.has('Thiên Tướng')) {
    careerDirections.push(
      'Quản trị vận hành, tài chính – kế toán, phát triển kinh doanh hoặc điều phối tổ chức.'
    );
  }
  if (starSet.has('Thất Sát') || starSet.has('Phá Quân') || starSet.has('Tham Lang')) {
    careerDirections.push(
      'Khởi nghiệp đổi mới, phát triển thị trường mới, kinh doanh thương mại hoặc kỹ thuật thực chiến.'
    );
  }
  if (careerDirections.length < 3) {
    careerDirections.push(
      'Xây dựng chuyên môn mũi nhọn trong tổ chức uy tín trước, sau đó mở rộng sang vai trò quản lý hoặc cố vấn độc lập.'
    );
  }

  const dienStrong = dien.majorStars.some((s) => s.brightnessLevel === 'high');
  const financeStrategy = dienStrong
    ? `Cung Điền Trạch (${formatStarsBrief(dien)}) có nền tảng tích sản tốt, trong khi cung Tài Bạch (${formatStarsBrief(
        tai
      )}) và Huynh Đệ (${formatStarsBrief(
        huynh
      )}) quyết định dòng tiền. Nên ưu tiên chuyển dòng tiền dư sang tích sản bền vững dài hạn (quỹ an toàn, bất động sản/tài sản thực) thay vì để tiền mặt nhàn rỗi hoặc lướt sóng ngắn hạn.`
    : `Tập trung nuôi dòng thu chính bền vững từ năng lực chuyên môn tại cung Tài Bạch (${formatStarsBrief(
        tai
      )}), tách riêng quỹ dự phòng khẩn cấp và đa dạng hóa tài sản an toàn theo từng giai đoạn Đại vận.`;

  const mindsetActions: string[] = [
    jiPalace
      ? `Tại cung ${jiPalace.name} có ${chart.natalSiHua.ji} Hóa Kỵ: đặt giới hạn rõ ràng cho sự cầu toàn, chia việc lớn thành các mốc nhỏ hoàn thành dứt điểm thay vì ôm ấp lo âu.`
      : 'Giữ kỷ luật hành động đều đặn và đánh giá lại mục tiêu theo từng quý.',
    kongKiepPalaces.length > 0
      ? `Với năng lượng Không/Kiếp tại cung ${kongKiepPalaces.join(', ')}: ghi chép mọi ý tưởng ra giấy, chọn tối đa 1–2 mục tiêu ưu tiên nhất để làm tới nơi tới chốn và không đầu tư mạo hiểm theo cảm hứng.`
      : 'Chủ động ghi chép kế hoạch và kiểm tra dữ kiện thực tế trước mỗi quyết định lớn.',
    'Bảo vệ nền tảng sức khỏe bằng giấc ngủ đều trước nửa đêm, vận động thể chất định kỳ và dành thời gian tách khỏi màn hình để tái tạo sự sáng suốt.',
  ];

  return {
    amDuongThuanLy,
    nayin,
    juMenhRelation,
    shenCungSummary: {
      palaceName: shen.name,
      ganZhi: shen.ganZhi,
      detail: getShenRoleDetail(shen.name),
    },
    thaiTueTriad: {
      groupName: tt.groupName,
      mingShenName: natalMingThaiTue,
      detail: tt.detail,
    },
    mainArchetype,
    axes: {
      menhTaiQuanDi,
      phucPhuDi,
      otherHighlights,
    },
    strengths,
    cautions,
    nhiHopNote,
    giapMenhNote,
    currentDaXianSummary,
    daXianTimeline,
    careerDirections,
    financeStrategy,
    mindsetActions,
  };
}
