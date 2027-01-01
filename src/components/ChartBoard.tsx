import React from 'react';
import { HelpCircle } from 'lucide-react';
import type { ViChart, ViPalace, ViStar } from '../engine/ziwei-vi';
import type { InspectTarget } from './TermExplainDrawer';

interface ChartBoardProps {
  chart: ViChart;
  selectedBranch: number;
  onSelectBranch: (branch: number) => void;
  onInspect: (target: InspectTarget) => void;
  showMinorStars: boolean;
  showTimeLayer: 'natal' | 'daxian' | 'liunian';
  viewMode: 'grid' | 'list';
  boardRef?: React.RefObject<HTMLDivElement | null>;
}

const GRID_POSITIONS: Array<{ branch: number; col: number; row: number }> = [
  { branch: 5, col: 1, row: 1 },
  { branch: 6, col: 2, row: 1 },
  { branch: 7, col: 3, row: 1 },
  { branch: 8, col: 4, row: 1 },
  { branch: 4, col: 1, row: 2 },
  { branch: 9, col: 4, row: 2 },
  { branch: 3, col: 1, row: 3 },
  { branch: 10, col: 4, row: 3 },
  { branch: 2, col: 1, row: 4 },
  { branch: 1, col: 2, row: 4 },
  { branch: 0, col: 3, row: 4 },
  { branch: 11, col: 4, row: 4 },
];

const ANCHOR_POINTS: Record<number, [number, number]> = {
  5: [0, 0],
  6: [50, 0],
  7: [150, 0],
  8: [200, 0],
  9: [200, 50],
  10: [200, 150],
  11: [200, 200],
  0: [150, 200],
  1: [50, 200],
  2: [0, 200],
  3: [0, 150],
  4: [0, 50],
};

function sihuaBadgeStyle(key: 'lu' | 'quan' | 'ke' | 'ji') {
  switch (key) {
    case 'lu':
      return 'bg-jade text-white';
    case 'quan':
      return 'bg-vermilion text-white';
    case 'ke':
      return 'bg-cerulean text-white';
    case 'ji':
      return 'bg-ochre text-white';
  }
}

function sihuaOutlineStyle(key: 'lu' | 'quan' | 'ke' | 'ji') {
  switch (key) {
    case 'lu':
      return 'border-jade text-jade bg-jade-soft';
    case 'quan':
      return 'border-vermilion text-vermilion bg-vermilion-soft';
    case 'ke':
      return 'border-cerulean text-cerulean bg-cerulean-soft';
    case 'ji':
      return 'border-ochre text-ochre bg-ochre-soft';
  }
}

