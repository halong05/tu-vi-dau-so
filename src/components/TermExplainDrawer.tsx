import React, { useEffect, useRef, useState } from 'react';
import { BookOpen, HelpCircle, Search, Sparkles, X } from 'lucide-react';
import {
  AUX_STAR_GLOSSARY,
  BRIGHTNESS_GLOSSARY,
  CONCEPT_GLOSSARY,
  compareJuAndMenh,
  getElementFromJu,
  getNayinByYear,
  lookupAnyStarGlossary,
} from '../data/star-glossary';
import {
  MAJOR_STAR_KNOWLEDGE,
  PALACE_KNOWLEDGE,
  SIHUA_KNOWLEDGE,
} from '../data/tianji-knowledge';
import type { ViChart, ViPalace, ViStar } from '../engine/ziwei-vi';

export type InspectTarget =
  | { kind: 'star'; star: ViStar; palace: ViPalace }
  | { kind: 'shen'; shenName: string; roleLabel: string; palace: ViPalace }
  | { kind: 'concept'; conceptId: string; liveValue?: string }
  | { kind: 'sihua'; key: 'lu' | 'quan' | 'ke' | 'ji' }
  | { kind: 'guide' };

interface TermExplainDrawerProps {
  target: InspectTarget | null;
  chart: ViChart;
  onClose: () => void;
  onSelectConcept: (conceptId: string) => void;
}

