import React, { useState } from 'react';
import { Calendar, Clock, Compass, MapPin, Sparkles, User, X } from 'lucide-react';
import { HOUR_BRANCH_LABELS } from '../data/vi-dict';
import { VN_CITIES } from '../data/vn-cities';
import type { ChartFormInput } from '../engine/ziwei-vi';

interface BirthFormProps {
  initialValue: ChartFormInput;
  onSubmit: (value: ChartFormInput) => void;
  onCancel?: () => void;
  isModal?: boolean;
}

const SAMPLE_PRESETS: Array<{ label: string; note: string; input: ChartFormInput }> = [
  {
    label: 'Nam · 15/08/1995 · 09:30',
    note: 'Hà Nội · Giờ Tỵ',
    input: {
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
    },
  },
  {
    label: 'Nữ · 22/03/1998 · 20:15',
    note: 'TP. Hồ Chí Minh · Giờ Tuất',
    input: {
      name: 'Trần Thảo Vy',
      gender: 'female',
      calendarMode: 'solar',
      year: 1998,
      month: 3,
      day: 22,
      isLeapMonth: false,
      useClockTime: true,
      clockHour: 20,
      clockMinute: 15,
      hourBranch: 10,
      useTrueSolarTime: true,
      cityName: 'TP. Hồ Chí Minh',
      longitude: 106.66,
      utcOffset: 7,
      lateZishiNextDay: true,
    },
  },
  {
    label: 'Nam · 04/07/1985 · 20:10',
    note: 'Đà Nẵng · Mẫu đối chiếu',
    input: {
      name: 'Lê Hoàng Nam',
      gender: 'male',
      calendarMode: 'solar',
      year: 1985,
      month: 7,
      day: 4,
      isLeapMonth: false,
      useClockTime: true,
      clockHour: 20,
      clockMinute: 10,
      hourBranch: 10,
      useTrueSolarTime: true,
      cityName: 'Đà Nẵng',
      longitude: 108.22,
      utcOffset: 7,
      lateZishiNextDay: true,
    },
  },
];

