import { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  AlertTriangle,
  Check,
  Copy,
  Info,
  MapPin,
  Plus,
  Printer,
  RotateCcw,
  Trash2,
  Utensils,
} from 'lucide-react';
import { CLUSTER_MAP } from '../data/clusters';
import { DESTINATIONS, DESTINATION_MAP } from '../data/destinations';
import { SAMPLE_ITINERARIES } from '../data/sampleItineraries';
import {
  formatDurationMinutes,
  formatVnd,
} from '../services/destinationService';
import {
  MAX_DAYS,
  MIN_DAYS,
  exportItineraryToMarkdown,
  generateItinerary,
  recalculateItinerary,
} from '../services/travelEngine';
import {
  BUDGET_TIER_LABELS,
  INTEREST_LABELS,
  PACE_LABELS,
  SESSION_LABELS,
  type BudgetTier,
  type ClusterId,
  type InterestTag,
  type ItineraryRequest,
  type ItineraryResult,
  type SampleItinerary,
  type SessionSlot,
  type TripPace,
} from '../types/phuyen';

interface ItineraryPlannerProps {
  savedIds: string[];
  onToggleSave: (id: string) => void;
  onClearSaved: () => void;
  onOpenDestination: (id: string) => void;
  pendingRequest: ItineraryRequest | null;
  onConsumePendingRequest: () => void;
}

const ALL_INTERESTS: InterestTag[] = [
  'bien-dao',
  'van-hoa-lich-su',
  'am-thuc',
  'nghi-duong',
];

const ALL_BUDGET_TIERS: BudgetTier[] = ['tiet-kiem', 'tieu-chuan', 'cao-cap'];
const ALL_PACES: TripPace[] = ['thu-thai', 'can-bang', 'kham-pha'];

