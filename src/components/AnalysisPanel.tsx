import React, { useMemo, useState } from 'react';
import {
  Award,
  BookOpen,
  Compass,
  ExternalLink,
  FileText,
  HelpCircle,
  Info,
  Sparkles,
} from 'lucide-react';
import type { ViChart, ViPalace, ViSiHuaSet } from '../engine/ziwei-vi';
import { generateChartReport } from '../engine/chart-report';
import {
  MAJOR_STAR_KNOWLEDGE,
  PALACE_KNOWLEDGE,
  SIHUA_KNOWLEDGE,
} from '../data/tianji-knowledge';
import { lookupAnyStarGlossary } from '../data/star-glossary';
import type { InspectTarget } from './TermExplainDrawer';

interface AnalysisPanelProps {
  chart: ViChart;
  selectedBranch: number;
  onSelectBranch: (branch: number) => void;
  onInspect: (target: InspectTarget) => void;
}

type TabKey = 'palace' | 'report' | 'patterns' | 'overview';

function categoryBadge(cat: string) {
  switch (cat) {
    case 'Thượng cách':
      return 'bg-vermilion text-white';
    case 'Phú quý':
      return 'bg-jade text-white';
    case 'Động cách':
      return 'bg-cerulean text-white';
    default:
      return 'bg-ochre text-white';
  }
}

function daxianTagStyle(tag: 'Hiện tại' | 'Thuận lợi' | 'Cần vững tay' | 'Ổn định') {
  switch (tag) {
    case 'Hiện tại':
      return 'bg-vermilion text-white';
    case 'Thuận lợi':
      return 'bg-jade-soft text-jade border border-jade/25';
    case 'Cần vững tay':
      return 'bg-ochre-soft text-ochre border border-ochre/25';
    default:
      return 'bg-paper text-ink-muted border border-line';
  }
}

const SiHuaTableCard: React.FC<{
  set: ViSiHuaSet;
  onInspect: (target: InspectTarget) => void;
}> = ({ set, onInspect }) => (
  <div className="border border-line rounded-sm bg-paper/45 p-3">
    <div className="flex items-center justify-between mb-2">
      <span className="text-xs font-semibold text-ink">{set.label}</span>
      <span className="text-[11px] font-medium text-ink-muted">Can {set.stemName}</span>
    </div>
    <div className="grid grid-cols-2 gap-1.5 text-xs">
      <button
        type="button"
        onClick={() => onInspect({ kind: 'sihua', key: 'lu' })}
        className="flex items-center justify-between px-2 py-1 bg-jade-soft hover:bg-jade/15 border border-jade/20 rounded-[2px] text-left transition-colors"
      >
        <span className="text-jade font-semibold">Hóa Lộc</span>
        <span className="text-ink font-medium">{set.lu}</span>
      </button>
      <button
        type="button"
        onClick={() => onInspect({ kind: 'sihua', key: 'quan' })}
        className="flex items-center justify-between px-2 py-1 bg-vermilion-soft hover:bg-vermilion/15 border border-vermilion/20 rounded-[2px] text-left transition-colors"
      >
        <span className="text-vermilion font-semibold">Hóa Quyền</span>
        <span className="text-ink font-medium">{set.quan}</span>
      </button>
      <button
        type="button"
        onClick={() => onInspect({ kind: 'sihua', key: 'ke' })}
        className="flex items-center justify-between px-2 py-1 bg-cerulean-soft hover:bg-cerulean/15 border border-cerulean/20 rounded-[2px] text-left transition-colors"
      >
        <span className="text-cerulean font-semibold">Hóa Khoa</span>
        <span className="text-ink font-medium">{set.ke}</span>
      </button>
      <button
        type="button"
        onClick={() => onInspect({ kind: 'sihua', key: 'ji' })}
        className="flex items-center justify-between px-2 py-1 bg-ochre-soft hover:bg-ochre/15 border border-ochre/20 rounded-[2px] text-left transition-colors"
      >
        <span className="text-ochre font-semibold">Hóa Kỵ</span>
        <span className="text-ink font-medium">{set.ji}</span>
      </button>
    </div>
  </div>
);

