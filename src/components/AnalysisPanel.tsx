import React, { useState } from 'react';
import { Award, BookOpen, Compass, ExternalLink, Info, Sparkles } from 'lucide-react';
import type { ViChart, ViPalace, ViSiHuaSet } from '../engine/ziwei-vi';
import {
  MAJOR_STAR_KNOWLEDGE,
  PALACE_KNOWLEDGE,
  SIHUA_KNOWLEDGE,
} from '../data/tianji-knowledge';

interface AnalysisPanelProps {
  chart: ViChart;
  selectedBranch: number;
  onSelectBranch: (branch: number) => void;
}

type TabKey = 'palace' | 'patterns' | 'overview';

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

const SiHuaTableCard: React.FC<{ set: ViSiHuaSet }> = ({ set }) => (
  <div className="border border-line rounded-sm bg-paper/45 p-3">
    <div className="flex items-center justify-between mb-2">
      <span className="text-xs font-semibold text-ink">{set.label}</span>
      <span className="text-[11px] font-medium text-ink-muted">Can {set.stemName}</span>
    </div>
    <div className="grid grid-cols-2 gap-1.5 text-xs">
      <div className="flex items-center justify-between px-2 py-1 bg-jade-soft border border-jade/20 rounded-[2px]">
        <span className="text-jade font-semibold">Hóa Lộc</span>
        <span className="text-ink font-medium">{set.lu}</span>
      </div>
      <div className="flex items-center justify-between px-2 py-1 bg-vermilion-soft border border-vermilion/20 rounded-[2px]">
        <span className="text-vermilion font-semibold">Hóa Quyền</span>
        <span className="text-ink font-medium">{set.quan}</span>
      </div>
      <div className="flex items-center justify-between px-2 py-1 bg-cerulean-soft border border-cerulean/20 rounded-[2px]">
        <span className="text-cerulean font-semibold">Hóa Khoa</span>
        <span className="text-ink font-medium">{set.ke}</span>
      </div>
      <div className="flex items-center justify-between px-2 py-1 bg-ochre-soft border border-ochre/20 rounded-[2px]">
        <span className="text-ochre font-semibold">Hóa Kỵ</span>
        <span className="text-ink font-medium">{set.ji}</span>
      </div>
    </div>
  </div>
);

