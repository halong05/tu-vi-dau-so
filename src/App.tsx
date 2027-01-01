import React, { useEffect, useMemo, useRef, useState } from 'react';
import html2canvas from 'html2canvas';
import {
  BookOpen,
  Bookmark,
  Check,
  Download,
  ExternalLink,
  HelpCircle,
  Plus,
  Share2,
  Trash2,
  X,
} from 'lucide-react';
import { BirthForm } from './components/BirthForm';
import { ChartBoard } from './components/ChartBoard';
import { TimeControlBar } from './components/TimeControlBar';
import { AnalysisPanel } from './components/AnalysisPanel';
import { TermExplainDrawer, type InspectTarget } from './components/TermExplainDrawer';
import {
  buildVietnameseChart,
  type ChartFormInput,
  type ViChart,
} from './engine/ziwei-vi';

const STORAGE_SAVED_KEY = 'tuvi-thienky-saved-v1';
const STORAGE_LAST_KEY = 'tuvi-thienky-last-v1';

const DEFAULT_INPUT: ChartFormInput = {
  name: 'Nguyễn Minh Quân',
  gender: 'male',
  calendarMode: 'solar',
  year: 1995,
  month: 8,
  day: 15,
  isLeapMonth: false,
  useClockTime: true,
  clockHour: 9,
  clockMinute: 30,
  hourBranch: 5,
  useTrueSolarTime: true,
  cityName: 'Hà Nội',
  longitude: 105.85,
  utcOffset: 7,
  lateZishiNextDay: true,
};

interface SavedChartItem {
  id: string;
  savedAt: string;
  input: ChartFormInput;
}

function parseInputFromUrl(): ChartFormInput | null {
  try {
    const params = new URLSearchParams(window.location.search);
    const y = Number(params.get('y'));
    const m = Number(params.get('m'));
    const d = Number(params.get('d'));
    if (!y || !m || !d) return null;
    const gender = params.get('g') === 'female' ? 'female' : 'male';
    const calendarMode = params.get('cal') === 'lunar' ? 'lunar' : 'solar';
    const isLeapMonth = params.get('leap') === '1';
    const useClockTime = params.get('mode') !== 'branch';
    const clockHour = Number(params.get('hh') ?? 9);
    const clockMinute = Number(params.get('mm') ?? 30);
    const hourBranch = Number(params.get('hb') ?? 5);
    const useTrueSolarTime = params.get('tst') !== '0';
    const lateZishiNextDay = params.get('lz') !== '0';
    const cityName = params.get('city') || 'Hà Nội';
    const longitude = Number(params.get('lon') ?? 105.85);
    const utcOffset = Number(params.get('tz') ?? 7);
    const name = params.get('n') || 'Lá số Tử Vi';

    return {
      name,
      gender,
      calendarMode,
      year: y,
      month: m,
      day: d,
      isLeapMonth,
      useClockTime,
      clockHour: Number.isFinite(clockHour) ? clockHour : 9,
      clockMinute: Number.isFinite(clockMinute) ? clockMinute : 30,
      hourBranch: Number.isFinite(hourBranch) ? hourBranch : 5,
      useTrueSolarTime,
      cityName,
      longitude: Number.isFinite(longitude) ? longitude : 105.85,
      utcOffset: Number.isFinite(utcOffset) ? utcOffset : 7,
      lateZishiNextDay,
    };
  } catch {
    return null;
  }
}

function buildShareUrl(input: ChartFormInput): string {
  const params = new URLSearchParams();
  params.set('n', input.name || 'Đương số');
  params.set('g', input.gender);
  params.set('cal', input.calendarMode);
  params.set('y', String(input.year));
  params.set('m', String(input.month));
  params.set('d', String(input.day));
  if (input.isLeapMonth) params.set('leap', '1');
  if (input.useClockTime) {
    params.set('mode', 'clock');
    params.set('hh', String(input.clockHour));
    params.set('mm', String(input.clockMinute));
  } else {
    params.set('mode', 'branch');
    params.set('hb', String(input.hourBranch));
  }
  params.set('tst', input.useTrueSolarTime ? '1' : '0');
  params.set('lz', input.lateZishiNextDay ? '1' : '0');
  params.set('city', input.cityName);
  params.set('lon', String(input.longitude));
  params.set('tz', String(input.utcOffset));
  return `${window.location.origin}${window.location.pathname}?${params.toString()}`;
}