export const AnalysisPanel: React.FC<AnalysisPanelProps> = ({
  chart,
  selectedBranch,
  onSelectBranch,
  onInspect,
}) => {
  const [activeTab, setActiveTab] = useState<TabKey>('palace');

  const report = useMemo(() => generateChartReport(chart), [chart]);

  const palaceByBranch = new Map<number, ViPalace>();
  chart.palaces.forEach((p) => palaceByBranch.set(p.branch, p));

  const palace = palaceByBranch.get(selectedBranch) ?? chart.palaces[0];
  const oppPalace = palaceByBranch.get(palace.oppositeBranch);
  const triPalaceA = palaceByBranch.get(palace.triadBranches[0]);
  const triPalaceB = palaceByBranch.get(palace.triadBranches[1]);
  const palaceInfo = PALACE_KNOWLEDGE[palace.name];

  const starsToExplain =
    palace.majorStars.length > 0
      ? palace.majorStars.map((s) => ({
          starObj: s,
          name: s.name,
          brightnessFull: s.brightnessFull,
          brightnessLevel: s.brightnessLevel,
          natalSiHua: s.natalSiHua,
          daxianSiHua: s.daxianSiHua,
          liunianSiHua: s.liunianSiHua,
          selfSiHua: s.selfSiHua,
          isBorrowed: false,
        }))
      : (oppPalace?.majorStars ?? []).map((s) => ({
          starObj: s,
          name: s.name,
          brightnessFull: s.brightnessFull,
          brightnessLevel: s.brightnessLevel,
          natalSiHua: s.natalSiHua,
          daxianSiHua: s.daxianSiHua,
          liunianSiHua: s.liunianSiHua,
          selfSiHua: null,
          isBorrowed: true,
        }));

  const auxStarsInPalace = [...palace.luckyStars, ...palace.shaStars, ...palace.minorStars];

  return (
    <aside className="bg-surface border border-line rounded-sm flex flex-col overflow-hidden">
      {/* 4 Tabs */}
      <div className="grid grid-cols-4 border-b border-line bg-paper/70 text-[11.5px] font-semibold">
        <button
          type="button"
          onClick={() => setActiveTab('palace')}
          className={`py-2.5 px-1.5 flex items-center justify-center gap-1 border-b-2 transition-colors ${
            activeTab === 'palace'
              ? 'border-vermilion text-ink bg-surface'
              : 'border-transparent text-ink-muted hover:text-ink'
          }`}
        >
          <Compass className="w-3.5 h-3.5 shrink-0" />
          <span className="truncate">Cung chọn</span>
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('report')}
          className={`py-2.5 px-1.5 flex items-center justify-center gap-1 border-b-2 transition-colors ${
            activeTab === 'report'
              ? 'border-vermilion text-ink bg-surface'
              : 'border-transparent text-ink-muted hover:text-ink'
          }`}
        >
          <FileText className="w-3.5 h-3.5 shrink-0" />
          <span className="truncate">Luận 5 phần</span>
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('patterns')}
          className={`py-2.5 px-1.5 flex items-center justify-center gap-1 border-b-2 transition-colors ${
            activeTab === 'patterns'
              ? 'border-vermilion text-ink bg-surface'
              : 'border-transparent text-ink-muted hover:text-ink'
          }`}
        >
          <Award className="w-3.5 h-3.5 shrink-0" />
          <span className="truncate">Cách ({chart.patterns.length})</span>
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('overview')}
          className={`py-2.5 px-1.5 flex items-center justify-center gap-1 border-b-2 transition-colors ${
            activeTab === 'overview'
              ? 'border-vermilion text-ink bg-surface'
              : 'border-transparent text-ink-muted hover:text-ink'
          }`}
        >
          <BookOpen className="w-3.5 h-3.5 shrink-0" />
          <span className="truncate">Tổng quan</span>
        </button>
      </div>

      {/* Tab Body */}
      <div className="p-4 sm:p-5 space-y-5 overflow-y-auto max-h-[820px]">
        {activeTab === 'palace' && (
          <>
            {/* Palace Header */}
            <div className="pb-4 border-b border-line">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <h3 className="font-serif text-xl font-bold text-ink">Cung {palace.name}</h3>
                  {palace.isMingGong && (
                    <span className="px-1.5 py-0.5 text-[10px] font-bold bg-vermilion text-white rounded-[2px]">
                      Mệnh
                    </span>
                  )}
                  {palace.isShenGong && (
                    <span className="px-1.5 py-0.5 text-[10px] font-bold bg-ink text-white rounded-[2px]">
                      Thân
                    </span>
                  )}
                </div>
                <span className="text-xs font-medium text-ink-muted">
                  {palace.ganZhi} · Hành {palace.branchElement}
                </span>
              </div>

              {palaceInfo && (
                <p className="mt-2 text-[13px] text-ink-muted leading-relaxed">
                  {palaceInfo.description}
                </p>
              )}

              {/* Tam Phương Tứ Chính interactive jump links */}
              <div className="mt-3 pt-3 border-t border-line/70 space-y-1.5">
                <div className="flex items-center justify-between text-[11px] font-semibold text-ink-muted">
                  <span>Tam Phương Tứ Chính (bấm để chuyển nhanh):</span>
                  <button
                    type="button"
                    onClick={() =>
                      onInspect({
                        kind: 'concept',
                        conceptId: 'tam-phuong-tu-chinh',
                      })
                    }
                    className="text-cerulean hover:underline inline-flex items-center gap-0.5 font-medium"
                  >
                    Hiểu khái niệm
                    <HelpCircle className="w-3 h-3" />
                  </button>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {oppPalace && (
                    <button
                      type="button"
                      onClick={() => onSelectBranch(oppPalace.branch)}
                      className="px-2 py-1 text-[11px] font-medium bg-vermilion-soft text-vermilion border border-vermilion/25 rounded-[2px] hover:bg-vermilion hover:text-white transition-colors"
                    >
                      Đối cung: {oppPalace.name} ({oppPalace.branchName})
                    </button>
                  )}
                  {triPalaceA && (
                    <button
                      type="button"
                      onClick={() => onSelectBranch(triPalaceA.branch)}
                      className="px-2 py-1 text-[11px] font-medium bg-cerulean-soft text-cerulean border border-cerulean/25 rounded-[2px] hover:bg-cerulean hover:text-white transition-colors"
                    >
                      Tam hợp: {triPalaceA.name} ({triPalaceA.branchName})
                    </button>
                  )}
                  {triPalaceB && (
                    <button
                      type="button"
                      onClick={() => onSelectBranch(triPalaceB.branch)}
                      className="px-2 py-1 text-[11px] font-medium bg-cerulean-soft text-cerulean border border-cerulean/25 rounded-[2px] hover:bg-cerulean hover:text-white transition-colors"
                    >
                      Tam hợp: {triPalaceB.name} ({triPalaceB.branchName})
                    </button>
                  )}
                </div>
              </div>
            </div>

            {palace.isEmpty && (
              <div className="p-3 bg-ochre-soft/80 border border-ochre/25 rounded-sm text-xs text-ink leading-relaxed">
                <strong className="text-ochre">Cung Vô Chính Diệu (không có chính tinh):</strong>{' '}
                Theo nguyên tắc Tử Vi, cung này mượn chính tinh từ đối cung{' '}
                <strong>{oppPalace?.name}</strong> (
                {palace.borrowedStars.length > 0 ? palace.borrowedStars.join(', ') : 'không có'}) để
                luận nền tảng — mang tính linh hoạt và chịu ảnh hưởng rõ của môi trường bên ngoài.
              </div>
            )}

            {palace.selfSihuaList.length > 0 && (
              <div className="p-3 bg-paper border border-line rounded-sm text-xs space-y-1">
                <div className="flex items-center justify-between font-semibold text-ink">
                  <span>Tự Hóa tại cung (Can {palace.stemName}):</span>
                  <button
                    type="button"
                    onClick={() => onInspect({ kind: 'concept', conceptId: 'tu-hoa-xuat' })}
                    className="text-[11px] text-cerulean hover:underline font-medium"
                  >
                    Tự hóa là gì?
                  </button>
                </div>
                <ul className="space-y-1 text-ink-muted">
                  {palace.selfSihuaList.map((item, idx) => (
                    <li key={idx}>
                      • <strong className="text-ink">{item.starName}</strong> tự hóa{' '}
                      <strong className="text-vermilion">{item.full}</strong> —{' '}
                      {SIHUA_KNOWLEDGE[item.key].meaning}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Major stars */}
            <div className="space-y-4">
              <h4 className="text-xs font-bold text-ink flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-vermilion" />
                {palace.isEmpty ? 'Luận giải sao mượn từ đối cung' : 'Luận giải chính tinh tọa thủ'}
              </h4>

              {starsToExplain.map((st) => {
                const kb = MAJOR_STAR_KNOWLEDGE[st.name];
                if (!kb) return null;
                return (
                  <article
                    key={st.name}
                    className="p-3.5 bg-paper/55 border border-line rounded-sm space-y-2.5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <h5 className="font-serif text-base font-bold text-ink">{kb.name}</h5>
                        {st.brightnessFull && (
                          <button
                            type="button"
                            onClick={() =>
                              onInspect({
                                kind: 'concept',
                                conceptId: 'do-sang-sao',
                                liveValue: `${kb.name} (${st.brightnessFull}) tại Cung ${palace.name}`,
                              })
                            }
                            className="px-1.5 py-0.5 text-[10.5px] font-semibold bg-surface hover:bg-paper border border-line text-ink rounded-[2px]"
                            title="Bấm xem giải thích độ sáng sao"
                          >
                            {st.brightnessFull}
                          </button>
                        )}
                        {st.isBorrowed && (
                          <span className="px-1.5 py-0.5 text-[10px] font-medium bg-ochre-soft text-ochre rounded-[2px]">
                            Sao mượn
                          </span>
                        )}
                      </div>
                      <span className="text-[11px] text-ink-muted">{kb.element}</span>
                    </div>

                    <div className="text-[11.5px] font-medium text-ink-muted">{kb.nature}</div>

                    {(st.natalSiHua || st.daxianSiHua || st.liunianSiHua) && (
                      <div className="flex flex-wrap gap-1.5">
                        {st.natalSiHua && (
                          <button
                            type="button"
                            onClick={() => onInspect({ kind: 'sihua', key: st.natalSiHua!.key })}
                            className="px-2 py-0.5 text-[11px] font-semibold bg-vermilion-soft text-vermilion border border-vermilion/25 rounded-[2px] hover:underline"
                          >
                            Bản mệnh {st.natalSiHua.full}
                          </button>
                        )}
                        {st.daxianSiHua && (
                          <button
                            type="button"
                            onClick={() => onInspect({ kind: 'sihua', key: st.daxianSiHua!.key })}
                            className="px-2 py-0.5 text-[11px] font-semibold bg-cerulean-soft text-cerulean border border-cerulean/25 rounded-[2px] hover:underline"
                          >
                            Đại hạn {st.daxianSiHua.full}
                          </button>
                        )}
                        {st.liunianSiHua && (
                          <button
                            type="button"
                            onClick={() => onInspect({ kind: 'sihua', key: st.liunianSiHua!.key })}
                            className="px-2 py-0.5 text-[11px] font-semibold bg-jade-soft text-jade border border-jade/25 rounded-[2px] hover:underline"
                          >
                            Lưu niên {st.liunianSiHua.full}
                          </button>
                        )}
                      </div>
                    )}

                    <p className="text-[13px] text-ink leading-relaxed">{kb.coreMeaning}</p>

                    <div className="text-xs text-ink-muted leading-relaxed bg-surface p-2.5 border border-line/70 rounded-[2px]">
                      <strong className="text-ink">
                        {st.brightnessLevel === 'low'
                          ? 'Trạng thái cần chú ý: '
                          : 'Trạng thái vượng lực: '}
                      </strong>
                      {st.brightnessLevel === 'low' ? kb.dimTrait : kb.brightTrait}
                    </div>

                    <div className="text-xs text-ink-muted leading-relaxed border-l-2 border-vermilion pl-2.5">
                      <strong className="text-ink">Góc nhìn Thiên Kỷ: </strong>
                      {kb.tianjiInsight}
                    </div>
                  </article>
                );
              })}
            </div>

            {/* Interactive explanation for EVERY auxiliary star in this palace */}
            {auxStarsInPalace.length > 0 && (
              <div className="pt-3 border-t border-line space-y-2.5">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-bold text-ink">
                    Giải thích từng phụ tinh trong cung ({auxStarsInPalace.length})
                  </h4>
                  <span className="text-[10.5px] text-ink-faint">Bấm từng sao để đọc kỹ</span>
                </div>
                <div className="space-y-1.5">
                  {auxStarsInPalace.map((s) => {
                    const gl = lookupAnyStarGlossary(s.name);
                    const tone =
                      s.type === 'lucky'
                        ? 'text-jade border-jade/25 bg-jade-soft/35'
                        : s.type === 'sha'
                        ? 'text-vermilion border-vermilion/25 bg-vermilion-soft/35'
                        : 'text-ink border-line bg-paper/50';
                    return (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => onInspect({ kind: 'star', star: s, palace })}
                        className={`w-full text-left p-2.5 border rounded-[2px] hover:border-ink/40 transition-colors ${tone}`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-bold">
                            {s.name}
                            {s.brightnessFull ? ` (${s.brightnessFull})` : ''}
                          </span>
                          <span className="text-[10.5px] text-ink-muted">
                            {gl?.tag ?? (s.type === 'lucky' ? 'Cát tinh' : s.type === 'sha' ? 'Sát tinh' : 'Phụ tinh')}
                          </span>
                        </div>
                        {gl && (
                          <p className="mt-1 text-[11.5px] text-ink-muted leading-snug line-clamp-2">
                            {gl.meaning}
                          </p>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* 12 Shen clickable chips */}
            <div className="pt-3 border-t border-line space-y-2 text-xs">
              <div className="flex items-center justify-between">
                <span className="font-semibold text-ink">Thập Nhị Thần tại cung (bấm để xem nghĩa):</span>
                <button
                  type="button"
                  onClick={() => onInspect({ kind: 'concept', conceptId: 'vong-thai-tue' })}
                  className="text-[11px] text-cerulean hover:underline"
                >
                  Tìm hiểu
                </button>
              </div>
              <div className="flex flex-wrap gap-1.5">
                <button
                  type="button"
                  onClick={() =>
                    onInspect({
                      kind: 'shen',
                      shenName: palace.shen.boshi,
                      roleLabel: 'Vòng Bác Sĩ (12 sao)',
                      palace,
                    })
                  }
                  className="px-2 py-1 bg-paper hover:bg-surface border border-line rounded-[2px] text-[11px] text-ink"
                >
                  Bác Sĩ: <strong>{palace.shen.boshi}</strong>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onInspect({
                      kind: 'shen',
                      shenName: palace.shen.suiqian,
                      roleLabel: 'Vòng Thái Tuế (Lưu niên)',
                      palace,
                    })
                  }
                  className="px-2 py-1 bg-paper hover:bg-surface border border-line rounded-[2px] text-[11px] text-ink"
                >
                  Thái Tuế: <strong>{palace.shen.suiqian}</strong>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onInspect({
                      kind: 'shen',
                      shenName: palace.shen.jiangqian,
                      roleLabel: 'Vòng Tướng Tinh (12 sao)',
                      palace,
                    })
                  }
                  className="px-2 py-1 bg-paper hover:bg-surface border border-line rounded-[2px] text-[11px] text-ink"
                >
                  Tướng Tinh: <strong>{palace.shen.jiangqian}</strong>
                </button>
              </div>
            </div>
          </>
        )}

        {activeTab === 'report' && (
          <div className="space-y-5 text-xs">
            <div className="p-3 bg-paper border border-line rounded-sm text-ink-muted leading-relaxed">
              Bản tổng hợp 5 phần theo trường phái <strong className="text-ink">Nam Phái</strong> kết
              hợp góc nhìn thực tế, tính trực tiếp từ toàn bộ sao có thật trên lá số của{' '}
              <strong className="text-ink">{chart.name}</strong>.
            </div>

            {/* Part 1 */}
            <section className="space-y-2.5">
              <h3 className="font-serif text-base font-bold text-ink pb-1 border-b border-line">
                1. Tổng quan cốt cách (Thiên Bàn)
              </h3>
              <div className="space-y-2 leading-relaxed">
                <div className="p-2.5 bg-paper/60 border border-line rounded-[2px]">
                  <strong className="text-ink">{report.amDuongThuanLy.label}: </strong>
                  <span className="text-ink-muted">{report.amDuongThuanLy.detail}</span>
                </div>
                <div className="p-2.5 bg-paper/60 border border-line rounded-[2px]">
                  <strong className="text-ink">
                    Bản mệnh {report.nayin.name} ({report.nayin.element}) vs {chart.wuxingJuName} —{' '}
                    {report.juMenhRelation.label}:{' '}
                  </strong>
                  <span className="text-ink-muted">{report.juMenhRelation.explanation}</span>
                </div>
                <div className="p-2.5 bg-paper/60 border border-line rounded-[2px]">
                  <strong className="text-ink">
                    Thân cư {report.shenCungSummary.palaceName} ({report.shenCungSummary.ganZhi}):{' '}
                  </strong>
                  <span className="text-ink-muted">{report.shenCungSummary.detail}</span>
                </div>
                <div className="p-2.5 bg-paper/60 border border-line rounded-[2px]">
                  <strong className="text-ink">
                    Vòng Thái Tuế ({report.thaiTueTriad.groupName}):{' '}
                  </strong>
                  <span className="text-ink-muted">
                    Mệnh gặp sao {report.thaiTueTriad.mingShenName}. {report.thaiTueTriad.detail}
                  </span>
                </div>
                <div className="p-2.5 bg-vermilion-soft/45 border border-vermilion/25 rounded-[2px]">
                  <strong className="text-vermilion">Bộ sao chủ đạo: </strong>
                  <span className="text-ink">{report.mainArchetype}</span>
                </div>
              </div>
            </section>

            {/* Part 2 */}
            <section className="space-y-3">
              <h3 className="font-serif text-base font-bold text-ink pb-1 border-b border-line">
                2. Giải mã các trục chính
              </h3>

              <div className="space-y-2">
                <div className="font-semibold text-vermilion">
                  Trục Mệnh – Tài Bạch – Quan Lộc – Thiên Di
                </div>
                {report.axes.menhTaiQuanDi.map((item) => (
                  <div
                    key={item.palaceName}
                    className="p-2.5 bg-paper/55 border border-line rounded-[2px] space-y-1"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <strong className="text-ink">
                        {item.palaceName} ({item.ganZhi})
                      </strong>
                      <span className="text-[11px] font-medium text-cerulean">{item.headline}</span>
                    </div>
                    <p className="text-ink-muted leading-relaxed">{item.summary}</p>
                  </div>
                ))}
              </div>

              <div className="space-y-2">
                <div className="font-semibold text-cerulean">
                  Trục Phúc Đức – Phu Thê – Thiên Di
                </div>
                {report.axes.phucPhuDi.map((item) => (
                  <div
                    key={item.palaceName}
                    className="p-2.5 bg-paper/55 border border-line rounded-[2px] space-y-1"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <strong className="text-ink">
                        {item.palaceName} ({item.ganZhi})
                      </strong>
                      <span className="text-[11px] font-medium text-cerulean">{item.headline}</span>
                    </div>
                    <p className="text-ink-muted leading-relaxed">{item.summary}</p>
                  </div>
                ))}
              </div>

              <details className="border border-line rounded-[2px] bg-paper/35">
                <summary className="px-3 py-2 cursor-pointer font-semibold text-ink hover:bg-paper">
                  Xem nhanh 6 cung còn lại (Điền, Phụ, Huynh, Tử, Nô, Tật)
                </summary>
                <div className="p-3 pt-1 space-y-2 border-t border-line/70">
                  {report.axes.otherHighlights.map((o) => (
                    <div key={o.palaceName} className="leading-relaxed">
                      <strong className="text-ink">
                        {o.palaceName} ({o.ganZhi}):{' '}
                      </strong>
                      <span className="text-ink-muted">{o.summary}</span>
                    </div>
                  ))}
                </div>
              </details>
            </section>

            {/* Part 3 */}
            <section className="space-y-2.5">
              <h3 className="font-serif text-base font-bold text-ink pb-1 border-b border-line">
                3. Điểm mạnh, Lưu ý & Thế Nhị hợp / Giáp cung
              </h3>
              <div className="p-3 bg-jade-soft/50 border border-jade/25 rounded-[2px] space-y-1">
                <div className="font-semibold text-jade">Điểm mạnh nổi bật</div>
                {report.strengths.map((s, i) => (
                  <p key={i} className="text-ink leading-relaxed">
                    • {s}
                  </p>
                ))}
              </div>
              {report.cautions.length > 0 && (
                <div className="p-3 bg-ochre-soft/60 border border-ochre/25 rounded-[2px] space-y-1">
                  <div className="font-semibold text-ochre">Điểm cần chú ý & hóa giải</div>
                  {report.cautions.map((c, i) => (
                    <p key={i} className="text-ink leading-relaxed">
                      • {c}
                    </p>
                  ))}
                </div>
              )}
              <div className="p-2.5 bg-paper/60 border border-line rounded-[2px] space-y-1.5 text-ink-muted leading-relaxed">
                <p>
                  <strong className="text-ink">Thế Nhị hợp cung Mệnh: </strong>
                  {report.nhiHopNote}
                </p>
                <p>
                  <strong className="text-ink">Thế Giáp cung Mệnh: </strong>
                  {report.giapMenhNote}
                </p>
              </div>
            </section>

            {/* Part 4 */}
            <section className="space-y-2.5">
              <h3 className="font-serif text-base font-bold text-ink pb-1 border-b border-line">
                4. Nhịp điệu Đại Vận (10 năm / vận)
              </h3>
              <p className="text-ink leading-relaxed">{report.currentDaXianSummary}</p>
              <div className="space-y-2">
                {report.daXianTimeline.map((dx) => (
                  <div
                    key={dx.ages}
                    className="p-2.5 bg-paper/55 border border-line rounded-[2px] space-y-1"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-1.5">
                      <strong className="text-ink">
                        {dx.ages} ({dx.years}) · {dx.palaceName}
                      </strong>
                      <span className={`px-1.5 py-0.5 text-[10px] font-semibold rounded-[2px] ${daxianTagStyle(dx.tag)}`}>
                        {dx.tag}
                      </span>
                    </div>
                    <div className="text-[11px] text-cerulean font-medium">{dx.starsText}</div>
                    <p className="text-ink-muted leading-relaxed">{dx.note}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Part 5 */}
            <section className="space-y-2.5">
              <h3 className="font-serif text-base font-bold text-ink pb-1 border-b border-line">
                5. Định hướng & Lời khuyên hành động
              </h3>
              <div className="p-3 bg-paper/60 border border-line rounded-[2px] space-y-1.5">
                <div className="font-semibold text-ink">Nhóm ngành & môi trường phù hợp</div>
                {report.careerDirections.map((dir, i) => (
                  <p key={i} className="text-ink-muted leading-relaxed">
                    • {dir}
                  </p>
                ))}
              </div>
              <div className="p-3 bg-paper/60 border border-line rounded-[2px] space-y-1">
                <div className="font-semibold text-ink">Chiến lược tài chính (Tài – Điền – Huynh)</div>
                <p className="text-ink-muted leading-relaxed">{report.financeStrategy}</p>
              </div>
              <div className="p-3 bg-vermilion-soft/45 border-l-2 border-vermilion space-y-1.5">
                <div className="font-semibold text-ink">Thói quen chuyển hóa áp lực</div>
                {report.mindsetActions.map((act, i) => (
                  <p key={i} className="text-ink leading-relaxed">
                    • {act}
                  </p>
                ))}
              </div>
            </section>
          </div>
        )}

        {activeTab === 'patterns' && (
          <div className="space-y-3.5">
            <div className="text-xs text-ink-muted leading-relaxed">
              Hệ thống tự động quét hơn 75 bộ luật cách cục cổ truyền (Định Quý, Định Phú, Định Bần,
              Định Tạp và Tam Phương Tứ Chính) từ lõi thuật toán <strong>Tử Vi Thiên Kỷ</strong>.
            </div>

            {chart.patterns.length === 0 ? (
              <div className="p-4 bg-paper border border-line rounded-sm text-xs text-ink-muted">
                Lá số này không rơi vào các cách cục cực đoan đặc thù, mang tính cân bằng — nên đọc
                trọng tâm qua cung Mệnh, Tài Bạch, Quan Lộc và biến chuyển của từng Đại Hạn.
              </div>
            ) : (
              chart.patterns.map((pat) => (
                <article
                  key={pat.id}
                  className="p-3.5 bg-paper/55 border border-line rounded-sm space-y-2"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h4 className="font-serif text-base font-bold text-ink">{pat.name}</h4>
                    <span
                      className={`px-2 py-0.5 text-[10.5px] font-semibold rounded-[2px] ${categoryBadge(
                        pat.category
                      )}`}
                    >
                      {pat.category}
                    </span>
                  </div>

                  {pat.palaces.length > 0 && (
                    <div className="flex flex-wrap gap-1">
                      {pat.palaces.map((pl, idx) => (
                        <span
                          key={idx}
                          className="px-1.5 py-0.5 text-[10.5px] bg-surface border border-line text-ink-muted rounded-[2px]"
                        >
                          Cung {pl}
                        </span>
                      ))}
                    </div>
                  )}

                  <p className="text-[13px] text-ink leading-relaxed">{pat.summary}</p>
                  <p className="text-xs text-ink-muted leading-relaxed border-l-2 border-ink/30 pl-2.5">
                    <strong className="text-ink">Gợi ý ứng dụng: </strong>
                    {pat.advice}
                  </p>
                </article>
              ))
            )}
          </div>
        )}

        {activeTab === 'overview' && (
          <div className="space-y-4">
            <div className="p-3.5 bg-paper/60 border border-line rounded-sm space-y-2 text-xs">
              <div className="flex items-center justify-between">
                <span className="font-serif text-base font-bold text-ink">Hồ sơ Bản Mệnh</span>
                <button
                  type="button"
                  onClick={() => onInspect({ kind: 'guide' })}
                  className="text-[11px] font-semibold text-cerulean hover:underline inline-flex items-center gap-1"
                >
                  <BookOpen className="w-3 h-3" />
                  Mở Từ điển
                </button>
              </div>
              <div className="grid grid-cols-2 gap-y-1.5 gap-x-3">
                <div className="text-ink-muted">Âm dương / Giới:</div>
                <div className="font-semibold text-ink">
                  {chart.yinYangGender} ({report.amDuongThuanLy.label})
                </div>
                <div className="text-ink-muted">Bản mệnh Nạp Âm:</div>
                <div className="font-semibold text-ink">
                  {report.nayin.name} ({report.nayin.element})
                </div>
                <div className="text-ink-muted">Ngũ Hành Cục:</div>
                <div className="font-semibold text-vermilion">{chart.wuxingJuName}</div>
                <div className="text-ink-muted">Quan hệ Cục – Mệnh:</div>
                <div className="font-medium text-ink">{report.juMenhRelation.label}</div>
                <div className="text-ink-muted">Mệnh Chủ / Thân Chủ:</div>
                <div className="font-semibold text-ink">
                  {chart.mingZhu} / {chart.shenZhu}
                </div>
                <div className="text-ink-muted">Dương lịch:</div>
                <div className="font-medium text-ink">
                  {chart.solarDateText} ({chart.hourBranchName})
                </div>
                <div className="text-ink-muted">Âm lịch:</div>
                <div className="font-medium text-ink">{chart.lunarDateText}</div>
                <div className="text-ink-muted">Nơi sinh:</div>
                <div className="font-medium text-ink">{chart.cityName}</div>
              </div>
              {chart.fourPillars && (
                <div className="pt-2 mt-2 border-t border-line/70">
                  <div className="text-ink-muted mb-1.5">Tứ Trụ (Năm · Tháng · Ngày · Giờ):</div>
                  <div className="grid grid-cols-4 gap-1.5 text-center">
                    {['Năm', 'Tháng', 'Ngày', 'Giờ'].map((label, idx) => (
                      <div
                        key={label}
                        className="bg-surface border border-line py-1.5 rounded-[2px]"
                      >
                        <div className="text-[10px] text-ink-faint">{label}</div>
                        <div className="font-semibold text-ink mt-0.5">{chart.fourPillars![idx]}</div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="space-y-2.5">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-bold text-ink">Đối chiếu Tứ Hóa 3 tầng</h4>
                <button
                  type="button"
                  onClick={() => onInspect({ kind: 'concept', conceptId: 'tu-hoa-3-tang' })}
                  className="text-[11px] text-cerulean hover:underline"
                >
                  Cách đọc 3 tầng
                </button>
              </div>
              <SiHuaTableCard set={chart.natalSiHua} onInspect={onInspect} />
              {chart.daxianSiHua && (
                <SiHuaTableCard set={chart.daxianSiHua} onInspect={onInspect} />
              )}
              <SiHuaTableCard set={chart.liunianSiHua} onInspect={onInspect} />
            </div>

            <div className="p-3.5 bg-paper/45 border border-line rounded-sm space-y-2 text-xs">
              <div className="font-semibold text-ink flex items-center gap-1.5">
                <Info className="w-3.5 h-3.5 text-cerulean" />
                Nguyên tắc đọc Tứ Hóa theo Thiên Kỷ
              </div>
              {(['lu', 'quan', 'ke', 'ji'] as const).map((k) => (
                <p key={k} className="text-ink-muted leading-relaxed">
                  <strong className="text-ink">{SIHUA_KNOWLEDGE[k].name}: </strong>
                  {SIHUA_KNOWLEDGE[k].tianjiRule}
                </p>
              ))}
            </div>

            <div className="p-3 bg-surface border border-line rounded-sm text-[11.5px] text-ink-muted space-y-1.5">
              <p>
                Lõi thuật toán lập lá số, quy đổi giờ Thái Dương thực và bộ luật nhận diện cách cục
                xây dựng dựa trên mã nguồn mở{' '}
                <a
                  href="https://github.com/Renhuai123/ziwei-doushu"
                  target="_blank"
                  rel="noreferrer"
                  className="text-cerulean hover:underline inline-flex items-center gap-0.5 font-medium"
                >
                  Renhuai123/ziwei-doushu
                  <ExternalLink className="w-3 h-3" />
                </a>{' '}
                (MIT License), Việt hóa hoàn toàn và tối ưu chạy trực tiếp trên trình duyệt.
              </p>
              <p className="text-[11px] text-ink-faint">
                Nội dung luận giải mang tính chất tham khảo văn hóa và chiêm nghiệm truyền thống.
              </p>
            </div>
          </div>
        )}
      </div>
    </aside>
  );
};
