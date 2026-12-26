import React from 'react';
import type { ViChart, ViPalace, ViStar } from '../engine/ziwei-vi';

interface ChartBoardProps {
  chart: ViChart;
  selectedBranch: number;
  onSelectBranch: (branch: number) => void;
  showMinorStars: boolean;
  showTimeLayer: 'natal' | 'daxian' | 'liunian';
  viewMode: 'grid' | 'list';
  boardRef?: React.RefObject<HTMLDivElement | null>;
}

// Traditional 4x4 outer ring positions mapped to Earthly Branch indices (0=Tý ... 11=Hợi)
// Row 1: Tỵ(5), Ngọ(6), Mùi(7), Thân(8)
// Row 2: Thìn(4), [Center], [Center], Dậu(9)
// Row 3: Mão(3),  [Center], [Center], Tuất(10)
// Row 4: Dần(2),  Sửu(1),   Tý(0),    Hợi(11)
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

// Connection anchor points on the border of the inner 2x2 Thiên Bàn SVG (viewBox 0 0 200 200)
const ANCHOR_POINTS: Record<number, [number, number]> = {
  5: [0, 0],       // Tỵ (top-left corner)
  6: [50, 0],      // Ngọ (top-left-mid)
  7: [150, 0],     // Mùi (top-right-mid)
  8: [200, 0],     // Thân (top-right corner)
  9: [200, 50],    // Dậu
  10: [200, 150],  // Tuất
  11: [200, 200],  // Hợi (bottom-right corner)
  0: [150, 200],   // Tý
  1: [50, 200],    // Sửu
  2: [0, 200],     // Dần (bottom-left corner)
  3: [0, 150],     // Mão
  4: [0, 50],      // Thìn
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

const StarBadgeRow: React.FC<{
  star: ViStar;
  showTimeLayer: 'natal' | 'daxian' | 'liunian';
}> = ({ star, showTimeLayer }) => {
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
    <span className="inline-flex items-center gap-0.5 leading-tight">
      <span className={nameColor}>{star.name}</span>
      {star.brightnessShort && (isMajor || star.type === 'lucky' || star.type === 'sha') && (
        <span
          className={`text-[9.5px] font-medium ${
            star.brightnessLevel === 'high'
              ? 'text-vermilion/85'
              : star.brightnessLevel === 'low'
              ? 'text-ink-faint'
              : 'text-ink-muted'
          }`}
          title={star.brightnessFull ?? undefined}
        >
          ({star.brightnessShort})
        </span>
      )}
      {star.natalSiHua && (
        <span
          className={`px-1 py-[0.5px] text-[9px] font-semibold rounded-[2px] leading-none ${sihuaBadgeStyle(
            star.natalSiHua.key
          )}`}
          title={`Bản mệnh ${star.natalSiHua.full}`}
        >
          {star.natalSiHua.short}
        </span>
      )}
      {showTimeLayer !== 'natal' && star.daxianSiHua && (
        <span
          className={`px-1 py-[0.5px] text-[8.5px] font-semibold rounded-[2px] border leading-none ${sihuaOutlineStyle(
            star.daxianSiHua.key
          )}`}
          title={`Đại hạn ${star.daxianSiHua.full}`}
        >
          ĐH·{star.daxianSiHua.short[0]}
        </span>
      )}
      {showTimeLayer === 'liunian' && star.liunianSiHua && (
        <span
          className={`px-1 py-[0.5px] text-[8.5px] font-semibold rounded-[2px] border border-dashed leading-none ${sihuaOutlineStyle(
            star.liunianSiHua.key
          )}`}
          title={`Lưu niên ${star.liunianSiHua.full}`}
        >
          LN·{star.liunianSiHua.short[0]}
        </span>
      )}
      {star.selfSiHua && (
        <span
          className="text-[9px] font-semibold text-ink-muted"
          title={`Tự hóa ${star.selfSiHua.full}`}
        >
          ↗
        </span>
      )}
    </span>
  );
};

