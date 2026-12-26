import { generateChart } from './raw/algorithm';
import { generateTrueSolarChart } from './raw/chart-entry';
import { calculateTrueSolarTime, resolveZiweiDayOffset } from './raw/true-solar-time';
import { detectPatterns } from './raw/patterns';
import { lunarToSolar } from './raw/lunar-solar';
import {
  buildAllSelfSihua,
  getDaXianSiHua,
  getLiuNianSiHua,
  getSiHuaByStem,
  getYearBranchIndex,
  getYearStemIndex,
} from './raw/sihua';
import { boshiShenName, jiangQianShenName, suiQianShenName } from './raw/shier-shen';
import { STEMS, BRANCHES } from './raw/constants';
import type { BirthInfo, Palace, SiHua, ZiweiChart } from './raw/types';
import {
  BRANCHES_VI,
  PALACE_ORDER_VI,
  STEMS_VI,
  getBranchElement,
  translateBrightness,
  translateGanZhi,
  translatePalace,
  translateShen,
  translateSiHua,
  translateStar,
  translateWuxingJu,
  translateYinYangGender,
} from '../data/vi-dict';
import { translatePatternName, type ViPatternMeta } from '../data/patterns-vi';

export type CalendarMode = 'solar' | 'lunar';

export interface ChartFormInput {
  name: string;
  gender: 'male' | 'female';
  calendarMode: CalendarMode;
  year: number;
  month: number;
  day: number;
  isLeapMonth: boolean;
  useClockTime: boolean;
  clockHour: number;
  clockMinute: number;
  hourBranch: number; // 0..11 when useClockTime is false
  useTrueSolarTime: boolean;
  cityName: string;
  longitude: number;
  utcOffset: number;
  lateZishiNextDay: boolean;
}

export interface ViStar {
  id: string;
  zhName: string;
  name: string;
  type: 'major' | 'minor' | 'lucky' | 'sha';
  brightnessFull: string | null;
  brightnessShort: string | null;
  brightnessLevel: 'high' | 'mid' | 'low' | null;
  natalSiHua: { full: string; short: string; key: 'lu' | 'quan' | 'ke' | 'ji' } | null;
  daxianSiHua: { full: string; short: string; key: 'lu' | 'quan' | 'ke' | 'ji' } | null;
  liunianSiHua: { full: string; short: string; key: 'lu' | 'quan' | 'ke' | 'ji' } | null;
  selfSiHua: { full: string; short: string; key: 'lu' | 'quan' | 'ke' | 'ji' } | null;
}

export interface ViPalace {
  branch: number;
  branchName: string;
  branchElement: string;
  stem: number;
  stemName: string;
  ganZhi: string;
  name: string;
  daxianPalaceName: string | null;
  liunianPalaceName: string | null;
  isMingGong: boolean;
  isShenGong: boolean;
  isCurrentDaXian: boolean;
  isSelectedDaXian: boolean;
  isSelectedLiuNian: boolean;
  isEmpty: boolean;
  oppositeBranch: number;
  triadBranches: [number, number];
  borrowedFromName: string | null;
  borrowedStars: string[];
  daXianAge: [number, number] | null;
  majorStars: ViStar[];
  luckyStars: ViStar[];
  shaStars: ViStar[];
  minorStars: ViStar[];
  selfSihuaList: Array<{ starName: string; full: string; short: string; key: 'lu' | 'quan' | 'ke' | 'ji' }>;
  shen: {
    boshi: string;
    suiqian: string;
    jiangqian: string;
  };
}

export interface ViDaXian {
  index: number;
  startAge: number;
  endAge: number;
  startYear: number;
  endYear: number;
  palaceBranch: number;
  palaceName: string;
  stemName: string;
  ganZhi: string;
  siHua: {
    lu: string;
    quan: string;
    ke: string;
    ji: string;
  } | null;
}

export interface ViPattern {
  id: string;
  name: string;
  category: ViPatternMeta['category'];
  level: string;
  summary: string;
  advice: string;
  stars: string[];
  palaces: string[];
}

export interface ViSiHuaSet {
  label: string;
  stemName: string;
  lu: string;
  quan: string;
  ke: string;
  ji: string;
}