export const TermExplainDrawer: React.FC<TermExplainDrawerProps> = ({
  target,
  chart,
  onClose,
  onSelectConcept,
}) => {
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    if (!target) return;
    closeBtnRef.current?.focus();
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [target, onClose]);

  if (!target) return null;

  const nayin = getNayinByYear(chart.raw.lunarInfo.yearStem, chart.raw.lunarInfo.yearBranch);
  const juEl = getElementFromJu(chart.raw.wuxingJu);
  const juMenh = compareJuAndMenh(juEl, nayin.element);

  const renderContent = () => {
    if (target.kind === 'star') {
      const { star, palace } = target;
      const majorKb = MAJOR_STAR_KNOWLEDGE[star.name];
      const auxKb = lookupAnyStarGlossary(star.name);
      const brightKb = star.brightnessFull ? BRIGHTNESS_GLOSSARY[star.brightnessFull] : null;
      const groupLabel =
        star.type === 'major'
          ? 'Chính tinh (14 sao chủ chốt)'
          : auxKb?.group ?? (star.type === 'lucky' ? 'Cát tinh' : star.type === 'sha' ? 'Sát tinh' : 'Phụ tinh');

      return (
        <div className="space-y-4">
          <div className="pb-3 border-b border-line">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="font-serif text-xl font-bold text-ink">{star.name}</h3>
              {star.brightnessFull && (
                <span className="px-2 py-0.5 text-xs font-semibold bg-paper border border-line rounded-[2px] text-ink">
                  {star.brightnessFull} ({star.brightnessShort})
                </span>
              )}
            </div>
            <div className="mt-1 text-xs text-ink-muted">
              {groupLabel} · Đang tọa tại <strong>Cung {palace.name}</strong> ({palace.ganZhi})
            </div>
          </div>

          {/* Meaning */}
          {majorKb ? (
            <div className="space-y-3 text-[13px] leading-relaxed">
              <div className="text-xs font-medium text-ink-muted">
                Ngũ hành: <strong className="text-ink">{majorKb.element}</strong> · {majorKb.nature}
              </div>
              <p className="text-ink">{majorKb.coreMeaning}</p>
              <div className="p-3 bg-paper border border-line rounded-sm text-xs space-y-1.5">
                <div className="font-semibold text-ink">
                  {star.brightnessLevel === 'low'
                    ? 'Khi sao này ở thế yếu / Hãm:'
                    : 'Khi sao này ở thế sáng / Vượng:'}
                </div>
                <p className="text-ink-muted">
                  {star.brightnessLevel === 'low' ? majorKb.dimTrait : majorKb.brightTrait}
                </p>
              </div>
              <div className="p-3 bg-vermilion-soft/60 border-l-2 border-vermilion text-xs text-ink leading-relaxed">
                <strong>Góc nhìn thực tế Thiên Kỷ:</strong> {majorKb.tianjiInsight}
              </div>
            </div>
          ) : auxKb ? (
            <div className="space-y-3 text-[13px] leading-relaxed">
              <div className="inline-block px-2 py-0.5 text-xs font-medium bg-paper border border-line rounded-[2px] text-ink-muted">
                {auxKb.tag}
              </div>
              <p className="text-ink">{auxKb.meaning}</p>
              <div className="p-3 bg-paper border-l-2 border-cerulean text-xs text-ink leading-relaxed">
                <strong>Lời khuyên ứng dụng:</strong> {auxKb.tip}
              </div>
            </div>
          ) : (
            <p className="text-[13px] text-ink-muted leading-relaxed">
              <strong>{star.name}</strong> là một phụ tinh bổ sung sắc thái cho cung{' '}
              <strong>{palace.name}</strong>, tác động nhẹ và chịu sự chi phối của chính tinh tọa
              thủ cùng cung.
            </p>
          )}

          {/* Brightness explanation */}
          {brightKb && (
            <div className="p-3 bg-surface border border-line rounded-sm text-xs space-y-1">
              <div className="font-semibold text-ink">
                Độ sáng "{brightKb.full}" ({brightKb.short}) nghĩa là gì? — {brightKb.summary}
              </div>
              <p className="text-ink-muted leading-relaxed">{brightKb.detail}</p>
            </div>
          )}

          {/* SiHua overlays on this star */}
          {(star.natalSiHua || star.daxianSiHua || star.liunianSiHua || star.selfSiHua) && (
            <div className="space-y-2">
              <div className="text-xs font-bold text-ink">Tứ Hóa đang kích hoạt trên sao này:</div>
              {star.natalSiHua && (
                <div className="p-2.5 bg-vermilion-soft/70 border border-vermilion/25 rounded-sm text-xs">
                  <strong className="text-vermilion">Bản mệnh {star.natalSiHua.full}:</strong>{' '}
                  {SIHUA_KNOWLEDGE[star.natalSiHua.key].tianjiRule}
                </div>
              )}
              {star.daxianSiHua && (
                <div className="p-2.5 bg-cerulean-soft/70 border border-cerulean/25 rounded-sm text-xs">
                  <strong className="text-cerulean">Đại hạn {star.daxianSiHua.full}:</strong>{' '}
                  {SIHUA_KNOWLEDGE[star.daxianSiHua.key].meaning}
                </div>
              )}
              {star.liunianSiHua && (
                <div className="p-2.5 bg-jade-soft/70 border border-jade/25 rounded-sm text-xs">
                  <strong className="text-jade">Lưu niên {chart.selectedYear} {star.liunianSiHua.full}:</strong>{' '}
                  {SIHUA_KNOWLEDGE[star.liunianSiHua.key].meaning}
                </div>
              )}
              {star.selfSiHua && (
                <div className="p-2.5 bg-paper border border-line rounded-sm text-xs">
                  <strong className="text-ink">Tự hóa {star.selfSiHua.full} (↗):</strong> Thiên Can{' '}
                  {palace.stemName} của cung {palace.name} tự kích hoạt {star.selfSiHua.full} lên sao{' '}
                  {star.name} — tính chất bộc lộ rất trực tiếp nhưng cần giữ nhịp để không tiêu tán
                  nhanh.
                </div>
              )}
            </div>
          )}

          {/* Context of this palace */}
          {PALACE_KNOWLEDGE[palace.name] && (
            <div className="p-3 bg-paper/60 border border-line rounded-sm text-xs space-y-1">
              <div className="font-semibold text-ink">
                Ngữ cảnh tại Cung {palace.name} ({PALACE_KNOWLEDGE[palace.name].shortRole})
              </div>
              <p className="text-ink-muted leading-relaxed">
                {PALACE_KNOWLEDGE[palace.name].description}
              </p>
            </div>
          )}
        </div>
      );
    }

    if (target.kind === 'shen') {
      const kb = lookupAnyStarGlossary(target.shenName);
      return (
        <div className="space-y-4">
          <div className="pb-3 border-b border-line">
            <h3 className="font-serif text-xl font-bold text-ink">{target.shenName}</h3>
            <div className="mt-1 text-xs text-ink-muted">
              {target.roleLabel} · Tại Cung <strong>{target.palace.name}</strong> ({target.palace.ganZhi})
            </div>
          </div>
          {kb ? (
            <div className="space-y-3 text-[13px] leading-relaxed">
              <div className="inline-block px-2 py-0.5 text-xs font-medium bg-paper border border-line rounded-[2px] text-ink-muted">
                {kb.tag}
              </div>
              <p className="text-ink">{kb.meaning}</p>
              <div className="p-3 bg-paper border-l-2 border-cerulean text-xs text-ink">
                <strong>Cách ứng dụng:</strong> {kb.tip}
              </div>
            </div>
          ) : (
            <p className="text-xs text-ink-muted">
              Sao thuộc hệ thống Thập Nhị Thần bổ trợ sắc thái cho cung {target.palace.name}.
            </p>
          )}
        </div>
      );
    }

    if (target.kind === 'sihua') {
      const info = SIHUA_KNOWLEDGE[target.key];
      const natalStar = chart.natalSiHua[target.key];
      const dxStar = chart.daxianSiHua?.[target.key];
      const lnStar = chart.liunianSiHua[target.key];

      return (
        <div className="space-y-4">
          <div className="pb-3 border-b border-line">
            <h3 className="font-serif text-xl font-bold text-ink">{info.name}</h3>
            <p className="text-xs text-ink-muted mt-1">Một trong 4 sao biến hóa quan trọng nhất (Tứ Hóa)</p>
          </div>
          <p className="text-[13px] text-ink leading-relaxed">{info.meaning}</p>
          <div className="p-3 bg-vermilion-soft/50 border-l-2 border-vermilion text-xs text-ink leading-relaxed">
            <strong>Nguyên tắc đọc Thiên Kỷ:</strong> {info.tianjiRule}
          </div>
          <div className="p-3 bg-paper border border-line rounded-sm text-xs space-y-1.5">
            <div className="font-semibold text-ink">Trên lá số của {chart.name}:</div>
            <div>• <strong>Bản mệnh ({chart.natalSiHua.stemName}):</strong> {natalStar} {info.name}</div>
            {dxStar && (
              <div>• <strong>Đại hạn hiện tại ({chart.daxianSiHua?.stemName}):</strong> {dxStar} {info.name}</div>
            )}
            <div>• <strong>Lưu niên {chart.selectedYear} ({chart.liunianSiHua.stemName}):</strong> {lnStar} {info.name}</div>
          </div>
        </div>
      );
    }

    if (target.kind === 'concept') {
      const concept = CONCEPT_GLOSSARY.find((c) => c.id === target.conceptId) ?? CONCEPT_GLOSSARY[0];
      return (
        <div className="space-y-4">
          <div className="pb-3 border-b border-line">
            <div className="text-[11px] font-semibold text-cerulean">{concept.category}</div>
            <h3 className="font-serif text-xl font-bold text-ink mt-0.5">{concept.title}</h3>
            <p className="text-xs text-ink-muted mt-1">{concept.shortDesc}</p>
          </div>

          {target.liveValue && (
            <div className="p-3 bg-vermilion-soft/60 border border-vermilion/25 rounded-sm text-xs">
              <div className="text-ink-muted">Giá trị trên lá số đang xem ({chart.name}):</div>
              <div className="font-semibold text-ink mt-0.5">{target.liveValue}</div>
            </div>
          )}

          {concept.id === 'ngu-hanh-cuc' && (
            <div className="p-3 bg-paper border border-line rounded-sm text-xs space-y-1.5">
              <div>
                <strong>Bản mệnh Nạp Âm:</strong> {nayin.name} (hành {nayin.element}) — {nayin.note}
              </div>
              <div>
                <strong>Ngũ Hành Cục:</strong> {chart.wuxingJuName} (hành {juEl})
              </div>
              <div className="pt-1 border-t border-line/70">
                <strong className="text-vermilion">{juMenh.label}:</strong> {juMenh.explanation}
              </div>
            </div>
          )}

          <p className="text-[13px] text-ink leading-relaxed">{concept.detail}</p>

          {concept.example && (
            <div className="p-3 bg-paper border-l-2 border-cerulean text-xs text-ink-muted">
              <strong className="text-ink">Ví dụ:</strong> {concept.example}
            </div>
          )}

          {concept.id === 'do-sang-sao' && (
            <div className="space-y-1.5">
              <div className="text-xs font-semibold text-ink">Chi tiết các mức độ sáng:</div>
              {Object.values(BRIGHTNESS_GLOSSARY).map((b) => (
                <div key={b.full} className="p-2 bg-paper/60 border border-line/80 rounded-[2px] text-xs">
                  <strong className="text-ink">
                    {b.full} ({b.short}) — {b.summary}:
                  </strong>{' '}
                  <span className="text-ink-muted">{b.detail}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      );
    }

    // Guide + full searchable glossary
    const q = searchQuery.trim().toLowerCase();
    const matchedConcepts = CONCEPT_GLOSSARY.filter(
      (c) => !q || c.title.toLowerCase().includes(q) || c.detail.toLowerCase().includes(q)
    );
    const matchedMajor = Object.values(MAJOR_STAR_KNOWLEDGE).filter(
      (s) => !q || s.name.toLowerCase().includes(q) || s.coreMeaning.toLowerCase().includes(q)
    );
    const matchedAux = Object.values(AUX_STAR_GLOSSARY).filter(
      (s) =>
        !q ||
        s.name.toLowerCase().includes(q) ||
        s.shortTag.toLowerCase().includes(q) ||
        s.meaning.toLowerCase().includes(q)
    );

    return (
      <div className="space-y-5">
        {/* 4-step reading guide */}
        <div className="p-3.5 bg-paper border border-line rounded-sm space-y-2">
          <div className="font-serif text-base font-bold text-ink flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 text-vermilion" />
            Cách đọc hiểu 1 lá số trong 4 bước
          </div>
          <ol className="text-xs text-ink-muted space-y-1.5 list-decimal list-inside leading-relaxed">
            <li>
              <strong className="text-ink">Xem Thiên Bàn ở giữa:</strong> Bấm vào từng dòng (Âm
              Dương, Ngũ Hành Cục, Tứ Trụ, Mệnh/Thân chủ) để biết nền tảng cốt cách.
            </li>
            <li>
              <strong className="text-ink">Bấm vào Cung Mệnh, Tài Bạch, Quan Lộc, Thiên Di:</strong>{' '}
              Quan sát đường đỏ (Đối cung) và tam giác xanh (Tam hợp) nối 4 cung với nhau.
            </li>
            <li>
              <strong className="text-ink">Bấm trực tiếp vào bất kỳ tên sao nào:</strong> Cả 14
              chính tinh lẫn hơn 60 phụ tinh đều có giải nghĩa đời thường + độ sáng M/V/Đ/L/B/H.
            </li>
            <li>
              <strong className="text-ink">Mở tab "Luận 5 phần" & chuyển tầng Đại Hạn / Lưu Niên:</strong>{' '}
              Xem tổng hợp toàn lá số và biết giai đoạn nào nên tiến, lúc nào nên giữ nhịp.
            </li>
          </ol>
        </div>

        {/* Search box */}
        <div className="relative">
          <Search className="w-4 h-4 text-ink-faint absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Tìm bất kỳ sao hoặc thuật ngữ nào (VD: Hóa Kỵ, Triệt, Thái Dương...)"
            aria-label="Tìm kiếm thuật ngữ Tử Vi"
            className="w-full h-10 pl-9 pr-3 text-xs bg-surface border border-line rounded-sm text-ink placeholder:text-ink-faint"
          />
        </div>

        {/* Concepts */}
        {matchedConcepts.length > 0 && (
          <div className="space-y-2">
            <h4 className="text-xs font-bold text-ink">Khái niệm & ký hiệu trên lá số ({matchedConcepts.length})</h4>
            <div className="space-y-1.5">
              {matchedConcepts.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => onSelectConcept(c.id)}
                  className="w-full text-left p-2.5 bg-paper/50 hover:bg-paper border border-line rounded-sm transition-colors"
                >
                  <div className="text-xs font-semibold text-ink">{c.title}</div>
                  <div className="text-[11px] text-ink-muted mt-0.5">{c.shortDesc}</div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* 14 Major stars */}
        {matchedMajor.length > 0 && (
          <div className="space-y-2">
            <h4 className="text-xs font-bold text-ink">14 Chính Tinh ({matchedMajor.length})</h4>
            <div className="space-y-1.5">
              {matchedMajor.map((s) => (
                <div key={s.name} className="p-2.5 bg-surface border border-line rounded-sm text-xs">
                  <div className="flex items-center justify-between">
                    <strong className="font-serif text-sm text-ink">{s.name}</strong>
                    <span className="text-[11px] text-ink-muted">{s.element}</span>
                  </div>
                  <p className="text-ink-muted mt-1 leading-relaxed">{s.coreMeaning}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Aux stars */}
        {matchedAux.length > 0 && (
          <div className="space-y-2">
            <h4 className="text-xs font-bold text-ink">Phụ tinh, Sát tinh & Thập Nhị Thần ({matchedAux.length})</h4>
            <div className="space-y-1.5">
              {matchedAux.slice(0, q ? 50 : 18).map((s) => (
                <div key={s.name} className="p-2.5 bg-paper/45 border border-line rounded-sm text-xs">
                  <div className="flex items-center justify-between gap-2">
                    <strong className="text-ink">{s.name}</strong>
                    <span className="text-[10.5px] text-ink-muted">{s.group} · {s.shortTag}</span>
                  </div>
                  <p className="text-ink-muted mt-1 leading-relaxed">{s.meaning}</p>
                </div>
              ))}
              {!q && matchedAux.length > 18 && (
                <p className="text-[11px] text-ink-faint text-center py-1">
                  Gõ tên sao vào ô tìm kiếm phía trên để tra đủ toàn bộ {matchedAux.length} phụ tinh & Thập Nhị Thần.
                </p>
              )}
            </div>
          </div>
        )}

        {matchedConcepts.length === 0 && matchedMajor.length === 0 && matchedAux.length === 0 && (
          <div className="p-4 text-center text-xs text-ink-muted border border-dashed border-line rounded-sm">
            Không tìm thấy thuật ngữ "{searchQuery}". Hãy thử tìm tên sao (VD: Tử Vi, Lộc Tồn, Tuần Không, Hóa Kỵ).
          </div>
        )}
      </div>
    );
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-ink/40 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Giải thích chi tiết thuật ngữ Tử Vi"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-md bg-surface h-full border-l border-line flex flex-col">
        <div className="px-4 py-3.5 border-b border-line flex items-center justify-between bg-paper/80">
          <div className="flex items-center gap-2">
            {target.kind === 'guide' ? (
              <BookOpen className="w-4 h-4 text-vermilion" />
            ) : (
              <HelpCircle className="w-4 h-4 text-vermilion" />
            )}
            <h2 className="font-serif text-base font-bold text-ink">
              {target.kind === 'guide' ? 'Cẩm nang & Từ điển lá số' : 'Giải thích chi tiết'}
            </h2>
          </div>
          <div className="flex items-center gap-1">
            {target.kind !== 'guide' && (
              <button
                type="button"
                onClick={() => onSelectConcept('__guide__')}
                className="px-2 py-1 text-[11px] font-medium text-cerulean hover:bg-cerulean-soft rounded-[2px]"
              >
                Mở Từ điển
              </button>
            )}
            <button
              ref={closeBtnRef}
              type="button"
              onClick={onClose}
              className="p-1.5 text-ink-muted hover:text-ink rounded-[2px]"
              aria-label="Đóng bảng giải thích"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-4 sm:p-5">{renderContent()}</div>
      </div>
    </div>
  );
};