const PalaceCell: React.FC<{
  palace: ViPalace;
  isSelected: boolean;
  relation: 'selected' | 'opposite' | 'triad' | null;
  onSelect: () => void;
  showMinorStars: boolean;
  showTimeLayer: 'natal' | 'daxian' | 'liunian';
  compact?: boolean;
}> = ({ palace, isSelected, relation, onSelect, showMinorStars, showTimeLayer, compact = false }) => {
  const bgClass = isSelected
    ? 'bg-vermilion-soft/75 ring-2 ring-inset ring-vermilion'
    : relation === 'opposite'
    ? 'bg-vermilion-soft/30'
    : relation === 'triad'
    ? 'bg-cerulean-soft/50'
    : 'bg-surface hover:bg-paper/60';

  return (
    <button
      type="button"
      onClick={onSelect}
      className={`palace-cell text-left w-full h-full flex flex-col justify-between p-2 sm:p-2.5 border border-line/90 ${bgClass} ${
        compact ? 'min-h-[120px]' : 'min-h-[154px] sm:min-h-[172px]'
      }`}
    >
      {/* Top row: Palace name + Seals + Can Chi */}
      <div className="w-full">
        <div className="flex items-start justify-between gap-1 pb-1.5 border-b border-line/70">
          <div className="flex flex-wrap items-center gap-1 min-w-0">
            <span
              className={`text-xs sm:text-[13px] font-bold tracking-tight ${
                palace.isMingGong ? 'text-vermilion' : 'text-ink'
              }`}
            >
              {palace.name}
            </span>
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
                  palace.isSelectedLiuNian
                    ? 'bg-jade text-white'
                    : 'bg-jade-soft text-jade'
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
              <StarBadgeRow key={s.id} star={s} showTimeLayer={showTimeLayer} />
            ))
          ) : (
            <span className="text-[11px] italic text-ink-faint">
              Vô Chính Diệu
              {palace.borrowedStars.length > 0 ? ` (mượn ${palace.borrowedStars.join(', ')})` : ''}
            </span>
          )}
        </div>

        {/* Lucky & Sha stars */}
        {(palace.luckyStars.length > 0 || palace.shaStars.length > 0) && (
          <div className="mt-1.5 flex flex-wrap gap-x-1.5 gap-y-0.5">
            {palace.luckyStars.map((s) => (
              <StarBadgeRow key={s.id} star={s} showTimeLayer={showTimeLayer} />
            ))}
            {palace.shaStars.map((s) => (
              <StarBadgeRow key={s.id} star={s} showTimeLayer={showTimeLayer} />
            ))}
          </div>
        )}

        {/* Minor stars (optional) */}
        {showMinorStars && palace.minorStars.length > 0 && (
          <div className="mt-1.5 pt-1 border-t border-line/50 flex flex-wrap gap-x-1.5 gap-y-0.5">
            {palace.minorStars.slice(0, 8).map((s) => (
              <StarBadgeRow key={s.id} star={s} showTimeLayer={showTimeLayer} />
            ))}
          </div>
        )}
      </div>

      {/* Bottom footer: DaXian age + 12 Shen */}
      <div className="w-full pt-1.5 mt-2 border-t border-line/60 flex items-center justify-between gap-1 text-[10px] text-ink-muted">
        <span className="truncate">
          {palace.shen.boshi} · {palace.shen.suiqian}
        </span>
        {palace.daXianAge && (
          <span
            className={`shrink-0 font-semibold tabular-nums ${
              palace.isSelectedDaXian ? 'text-cerulean' : 'text-ink'
            }`}
          >
            {palace.daXianAge[0]}–{palace.daXianAge[1]}
          </span>
        )}
      </div>
    </button>
  );
};