export interface ViChart {
  raw: ZiweiChart;
  name: string;
  gender: 'male' | 'female';
  genderLabel: string;
  yinYangGender: string;
  solarDateText: string;
  lunarDateText: string;
  trueSolarNote: string | null;
  cityName: string;
  hourBranchIndex: number;
  hourBranchName: string;
  fourPillars: [string, string, string, string] | null;
  wuxingJuName: string;
  mingZhu: string;
  shenZhu: string;
  mingGongBranch: number;
  shenGongBranch: number;
  currentAge: number;
  birthYear: number;
  selectedDaXianIndex: number;
  selectedYear: number;
  selectedYearGanZhi: string;
  selectedYearAge: number;
  palaces: ViPalace[];
  daXians: ViDaXian[];
  patterns: ViPattern[];
  natalSiHua: ViSiHuaSet;
  daxianSiHua: ViSiHuaSet | null;
  liunianSiHua: ViSiHuaSet;
}

function getRotatedPalaceName(anchorBranch: number, targetBranch: number): string {
  // Traditional order goes counter-clockwise from Mệnh: Mệnh (0), Huynh Đệ (-1), Phu Thê (-2)...
  const offset = (((anchorBranch - targetBranch) % 12) + 12) % 12;
  return PALACE_ORDER_VI[offset] ?? '';
}

function buildSiHuaLookup(siHua: Record<SiHua, string> | null): Record<string, SiHua> {
  const map: Record<string, SiHua> = {};
  if (!siHua) return map;
  (['禄', '权', '科', '忌'] as SiHua[]).forEach((key) => {
    const star = siHua[key];
    if (star) map[star] = key;
  });
  return map;
}

function makeSiHuaSet(label: string, stemIndex: number, map: Record<SiHua, string>): ViSiHuaSet {
  return {
    label,
    stemName: STEMS_VI[stemIndex] ?? '',
    lu: translateStar(map['禄']),
    quan: translateStar(map['权']),
    ke: translateStar(map['科']),
    ji: translateStar(map['忌']),
  };
}

export function buildVietnameseChart(
  input: ChartFormInput,
  options?: { selectedYear?: number; selectedDaXianIndex?: number }
): ViChart {
  // 1. Resolve Gregorian date if user entered Lunar date
  let solarYear = input.year;
  let solarMonth = input.month;
  let solarDay = input.day;

  if (input.calendarMode === 'lunar') {
    const converted = lunarToSolar(input.year, input.month, input.day, input.isLeapMonth);
    if (!converted) {
      throw new Error(
        `Ngày Âm lịch ${input.day}/${input.month}${input.isLeapMonth ? ' (nhuận)' : ''}/${input.year} không hợp lệ.`
      );
    }
    solarYear = converted.year;
    solarMonth = converted.month;
    solarDay = converted.day;
  }

  let rawChart: ZiweiChart;
  let trueSolarNote: string | null = null;
  let hourBranchIndex = input.hourBranch;

  if (input.useClockTime) {
    if (input.useTrueSolarTime) {
      const utcOffsetMinutes = Math.round(input.utcOffset * 60);
      const lateZishi = input.lateZishiNextDay ? 'next-day' : 'current-day';
      const solarRes = calculateTrueSolarTime({
        year: solarYear,
        month: solarMonth,
        day: solarDay,
        clockHour: input.clockHour,
        clockMinute: input.clockMinute,
        longitude: input.longitude,
        utcOffsetMinutes,
      });
      const dayOffset = resolveZiweiDayOffset(solarRes, lateZishi);

      rawChart = generateTrueSolarChart(
        {
          year: solarYear,
          month: solarMonth,
          day: solarDay,
          hour: solarRes.branch,
          gender: input.gender,
          name: input.name || 'Lá số Tử Vi',
          city: input.cityName,
          longitude: input.longitude,
        },
        {
          year: solarYear,
          month: solarMonth,
          day: solarDay,
          clockHour: input.clockHour,
          clockMinute: input.clockMinute,
          utcOffsetMinutes,
        },
        {
          lateZishi,
          utcOffsetMinutes,
        }
      );

      hourBranchIndex = solarRes.branch;
      const hh = String(solarRes.hour).padStart(2, '0');
      const mm = String(solarRes.minute).padStart(2, '0');
      const offsetRounded = Math.round(solarRes.totalCorrectionMinutes);
      const offsetSign = offsetRounded >= 0 ? '+' : '';
      trueSolarNote = `Giờ Thái Dương thực: ${hh}:${mm} (${offsetSign}${offsetRounded} phút tại ${input.cityName})`;
      if (dayOffset !== 0) {
        trueSolarNote += ' · Đã chuyển ngày theo quy tắc giờ Tý muộn';
      }
    } else {
      // Standard clock hour without longitude correction
      const hh = input.clockHour;
      let effectiveYear = solarYear;
      let effectiveMonth = solarMonth;
      let effectiveDay = solarDay;
      if (hh === 23) {
        hourBranchIndex = 0;
        if (input.lateZishiNextDay) {
          const dt = new Date(Date.UTC(solarYear, solarMonth - 1, solarDay + 1));
          effectiveYear = dt.getUTCFullYear();
          effectiveMonth = dt.getUTCMonth() + 1;
          effectiveDay = dt.getUTCDate();
          trueSolarNote = 'Giờ Tý muộn (23:00–23:59): đã tính sang ngày hôm sau';
        }
      } else {
        hourBranchIndex = Math.floor((hh + 1) / 2) % 12;
      }

      const birthInfo: BirthInfo = {
        year: effectiveYear,
        month: effectiveMonth,
        day: effectiveDay,
        hour: hourBranchIndex,
        gender: input.gender,
        name: input.name || 'Lá số Tử Vi',
        city: input.cityName,
      };
      rawChart = generateChart(birthInfo);
    }
  } else {
    // Direct Earthly Branch hour selection (0..11)
    hourBranchIndex = ((input.hourBranch % 12) + 12) % 12;
    const birthInfo: BirthInfo = {
      year: solarYear,
      month: solarMonth,
      day: solarDay,
      hour: hourBranchIndex,
      gender: input.gender,
      name: input.name || 'Lá số Tử Vi',
      city: input.cityName,
    };
    rawChart = generateChart(birthInfo);
  }

  return decorateChart(rawChart, input, trueSolarNote, options);
}