const StarBadgeButton: React.FC<{
  star: ViStar;
  palace: ViPalace;
  showTimeLayer: 'natal' | 'daxian' | 'liunian';
  onInspect: (target: InspectTarget) => void;
}> = ({ star, palace, showTimeLayer, onInspect }) => {
  const isMajor = star.type === 'major';
  const nameColor =
    star.type === 'major'
      ? 'text-ink font-serif font-bold text-[13px] sm:text-[14px]'
      : star.type === 'lucky'
      ? 'text-jade font-medium text-[11px] sm:text-[12px]'
      : star.type === 'sha'
      ? 'text-vermilion font-medium text-[11px] sm:text-[12px]'
      : 'text-ink-muted text-[10.5px] sm:text-[11px]';

  return (
    <button
      type="button"
      onClick={(e) => {
        e.stopPropagation();
        onInspect({ kind: 'star', star, palace });
      }}
      className="inline-flex items-center gap-0.5 leading-tight rounded-[2px] hover:bg-ink/10 px-0.5 -mx-0.5 transition-colors text-left"
      title={`Bấm để xem giải thích sao ${star.name}`}
    >
      <span className={`${nameColor} hover:underline decoration-dotted underline-offset-2`}>
        {star.name}
      </span>
      {star.brightnessShort && (isMajor || star.type === 'lucky' || star.type === 'sha') && (
        <span
          className={`text-[9.5px] font-medium ${
            star.brightnessLevel === 'high'
              ? 'text-vermilion/85'
              : star.brightnessLevel === 'low'
              ? 'text-ink-faint'
              : 'text-ink-muted'
          }`}
        >
          ({star.brightnessShort})
        </span>
      )}
      {star.natalSiHua && (
        <span
          className={`px-1 py-[0.5px] text-[9px] font-semibold rounded-[2px] leading-none ${sihuaBadgeStyle(
            star.natalSiHua.key
          )}`}
        >
          {star.natalSiHua.short}
        </span>
      )}
      {showTimeLayer !== 'natal' && star.daxianSiHua && (
        <span
          className={`px-1 py-[0.5px] text-[8.5px] font-semibold rounded-[2px] border leading-none ${sihuaOutlineStyle(
            star.daxianSiHua.key
          )}`}
        >
          ĐH·{star.daxianSiHua.short[0]}
        </span>
      )}
      {showTimeLayer === 'liunian' && star.liunianSiHua && (
        <span
          className={`px-1 py-[0.5px] text-[8.5px] font-semibold rounded-[2px] border border-dashed leading-none ${sihuaOutlineStyle(
            star.liunianSiHua.key
          )}`}
        >
          LN·{star.liunianSiHua.short[0]}
        </span>
      )}
      {star.selfSiHua && (
        <span className="text-[9px] font-semibold text-ink-muted" aria-label={`Tự hóa ${star.selfSiHua.full}`}>
          ↗
        </span>
      )}
    </button>
  );
};