export default function App() {
  const [formInput, setFormInput] = useState<ChartFormInput>(() => {
    const fromUrl = parseInputFromUrl();
    if (fromUrl) return fromUrl;
    try {
      const savedLast = localStorage.getItem(STORAGE_LAST_KEY);
      if (savedLast) return JSON.parse(savedLast) as ChartFormInput;
    } catch {
      // ignore storage errors
    }
    return DEFAULT_INPUT;
  });

  const [selectedYear, setSelectedYear] = useState<number>(() => new Date().getFullYear());
  const [selectedDaXianIndex, setSelectedDaXianIndex] = useState<number | undefined>(undefined);
  const [selectedBranch, setSelectedBranch] = useState<number | null>(null);
  const [showTimeLayer, setShowTimeLayer] = useState<'natal' | 'daxian' | 'liunian'>('liunian');
  const [showMinorStars, setShowMinorStars] = useState<boolean>(true);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>(() =>
    typeof window !== 'undefined' && window.innerWidth < 640 ? 'list' : 'grid'
  );

  const [isFormOpen, setIsFormOpen] = useState<boolean>(false);
  const [isSavedOpen, setIsSavedOpen] = useState<boolean>(false);
  const [inspectTarget, setInspectTarget] = useState<InspectTarget | null>(null);
  const [savedCharts, setSavedCharts] = useState<SavedChartItem[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_SAVED_KEY);
      return raw ? (JSON.parse(raw) as SavedChartItem[]) : [];
    } catch {
      return [];
    }
  });

  const [copiedLink, setCopiedLink] = useState<boolean>(false);
  const [exportingPng, setExportingPng] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const boardRef = useRef<HTMLDivElement | null>(null);

  const chart: ViChart | null = useMemo(() => {
    try {
      setErrorMsg(null);
      return buildVietnameseChart(formInput, {
        selectedYear,
        selectedDaXianIndex,
      });
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Lỗi khi tính toán lá số.');
      return null;
    }
  }, [formInput, selectedYear, selectedDaXianIndex]);

  const activeBranch = selectedBranch ?? chart?.mingGongBranch ?? 0;

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_LAST_KEY, JSON.stringify(formInput));
    } catch {
      // ignore
    }
  }, [formInput]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_SAVED_KEY, JSON.stringify(savedCharts));
    } catch {
      // ignore
    }
  }, [savedCharts]);

  const handleApplyForm = (nextInput: ChartFormInput) => {
    const nextChart = buildVietnameseChart(nextInput, {
      selectedYear: new Date().getFullYear(),
    });
    setFormInput(nextInput);
    setSelectedYear(new Date().getFullYear());
    setSelectedDaXianIndex(undefined);
    setSelectedBranch(nextChart.mingGongBranch);
    setIsFormOpen(false);
    const url = buildShareUrl(nextInput);
    window.history.replaceState(null, '', url);
  };

  const handleSelectDaXian = (dxIndex: number) => {
    setSelectedDaXianIndex(dxIndex);
    if (chart) {
      const dx = chart.daXians[dxIndex];
      if (dx) {
        setSelectedBranch(dx.palaceBranch);
        if (selectedYear < dx.startYear || selectedYear > dx.endYear) {
          setSelectedYear(dx.startYear);
        }
      }
    }
  };

  const handleSelectYear = (year: number) => {
    setSelectedYear(year);
    setSelectedDaXianIndex(undefined);
  };

  const handleSaveCurrentChart = () => {
    const item: SavedChartItem = {
      id: `${Date.now()}`,
      savedAt: new Date().toLocaleDateString('vi-VN'),
      input: formInput,
    };
    setSavedCharts((prev) => [item, ...prev.slice(0, 29)]);
    setIsSavedOpen(true);
  };

  const handleDeleteSaved = (id: string) => {
    setSavedCharts((prev) => prev.filter((item) => item.id !== id));
  };

  const handleCopyShareLink = async () => {
    const url = buildShareUrl(formInput);
    try {
      await navigator.clipboard.writeText(url);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2200);
    } catch {
      window.prompt('Sao chép đường dẫn lá số:', url);
    }
  };

  const handleDownloadPng = async () => {
    if (!boardRef.current || !chart) return;
    setExportingPng(true);
    try {
      const canvas = await html2canvas(boardRef.current, {
        scale: 2,
        backgroundColor: '#F8F7F2',
        useCORS: true,
      });
      const link = document.createElement('a');
      const safeName = chart.name.toLowerCase().replace(/[^a-z0-9]+/gi, '-') || 'la-so-tu-vi';
      link.download = `tu-vi-${safeName}-${chart.birthYear}.png`;
      link.href = canvas.toDataURL('image/png');
      link.click();
    } finally {
      setExportingPng(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-paper text-ink">
      {/* Top Navigation */}
      <header className="sticky top-0 z-30 bg-paper/95 backdrop-blur-sm border-b border-line">
        <div className="max-w-[1440px] mx-auto px-3 sm:px-5 h-14 flex items-center justify-between gap-2 sm:gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-7 h-7 bg-vermilion text-white font-serif font-bold text-sm flex items-center justify-center rounded-[2px] shrink-0">
              TV
            </div>
            <div className="min-w-0">
              <h1 className="font-serif text-base sm:text-lg font-bold text-ink leading-tight truncate">
                Tử Vi Thiên Kỷ
              </h1>
              <p className="hidden sm:block text-[11px] text-ink-muted leading-none mt-0.5">
                Lập lá số &amp; giải thích từng chi tiết thuần Tiếng Việt
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={() => setIsFormOpen(true)}
              className="h-9 px-3 bg-vermilion hover:bg-vermilion/90 text-white text-xs sm:text-sm font-semibold rounded-sm inline-flex items-center gap-1.5 transition-colors"
            >
              <Plus className="w-4 h-4" />
              <span>Lập lá số mới</span>
            </button>

            <button
              type="button"
              onClick={() => setInspectTarget({ kind: 'guide' })}
              className="h-9 px-2.5 border border-line bg-surface hover:bg-paper text-xs font-medium text-ink rounded-sm inline-flex items-center gap-1.5"
              title="Cẩm nang cách đọc & Từ điển tra cứu mọi sao"
            >
              <BookOpen className="w-3.5 h-3.5 text-cerulean" />
              <span className="hidden sm:inline">Cách đọc &amp; Từ điển</span>
            </button>

            <button
              type="button"
              onClick={() => setIsSavedOpen(true)}
              className="h-9 px-2.5 border border-line bg-surface hover:bg-paper text-xs font-medium text-ink rounded-sm inline-flex items-center gap-1.5"
              title="Danh sách lá số đã lưu"
            >
              <Bookmark className="w-3.5 h-3.5" />
              <span className="hidden md:inline">Đã lưu ({savedCharts.length})</span>
            </button>

            <button
              type="button"
              onClick={handleCopyShareLink}
              className="h-9 px-2.5 border border-line bg-surface hover:bg-paper text-xs font-medium text-ink rounded-sm inline-flex items-center gap-1.5"
              title="Sao chép link lá số này"
            >
              {copiedLink ? (
                <>
                  <Check className="w-3.5 h-3.5 text-jade" />
                  <span className="hidden md:inline text-jade">Đã chép</span>
                </>
              ) : (
                <>
                  <Share2 className="w-3.5 h-3.5" />
                  <span className="hidden md:inline">Chia sẻ</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handleDownloadPng}
              disabled={exportingPng || !chart}
              className="h-9 px-2.5 border border-line bg-surface hover:bg-paper text-xs font-medium text-ink rounded-sm inline-flex items-center gap-1.5 disabled:opacity-50"
              title="Tải ảnh lá số PNG"
            >
              <Download className="w-3.5 h-3.5" />
              <span className="hidden lg:inline">{exportingPng ? 'Đang xuất...' : 'Tải ảnh'}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Workspace */}
      <main className="flex-1 max-w-[1440px] w-full mx-auto px-3 sm:px-5 py-4 sm:py-5 space-y-3.5">
        {errorMsg && (
          <div className="p-4 bg-vermilion-soft border border-vermilion/30 text-sm text-vermilion rounded-sm">
            {errorMsg}
          </div>
        )}

        {chart && (
          <>
            <TimeControlBar
              chart={chart}
              showTimeLayer={showTimeLayer}
              onChangeTimeLayer={setShowTimeLayer}
              onSelectDaXian={handleSelectDaXian}
              onSelectYear={handleSelectYear}
              showMinorStars={showMinorStars}
              onToggleMinorStars={() => setShowMinorStars((v) => !v)}
              viewMode={viewMode}
              onChangeViewMode={setViewMode}
            />

            {/* Subtle interactive discovery hint */}
            <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-1.5 bg-cerulean-soft/55 border border-cerulean/20 rounded-sm text-xs text-ink">
              <span className="inline-flex items-center gap-1.5">
                <HelpCircle className="w-3.5 h-3.5 text-cerulean shrink-0" />
                Bấm vào <strong>bất kỳ tên sao</strong>, <strong>ô cung</strong> hay{' '}
                <strong>dòng thông tin nào trong Thiên Bàn</strong> để xem giải thích ý nghĩa ngay.
              </span>
              <button
                type="button"
                onClick={() => setInspectTarget({ kind: 'guide' })}
                className="text-cerulean font-semibold hover:underline shrink-0"
              >
                Hướng dẫn 4 bước đọc lá số
              </button>
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 items-start">
              {/* Left: 4x4 Lá Số Grid */}
              <div className="xl:col-span-8 space-y-2.5">
                <ChartBoard
                  chart={chart}
                  selectedBranch={activeBranch}
                  onSelectBranch={setSelectedBranch}
                  onInspect={setInspectTarget}
                  showMinorStars={showMinorStars}
                  showTimeLayer={showTimeLayer}
                  viewMode={viewMode}
                  boardRef={boardRef}
                />

                {/* Interactive Legend bar (every symbol explains itself on click) */}
                <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-2 bg-surface border border-line rounded-sm text-[11px] text-ink-muted">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
                    <button
                      type="button"
                      onClick={() => setInspectTarget({ kind: 'sihua', key: 'lu' })}
                      className="inline-flex items-center gap-1 hover:text-ink"
                    >
                      <span className="px-1 bg-jade text-white rounded-[2px] text-[9.5px] font-semibold">
                        Lộc
                      </span>
                      <span className="underline decoration-dotted">Hóa Lộc</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setInspectTarget({ kind: 'sihua', key: 'quan' })}
                      className="inline-flex items-center gap-1 hover:text-ink"
                    >
                      <span className="px-1 bg-vermilion text-white rounded-[2px] text-[9.5px] font-semibold">
                        Quyền
                      </span>
                      <span className="underline decoration-dotted">Hóa Quyền</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setInspectTarget({ kind: 'sihua', key: 'ke' })}
                      className="inline-flex items-center gap-1 hover:text-ink"
                    >
                      <span className="px-1 bg-cerulean text-white rounded-[2px] text-[9.5px] font-semibold">
                        Khoa
                      </span>
                      <span className="underline decoration-dotted">Hóa Khoa</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setInspectTarget({ kind: 'sihua', key: 'ji' })}
                      className="inline-flex items-center gap-1 hover:text-ink"
                    >
                      <span className="px-1 bg-ochre text-white rounded-[2px] text-[9.5px] font-semibold">
                        Kỵ
                      </span>
                      <span className="underline decoration-dotted">Hóa Kỵ</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setInspectTarget({ kind: 'concept', conceptId: 'tu-hoa-xuat' })}
                      className="hover:text-ink underline decoration-dotted"
                    >
                      ↗ Tự hóa
                    </button>
                    <button
                      type="button"
                      onClick={() => setInspectTarget({ kind: 'concept', conceptId: 'do-sang-sao' })}
                      className="hover:text-ink underline decoration-dotted"
                    >
                      M/V/Đ/L/B/H: Độ sáng sao
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={handleSaveCurrentChart}
                    className="text-ink font-medium hover:text-vermilion inline-flex items-center gap-1"
                  >
                    <Bookmark className="w-3 h-3" />
                    Lưu lá số này
                  </button>
                </div>
              </div>

              {/* Right: Analysis Panel */}
              <div className="xl:col-span-4">
                <AnalysisPanel
                  chart={chart}
                  selectedBranch={activeBranch}
                  onSelectBranch={setSelectedBranch}
                  onInspect={setInspectTarget}
                />
              </div>
            </div>
          </>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-line bg-surface/70 mt-8">
        <div className="max-w-[1440px] mx-auto px-4 py-4 flex flex-wrap items-center justify-between gap-3 text-xs text-ink-muted">
          <div>
            <strong>Tử Vi Thiên Kỷ</strong> · Thuật toán lập lá số &amp; cách cục dựa trên mã nguồn mở{' '}
            <a
              href="https://github.com/Renhuai123/ziwei-doushu"
              target="_blank"
              rel="noreferrer"
              className="text-cerulean hover:underline font-medium inline-flex items-center gap-0.5"
            >
              Renhuai123/ziwei-doushu
              <ExternalLink className="w-3 h-3" />
            </a>{' '}
            (MIT License).
          </div>
          <div className="flex items-center gap-3">
            <a
              href="https://github.com/halong05/tu-vi-dau-so"
              target="_blank"
              rel="noreferrer"
              className="text-ink hover:text-vermilion font-medium inline-flex items-center gap-1"
            >
              Mã nguồn GitHub
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>
      </footer>

      {/* Interactive Term / Star / Guide Drawer */}
      {chart && (
        <TermExplainDrawer
          target={inspectTarget}
          chart={chart}
          onClose={() => setInspectTarget(null)}
          onSelectConcept={(conceptId) => {
            if (conceptId === '__guide__') {
              setInspectTarget({ kind: 'guide' });
            } else {
              setInspectTarget({ kind: 'concept', conceptId });
            }
          }}
        />
      )}

      {/* Birth Form Modal */}
      {isFormOpen && (
        <div
          className="fixed inset-0 z-50 bg-ink/45 backdrop-blur-[1px] flex items-center justify-center p-3 sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Nhập thông tin lập lá số"
        >
          <BirthForm
            initialValue={formInput}
            onSubmit={handleApplyForm}
            onCancel={() => setIsFormOpen(false)}
            isModal
          />
        </div>
      )}

      {/* Saved Charts Drawer */}
      {isSavedOpen && (
        <div
          className="fixed inset-0 z-50 bg-ink/40 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Lá số đã lưu"
        >
          <div className="w-full max-w-sm bg-surface h-full border-l border-line flex flex-col">
            <div className="px-4 py-3.5 border-b border-line flex items-center justify-between bg-paper/70">
              <div>
                <h2 className="font-serif text-base font-bold text-ink">Lá số đã lưu</h2>
                <p className="text-[11px] text-ink-muted">Lưu trữ cục bộ ngay trên trình duyệt này</p>
              </div>
              <button
                type="button"
                onClick={() => setIsSavedOpen(false)}
                className="p-1.5 text-ink-muted hover:text-ink"
                aria-label="Đóng danh sách"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-3 space-y-2">
              {savedCharts.length === 0 ? (
                <div className="p-5 text-center text-xs text-ink-muted border border-dashed border-line rounded-sm">
                  Chưa có lá số nào được lưu. Bấm <strong>Lưu lá số này</strong> ở góc dưới lá số để
                  mở lại nhanh bất cứ lúc nào.
                </div>
              ) : (
                savedCharts.map((item) => (
                  <div
                    key={item.id}
                    className="p-3 border border-line rounded-sm bg-paper/45 hover:border-ink/40 flex items-center justify-between gap-2"
                  >
                    <button
                      type="button"
                      onClick={() => {
                        handleApplyForm(item.input);
                        setIsSavedOpen(false);
                      }}
                      className="text-left flex-1 min-w-0"
                    >
                      <div className="text-sm font-semibold text-ink truncate">
                        {item.input.name || 'Đương số'}
                      </div>
                      <div className="text-[11px] text-ink-muted mt-0.5">
                        {item.input.gender === 'male' ? 'Nam' : 'Nữ'} · {item.input.day}/
                        {item.input.month}/{item.input.year} (
                        {item.input.calendarMode === 'lunar' ? 'ÂL' : 'DL'}) · {item.input.cityName}
                      </div>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteSaved(item.id)}
                      className="p-1.5 text-ink-faint hover:text-vermilion"
                      aria-label="Xóa lá số"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))
              )}
            </div>

            <div className="p-3 border-t border-line bg-paper/50">
              <button
                type="button"
                onClick={handleSaveCurrentChart}
                className="w-full h-9 bg-ink hover:bg-ink/90 text-white text-xs font-semibold rounded-sm"
              >
                Lưu lá số hiện tại
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