export function decorateChart(
  raw: ZiweiChart,
  input: Pick<ChartFormInput, 'name' | 'cityName' | 'gender'>,
  trueSolarNote: string | null,
  options?: { selectedYear?: number; selectedDaXianIndex?: number }
): ViChart {
  const birthYear = raw.lunarInfo.lunarYear;
  const nowYear = new Date().getFullYear();
  const selectedYear = options?.selectedYear ?? nowYear;
  const selectedYearAge = Math.max(1, selectedYear - birthYear + 1);

  // Find active DaXian for selectedYear unless explicitly overridden
  let selectedDaXianIndex = options?.selectedDaXianIndex;
  if (selectedDaXianIndex === undefined || selectedDaXianIndex < 0 || selectedDaXianIndex >= raw.daXians.length) {
    const matched = raw.daXians.findIndex(
      (d) => selectedYearAge >= d.startAge && selectedYearAge <= d.endAge
    );
    selectedDaXianIndex = matched >= 0 ? matched : Math.max(0, raw.currentDaXianIndex);
  }

  const activeDaXian = raw.daXians[selectedDaXianIndex] ?? raw.daXians[0];
  const daxianSiHuaRaw = activeDaXian ? getDaXianSiHua(raw, selectedDaXianIndex) : null;
  const liunianSiHuaRaw = getLiuNianSiHua(selectedYear);
  const allSelfSihua = buildAllSelfSihua(raw);

  const daxianMap = buildSiHuaLookup(daxianSiHuaRaw ? daxianSiHuaRaw.transforms : null);
  const liunianMap = buildSiHuaLookup(liunianSiHuaRaw.transforms);

  // Natal SiHua table by year stem
  const natalStemIndex = raw.lunarInfo.yearStem;
  const natalSiHuaFromStem = getSiHuaByStem(natalStemIndex);
  const natalSiHua = makeSiHuaSet('Tứ Hóa Bản Mệnh', natalStemIndex, natalSiHuaFromStem);

  const daxianSiHua = daxianSiHuaRaw
    ? makeSiHuaSet(
        `Tứ Hóa Đại Hạn (${activeDaXian.startAge}–${activeDaXian.endAge} tuổi)`,
        daxianSiHuaRaw.stemIndex,
        daxianSiHuaRaw.transforms
      )
    : null;

  const liunianStemIndex = getYearStemIndex(selectedYear);
  const liunianBranchIndex = getYearBranchIndex(selectedYear);
  const liunianSiHua = makeSiHuaSet(
    `Tứ Hóa Lưu Niên ${selectedYear}`,
    liunianStemIndex,
    liunianSiHuaRaw.transforms
  );

  // Build 12 ViPalace objects ordered by Earthly Branch 0..11
  const palaces: ViPalace[] = raw.palaces.map((p: Palace) => {
    const selfList = allSelfSihua[p.branch] ?? [];
    const selfByStar: Record<string, SiHua> = {};
    selfList.forEach((item) => {
      selfByStar[item.starName] = item.siHua;
    });

    const majorStars: ViStar[] = [];
    const luckyStars: ViStar[] = [];
    const shaStars: ViStar[] = [];
    const minorStars: ViStar[] = [];

    p.stars.forEach((s, idx) => {
      const b = translateBrightness(s.brightnessRaw);
      const natal = translateSiHua(s.siHua);
      const dx = translateSiHua(daxianMap[s.name]);
      const ln = translateSiHua(liunianMap[s.name]);
      const self = translateSiHua(selfByStar[s.name]);

      const viStar: ViStar = {
        id: `${p.branch}-${s.name}-${idx}`,
        zhName: s.name,
        name: translateStar(s.name),
        type: s.type,
        brightnessFull: b?.full ?? null,
        brightnessShort: b?.short ?? null,
        brightnessLevel: b?.level ?? null,
        natalSiHua: natal,
        daxianSiHua: dx,
        liunianSiHua: ln,
        selfSiHua: self,
      };

      if (s.type === 'major') majorStars.push(viStar);
      else if (s.type === 'lucky') luckyStars.push(viStar);
      else if (s.type === 'sha') shaStars.push(viStar);
      else minorStars.push(viStar);
    });

    const oppositeBranch = (p.branch + 6) % 12;
    const triadBranches: [number, number] = [(p.branch + 4) % 12, (p.branch + 8) % 12];

    const boshi = translateShen(boshiShenName(raw.lunarInfo.yearStem, raw.birthInfo.gender, p.branch));
    const suiqian = translateShen(suiQianShenName(liunianBranchIndex, p.branch));
    const jiangqian = translateShen(jiangQianShenName(liunianBranchIndex, p.branch));

    return {
      branch: p.branch,
      branchName: BRANCHES_VI[p.branch] ?? BRANCHES[p.branch],
      branchElement: getBranchElement(p.branch),
      stem: p.stem,
      stemName: STEMS_VI[p.stem] ?? STEMS[p.stem],
      ganZhi: `${STEMS_VI[p.stem] ?? ''} ${BRANCHES_VI[p.branch] ?? ''}`,
      name: translatePalace(p.name),
      daxianPalaceName: activeDaXian
        ? getRotatedPalaceName(activeDaXian.palaceBranch, p.branch)
        : null,
      liunianPalaceName: getRotatedPalaceName(liunianBranchIndex, p.branch),
      isMingGong: Boolean(p.isMingGong),
      isShenGong: Boolean(p.isShenGong),
      isCurrentDaXian: Boolean(p.isCurrentDaXian),
      isSelectedDaXian: activeDaXian ? activeDaXian.palaceBranch === p.branch : false,
      isSelectedLiuNian: liunianBranchIndex === p.branch,
      isEmpty: majorStars.length === 0,
      oppositeBranch,
      triadBranches,
      borrowedFromName: p.borrowedFromName ? translatePalace(p.borrowedFromName) : null,
      borrowedStars: (p.borrowedStars ?? []).map(translateStar),
      daXianAge: p.daXianAge ?? null,
      majorStars,
      luckyStars,
      shaStars,
      minorStars,
      selfSihuaList: selfList
        .map((item) => {
          const sh = translateSiHua(item.siHua);
          if (!sh) return null;
          return {
            starName: translateStar(item.starName),
            ...sh,
          };
        })
        .filter((x): x is NonNullable<typeof x> => x !== null),
      shen: {
        boshi,
        suiqian,
        jiangqian,
      },
    };
  });

  // DaXians
  const daXians: ViDaXian[] = raw.daXians.map((d, idx) => {
    const startYear = birthYear + d.startAge - 1;
    const endYear = birthYear + d.endAge - 1;
    const stemName = d.stemIndex !== undefined ? STEMS_VI[d.stemIndex] : '';
    const branchName = BRANCHES_VI[d.palaceBranch] ?? '';
    return {
      index: idx,
      startAge: d.startAge,
      endAge: d.endAge,
      startYear,
      endYear,
      palaceBranch: d.palaceBranch,
      palaceName: translatePalace(d.palaceName),
      stemName,
      ganZhi: `${stemName} ${branchName}`.trim(),
      siHua: d.siHua
        ? {
            lu: translateStar(d.siHua.lu),
            quan: translateStar(d.siHua.quan),
            ke: translateStar(d.siHua.ke),
            ji: translateStar(d.siHua.ji),
          }
        : null,
    };
  });

  // Patterns (deduplicated by translated name)
  const rawPatterns = detectPatterns(raw);
  const seenPatternNames = new Set<string>();
  const patterns: ViPattern[] = [];

  for (const pat of rawPatterns) {
    const meta = translatePatternName(pat.name);
    if (seenPatternNames.has(meta.name)) continue;
    seenPatternNames.add(meta.name);
    patterns.push({
      id: `${pat.name}-${patterns.length}`,
      name: meta.name,
      category: meta.category,
      level: pat.level,
      summary: meta.summary,
      advice: meta.advice,
      stars: [],
      palaces: (pat.palaces ?? []).map(translatePalace),
    });
  }

  // Sort patterns: Thượng cách → Phú quý → Động cách → Cần lưu ý
  const categoryRank: Record<ViPatternMeta['category'], number> = {
    'Thượng cách': 0,
    'Phú quý': 1,
    'Động cách': 2,
    'Cần lưu ý': 3,
  };
  patterns.sort((a, b) => categoryRank[a.category] - categoryRank[b.category]);

  const fourPillars = raw.lunarInfo.fourPillars
    ? ([
        translateGanZhi(raw.lunarInfo.fourPillars[0]),
        translateGanZhi(raw.lunarInfo.fourPillars[1]),
        translateGanZhi(raw.lunarInfo.fourPillars[2]),
        translateGanZhi(raw.lunarInfo.fourPillars[3]),
      ] as [string, string, string, string])
    : null;

  const pad = (n: number) => String(n).padStart(2, '0');
  const solarDateText = `${pad(raw.birthInfo.day)}/${pad(raw.birthInfo.month)}/${raw.birthInfo.year}`;
  const lunarMonthAbs = Math.abs(raw.lunarInfo.lunarMonth);
  const lunarYearGz = `${STEMS_VI[raw.lunarInfo.yearStem]} ${BRANCHES_VI[raw.lunarInfo.yearBranch]}`;
  const lunarDateText = `${pad(raw.lunarInfo.lunarDay)}/${pad(lunarMonthAbs)}${
    raw.lunarInfo.isLeapMonth ? ' (nhuận)' : ''
  }/${raw.lunarInfo.lunarYear} (${lunarYearGz})`;

  return {
    raw,
    name: input.name.trim() || 'Đương số',
    gender: raw.birthInfo.gender,
    genderLabel: raw.birthInfo.gender === 'male' ? 'Nam' : 'Nữ',
    yinYangGender: translateYinYangGender(raw.yinYangGender),
    solarDateText,
    lunarDateText,
    trueSolarNote,
    cityName: input.cityName,
    hourBranchIndex: raw.birthInfo.hour,
    hourBranchName: `Giờ ${BRANCHES_VI[raw.birthInfo.hour] ?? ''}`,
    fourPillars,
    wuxingJuName: translateWuxingJu(raw.wuxingJuName),
    mingZhu: translateStar(raw.mingZhu ?? ''),
    shenZhu: translateStar(raw.shenZhu ?? ''),
    mingGongBranch: raw.mingGongBranch,
    shenGongBranch: raw.shenGongBranch,
    currentAge: raw.currentAge,
    birthYear,
    selectedDaXianIndex,
    selectedYear,
    selectedYearGanZhi: `${STEMS_VI[liunianStemIndex]} ${BRANCHES_VI[liunianBranchIndex]}`,
    selectedYearAge,
    palaces,
    daXians,
    patterns,
    natalSiHua,
    daxianSiHua,
    liunianSiHua,
  };
}