const PalaceCell: React.FC<{
  palace: ViPalace;
  isSelected: boolean;
  relation: 'selected' | 'opposite' | 'triad' | null;
  onSelect: () => void;
  onInspect: (target: InspectTarget) => void;
  showMinorStars: boolean;
  showTimeLayer: 'natal' | 'daxian' | 'liunian';
  compact?: boolean;
}> = ({
  palace,
  isSelected,
  relation,
  onSelect,
  onInspect,
  showMinorStars,
  showTimeLayer,
  compact = false,
}) => {
  const bgClass = isSelected
    ? 'bg-vermilion-soft/75 ring-2 ring-inset ring-vermilion'
    : relation === 'opposite'
    ? 'bg-vermilion-soft/30'
    : relation === 'triad'
    ? 'bg-cerulean-soft/50'
    : 'bg-surface hover:bg-paper/60';

  return (
    <div
      onClick={onSelect}
      className={`palace-cell cursor-pointer w-full h-full flex flex-col justify-between p-2 sm:p-2.5 border border-line/90 ${bgClass} ${
        compact ? 'min-h-[120px]' : 'min-h-[154px] sm:min-h-[172px]'
      }`}
    >
      {/* Top row: Palace select button + Seals + Can Chi */}
      <div className="w-full">
        <div className="flex items-start justify-between gap-1 pb-1.5 border-b border-line/70">
          <div className="flex flex-wrap items-center gap-1 min-w-0">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onSelect();
              }}
              className={`text-xs sm:text-[13px] font-bold tracking-tight hover:underline ${
                palace.isMingGong ? 'text-vermilion' : 'text-ink'
              }`}
            >
              {palace.name}
            </button>
            {palace.isMingGong && (
              <span className="px-1 py-[1px] text-[9px] font-bold bg-vermilion text-white rounded-[2px] leading-none">
                Mệnh
              </span>
            )}
            {palace.isShenGong && (
              <span className="px-1 py-[1px] text-[9px] font-bold bg-ink text-white rounded-[2px] leading-none">
                Thân
              </span>
            )}
            {showTimeLayer !== 'natal' && palace.daxianPalaceName && (
              <span
                className={`px-1 py-[1px] text-[9px] font-semibold rounded-[2px] leading-none ${
                  palace.isSelectedDaXian
                    ? 'bg-cerulean text-white'
                    : 'bg-cerulean-soft text-cerulean'
                }`}
              >
                ĐH {palace.daxianPalaceName}
              </span>
            )}
            {showTimeLayer === 'liunian' && palace.liunianPalaceName && (
              <span
                className={`px-1 py-[1px] text-[9px] font-semibold rounded-[2px] leading-none ${
                  palace.isSelectedLiuNian ? 'bg-jade text-white' : 'bg-jade-soft text-jade'
                }`}
              >
                LN {palace.liunianPalaceName}
              </span>
            )}
          </div>
          <span className="text-[10.5px] font-medium text-ink-muted shrink-0">
            {palace.ganZhi}
          </span>
        </div>

        {/* Major stars */}
        <div className="mt-1.5 flex flex-wrap gap-x-2 gap-y-1">
          {palace.majorStars.length > 0 ? (
            palace.majorStars.map((s) => (
              <StarBadgeButton
                key={s.id}
                star={s}
                palace={palace}
                showTimeLayer={showTimeLayer}
                onInspect={onInspect}
              />
            ))
          ) : (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onInspect({
                  kind: 'concept',
                  conceptId: 'vo-chinh-dieu',
                  liveValue: `Cung ${palace.name} (${palace.ganZhi}) mượn ${
                    palace.borrowedStars.join(', ') || 'sao đối cung'
                  }`,
                });
              }}
              className="text-[11px] italic text-ink-faint hover:text-ink underline decoration-dotted text-left"
            >
              Vô Chính Diệu
              {palace.borrowedStars.length > 0 ? ` (mượn ${palace.borrowedStars.join(', ')})` : ''}
            </button>
          )}
        </div>

        {/* Lucky & Sha stars */}
        {(palace.luckyStars.length > 0 || palace.shaStars.length > 0) && (
          <div className="mt-1.5 flex flex-wrap gap-x-1.5 gap-y-0.5">
            {palace.luckyStars.map((s) => (
              <StarBadgeButton
                key={s.id}
                star={s}
                palace={palace}
                showTimeLayer={showTimeLayer}
                onInspect={onInspect}
              />
            ))}
            {palace.shaStars.map((s) => (
              <StarBadgeButton
                key={s.id}
                star={s}
                palace={palace}
                showTimeLayer={showTimeLayer}
                onInspect={onInspect}
              />
            ))}
          </div>
        )}

        {/* Minor stars */}
        {showMinorStars && palace.minorStars.length > 0 && (
          <div className="mt-1.5 pt-1 border-t border-line/50 flex flex-wrap gap-x-1.5 gap-y-0.5">
            {palace.minorStars.slice(0, 8).map((s) => (
              <StarBadgeButton
                key={s.id}
                star={s}
                palace={palace}
                showTimeLayer={showTimeLayer}
                onInspect={onInspect}
              />
            ))}
          </div>
        )}
      </div>

      {/* Bottom footer: 12 Shen (clickable) + DaXian age */}
      <div className="w-full pt-1.5 mt-2 border-t border-line/60 flex items-center justify-between gap-1 text-[10px] text-ink-muted">
        <div className="truncate flex items-center gap-1 min-w-0">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onInspect({
                kind: 'shen',
                shenName: palace.shen.boshi,
                roleLabel: 'Vòng Bác Sĩ (12 sao)',
                palace,
              });
            }}
            className="hover:text-ink hover:underline decoration-dotted truncate"
            title="Bấm để xem nghĩa sao vòng Bác Sĩ"
          >
            {palace.shen.boshi}
          </button>
          <span>·</span>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onInspect({
                kind: 'shen',
                shenName: palace.shen.suiqian,
                roleLabel: 'Vòng Thái Tuế (Lưu niên)',
                palace,
              });
            }}
            className="hover:text-ink hover:underline decoration-dotted truncate"
            title="Bấm để xem nghĩa sao vòng Thái Tuế"
          >
            {palace.shen.suiqian}
          </button>
        </div>
        {palace.daXianAge && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onInspect({
                kind: 'concept',
                conceptId: 'dai-han-luu-nien',
                liveValue: `Đại hạn ${palace.daXianAge![0]}–${palace.daXianAge![1]} tuổi tại Cung ${palace.name} (${palace.ganZhi})`,
              });
            }}
            className={`shrink-0 font-semibold tabular-nums hover:underline ${
              palace.isSelectedDaXian ? 'text-cerulean' : 'text-ink'
            }`}
            title="Khoảng tuổi Đại Hạn 10 năm — bấm để xem giải thích"
          >
            {palace.daXianAge[0]}–{palace.daXianAge[1]}
          </button>
        )}
      </div>
    </div>
  );
};