export const AnalysisPanel: React.FC<AnalysisPanelProps> = ({
  chart,
  selectedBranch,
  onSelectBranch,
}) => {
  const [activeTab, setActiveTab] = useState<TabKey>('palace');

  const palaceByBranch = new Map<number, ViPalace>();
  chart.palaces.forEach((p) => palaceByBranch.set(p.branch, p));

  const palace = palaceByBranch.get(selectedBranch) ?? chart.palaces[0];
  const oppPalace = palaceByBranch.get(palace.oppositeBranch);
  const triPalaceA = palaceByBranch.get(palace.triadBranches[0]);
  const triPalaceB = palaceByBranch.get(palace.triadBranches[1]);
  const palaceInfo = PALACE_KNOWLEDGE[palace.name];

  // Stars to explain: either this palace's major stars, or borrowed stars from opposite palace if Vô Chính Diệu
  const starsToExplain =
    palace.majorStars.length > 0
      ? palace.majorStars.map((s) => ({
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
          name: s.name,
          brightnessFull: s.brightnessFull,
          brightnessLevel: s.brightnessLevel,
          natalSiHua: s.natalSiHua,
          daxianSiHua: s.daxianSiHua,
          liunianSiHua: s.liunianSiHua,
          selfSiHua: null,
          isBorrowed: true,
        }));

  return (
    <aside className="bg-surface border border-line rounded-sm flex flex-col overflow-hidden">
      {/* Tabs */}
      <div className="grid grid-cols-3 border-b border-line bg-paper/70 text-xs font-semibold">
        <button
          type="button"
          onClick={() => setActiveTab('palace')}
          className={`py-3 px-2 flex items-center justify-center gap-1.5 border-b-2 transition-colors ${
            activeTab === 'palace'
              ? 'border-vermilion text-ink bg-surface'
              : 'border-transparent text-ink-muted hover:text-ink'
          }`}
        >
          <Compass className="w-3.5 h-3.5" />
          Cung đang chọn
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('patterns')}
          className={`py-3 px-2 flex items-center justify-center gap-1.5 border-b-2 transition-colors ${
            activeTab === 'patterns'
              ? 'border-vermilion text-ink bg-surface'
              : 'border-transparent text-ink-muted hover:text-ink'
          }`}
        >
          <Award className="w-3.5 h-3.5" />
          Cách cục ({chart.patterns.length})
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('overview')}
          className={`py-3 px-2 flex items-center justify-center gap-1.5 border-b-2 transition-colors ${
            activeTab === 'overview'
              ? 'border-vermilion text-ink bg-surface'
              : 'border-transparent text-ink-muted hover:text-ink'
          }`}
        >
          <BookOpen className="w-3.5 h-3.5" />
          Tổng quan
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
                  <h3 className="font-serif text-xl font-bold text-ink">
                    Cung {palace.name}
                  </h3>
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
                <div className="text-[11px] font-semibold text-ink-muted">
                  Tam Phương Tứ Chính (bấm để chuyển nhanh):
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

            {/* Vô Chính Diệu banner */}
            {palace.isEmpty && (
              <div className="p-3 bg-ochre-soft/80 border border-ochre/25 rounded-sm text-xs text-ink leading-relaxed">
                <strong className="text-ochre">Cung Vô Chính Diệu (không có chính tinh):</strong>{' '}
                Theo nguyên tắc Tử Vi Đẩu Số, cung này mượn chính tinh từ đối cung{' '}
                <strong>{oppPalace?.name}</strong> (
                {palace.borrowedStars.length > 0 ? palace.borrowedStars.join(', ') : 'không có'}) để
                luận đoán nền tảng, đồng thời tính linh hoạt và ảnh hưởng của môi trường bên ngoài sẽ
                rất rõ rệt.
              </div>
            )}

            {/* Self SiHua notice */}
            {palace.selfSihuaList.length > 0 && (
              <div className="p-3 bg-paper border border-line rounded-sm text-xs space-y-1">
                <div className="font-semibold text-ink">
                  Tự Hóa tại cung (Can {palace.stemName} kích hoạt chính sao trong cung):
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

            {/* Major stars deep Thiên Kỷ explanation */}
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
                          <span className="px-1.5 py-0.5 text-[10.5px] font-semibold bg-surface border border-line text-ink rounded-[2px]">
                            {st.brightnessFull}
                          </span>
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

                    {/* Active SiHua pills for this star */}
                    {(st.natalSiHua || st.daxianSiHua || st.liunianSiHua) && (
                      <div className="flex flex-wrap gap-1.5">
                        {st.natalSiHua && (
                          <span className="px-2 py-0.5 text-[11px] font-semibold bg-vermilion-soft text-vermilion border border-vermilion/25 rounded-[2px]">
                            Bản mệnh {st.natalSiHua.full}
                          </span>
                        )}
                        {st.daxianSiHua && (
                          <span className="px-2 py-0.5 text-[11px] font-semibold bg-cerulean-soft text-cerulean border border-cerulean/25 rounded-[2px]">
                            Đại hạn {st.daxianSiHua.full}
                          </span>
                        )}
                        {st.liunianSiHua && (
                          <span className="px-2 py-0.5 text-[11px] font-semibold bg-jade-soft text-jade border border-jade/25 rounded-[2px]">
                            Lưu niên {st.liunianSiHua.full}
                          </span>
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

            {/* Lucky / Sha / Minor stars summary in palace */}
            <div className="pt-3 border-t border-line space-y-2 text-xs">
              <div className="font-semibold text-ink">Các phụ tinh & vòng Thập Nhị Thần trong cung</div>
              {palace.luckyStars.length > 0 && (
                <div className="text-ink-muted">
                  <span className="font-semibold text-jade">Cát tinh: </span>
                  {palace.luckyStars
                    .map((s) => `${s.name}${s.brightnessFull ? ` (${s.brightnessFull})` : ''}`)
                    .join(', ')}
                </div>
              )}
              {palace.shaStars.length > 0 && (
                <div className="text-ink-muted">
                  <span className="font-semibold text-vermilion">Sát tinh: </span>
                  {palace.shaStars
                    .map((s) => `${s.name}${s.brightnessFull ? ` (${s.brightnessFull})` : ''}`)
                    .join(', ')}
                </div>
              )}
              {palace.minorStars.length > 0 && (
                <div className="text-ink-muted leading-relaxed">
                  <span className="font-semibold text-ink">Tạp diệu: </span>
                  {palace.minorStars.map((s) => s.name).join(', ')}
                </div>
              )}
              <div className="text-ink-muted">
                <span className="font-semibold text-ink">Thập Nhị Thần: </span>
                Bác Sĩ ({palace.shen.boshi}) · Thái Tuế ({palace.shen.suiqian}) · Tướng Tinh (
                {palace.shen.jiangqian})
              </div>
            </div>
          </>
        )}

        {activeTab === 'patterns' && (
          <div className="space-y-3.5">
            <div className="text-xs text-ink-muted leading-relaxed">
              Hệ thống tự động quét hơn 70 bộ luật cách cục cổ truyền (Định Quý, Định Phú, Định Bần,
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
            {/* Basic profile */}
            <div className="p-3.5 bg-paper/60 border border-line rounded-sm space-y-2 text-xs">
              <div className="font-serif text-base font-bold text-ink">Hồ sơ Bản Mệnh</div>
              <div className="grid grid-cols-2 gap-y-1.5 gap-x-3">
                <div className="text-ink-muted">Âm dương / Giới:</div>
                <div className="font-semibold text-ink">{chart.yinYangGender}</div>
                <div className="text-ink-muted">Ngũ Hành Cục:</div>
                <div className="font-semibold text-vermilion">{chart.wuxingJuName}</div>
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
                      <div key={label} className="bg-surface border border-line py-1.5 rounded-[2px]">
                        <div className="text-[10px] text-ink-faint">{label}</div>
                        <div className="font-semibold text-ink mt-0.5">{chart.fourPillars![idx]}</div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* 3-layer SiHua tables */}
            <div className="space-y-2.5">
              <h4 className="text-xs font-bold text-ink">Đối chiếu Tứ Hóa 3 tầng</h4>
              <SiHuaTableCard set={chart.natalSiHua} />
              {chart.daxianSiHua && <SiHuaTableCard set={chart.daxianSiHua} />}
              <SiHuaTableCard set={chart.liunianSiHua} />
            </div>

            {/* Tứ Hóa Thiên Kỷ Principles */}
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

            {/* Open source reference */}
            <div className="p-3 bg-surface border border-line rounded-sm text-[11.5px] text-ink-muted space-y-1.5">
              <p>
                Lõi thuật toán lập lá số, quy đổi giờ Thái Dương thực và bộ luật nhận diện cách cục
                được xây dựng dựa trên dự án mã nguồn mở{' '}
                <a
                  href="https://github.com/Renhuai123/ziwei-doushu"
                  target="_blank"
                  rel="noreferrer"
                  className="text-cerulean hover:underline inline-flex items-center gap-0.5 font-medium"
                >
                  Renhuai123/ziwei-doushu
                  <ExternalLink className="w-3 h-3" />
                </a>{' '}
                (Giấy phép MIT), chuyển ngữ thuần Tiếng Việt và tối ưu chạy trực tiếp trên trình
                duyệt.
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