export function ItineraryPlanner({
  savedIds,
  onToggleSave,
  onClearSaved,
  onOpenDestination,
  pendingRequest,
  onConsumePendingRequest,
}: ItineraryPlannerProps) {
  const [daysInput, setDaysInput] = useState<string>('3');
  const [budgetTier, setBudgetTier] = useState<BudgetTier>('tieu-chuan');
  const [customBudgetInput, setCustomBudgetInput] = useState<string>('');
  const [interests, setInterests] = useState<InterestTag[]>([
    'bien-dao',
    'van-hoa-lich-su',
    'am-thuc',
  ]);
  const [pace, setPace] = useState<TripPace>('can-bang');
  const [travelMonth, setTravelMonth] = useState<number>(5);
  const [preferredClusters, setPreferredClusters] = useState<ClusterId[]>([]);
  const [usePinned, setUsePinned] = useState<boolean>(true);
  const [copied, setCopied] = useState<boolean>(false);

  // State cho dropdown thêm điểm thủ công vào từng ngày
  const [addingDayNumber, setAddingDayNumber] = useState<number | null>(null);
  const [newStopDestId, setNewStopDestId] = useState<string>(DESTINATIONS[0].id);
  const [newStopSession, setNewStopSession] = useState<SessionSlot>('chieu');

  const buildRequest = (overrides?: Partial<ItineraryRequest>): ItineraryRequest => {
    const parsedDays = daysInput.trim() === '' ? Number.NaN : Number(daysInput);
    const cleanedBudget = customBudgetInput.replace(/[^\d.-]/g, '').trim();
    const parsedBudget =
      cleanedBudget === '' ? null : Number(cleanedBudget);

    return {
      days: parsedDays,
      budgetTier,
      customBudgetVnd: parsedBudget,
      interests,
      pace,
      travelMonth,
      pinnedDestinationIds: usePinned ? savedIds : [],
      preferredClusters,
      ...overrides,
    };
  };

  const [lastRequest, setLastRequest] = useState<ItineraryRequest>(() => ({
    days: 3,
    budgetTier: 'tieu-chuan',
    customBudgetVnd: null,
    interests: ['bien-dao', 'van-hoa-lich-su', 'am-thuc'],
    pace: 'can-bang',
    travelMonth: 5,
    pinnedDestinationIds: savedIds,
    preferredClusters: [],
  }));

  const [result, setResult] = useState<ItineraryResult>(() =>
    generateItinerary(lastRequest)
  );

  // Nạp request được gửi từ trang Tổng quan / Bản đồ / Địa danh
  useEffect(() => {
    if (!pendingRequest) return;
    setDaysInput(String(pendingRequest.days));
    setBudgetTier(pendingRequest.budgetTier);
    setCustomBudgetInput(
      pendingRequest.customBudgetVnd ? String(pendingRequest.customBudgetVnd) : ''
    );
    setInterests(pendingRequest.interests);
    setPace(pendingRequest.pace);
    setTravelMonth(pendingRequest.travelMonth);
    setPreferredClusters(pendingRequest.preferredClusters ?? []);
    const req: ItineraryRequest = {
      ...pendingRequest,
      pinnedDestinationIds: pendingRequest.pinnedDestinationIds ?? savedIds,
    };
    setLastRequest(req);
    setResult(generateItinerary(req));
    onConsumePendingRequest();
  }, [pendingRequest, onConsumePendingRequest, savedIds]);

  const toggleInterest = (tag: InterestTag) => {
    setInterests((prev) =>
      prev.includes(tag) ? prev.filter((item) => item !== tag) : [...prev, tag]
    );
  };

  const handleGenerate = (e: React.FormEvent) => {
    e.preventDefault();
    const req = buildRequest();
    setLastRequest(req);
    setResult(generateItinerary(req));
    setAddingDayNumber(null);
  };

  const handleApplySample = (sample: SampleItinerary) => {
    setDaysInput(String(sample.request.days));
    setBudgetTier(sample.request.budgetTier);
    setCustomBudgetInput('');
    setInterests(sample.request.interests);
    setPace(sample.request.pace);
    setTravelMonth(sample.request.travelMonth);
    setPreferredClusters([]);
    const req = { ...sample.request };
    setLastRequest(req);
    setResult(generateItinerary(req));
    setAddingDayNumber(null);
  };

  const handleReset = () => {
    setDaysInput('3');
    setBudgetTier('tieu-chuan');
    setCustomBudgetInput('');
    setInterests(['bien-dao', 'van-hoa-lich-su', 'am-thuc']);
    setPace('can-bang');
    setTravelMonth(5);
    setPreferredClusters([]);
    setUsePinned(true);
    const req: ItineraryRequest = {
      days: 3,
      budgetTier: 'tieu-chuan',
      customBudgetVnd: null,
      interests: ['bien-dao', 'van-hoa-lich-su', 'am-thuc'],
      pace: 'can-bang',
      travelMonth: 5,
      pinnedDestinationIds: savedIds,
    };
    setLastRequest(req);
    setResult(generateItinerary(req));
    setAddingDayNumber(null);
  };

  const handleRemoveStop = (dayNumber: number, destId: string) => {
    if (!result.ok) return;
    const nextDays = result.days.map((d) =>
      d.dayNumber === dayNumber
        ? { ...d, stops: d.stops.filter((s) => s.destination.id !== destId) }
        : d
    );
    setResult(recalculateItinerary(nextDays, lastRequest));
  };

  const handleAddStopToDay = (dayNumber: number) => {
    const dest = DESTINATION_MAP[newStopDestId];
    if (!dest || !result.ok) return;

    const nextDays = result.days.map((d) => {
      if (d.dayNumber !== dayNumber) return d;
      if (d.stops.some((s) => s.destination.id === dest.id)) return d;
      return {
        ...d,
        stops: [
          ...d.stops,
          {
            destination: dest,
            session: newStopSession,
            timeRange: '',
            estimatedSpendVnd: dest.estimatedSpendVnd[lastRequest.budgetTier],
            isPinned: true,
            matchNote: 'Bạn thêm thủ công',
            transitFromPrevious: null,
          },
        ],
      };
    });
    setResult(recalculateItinerary(nextDays, lastRequest));
    setAddingDayNumber(null);
  };

  const handleCopyMarkdown = async () => {
    const md = exportItineraryToMarkdown(result, lastRequest);
    try {
      await navigator.clipboard.writeText(md);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback âm thầm nếu trình duyệt chặn clipboard trong iframe
      const textarea = document.createElement('textarea');
      textarea.value = md;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    }
  };

  const usedDestIds = useMemo(
    () =>
      new Set(
        result.days.flatMap((d) => d.stops.map((s) => s.destination.id))
      ),
    [result.days]
  );

  const errorByField = useMemo(() => {
    const map: Record<string, string> = {};
    for (const err of result.errors) {
      map[err.field] = err.message;
    }
    return map;
  }, [result.errors]);

  return (
    <div className="mx-auto max-w-[1200px] px-4 py-10 sm:px-6 lg:py-14">
      {/* Header */}
      <div className="flex flex-col gap-4 border-b border-[#DFE4EA] pb-8 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl">
          <p className="text-xs font-mono text-[#0F3D5E]">
            Trụ cột 02 · Trợ lý lịch trình cá nhân hóa
          </p>
          <h1 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-[#11161D] sm:text-4xl">
            Gợi ý lịch trình du lịch Phú Yên
          </h1>
          <p className="mt-3 text-base leading-relaxed text-[#4B5664]">
            Tự động gom cụm theo tuyến địa lý để giảm thời gian di chuyển, ước tính chi
            phí minh bạch và phát hiện sớm xung đột khoảng cách, ngân sách hoặc mùa mưa.
          </p>
        </div>

        {/* Sample Itinerary Quick Buttons */}
        <div className="no-print flex flex-wrap gap-2">
          {SAMPLE_ITINERARIES.map((sample) => (
            <button
              key={sample.id}
              type="button"
              onClick={() => handleApplySample(sample)}
              className="min-h-[38px] rounded-md border border-[#C8D1DC] bg-white px-3 py-1.5 text-xs font-medium text-[#11161D] transition-colors hover:border-[#0F3D5E] hover:text-[#0F3D5E] whitespace-nowrap cursor-pointer"
            >
              Mẫu {sample.request.days}N{sample.request.days - 1}Đ
            </button>
          ))}
        </div>
      </div>

      <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-start">
        {/* Left Config Form */}
        <form
          onSubmit={handleGenerate}
          noValidate
          className="no-print space-y-6 rounded-lg border border-[#DFE4EA] bg-[#F6F8FA] p-5 sm:p-6 lg:sticky lg:top-20 lg:col-span-4"
        >
          <div className="flex items-center justify-between">
            <h2 className="font-serif text-xl font-semibold text-[#11161D]">
              Thông số chuyến đi
            </h2>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1 text-xs font-medium text-[#525C68] hover:text-[#0F3D5E] cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Mặc định</span>
            </button>
          </div>

          {/* Số ngày */}
          <div>
            <div className="flex items-baseline justify-between">
              <label
                htmlFor="planner-days"
                className="text-xs font-semibold text-[#11161D]"
              >
                Số ngày đi ({MIN_DAYS}–{MAX_DAYS} ngày)
              </label>
              <span className="text-[11px] font-mono text-[#667281]">Số nguyên</span>
            </div>
            <div className="mt-2 flex items-center gap-2">
              <input
                id="planner-days"
                type="number"
                step="1"
                value={daysInput}
                onChange={(e) => setDaysInput(e.target.value)}
                aria-invalid={Boolean(errorByField.days)}
                className={`h-10 w-24 rounded-md border bg-white px-3 font-mono text-sm tabular-nums text-[#11161D] ${
                  errorByField.days ? 'border-red-500' : 'border-[#C8D1DC]'
                }`}
              />
              <div className="flex flex-1 gap-1">
                {[1, 2, 3, 4, 5].map((n) => (
                  <button
                    key={n}
                    type="button"
                    onClick={() => setDaysInput(String(n))}
                    className={`h-10 flex-1 rounded-md text-xs font-mono tabular-nums font-medium transition-colors cursor-pointer ${
                      daysInput === String(n)
                        ? 'bg-[#0F3D5E] text-white'
                        : 'border border-[#DFE4EA] bg-white text-[#334155] hover:border-[#0F3D5E]'
                    }`}
                  >
                    {n}N
                  </button>
                ))}
              </div>
            </div>
            {errorByField.days && (
              <p className="mt-1.5 text-xs text-red-700" role="alert">
                {errorByField.days}
              </p>
            )}
          </div>

          {/* Sở thích */}
          <div>
            <span className="block text-xs font-semibold text-[#11161D]">
              Sở thích chính (chọn ít nhất 1)
            </span>
            <div className="mt-2 grid grid-cols-2 gap-2">
              {ALL_INTERESTS.map((tag) => {
                const active = interests.includes(tag);
                return (
                  <button
                    key={tag}
                    type="button"
                    aria-pressed={active}
                    onClick={() => toggleInterest(tag)}
                    className={`min-h-[40px] rounded-md border px-3 py-2 text-left text-xs font-medium transition-colors cursor-pointer ${
                      active
                        ? 'border-[#0F3D5E] bg-[#0F3D5E] text-white'
                        : 'border-[#C8D1DC] bg-white text-[#334155] hover:border-[#0F3D5E]'
                    }`}
                  >
                    {INTEREST_LABELS[tag]}
                  </button>
                );
              })}
            </div>
            {errorByField.interests && (
              <p className="mt-1.5 text-xs text-red-700" role="alert">
                {errorByField.interests}
              </p>
            )}
          </div>

          {/* Mức ngân sách */}
          <div>
            <span className="block text-xs font-semibold text-[#11161D]">
              Hạng chi tiêu / người
            </span>
            <div className="mt-2 grid grid-cols-3 gap-1.5">
              {ALL_BUDGET_TIERS.map((tier) => {
                const active = budgetTier === tier;
                return (
                  <button
                    key={tier}
                    type="button"
                    onClick={() => setBudgetTier(tier)}
                    className={`min-h-[40px] rounded-md border px-2 py-2 text-center text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                      active
                        ? 'border-[#0F3D5E] bg-white text-[#0F3D5E] shadow-xs'
                        : 'border-[#DFE4EA] bg-[#EDF1F5] text-[#4B5664] hover:text-[#11161D]'
                    }`}
                  >
                    {BUDGET_TIER_LABELS[tier].label}
                  </button>
                );
              })}
            </div>
            <p className="mt-1.5 text-[11px] leading-relaxed text-[#525C68]">
              {BUDGET_TIER_LABELS[budgetTier].description}
            </p>
          </div>

          {/* Ngân sách tùy chỉnh */}
          <div>
            <label
              htmlFor="planner-budget"
              className="block text-xs font-semibold text-[#11161D]"
            >
              Tổng ngân sách trần (tùy chọn, VNĐ)
            </label>
            <input
              id="planner-budget"
              type="number"
              step="100000"
              value={customBudgetInput}
              onChange={(e) => setCustomBudgetInput(e.target.value)}
              placeholder="Ví dụ: 4500000 (bỏ trống để tính tự động)"
              aria-invalid={Boolean(errorByField.budget)}
              className={`mt-1.5 h-10 w-full rounded-md border bg-white px-3 font-mono text-sm tabular-nums text-[#11161D] placeholder:font-sans placeholder:text-xs placeholder:text-[#667281] ${
                errorByField.budget ? 'border-red-500' : 'border-[#C8D1DC]'
              }`}
            />
            {errorByField.budget && (
              <p className="mt-1.5 text-xs text-red-700" role="alert">
                {errorByField.budget}
              </p>
            )}
          </div>

          {/* Nhịp độ & Tháng khởi hành */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label
                htmlFor="planner-pace"
                className="block text-xs font-semibold text-[#11161D]"
              >
                Nhịp độ
              </label>
              <select
                id="planner-pace"
                value={pace}
                onChange={(e) => setPace(e.target.value as TripPace)}
                className="mt-1.5 h-10 w-full rounded-md border border-[#C8D1DC] bg-white px-2.5 text-xs font-medium text-[#11161D]"
              >
                {ALL_PACES.map((p) => (
                  <option key={p} value={p}>
                    {PACE_LABELS[p].label} ({PACE_LABELS[p].stopsPerDay} điểm/ngày)
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label
                htmlFor="planner-month"
                className="block text-xs font-semibold text-[#11161D]"
              >
                Tháng đi
              </label>
              <select
                id="planner-month"
                value={travelMonth}
                onChange={(e) => setTravelMonth(Number(e.target.value))}
                className="mt-1.5 h-10 w-full rounded-md border border-[#C8D1DC] bg-white px-2.5 text-xs font-medium text-[#11161D]"
              >
                {Array.from({ length: 12 }, (_, i) => i + 1).map((m) => (
                  <option key={m} value={m}>
                    Tháng {m} {m >= 9 ? '(mùa mưa)' : '(mùa nắng)'}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Điểm ghim từ mục Địa danh */}
          {savedIds.length > 0 && (
            <div className="border-t border-[#DFE4EA] pt-4">
              <div className="flex items-center justify-between gap-2">
                <label className="inline-flex items-center gap-2 text-xs font-semibold text-[#11161D] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={usePinned}
                    onChange={(e) => setUsePinned(e.target.checked)}
                    className="h-4 w-4 accent-[#0F3D5E]"
                  />
                  <span>Ưu tiên điểm đã ghim ({savedIds.length})</span>
                </label>
                <button
                  type="button"
                  onClick={onClearSaved}
                  className="text-[11px] text-[#525C68] hover:text-red-700 cursor-pointer"
                >
                  Xóa hết
                </button>
              </div>
              {usePinned && (
                <ul className="mt-2 space-y-1 text-xs text-[#4B5664]">
                  {savedIds.map((id) => {
                    const d = DESTINATION_MAP[id];
                    if (!d) return null;
                    return (
                      <li key={id} className="flex items-center justify-between gap-2">
                        <span className="truncate">
                          {d.name}{' '}
                          <span className="text-[#667281]">
                            ({CLUSTER_MAP[d.clusterId].shortName})
                          </span>
                        </span>
                        <button
                          type="button"
                          onClick={() => onToggleSave(id)}
                          aria-label={`Bỏ ghim ${d.name}`}
                          className="text-[#667281] hover:text-red-700 cursor-pointer"
                        >
                          ×
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          )}

          {preferredClusters.length > 0 && (
            <div className="flex items-center justify-between text-xs text-[#0F3D5E]">
              <span>
                Ưu tiên cụm:{' '}
                <strong>
                  {preferredClusters.map((c) => CLUSTER_MAP[c].shortName).join(', ')}
                </strong>
              </span>
              <button
                type="button"
                onClick={() => setPreferredClusters([])}
                className="underline cursor-pointer"
              >
                Bỏ
              </button>
            </div>
          )}

          <button
            type="submit"
            className="w-full min-h-[44px] rounded-md bg-[#0F3D5E] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#0A2C44] cursor-pointer"
          >
            Tạo lịch trình
          </button>
        </form>

        {/* Right Itinerary Results Canvas */}
        <div className="space-y-6 lg:col-span-8">
          {/* Validation Errors State */}
          {!result.ok && (
            <div
              role="alert"
              className="rounded-lg border border-red-300 bg-red-50 p-6 text-red-950"
            >
              <div className="flex items-center gap-2 text-sm font-semibold">
                <AlertCircle className="h-5 w-5 text-red-700" aria-hidden="true" />
                <span>Không thể tạo lịch trình — Vui lòng kiểm tra thông số</span>
              </div>
              <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm leading-relaxed">
                {result.errors.map((err) => (
                  <li key={err.code}>{err.message}</li>
                ))}
              </ul>
            </div>
          )}

          {result.ok && result.summary && (
            <>
              {/* Summary Strip + Actions */}
              <div className="rounded-lg border border-[#DFE4EA] bg-white p-5 sm:p-6">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="text-xs font-mono text-[#0F3D5E]">
                      Lịch trình đề xuất · Tháng {lastRequest.travelMonth} ·{' '}
                      {BUDGET_TIER_LABELS[lastRequest.budgetTier].label}
                    </p>
                    <h2 className="mt-1 font-serif text-2xl font-semibold text-[#11161D]">
                      Phú Yên {result.summary.totalDays} ngày{' '}
                      {result.summary.totalDays > 1
                        ? `${result.summary.totalDays - 1} đêm`
                        : 'trong ngày'}
                    </h2>
                  </div>

                  <div className="no-print flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={handleCopyMarkdown}
                      className="inline-flex min-h-[38px] items-center gap-1.5 rounded-md border border-[#C8D1DC] bg-white px-3 py-1.5 text-xs font-medium text-[#11161D] hover:bg-[#F6F8FA] whitespace-nowrap cursor-pointer"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-700" />
                          <span>Đã sao chép</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          <span>Sao chép Markdown</span>
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => window.print()}
                      className="inline-flex min-h-[38px] items-center gap-1.5 rounded-md border border-[#C8D1DC] bg-white px-3 py-1.5 text-xs font-medium text-[#11161D] hover:bg-[#F6F8FA] whitespace-nowrap cursor-pointer"
                    >
                      <Printer className="h-3.5 w-3.5" />
                      <span>In lịch trình</span>
                    </button>
                  </div>
                </div>

                <dl className="mt-5 grid grid-cols-2 gap-4 border-t border-[#DFE4EA] pt-5 sm:grid-cols-4">
                  <div>
                    <dt className="text-xs text-[#525C68]">Tổng chi phí dự kiến</dt>
                    <dd className="mt-1 font-mono text-lg font-medium tabular-nums text-[#11161D]">
                      {formatVnd(result.summary.estimatedCostVnd)}
                    </dd>
                    <p className="mt-0.5 text-[11px] text-[#667281]">
                      Lưu trú &amp; ăn cơ bản: {formatVnd(result.summary.lodgingAndFoodVnd)}
                    </p>
                  </div>
                  <div>
                    <dt className="text-xs text-[#525C68]">Vé &amp; trải nghiệm</dt>
                    <dd className="mt-1 font-mono text-lg font-medium tabular-nums text-[#11161D]">
                      {formatVnd(result.summary.activityAndTicketVnd)}
                    </dd>
                    <p className="mt-0.5 text-[11px] text-[#667281]">
                      Ước tính / 1 du khách
                    </p>
                  </div>
                  <div>
                    <dt className="text-xs text-[#525C68]">Tổng quãng đường</dt>
                    <dd className="mt-1 font-mono text-lg font-medium tabular-nums text-[#11161D]">
                      {result.summary.totalDistanceKm} km
                    </dd>
                    <p className="mt-0.5 text-[11px] text-[#667281]">
                      ~{formatDurationMinutes(result.summary.totalTransitMinutes)} di chuyển
                    </p>
                  </div>
                  <div>
                    <dt className="text-xs text-[#525C68]">Số điểm dừng</dt>
                    <dd className="mt-1 font-mono text-lg font-medium tabular-nums text-[#11161D]">
                      {result.summary.totalStops} điểm
                    </dd>
                    <p className="mt-0.5 text-[11px] text-[#667281]">
                      Không trùng lặp địa danh
                    </p>
                  </div>
                </dl>
              </div>

              {/* Warnings & Advisories (subtle all-around hairline border, icon + explicit title) */}
              {result.warnings.length > 0 && (
                <div className="space-y-2.5" aria-label="Cảnh báo và lưu ý lịch trình">
                  {result.warnings.map((w, idx) => {
                    const isWarn = w.severity === 'warning';
                    return (
                      <div
                        key={`${w.code}-${w.dayNumber ?? 'all'}-${idx}`}
                        className={`flex items-start gap-3 rounded-lg border px-4 py-3 text-xs leading-relaxed ${
                          isWarn
                            ? 'border-amber-300 bg-amber-50 text-amber-950'
                            : 'border-[#CFD9E3] bg-[#F4F7FA] text-[#1E3345]'
                        }`}
                      >
                        {isWarn ? (
                          <AlertTriangle
                            className="mt-0.5 h-4 w-4 shrink-0 text-amber-700"
                            aria-hidden="true"
                          />
                        ) : (
                          <Info
                            className="mt-0.5 h-4 w-4 shrink-0 text-[#0F3D5E]"
                            aria-hidden="true"
                          />
                        )}
                        <div>
                          <p className="font-semibold">{w.title}</p>
                          <p className="mt-0.5">{w.message}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}

              {/* Day-by-Day Schedule */}
              <div className="space-y-6">
                {result.days.map((day) => (
                  <section
                    key={day.dayNumber}
                    className="rounded-lg border border-[#DFE4EA] bg-white"
                  >
                    <div className="flex flex-col gap-2 border-b border-[#DFE4EA] bg-[#F6F8FA] px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6 rounded-t-lg">
                      <div>
                        <p className="text-xs font-mono tabular-nums text-[#0F3D5E]">
                          Ngày 0{day.dayNumber} ·{' '}
                          {day.clustersVisited
                            .map((cid) => CLUSTER_MAP[cid].shortName)
                            .join(' → ') || CLUSTER_MAP[day.primaryClusterId].shortName}
                        </p>
                        <h3 className="mt-0.5 font-serif text-xl font-semibold text-[#11161D]">
                          {day.title}
                        </h3>
                      </div>
                      <div className="flex items-center gap-4 text-xs font-mono tabular-nums text-[#4B5664] shrink-0">
                        <span>~{day.dayDistanceKm} km</span>
                        <span aria-hidden="true">·</span>
                        <span>{formatVnd(day.dayTotalCostVnd)}</span>
                      </div>
                    </div>

                    <div className="divide-y divide-[#EDF1F5] px-5 sm:px-6">
                      {day.stops.length === 0 ? (
                        <p className="py-6 text-sm text-[#525C68]">
                          Ngày này chưa có điểm dừng. Nhấn “Thêm điểm vào ngày {day.dayNumber}”
                          bên dưới để bổ sung.
                        </p>
                      ) : (
                        day.stops.map((stop) => (
                          <div key={`${day.dayNumber}-${stop.destination.id}`} className="py-4">
                            {stop.transitFromPrevious && (
                              <div
                                className={`mb-3 flex flex-wrap items-center gap-2 text-xs ${
                                  stop.transitFromPrevious.isConflict
                                    ? 'font-medium text-amber-800'
                                    : 'text-[#667281]'
                                }`}
                              >
                                {stop.transitFromPrevious.isConflict && (
                                  <AlertTriangle
                                    className="h-3.5 w-3.5 shrink-0 text-amber-700"
                                    aria-hidden="true"
                                  />
                                )}
                                <span className="font-mono tabular-nums">
                                  Di chuyển: ~{stop.transitFromPrevious.distanceKm} km ·{' '}
                                  {formatDurationMinutes(
                                    stop.transitFromPrevious.durationMinutes
                                  )}
                                </span>
                                <span aria-hidden="true">·</span>
                                <span>{stop.transitFromPrevious.corridor}</span>
                                {stop.transitFromPrevious.isConflict && (
                                  <span className="font-semibold text-amber-900">
                                    (Quãng đường xa — nên tách ngày)
                                  </span>
                                )}
                              </div>
                            )}

                            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                              <div className="min-w-0 flex-1">
                                <div className="flex flex-wrap items-center gap-2 text-xs text-[#525C68]">
                                  <span className="font-semibold text-[#0F3D5E]">
                                    {SESSION_LABELS[stop.session]}
                                  </span>
                                  <span aria-hidden="true">·</span>
                                  <span className="font-mono tabular-nums">
                                    {stop.timeRange}
                                  </span>
                                  <span aria-hidden="true">·</span>
                                  <span className="inline-flex items-center gap-1">
                                    <MapPin className="h-3 w-3" aria-hidden="true" />
                                    {CLUSTER_MAP[stop.destination.clusterId].shortName}
                                  </span>
                                  {stop.isPinned && (
                                    <>
                                      <span aria-hidden="true">·</span>
                                      <span className="font-medium text-[#11161D]">
                                        Điểm ưu tiên
                                      </span>
                                    </>
                                  )}
                                </div>

                                <button
                                  type="button"
                                  onClick={() => onOpenDestination(stop.destination.id)}
                                  className="mt-1 text-left font-serif text-lg font-semibold text-[#11161D] hover:text-[#0F3D5E] transition-colors cursor-pointer"
                                >
                                  {stop.destination.name}
                                </button>

                                <p className="mt-1 text-sm leading-relaxed text-[#4B5664]">
                                  {stop.destination.summary}
                                </p>
                                <p className="mt-1.5 text-xs text-[#667281]">
                                  {stop.matchNote} · Lưu ý: {stop.destination.localTip}
                                </p>
                              </div>

                              <div className="flex items-center justify-between gap-3 sm:flex-col sm:items-end shrink-0">
                                <div className="text-right">
                                  <p className="font-mono text-xs font-medium tabular-nums text-[#11161D]">
                                    {formatVnd(stop.estimatedSpendVnd)}
                                  </p>
                                  <p className="text-[11px] font-mono tabular-nums text-[#667281]">
                                    ~{stop.destination.recommendedDurationHours} giờ
                                  </p>
                                </div>

                                <button
                                  type="button"
                                  onClick={() =>
                                    handleRemoveStop(day.dayNumber, stop.destination.id)
                                  }
                                  aria-label={`Xóa ${stop.destination.name} khỏi ngày ${day.dayNumber}`}
                                  className="no-print inline-flex h-8 w-8 items-center justify-center rounded-md text-[#667281] hover:bg-red-50 hover:text-red-700 transition-colors cursor-pointer"
                                >
                                  <Trash2 className="h-4 w-4" />
                                </button>
                              </div>
                            </div>
                          </div>
                        ))
                      )}
                    </div>

                    {/* Recommended Local Specialty Dishes for the Day */}
                    {day.recommendedDishes.length > 0 && (
                      <div className="border-t border-[#DFE4EA] bg-[#F8FAFC] px-5 py-4 sm:px-6">
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <h4 className="inline-flex items-center gap-2 text-xs font-semibold text-[#0F3D5E]">
                            <Utensils className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Món ăn đặc sản nên ghé thưởng thức trong ngày</span>
                          </h4>
                          <span className="text-[11px] font-mono tabular-nums text-[#667281]">
                            {day.recommendedDishes.length} gợi ý bản địa
                          </span>
                        </div>

                        <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
                          {day.recommendedDishes.map((dish) => (
                            <div
                              key={dish.id}
                              className="flex flex-col justify-between rounded-md border border-[#DFE4EA] bg-white p-3.5"
                            >
                              <div>
                                <div className="flex items-start justify-between gap-2">
                                  <h5 className="font-serif text-base font-semibold leading-snug text-[#11161D]">
                                    {dish.name}
                                  </h5>
                                </div>
                                <p className="mt-0.5 text-[11px] text-[#525C68]">
                                  {dish.locality} · {dish.bestTime}
                                </p>
                                <p className="mt-1.5 text-xs leading-relaxed text-[#4B5664]">
                                  {dish.description}
                                </p>
                              </div>

                              <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 border-t border-[#EDF1F5] pt-2 text-[11px]">
                                <span className="text-[#0F3D5E]">{dish.signatureNote}</span>
                                <span className="font-mono font-medium tabular-nums text-[#11161D]">
                                  {dish.priceRange}
                                </span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Footer of day: Add custom stop control */}
                    <div className="border-t border-[#DFE4EA] bg-[#FAFBFC] px-5 py-3.5 sm:px-6 rounded-b-lg">
                      <p className="text-xs leading-relaxed text-[#525C68]">
                        {day.diningSuggestion}
                      </p>

                      <div className="no-print mt-3">
                        {addingDayNumber === day.dayNumber ? (
                          <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
                            <select
                              value={newStopDestId}
                              onChange={(e) => setNewStopDestId(e.target.value)}
                              aria-label="Chọn địa danh để thêm"
                              className="h-9 flex-1 rounded-md border border-[#C8D1DC] bg-white px-2.5 text-xs text-[#11161D]"
                            >
                              {DESTINATIONS.map((d) => (
                                <option key={d.id} value={d.id}>
                                  {d.name} ({CLUSTER_MAP[d.clusterId].shortName})
                                  {usedDestIds.has(d.id) ? ' — đã có trong lịch' : ''}
                                </option>
                              ))}
                            </select>
                            <select
                              value={newStopSession}
                              onChange={(e) =>
                                setNewStopSession(e.target.value as SessionSlot)
                              }
                              aria-label="Chọn buổi tham quan"
                              className="h-9 rounded-md border border-[#C8D1DC] bg-white px-2.5 text-xs text-[#11161D]"
                            >
                              <option value="sang">Buổi sáng</option>
                              <option value="chieu">Buổi chiều</option>
                              <option value="toi">Buổi tối</option>
                            </select>
                            <div className="flex gap-1.5">
                              <button
                                type="button"
                                onClick={() => handleAddStopToDay(day.dayNumber)}
                                className="h-9 rounded-md bg-[#0F3D5E] px-3 text-xs font-medium text-white hover:bg-[#0A2C44] whitespace-nowrap cursor-pointer"
                              >
                                Thêm
                              </button>
                              <button
                                type="button"
                                onClick={() => setAddingDayNumber(null)}
                                className="h-9 rounded-md border border-[#C8D1DC] bg-white px-3 text-xs font-medium text-[#4B5664] hover:text-[#11161D] whitespace-nowrap cursor-pointer"
                              >
                                Hủy
                              </button>
                            </div>
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setAddingDayNumber(day.dayNumber)}
                            className="inline-flex items-center gap-1 text-xs font-medium text-[#0F3D5E] hover:underline cursor-pointer"
                          >
                            <Plus className="h-3.5 w-3.5" />
                            <span>
                              Thêm điểm tùy chỉnh vào ngày {day.dayNumber} (tự kiểm tra
                              xung đột tuyến)
                            </span>
                          </button>
                        )}
                      </div>
                    </div>
                  </section>
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