export const ChartBoard: React.FC<ChartBoardProps> = ({
  chart,
  selectedBranch,
  onSelectBranch,
  onInspect,
  showMinorStars,
  showTimeLayer,
  viewMode,
  boardRef,
}) => {
  const palaceByBranch = new Map<number, ViPalace>();
  chart.palaces.forEach((p) => palaceByBranch.set(p.branch, p));

  const selectedPalace = palaceByBranch.get(selectedBranch) ?? chart.palaces[0];
  const oppBranch = selectedPalace.oppositeBranch;
  const [triA, triB] = selectedPalace.triadBranches;

  const getRelation = (branch: number): 'selected' | 'opposite' | 'triad' | null => {
    if (branch === selectedBranch) return 'selected';
    if (branch === oppBranch) return 'opposite';
    if (branch === triA || branch === triB) return 'triad';
    return null;
  };

  if (viewMode === 'list') {
    const ordered: ViPalace[] = [];
    for (let i = 0; i < 12; i++) {
      const b = (((chart.mingGongBranch - i) % 12) + 12) % 12;
      const p = palaceByBranch.get(b);
      if (p) ordered.push(p);
    }

    return (
      <div ref={boardRef} className="space-y-2.5">
        <div className="p-3.5 bg-surface border border-ink/25 rounded-sm">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="font-serif text-lg font-bold text-ink">{chart.name}</h2>
            <button
              type="button"
              onClick={() =>
                onInspect({
                  kind: 'concept',
                  conceptId: 'ngu-hanh-cuc',
                  liveValue: `${chart.yinYangGender} · ${chart.wuxingJuName}`,
                })
              }
              className="text-xs font-semibold text-vermilion hover:underline inline-flex items-center gap-1"
            >
              {chart.yinYangGender} · {chart.wuxingJuName}
              <HelpCircle className="w-3 h-3" />
            </button>
          </div>
          <div className="mt-1.5 text-xs text-ink-muted space-y-0.5">
            <div>
              Dương lịch: {chart.solarDateText} · {chart.hourBranchName}
            </div>
            <div>Âm lịch: {chart.lunarDateText}</div>
            <div>
              Mệnh chủ: <strong className="text-ink">{chart.mingZhu}</strong> · Thân chủ:{' '}
              <strong className="text-ink">{chart.shenZhu}</strong>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {ordered.map((p) => (
            <PalaceCell
              key={p.branch}
              palace={p}
              isSelected={p.branch === selectedBranch}
              relation={getRelation(p.branch)}
              onSelect={() => onSelectBranch(p.branch)}
              onInspect={onInspect}
              showMinorStars={showMinorStars}
              showTimeLayer={showTimeLayer}
              compact
            />
          ))}
        </div>
      </div>
    );
  }

  const pSel = ANCHOR_POINTS[selectedBranch];
  const pOpp = ANCHOR_POINTS[oppBranch];
  const pTriA = ANCHOR_POINTS[triA];
  const pTriB = ANCHOR_POINTS[triB];

  return (
    <div ref={boardRef} className="chart-outer-frame bg-paper p-1.5 sm:p-2 overflow-x-auto">
      <div className="min-w-[620px] grid grid-cols-4 grid-rows-4 bg-line/70 gap-[1px]">
        {GRID_POSITIONS.map(({ branch, col, row }) => {
          const p = palaceByBranch.get(branch);
          if (!p) return null;
          return (
            <div key={branch} style={{ gridColumn: col, gridRow: row }} className="bg-surface">
              <PalaceCell
                palace={p}
                isSelected={branch === selectedBranch}
                relation={getRelation(branch)}
                onSelect={() => onSelectBranch(branch)}
                onInspect={onInspect}
                showMinorStars={showMinorStars}
                showTimeLayer={showTimeLayer}
              />
            </div>
          );
        })}

        {/* Center 2x2 Thiên Bàn with interactive explanations */}
        <div
          style={{ gridColumn: '2 / span 2', gridRow: '2 / span 2' }}
          className="relative bg-paper flex flex-col justify-between p-4 sm:p-5 overflow-hidden border border-line/90"
        >
          <svg
            viewBox="0 0 200 200"
            preserveAspectRatio="none"
            className="absolute inset-0 w-full h-full pointer-events-none opacity-45"
            aria-hidden="true"
          >
            <polygon
              points={`${pSel[0]},${pSel[1]} ${pTriA[0]},${pTriA[1]} ${pTriB[0]},${pTriB[1]}`}
              fill="rgba(29, 91, 140, 0.05)"
              stroke="#1D5B8C"
              strokeWidth="1.2"
              strokeDasharray="4 3"
            />
            <line
              x1={pSel[0]}
              y1={pSel[1]}
              x2={pOpp[0]}
              y2={pOpp[1]}
              stroke="#B83227"
              strokeWidth="1.5"
            />
            <circle cx={pSel[0]} cy={pSel[1]} r="3.5" fill="#B83227" />
            <circle cx={pOpp[0]} cy={pOpp[1]} r="2.8" fill="#B83227" />
            <circle cx={pTriA[0]} cy={pTriA[1]} r="2.5" fill="#1D5B8C" />
            <circle cx={pTriB[0]} cy={pTriB[1]} r="2.5" fill="#1D5B8C" />
          </svg>

          <div className="relative z-10 text-center">
            <div className="inline-block px-2.5 py-0.5 text-[11px] font-semibold text-vermilion border border-vermilion/40 bg-surface/90 rounded-[2px]">
              Thiên Bàn · Tử Vi Đẩu Số
            </div>
            <h2 className="mt-2 font-serif text-xl sm:text-2xl font-bold text-ink tracking-tight">
              {chart.name}
            </h2>
            <div className="mt-1 flex items-center justify-center gap-2 text-xs sm:text-sm font-semibold text-vermilion">
              <button
                type="button"
                onClick={() =>
                  onInspect({
                    kind: 'concept',
                    conceptId: 'am-duong-thuan-nghich',
                    liveValue: chart.yinYangGender,
                  })
                }
                className="hover:underline decoration-dotted underline-offset-2"
              >
                {chart.yinYangGender}
              </button>
              <span>·</span>
              <button
                type="button"
                onClick={() =>
                  onInspect({
                    kind: 'concept',
                    conceptId: 'ngu-hanh-cuc',
                    liveValue: chart.wuxingJuName,
                  })
                }
                className="hover:underline decoration-dotted underline-offset-2 inline-flex items-center gap-1"
              >
                {chart.wuxingJuName}
                <HelpCircle className="w-3 h-3 opacity-70" />
              </button>
            </div>
          </div>

          <div className="relative z-10 my-3 bg-surface/90 border border-line/80 px-3.5 py-2.5 text-xs space-y-1.5 backdrop-blur-[1px]">
            <button
              type="button"
              onClick={() =>
                onInspect({
                  kind: 'concept',
                  conceptId: 'gio-thai-duong-thuc',
                  liveValue: `${chart.solarDateText} · ${chart.hourBranchName} (${chart.cityName})`,
                })
              }
              className="w-full flex justify-between gap-2 text-left hover:bg-paper/80 rounded-[2px] px-1 -mx-1 py-0.5 transition-colors"
            >
              <span className="text-ink-muted underline decoration-dotted underline-offset-2">
                Dương lịch:
              </span>
              <span className="font-medium text-ink tabular-nums">
                {chart.solarDateText} · {chart.hourBranchName}
              </span>
            </button>

            <div className="flex justify-between gap-2 px-1 -mx-1">
              <span className="text-ink-muted">Âm lịch:</span>
              <span className="font-medium text-ink tabular-nums">{chart.lunarDateText}</span>
            </div>

            {chart.fourPillars && (
              <button
                type="button"
                onClick={() =>
                  onInspect({
                    kind: 'concept',
                    conceptId: 'tu-tru',
                    liveValue: `Năm ${chart.fourPillars![0]} · Tháng ${chart.fourPillars![1]} · Ngày ${chart.fourPillars![2]} · Giờ ${chart.fourPillars![3]}`,
                  })
                }
                className="w-full flex justify-between gap-2 pt-1 border-t border-line/60 text-left hover:bg-paper/80 rounded-[2px] px-1 -mx-1 py-0.5 transition-colors"
              >
                <span className="text-ink-muted underline decoration-dotted underline-offset-2">
                  Tứ Trụ:
                </span>
                <span className="font-semibold text-ink">{chart.fourPillars.join(' · ')}</span>
              </button>
            )}

            <button
              type="button"
              onClick={() =>
                onInspect({
                  kind: 'concept',
                  conceptId: 'menh-chu-than-chu',
                  liveValue: `Mệnh chủ: ${chart.mingZhu} · Thân chủ: ${chart.shenZhu}`,
                })
              }
              className="w-full flex justify-between gap-2 pt-1 border-t border-line/60 text-left hover:bg-paper/80 rounded-[2px] px-1 -mx-1 py-0.5 transition-colors"
            >
              <span className="text-ink-muted underline decoration-dotted underline-offset-2">
                Mệnh chủ / Thân chủ:
              </span>
              <span className="font-semibold text-ink">
                {chart.mingZhu} / {chart.shenZhu}
              </span>
            </button>

            <button
              type="button"
              onClick={() =>
                onInspect({
                  kind: 'concept',
                  conceptId: 'dai-han-luu-nien',
                  liveValue: `Năm ${chart.selectedYear} (${chart.selectedYearGanZhi}) · ${chart.selectedYearAge} tuổi mụ`,
                })
              }
              className="w-full flex justify-between gap-2 text-left hover:bg-paper/80 rounded-[2px] px-1 -mx-1 py-0.5 transition-colors"
            >
              <span className="text-ink-muted underline decoration-dotted underline-offset-2">
                Lưu niên đang xem:
              </span>
              <span className="font-semibold text-jade">
                {chart.selectedYear} ({chart.selectedYearGanZhi} · {chart.selectedYearAge} tuổi)
              </span>
            </button>

            {chart.trueSolarNote && (
              <div className="pt-1 border-t border-line/60 text-[10.5px] text-ink-muted leading-snug">
                {chart.trueSolarNote}
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() =>
              onInspect({
                kind: 'concept',
                conceptId: 'tam-phuong-tu-chinh',
                liveValue: `Cung ${selectedPalace.name} · Đối cung: ${palaceByBranch.get(oppBranch)?.name} · Tam hợp: ${palaceByBranch.get(triA)?.name}, ${palaceByBranch.get(triB)?.name}`,
              })
            }
            className="relative z-10 w-full flex items-center justify-between text-[10.5px] text-ink-muted hover:text-ink transition-colors"
            title="Bấm để xem giải thích Tam Phương Tứ Chính"
          >
            <span className="inline-flex items-center gap-1.5">
              <span className="inline-block w-3 h-[2px] bg-vermilion" />
              Đối cung ({palaceByBranch.get(oppBranch)?.name})
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="inline-block w-3 border-t border-dashed border-cerulean" />
              Tam hợp ({palaceByBranch.get(triA)?.name}, {palaceByBranch.get(triB)?.name})
            </span>
          </button>
        </div>
      </div>
    </div>
  );
};
