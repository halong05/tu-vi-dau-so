import React from 'react';
import { ChevronLeft, ChevronRight, Layers, RotateCcw } from 'lucide-react';
import type { ViChart } from '../engine/ziwei-vi';

interface TimeControlBarProps {
  chart: ViChart;
  showTimeLayer: 'natal' | 'daxian' | 'liunian';
  onChangeTimeLayer: (layer: 'natal' | 'daxian' | 'liunian') => void;
  onSelectDaXian: (index: number) => void;
  onSelectYear: (year: number) => void;
  showMinorStars: boolean;
  onToggleMinorStars: () => void;
  viewMode: 'grid' | 'list';
  onChangeViewMode: (mode: 'grid' | 'list') => void;
}

export const TimeControlBar: React.FC<TimeControlBarProps> = ({
  chart,
  showTimeLayer,
  onChangeTimeLayer,
  onSelectDaXian,
  onSelectYear,
  showMinorStars,
  onToggleMinorStars,
  viewMode,
  onChangeViewMode,
}) => {
  const currentCalendarYear = new Date().getFullYear();

  return (
    <div className="bg-surface border border-line rounded-sm p-3 space-y-2.5">
      {/* Row 1: Layer toggle + Year stepper + View toggles */}
      <div className="flex flex-wrap items-center justify-between gap-2.5">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-muted">
            <Layers className="w-3.5 h-3.5" />
            Tầng vận hạn:
          </span>
          <div className="inline-flex border border-line rounded-sm overflow-hidden text-xs">
            <button
              type="button"
              onClick={() => onChangeTimeLayer('natal')}
              className={`px-3 py-1.5 font-medium transition-colors ${
                showTimeLayer === 'natal'
                  ? 'bg-ink text-white'
                  : 'bg-surface text-ink-muted hover:bg-paper'
              }`}
            >
              Bản mệnh
            </button>
            <button
              type="button"
              onClick={() => onChangeTimeLayer('daxian')}
              className={`px-3 py-1.5 font-medium border-l border-line transition-colors ${
                showTimeLayer === 'daxian'
                  ? 'bg-cerulean text-white'
                  : 'bg-surface text-ink-muted hover:bg-paper'
              }`}
            >
              Đại hạn
            </button>
            <button
              type="button"
              onClick={() => onChangeTimeLayer('liunian')}
              className={`px-3 py-1.5 font-medium border-l border-line transition-colors ${
                showTimeLayer === 'liunian'
                  ? 'bg-jade text-white'
                  : 'bg-surface text-ink-muted hover:bg-paper'
              }`}
            >
              Lưu niên
            </button>
          </div>
        </div>

        {/* Right tools */}
        <div className="flex flex-wrap items-center gap-2">
          {showTimeLayer === 'liunian' && (
            <div className="inline-flex items-center border border-line rounded-sm bg-paper/60 text-xs">
              <button
                type="button"
                onClick={() => onSelectYear(Math.max(chart.birthYear, chart.selectedYear - 1))}
                className="p-1.5 text-ink-muted hover:text-ink hover:bg-paper"
                aria-label="Năm trước"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
              </button>
              <span className="px-2.5 font-semibold text-ink tabular-nums">
                {chart.selectedYear} · {chart.selectedYearGanZhi} ({chart.selectedYearAge} tuổi)
              </span>
              <button
                type="button"
                onClick={() => onSelectYear(Math.min(chart.birthYear + 110, chart.selectedYear + 1))}
                className="p-1.5 text-ink-muted hover:text-ink hover:bg-paper"
                aria-label="Năm sau"
              >
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
              {chart.selectedYear !== currentCalendarYear && (
                <button
                  type="button"
                  onClick={() => onSelectYear(currentCalendarYear)}
                  className="px-2 py-1.5 border-l border-line text-jade hover:bg-jade-soft font-medium inline-flex items-center gap-1"
                  title="Về năm hiện tại"
                >
                  <RotateCcw className="w-3 h-3" />
                  Hiện tại
                </button>
              )}
            </div>
          )}

          <button
            type="button"
            onClick={onToggleMinorStars}
            className={`px-2.5 py-1.5 text-xs font-medium border rounded-sm transition-colors ${
              showMinorStars
                ? 'border-ink bg-ink/5 text-ink'
                : 'border-line text-ink-muted hover:text-ink'
            }`}
          >
            {showMinorStars ? 'Đủ phụ tinh' : 'Gọn sao'}
          </button>

          <div className="inline-flex border border-line rounded-sm overflow-hidden text-xs">
            <button
              type="button"
              onClick={() => onChangeViewMode('grid')}
              className={`px-2.5 py-1.5 font-medium ${
                viewMode === 'grid'
                  ? 'bg-ink text-white'
                  : 'bg-surface text-ink-muted hover:bg-paper'
              }`}
            >
              Lá số 4×4
            </button>
            <button
              type="button"
              onClick={() => onChangeViewMode('list')}
              className={`px-2.5 py-1.5 font-medium border-l border-line ${
                viewMode === 'list'
                  ? 'bg-ink text-white'
                  : 'bg-surface text-ink-muted hover:bg-paper'
              }`}
            >
              Danh sách
            </button>
          </div>
        </div>
      </div>

      {/* Row 2: DaXian Decade Strip (shown when Đại hạn or Lưu niên is selected) */}
      {showTimeLayer !== 'natal' && (
        <div className="pt-2 border-t border-line/70 flex items-center gap-1.5 overflow-x-auto pb-0.5">
          {chart.daXians.slice(0, 10).map((dx) => {
            const active = dx.index === chart.selectedDaXianIndex;
            return (
              <button
                key={dx.index}
                type="button"
                onClick={() => onSelectDaXian(dx.index)}
                className={`shrink-0 px-2.5 py-1 text-left border rounded-sm transition-colors ${
                  active
                    ? 'border-cerulean bg-cerulean text-white'
                    : 'border-line bg-paper/50 text-ink hover:border-ink/40'
                }`}
              >
                <div className="text-[11px] font-semibold tabular-nums leading-tight">
                  {dx.startAge}–{dx.endAge} tuổi
                </div>
                <div
                  className={`text-[10px] leading-tight mt-0.5 ${
                    active ? 'text-white/85' : 'text-ink-muted'
                  }`}
                >
                  {dx.palaceName} · {dx.ganZhi}
                </div>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};