export const ChartBoard: React.FC<ChartBoardProps> = ({
  chart,
  selectedBranch,
  onSelectBranch,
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
    // Ordered starting from Mệnh counter-clockwise (Mệnh, Huynh Đệ, Phu Thê...)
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
            <span className="text-xs font-semibold text-vermilion">
              {chart.yinYangGender} · {chart.wuxingJuName}
            </span>
          </div>
          <div className="mt-1.5 text-xs text-ink-muted space-y-0.5">
            <div>Dương lịch: {chart.solarDateText} · {chart.hourBranchName}</div>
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
    <div
      ref={boardRef}
      className="chart-outer-frame bg-paper p-1.5 sm:p-2 overflow-x-auto"
    >
      <div className="min-w-[620px] grid grid-cols-4 grid-rows-4 bg-line/70 gap-[1px]">
        {GRID_POSITIONS.map(({ branch, col, row }) => {
          const p = palaceByBranch.get(branch);
          if (!p) return null;
          return (
            <div
              key={branch}
              style={{ gridColumn: col, gridRow: row }}
              className="bg-surface"
            >
              <PalaceCell
                palace={p}
                isSelected={branch === selectedBranch}
                relation={getRelation(branch)}
                onSelect={() => onSelectBranch(branch)}
                showMinorStars={showMinorStars}
                showTimeLayer={showTimeLayer}
              />
            </div>
          );
        })}

        {/* Center 2x2 Thiên Bàn with Tam Phương Tứ Chính SVG Lines */}
        <div
          style={{ gridColumn: '2 / span 2', gridRow: '2 / span 2' }}
          className="relative bg-paper flex flex-col justify-between p-4 sm:p-5 overflow-hidden border border-line/90"
        >
          {/* Tam Phương Tứ Chính SVG */}
          <svg
            viewBox="0 0 200 200"
            preserveAspectRatio="none"
            className="absolute inset-0 w-full h-full pointer-events-none opacity-45"
            aria-hidden="true"
          >
            {/* Tam Hợp triangle */}
            <polygon
              points={`${pSel[0]},${pSel[1]} ${pTriA[0]},${pTriA[1]} ${pTriB[0]},${pTriB[1]}`}
              fill="rgba(29, 91, 140, 0.05)"
              stroke="#1D5B8C"
              strokeWidth="1.2"
              strokeDasharray="4 3"
            />
            {/* Xung chiếu opposite line */}
            <line
              x1={pSel[0]}
              y1={pSel[1]}
              x2={pOpp[0]}
              y2={pOpp[1]}
              stroke="#B83227"
              strokeWidth="1.5"
            />
            {/* Anchor dots */}
            <circle cx={pSel[0]} cy={pSel[1]} r="3.5" fill="#B83227" />
            <circle cx={pOpp[0]} cy={pOpp[1]} r="2.8" fill="#B83227" />
            <circle cx={pTriA[0]} cy={pTriA[1]} r="2.5" fill="#1D5B8C" />
            <circle cx={pTriB[0]} cy={pTriB[1]} r="2.5" fill="#1D5B8C" />
          </svg>

          {/* Thiên Bàn Content */}
          <div className="relative z-10 text-center">
            <div className="inline-block px-2.5 py-0.5 text-[11px] font-semibold text-vermilion border border-vermilion/40 bg-surface/90 rounded-[2px]">
              Thiên Bàn · Tử Vi Đẩu Số
            </div>
            <h2 className="mt-2 font-serif text-xl sm:text-2xl font-bold text-ink tracking-tight">
              {chart.name}
            </h2>
            <p className="mt-0.5 text-xs sm:text-sm font-semibold text-vermilion">
              {chart.yinYangGender} · {chart.wuxingJuName}
            </p>
          </div>

          <div className="relative z-10 my-3 bg-surface/85 border border-line/80 px-3.5 py-2.5 text-xs space-y-1.5 backdrop-blur-[1px]">
            <div className="flex justify-between gap-2">
              <span className="text-ink-muted">Dương lịch:</span>
              <span className="font-medium text-ink tabular-nums">
                {chart.solarDateText} · {chart.hourBranchName}
              </span>
            </div>
            <div className="flex justify-between gap-2">
              <span className="text-ink-muted">Âm lịch:</span>
              <span className="font-medium text-ink tabular-nums">{chart.lunarDateText}</span>
            </div>
            {chart.fourPillars && (
              <div className="flex justify-between gap-2 pt-1 border-t border-line/60">
                <span className="text-ink-muted">Tứ Trụ:</span>
                <span className="font-semibold text-ink">
                  {chart.fourPillars.join(' · ')}
                </span>
              </div>
            )}
            <div className="flex justify-between gap-2 pt-1 border-t border-line/60">
              <span className="text-ink-muted">Mệnh chủ / Thân chủ:</span>
              <span className="font-semibold text-ink">
                {chart.mingZhu} / {chart.shenZhu}
              </span>
            </div>
            <div className="flex justify-between gap-2">
              <span className="text-ink-muted">Lưu niên đang xem:</span>
              <span className="font-semibold text-jade">
                {chart.selectedYear} ({chart.selectedYearGanZhi} · {chart.selectedYearAge} tuổi mụ)
              </span>
            </div>
            {chart.trueSolarNote && (
              <div className="pt-1 border-t border-line/60 text-[10.5px] text-ink-muted leading-snug">
                {chart.trueSolarNote}
              </div>
            )}
          </div>

          <div className="relative z-10 flex items-center justify-between text-[10.5px] text-ink-muted">
            <span className="inline-flex items-center gap-1.5">
              <span className="inline-block w-3 h-[2px] bg-vermilion" />
              Đối cung ({palaceByBranch.get(oppBranch)?.name})
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="inline-block w-3 border-t border-dashed border-cerulean" />
              Tam hợp ({palaceByBranch.get(triA)?.name}, {palaceByBranch.get(triB)?.name})
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