export const BirthForm: React.FC<BirthFormProps> = ({
  initialValue,
  onSubmit,
  onCancel,
  isModal = false,
}) => {
  const [form, setForm] = useState<ChartFormInput>(initialValue);
  const [error, setError] = useState<string | null>(null);

  const handleCityChange = (cityName: string) => {
    const city = VN_CITIES.find((c) => c.name === cityName);
    if (city) {
      setForm((prev) => ({
        ...prev,
        cityName: city.name,
        longitude: city.longitude,
        utcOffset: city.utcOffset,
      }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (form.year < 1900 || form.year > 2050) {
      setError('Năm sinh cần nằm trong khoảng từ 1900 đến 2050.');
      return;
    }
    if (form.month < 1 || form.month > 12) {
      setError('Tháng sinh cần nằm trong khoảng từ 1 đến 12.');
      return;
    }
    if (form.day < 1 || form.day > 31) {
      setError('Ngày sinh không hợp lệ.');
      return;
    }
    setError(null);
    try {
      onSubmit(form);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Không thể lập lá số với ngày giờ đã nhập.');
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className={`bg-surface border border-ink/20 ${
        isModal ? 'rounded-sm max-w-xl w-full max-h-[92vh] overflow-y-auto' : 'rounded-sm w-full'
      }`}
    >
      {/* Header */}
      <div className="flex items-center justify-between px-5 py-4 border-b border-line bg-paper/70">
        <div>
          <h2 className="font-serif text-lg font-semibold text-ink">Nhập thông tin lập lá số</h2>
          <p className="text-xs text-ink-muted mt-0.5">
            Hỗ trợ Dương lịch, Âm lịch và hiệu chỉnh giờ Thái Dương thực theo nơi sinh
          </p>
        </div>
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="p-1.5 text-ink-muted hover:text-ink rounded-sm hover:bg-ink/5"
            aria-label="Đóng biểu mẫu"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      <div className="p-5 space-y-5">
        {/* Name & Gender */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="sm:col-span-2">
            <label className="flex items-center gap-1.5 text-xs font-medium text-ink-muted mb-1.5">
              <User className="w-3.5 h-3.5" />
              Họ tên hoặc ghi chú
            </label>
            <input
              type="text"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="Ví dụ: Nguyễn Văn An"
              className="w-full h-10 px-3 text-sm bg-paper/40 border border-line rounded-sm text-ink placeholder:text-ink-faint focus:border-ink"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-ink-muted mb-1.5">Giới tính</label>
            <div className="grid grid-cols-2 h-10 border border-line rounded-sm overflow-hidden">
              <button
                type="button"
                onClick={() => setForm({ ...form, gender: 'male' })}
                className={`text-sm font-medium transition-colors ${
                  form.gender === 'male'
                    ? 'bg-ink text-white'
                    : 'bg-surface text-ink-muted hover:bg-paper'
                }`}
              >
                Nam
              </button>
              <button
                type="button"
                onClick={() => setForm({ ...form, gender: 'female' })}
                className={`text-sm font-medium border-l border-line transition-colors ${
                  form.gender === 'female'
                    ? 'bg-vermilion text-white'
                    : 'bg-surface text-ink-muted hover:bg-paper'
                }`}
              >
                Nữ
              </button>
            </div>
          </div>
        </div>

        {/* Calendar mode & Date */}
        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label className="flex items-center gap-1.5 text-xs font-medium text-ink-muted">
              <Calendar className="w-3.5 h-3.5" />
              Ngày tháng năm sinh
            </label>
            <div className="inline-flex border border-line rounded-sm overflow-hidden text-xs">
              <button
                type="button"
                onClick={() => setForm({ ...form, calendarMode: 'solar', isLeapMonth: false })}
                className={`px-2.5 py-1 font-medium ${
                  form.calendarMode === 'solar'
                    ? 'bg-ink text-white'
                    : 'bg-surface text-ink-muted hover:bg-paper'
                }`}
              >
                Dương lịch
              </button>
              <button
                type="button"
                onClick={() => setForm({ ...form, calendarMode: 'lunar' })}
                className={`px-2.5 py-1 font-medium border-l border-line ${
                  form.calendarMode === 'lunar'
                    ? 'bg-ink text-white'
                    : 'bg-surface text-ink-muted hover:bg-paper'
                }`}
              >
                Âm lịch
              </button>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div>
              <span className="block text-[11px] text-ink-faint mb-1">Ngày</span>
              <input
                type="number"
                min={1}
                max={31}
                value={form.day}
                onChange={(e) => setForm({ ...form, day: Number(e.target.value) || 1 })}
                className="w-full h-10 px-3 text-sm bg-paper/40 border border-line rounded-sm text-ink"
              />
            </div>
            <div>
              <span className="block text-[11px] text-ink-faint mb-1">Tháng</span>
              <input
                type="number"
                min={1}
                max={12}
                value={form.month}
                onChange={(e) => setForm({ ...form, month: Number(e.target.value) || 1 })}
                className="w-full h-10 px-3 text-sm bg-paper/40 border border-line rounded-sm text-ink"
              />
            </div>
            <div>
              <span className="block text-[11px] text-ink-faint mb-1">Năm</span>
              <input
                type="number"
                min={1900}
                max={2050}
                value={form.year}
                onChange={(e) => setForm({ ...form, year: Number(e.target.value) || 1995 })}
                className="w-full h-10 px-3 text-sm bg-paper/40 border border-line rounded-sm text-ink"
              />
            </div>
          </div>

          {form.calendarMode === 'lunar' && (
            <label className="mt-2.5 inline-flex items-center gap-2 text-xs text-ink cursor-pointer">
              <input
                type="checkbox"
                checked={form.isLeapMonth}
                onChange={(e) => setForm({ ...form, isLeapMonth: e.target.checked })}
                className="accent-vermilion w-3.5 h-3.5"
              />
              Sinh vào tháng nhuận (chỉ đánh dấu nếu năm đó có tháng nhuận trùng tháng sinh)
            </label>
          )}
        </div>

        {/* Birth Time */}
        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label className="flex items-center gap-1.5 text-xs font-medium text-ink-muted">
              <Clock className="w-3.5 h-3.5" />
              Giờ sinh
            </label>
            <div className="inline-flex border border-line rounded-sm overflow-hidden text-xs">
              <button
                type="button"
                onClick={() => setForm({ ...form, useClockTime: true })}
                className={`px-2.5 py-1 font-medium ${
                  form.useClockTime
                    ? 'bg-ink text-white'
                    : 'bg-surface text-ink-muted hover:bg-paper'
                }`}
              >
                Theo đồng hồ
              </button>
              <button
                type="button"
                onClick={() => setForm({ ...form, useClockTime: false })}
                className={`px-2.5 py-1 font-medium border-l border-line ${
                  !form.useClockTime
                    ? 'bg-ink text-white'
                    : 'bg-surface text-ink-muted hover:bg-paper'
                }`}
              >
                Theo canh giờ
              </button>
            </div>
          </div>

          {form.useClockTime ? (
            <div className="grid grid-cols-2 gap-3">
              <div>
                <span className="block text-[11px] text-ink-faint mb-1">Giờ (0–23)</span>
                <input
                  type="number"
                  min={0}
                  max={23}
                  value={form.clockHour}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      clockHour: Math.max(0, Math.min(23, Number(e.target.value) || 0)),
                    })
                  }
                  className="w-full h-10 px-3 text-sm bg-paper/40 border border-line rounded-sm text-ink"
                />
              </div>
              <div>
                <span className="block text-[11px] text-ink-faint mb-1">Phút (0–59)</span>
                <input
                  type="number"
                  min={0}
                  max={59}
                  value={form.clockMinute}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      clockMinute: Math.max(0, Math.min(59, Number(e.target.value) || 0)),
                    })
                  }
                  className="w-full h-10 px-3 text-sm bg-paper/40 border border-line rounded-sm text-ink"
                />
              </div>
            </div>
          ) : (
            <select
              value={form.hourBranch}
              onChange={(e) => setForm({ ...form, hourBranch: Number(e.target.value) })}
              className="w-full h-10 px-3 text-sm bg-paper/40 border border-line rounded-sm text-ink"
            >
              {HOUR_BRANCH_LABELS.map((h) => (
                <option key={h.index} value={h.index}>
                  {h.name} ({h.range})
                </option>
              ))}
            </select>
          )}
        </div>

        {/* City & True Solar Time */}
        <div className="p-3.5 bg-paper/70 border border-line rounded-sm space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="flex items-center gap-1.5 text-xs font-medium text-ink-muted mb-1">
                <MapPin className="w-3.5 h-3.5" />
                Nơi sinh (kinh độ)
              </label>
              <select
                value={form.cityName}
                onChange={(e) => handleCityChange(e.target.value)}
                className="w-full h-9 px-2.5 text-sm bg-surface border border-line rounded-sm text-ink"
              >
                {VN_CITIES.map((c) => (
                  <option key={c.name} value={c.name}>
                    {c.name} ({c.longitude.toFixed(1)}°Đ)
                  </option>
                ))}
              </select>
            </div>
            <div className="flex flex-col justify-end gap-2">
              <label className="inline-flex items-center gap-2 text-xs text-ink cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.useTrueSolarTime}
                  disabled={!form.useClockTime}
                  onChange={(e) => setForm({ ...form, useTrueSolarTime: e.target.checked })}
                  className="accent-vermilion w-3.5 h-3.5"
                />
                <span className={!form.useClockTime ? 'text-ink-faint' : ''}>
                  Tính giờ Thái Dương thực (khuyên dùng)
                </span>
              </label>
              <label className="inline-flex items-center gap-2 text-xs text-ink cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.lateZishiNextDay}
                  disabled={!form.useClockTime}
                  onChange={(e) => setForm({ ...form, lateZishiNextDay: e.target.checked })}
                  className="accent-vermilion w-3.5 h-3.5"
                />
                <span className={!form.useClockTime ? 'text-ink-faint' : ''}>
                  Giờ Tý muộn (23:00–23:59) tính sang ngày hôm sau
                </span>
              </label>
            </div>
          </div>
          <p className="text-[11px] text-ink-muted flex items-start gap-1.5 leading-relaxed">
            <Compass className="w-3.5 h-3.5 shrink-0 mt-0.5 text-ink-faint" />
            Múi giờ Việt Nam lấy kinh tuyến 105°Đ làm chuẩn. Khi bật giờ Thái Dương thực, thuật toán
            hiệu chỉnh thêm độ lệch kinh độ nơi sinh và phương trình thời gian theo ngày sinh.
          </p>
        </div>

        {error && (
          <div className="px-3.5 py-2.5 text-xs text-vermilion bg-vermilion-soft border border-vermilion/30 rounded-sm">
            {error}
          </div>
        )}

        {/* Submit */}
        <div className="flex flex-wrap items-center gap-3 pt-1">
          <button
            type="submit"
            className="flex-1 min-w-[180px] h-11 px-5 bg-vermilion hover:bg-vermilion/90 text-white text-sm font-semibold rounded-sm transition-colors flex items-center justify-center gap-2"
          >
            <Sparkles className="w-4 h-4" />
            Lập lá số Tử Vi
          </button>
          {onCancel && (
            <button
              type="button"
              onClick={onCancel}
              className="h-11 px-4 border border-line text-sm text-ink-muted hover:text-ink hover:bg-paper rounded-sm"
            >
              Hủy
            </button>
          )}
        </div>

        {/* Sample presets */}
        <div className="pt-3 border-t border-line">
          <p className="text-xs font-medium text-ink-muted mb-2">Hoặc mở nhanh lá số mẫu:</p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            {SAMPLE_PRESETS.map((preset) => (
              <button
                key={preset.label}
                type="button"
                onClick={() => {
                  setForm(preset.input);
                  onSubmit(preset.input);
                }}
                className="text-left px-3 py-2 border border-line hover:border-ink bg-paper/50 hover:bg-paper rounded-sm transition-colors"
              >
                <div className="text-xs font-semibold text-ink">{preset.label}</div>
                <div className="text-[11px] text-ink-muted mt-0.5">{preset.note}</div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </form>
  );
};
