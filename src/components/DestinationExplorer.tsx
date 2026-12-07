import { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Bookmark,
  BookmarkCheck,
  Clock,
  MapPin,
  RotateCcw,
  Search,
  X,
} from 'lucide-react';
import { ADMIN_UNITS, ADMIN_UNIT_MAP, CLUSTERS, CLUSTER_MAP, getClusterRoute } from '../data/clusters';
import { DESTINATIONS, DESTINATION_MAP } from '../data/destinations';
import {
  checkSessionTransitConflict,
  filterDestinations,
  formatVnd,
} from '../services/destinationService';
import {
  INTEREST_LABELS,
  type AdminUnitId,
  type ClusterId,
  type Destination,
  type DestinationSort,
  type InterestTag,
} from '../types/phuyen';
import { MediaFrame } from './MediaFrame';

interface DestinationExplorerProps {
  initialCluster?: ClusterId | 'all';
  selectedDestinationId: string | null;
  onSelectDestination: (id: string | null) => void;
  savedIds: string[];
  onToggleSave: (id: string) => void;
  onClearSaved: () => void;
  onPlanWithSaved: () => void;
}

const INTEREST_OPTIONS: Array<{ id: InterestTag | 'all'; label: string }> = [
  { id: 'all', label: 'Mọi sở thích' },
  { id: 'bien-dao', label: 'Biển đảo' },
  { id: 'van-hoa-lich-su', label: 'Văn hóa – lịch sử' },
  { id: 'am-thuc', label: 'Ẩm thực' },
  { id: 'nghi-duong', label: 'Nghỉ dưỡng' },
];

export function DestinationExplorer({
  initialCluster = 'all',
  selectedDestinationId,
  onSelectDestination,
  savedIds,
  onToggleSave,
  onClearSaved,
  onPlanWithSaved,
}: DestinationExplorerProps) {
  const [query, setQuery] = useState('');
  const [clusterId, setClusterId] = useState<ClusterId | 'all'>(initialCluster);
  const [adminUnitId, setAdminUnitId] = useState<AdminUnitId | 'all'>('all');
  const [interest, setInterest] = useState<InterestTag | 'all'>('all');
  const [freeOnly, setFreeOnly] = useState(false);
  const [sortBy, setSortBy] = useState<DestinationSort>('featured');

  useEffect(() => {
    setClusterId(initialCluster);
    setAdminUnitId('all');
  }, [initialCluster]);

  useEffect(() => {
    if (!selectedDestinationId) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onSelectDestination(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedDestinationId, onSelectDestination]);

  const filtered = useMemo(
    () =>
      filterDestinations(DESTINATIONS, {
        query,
        clusterId,
        adminUnitId,
        interest,
        freeOnly,
        sortBy,
      }),
    [query, clusterId, adminUnitId, interest, freeOnly, sortBy]
  );

  const savedDests = useMemo(
    () => savedIds.map((id) => DESTINATION_MAP[id]).filter(Boolean),
    [savedIds]
  );

  // Kiểm tra nhanh cặp điểm xa nhất trong danh sách muốn đi
  const shortlistConflict = useMemo(() => {
    if (savedDests.length < 2) return null;
    for (let i = 0; i < savedDests.length; i++) {
      for (let j = i + 1; j < savedDests.length; j++) {
        const check = checkSessionTransitConflict(savedDests[i], savedDests[j]);
        if (check.isSameDayFarJump) {
          return {
            a: savedDests[i].name,
            b: savedDests[j].name,
            km: check.route.distanceKm,
            minutes: check.route.durationMinutes,
          };
        }
      }
    }
    return null;
  }, [savedDests]);

  const activeDest: Destination | null = selectedDestinationId
    ? DESTINATION_MAP[selectedDestinationId] ?? null
    : null;

  const hasActiveFilters =
    query.trim() !== '' ||
    clusterId !== 'all' ||
    adminUnitId !== 'all' ||
    interest !== 'all' ||
    freeOnly;

  const resetFilters = () => {
    setQuery('');
    setClusterId('all');
    setAdminUnitId('all');
    setInterest('all');
    setFreeOnly(false);
    setSortBy('featured');
  };

  const handleSelectCluster = (nextCluster: ClusterId | 'all') => {
    setClusterId(nextCluster);
    if (
      nextCluster !== 'all' &&
      adminUnitId !== 'all' &&
      ADMIN_UNIT_MAP[adminUnitId].clusterId !== nextCluster
    ) {
      setAdminUnitId('all');
    }
  };

  const handleSelectAdminUnit = (nextUnit: AdminUnitId | 'all') => {
    setAdminUnitId(nextUnit);
    if (
      nextUnit !== 'all' &&
      clusterId !== 'all' &&
      ADMIN_UNIT_MAP[nextUnit].clusterId !== clusterId
    ) {
      setClusterId('all');
    }
  };

  return (
    <div className="mx-auto max-w-[1200px] px-4 py-10 sm:px-6 lg:py-14">
      {/* Header */}
      <div className="max-w-3xl border-b border-[#DFE4EA] pb-8">
        <p className="text-xs font-mono text-[#0F3D5E]">Trụ cột 02 · Danh mục điểm đến &amp; ẩm thực 9 huyện, thị, thành</p>
        <h1 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-[#11161D] sm:text-4xl">
          Tra cứu địa danh &amp; đặc sản khắp 9 đơn vị hành chính Phú Yên
        </h1>
        <p className="mt-3 text-base leading-relaxed text-[#4B5664]">
          Tìm kiếm linh hoạt tiếng Việt có dấu hoặc không dấu (ví dụ: <em>ghenh da dia</em>,{' '}
          <em>ga la e</em>, <em>dong xuan</em>, <em>luong van chanh</em>), lọc theo 5 cụm du
          lịch hoặc từng huyện, thị xã, thành phố để ghim điểm vào trợ lý gợi ý lịch trình.
        </p>
      </div>

      {/* Filter Toolbar */}
      <div className="mt-8 space-y-4">
        <div className="grid gap-3 md:grid-cols-12">
          <div className="relative md:col-span-4">
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#667281]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Tìm địa danh, di tích, món ăn (vd: Gà lá é, Đồng Xuân...)"
              aria-label="Tìm kiếm địa danh"
              className="h-11 w-full rounded-md border border-[#C8D1DC] bg-white pr-4 pl-10 text-sm text-[#11161D] placeholder:text-[#667281] focus:border-[#0F3D5E]"
            />
          </div>

          <div className="md:col-span-3">
            <select
              value={adminUnitId}
              onChange={(e) => handleSelectAdminUnit(e.target.value as AdminUnitId | 'all')}
              aria-label="Lọc theo đơn vị hành chính"
              className="h-11 w-full rounded-md border border-[#C8D1DC] bg-white px-3 text-sm text-[#11161D] focus:border-[#0F3D5E]"
            >
              <option value="all">Tất cả 9 huyện / thị xã / TP</option>
              {ADMIN_UNITS.map((unit) => {
                const count = DESTINATIONS.filter((d) => d.adminUnitId === unit.id).length;
                return (
                  <option key={unit.id} value={unit.id}>
                    {unit.name} ({count})
                  </option>
                );
              })}
            </select>
          </div>

          <div className="md:col-span-3">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as DestinationSort)}
              aria-label="Sắp xếp địa danh"
              className="h-11 w-full rounded-md border border-[#C8D1DC] bg-white px-3 text-sm text-[#11161D] focus:border-[#0F3D5E]"
            >
              <option value="featured">Sắp xếp: Tiêu biểu nhất</option>
              <option value="duration-asc">Thời lượng tham quan tăng dần</option>
              <option value="cost-asc">Chi phí tham khảo thấp nhất</option>
              <option value="name-asc">Tên địa danh A → Z</option>
            </select>
          </div>

          <div className="flex items-center justify-between gap-3 md:col-span-2 md:justify-end">
            <label className="inline-flex min-h-[44px] items-center gap-2 text-sm text-[#334155] cursor-pointer select-none">
              <input
                type="checkbox"
                checked={freeOnly}
                onChange={(e) => setFreeOnly(e.target.checked)}
                className="h-4 w-4 accent-[#0F3D5E]"
              />
              <span className="whitespace-nowrap">Miễn phí vé</span>
            </label>
          </div>
        </div>

        {/* Cluster segmented buttons */}
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Lọc theo cụm du lịch">
            <button
              type="button"
              onClick={() => handleSelectCluster('all')}
              className={`min-h-[36px] rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                clusterId === 'all'
                  ? 'bg-[#0F3D5E] text-white'
                  : 'bg-[#F0F3F6] text-[#334155] hover:bg-[#E2E8F0]'
              }`}
            >
              Tất cả cụm ({DESTINATIONS.length})
            </button>
            {CLUSTERS.map((c) => {
              const count = DESTINATIONS.filter((d) => d.clusterId === c.id).length;
              const active = clusterId === c.id;
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => handleSelectCluster(c.id)}
                  className={`min-h-[36px] rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#0F3D5E] text-white'
                      : 'bg-[#F0F3F6] text-[#334155] hover:bg-[#E2E8F0]'
                  }`}
                >
                  {c.shortName} ({count})
                </button>
              );
            })}
          </div>

          {/* Interest segmented buttons */}
          <div className="flex flex-wrap items-center gap-1 rounded-md bg-[#F6F8FA] p-1 border border-[#DFE4EA]" role="group" aria-label="Lọc theo sở thích">
            {INTEREST_OPTIONS.map((opt) => {
              const active = interest === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setInterest(opt.id)}
                  className={`rounded px-2.5 py-1 text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                    active
                      ? 'bg-white text-[#0F3D5E] shadow-xs'
                      : 'text-[#4B5664] hover:text-[#11161D]'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#525C68]">
          <p className="tabular-nums">
            Tìm thấy <strong className="font-semibold text-[#11161D]">{filtered.length}</strong> địa danh
            {adminUnitId !== 'all'
              ? ` tại ${ADMIN_UNIT_MAP[adminUnitId].name}`
              : clusterId !== 'all'
              ? ` tại ${CLUSTER_MAP[clusterId].name}`
              : ''}
          </p>
          {hasActiveFilters && (
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center gap-1 font-medium text-[#0F3D5E] hover:underline cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Đặt lại bộ lọc</span>
            </button>
          )}
        </div>
      </div>

      {/* Saved Shortlist Bar */}
      {savedDests.length > 0 && (
        <div className="mt-6 rounded-lg border border-[#C8D1DC] bg-[#F6F8FA] p-4 sm:p-5">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm font-semibold text-[#11161D] tabular-nums">
                Điểm muốn đi đã ghim ({savedDests.length})
              </p>
              <p className="mt-0.5 text-xs text-[#4B5664]">
                {savedDests.map((d) => d.name).join(' · ')}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={onClearSaved}
                className="min-h-[38px] rounded-md border border-[#C8D1DC] bg-white px-3 py-1.5 text-xs font-medium text-[#4B5664] hover:text-[#11161D] cursor-pointer"
              >
                Xóa danh sách
              </button>
              <button
                type="button"
                onClick={onPlanWithSaved}
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-md bg-[#0F3D5E] px-4 py-1.5 text-xs font-medium text-white hover:bg-[#0A2C44] whitespace-nowrap cursor-pointer"
              >
                <span>Gợi ý lịch trình với {savedDests.length} điểm này</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          {shortlistConflict && (
            <div className="mt-3 flex items-start gap-2 rounded-md border border-amber-300 bg-amber-50 px-3 py-2 text-xs text-amber-900">
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" aria-hidden="true" />
              <p>
                <strong>Lưu ý khoảng cách:</strong> {shortlistConflict.a} và{' '}
                {shortlistConflict.b} cách nhau khoảng{' '}
                <span className="font-mono tabular-nums">{shortlistConflict.km} km</span>{' '}
                (~<span className="font-mono tabular-nums">{shortlistConflict.minutes}</span>{' '}
                phút). Khi tạo lịch trình, hệ thống khuyến nghị chuyến đi từ 2 ngày trở lên
                để tách cụm hợp lý.
              </p>
            </div>
          )}
        </div>
      )}

      {/* Result Grid or Empty State (EC-08) */}
      {filtered.length === 0 ? (
        <div className="mt-10 rounded-lg border border-[#DFE4EA] bg-[#F6F8FA] px-6 py-14 text-center">
          <p className="font-serif text-xl font-semibold text-[#11161D]">
            Không tìm thấy địa danh phù hợp
          </p>
          <p className="mt-2 text-sm text-[#4B5664]">
            Hãy thử rút gọn từ khóa hoặc mở rộng cụm địa lý / sở thích đang chọn.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-5 inline-flex min-h-[40px] items-center gap-2 rounded-md bg-[#0F3D5E] px-4 py-2 text-sm font-medium text-white hover:bg-[#0A2C44] cursor-pointer"
          >
            <RotateCcw className="h-4 w-4" />
            <span>Đặt lại bộ lọc</span>
          </button>
        </div>
      ) : (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((dest) => {
            const isSaved = savedIds.includes(dest.id);
            return (
              <article
                key={dest.id}
                className="group flex flex-col overflow-hidden rounded-lg border border-[#DFE4EA] bg-white"
              >
                <button
                  type="button"
                  onClick={() => onSelectDestination(dest.id)}
                  className="text-left cursor-pointer"
                >
                  <MediaFrame
                    src={dest.image}
                    alt={dest.imageAlt}
                    title={dest.name}
                    subtitle={CLUSTER_MAP[dest.clusterId].shortName}
                    code={dest.accessionCode}
                    motif={dest.plateMotif}
                    aspectClass="aspect-[4/3]"
                  />
                </button>

                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center justify-between gap-2 text-xs text-[#525C68]">
                    <span className="truncate">
                      <span className="font-medium text-[#0F3D5E]">
                        {ADMIN_UNIT_MAP[dest.adminUnitId].shortName}
                      </span>
                      <span className="mx-1.5" aria-hidden="true">·</span>
                      <span>{dest.categoryLabel}</span>
                    </span>
                    <span className="font-mono tabular-nums shrink-0">
                      {dest.accessionCode}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectDestination(dest.id)}
                    className="mt-1.5 text-left cursor-pointer"
                  >
                    <h2 className="font-serif text-xl font-semibold leading-snug text-[#11161D] group-hover:text-[#0F3D5E] transition-colors">
                      {dest.name}
                    </h2>
                  </button>

                  <p className="mt-2 text-sm leading-relaxed text-[#4B5664] line-clamp-3">
                    {dest.summary}
                  </p>

                  {/* Unboxed quiet metadata */}
                  <p className="mt-3 text-xs text-[#667281]">
                    {dest.interests.map((t) => INTEREST_LABELS[t]).join(' · ')}
                  </p>

                  <div className="mt-auto flex items-center justify-between gap-2 border-t border-[#EDF1F5] pt-4 text-xs text-[#4B5664]">
                    <div className="flex items-center gap-3 font-mono tabular-nums">
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5 text-[#667281]" aria-hidden="true" />
                        {dest.recommendedDurationHours}g
                      </span>
                      <span>
                        {dest.ticketFeeVnd === 0
                          ? 'Miễn phí vé'
                          : formatVnd(dest.ticketFeeVnd)}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => onToggleSave(dest.id)}
                      className={`inline-flex min-h-[34px] items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                        isSaved
                          ? 'bg-[#EAF1F6] text-[#0F3D5E]'
                          : 'text-[#334155] hover:bg-[#F0F3F6]'
                      }`}
                    >
                      {isSaved ? (
                        <>
                          <BookmarkCheck className="h-3.5 w-3.5" />
                          <span>Đã ghim</span>
                        </>
                      ) : (
                        <>
                          <Bookmark className="h-3.5 w-3.5" />
                          <span>Ghim điểm</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Museum Accession Detail Modal */}
      {activeDest && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-[#11161D]/60 p-3 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="dest-modal-title"
          onClick={() => onSelectDestination(null)}
        >
          <div
            className="my-4 w-full max-w-[920px] rounded-lg border border-[#DFE4EA] bg-white shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[#DFE4EA] bg-white/95 px-5 py-3.5 backdrop-blur-sm sm:px-8 rounded-t-lg">
              <div className="flex items-center gap-2 text-xs text-[#525C68]">
                <span className="font-mono tabular-nums text-[#0F3D5E]">
                  {activeDest.accessionCode}
                </span>
                <span aria-hidden="true">/</span>
                <span>{ADMIN_UNIT_MAP[activeDest.adminUnitId].name}</span>
                <span aria-hidden="true">·</span>
                <span className="hidden sm:inline">{CLUSTER_MAP[activeDest.clusterId].name}</span>
              </div>
              <button
                type="button"
                onClick={() => onSelectDestination(null)}
                aria-label="Đóng hồ sơ địa danh"
                className="inline-flex h-9 items-center gap-1.5 rounded-md border border-[#DFE4EA] px-3 text-xs font-medium text-[#11161D] hover:bg-[#F6F8FA] cursor-pointer"
              >
                <X className="h-4 w-4" />
                <span>Đóng</span>
              </button>
            </div>

            <div className="p-5 sm:p-8">
              <div className="overflow-hidden rounded-lg border border-[#DFE4EA]">
                <MediaFrame
                  src={activeDest.image}
                  alt={activeDest.imageAlt}
                  title={activeDest.name}
                  subtitle={activeDest.locality}
                  code={activeDest.accessionCode}
                  motif={activeDest.plateMotif}
                  aspectClass="aspect-[16/9]"
                />
              </div>

              <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <p className="text-xs text-[#0F3D5E] font-medium">
                    {activeDest.designation} · {activeDest.categoryLabel}
                  </p>
                  <h2
                    id="dest-modal-title"
                    className="mt-1.5 font-serif text-3xl font-semibold text-[#11161D]"
                  >
                    {activeDest.name}
                  </h2>
                  <p className="mt-1 flex items-center gap-1.5 text-sm text-[#525C68]">
                    <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{activeDest.locality}</span>
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onToggleSave(activeDest.id)}
                  className={`inline-flex min-h-[42px] items-center justify-center gap-2 rounded-md px-4 py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    savedIds.includes(activeDest.id)
                      ? 'border border-[#0F3D5E] bg-[#EAF1F6] text-[#0F3D5E]'
                      : 'bg-[#0F3D5E] text-white hover:bg-[#0A2C44]'
                  }`}
                >
                  {savedIds.includes(activeDest.id) ? (
                    <>
                      <BookmarkCheck className="h-4 w-4" />
                      <span>Đã ghim vào lịch trình</span>
                    </>
                  ) : (
                    <>
                      <Bookmark className="h-4 w-4" />
                      <span>Thêm vào điểm muốn đi</span>
                    </>
                  )}
                </button>
              </div>

              <div className="mt-7 grid gap-8 border-t border-[#DFE4EA] pt-7 lg:grid-cols-12">
                <div className="space-y-6 lg:col-span-7">
                  <div>
                    <h3 className="font-sans text-xs font-semibold text-[#11161D]">
                      Giới thiệu chi tiết
                    </h3>
                    <p className="mt-2 text-sm leading-[1.8] text-[#2B3440]">
                      {activeDest.description}
                    </p>
                  </div>

                  <div>
                    <h3 className="font-sans text-xs font-semibold text-[#11161D]">
                      Điểm nổi bật
                    </h3>
                    <ul className="mt-2.5 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-[#334155]">
                      {activeDest.highlights.map((h) => (
                        <li key={h}>{h}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-md border border-[#DFE4EA] bg-[#F6F8FA] p-4">
                    <p className="text-xs font-semibold text-[#0F3D5E]">
                      Kinh nghiệm bản địa
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-[#334155]">
                      {activeDest.localTip}
                    </p>
                  </div>
                </div>

                {/* Museum Accession Metadata Definition List */}
                <dl className="divide-y divide-[#DFE4EA] border-t border-b border-[#DFE4EA] text-sm lg:col-span-5 h-fit">
                  <div className="py-3 flex justify-between gap-4">
                    <dt className="text-[#525C68]">Giờ mở cửa</dt>
                    <dd className="text-right font-medium text-[#11161D]">
                      {activeDest.openingHours}
                    </dd>
                  </div>
                  <div className="py-3 flex justify-between gap-4">
                    <dt className="text-[#525C68]">Thời lượng đề xuất</dt>
                    <dd className="text-right font-mono tabular-nums font-medium text-[#11161D]">
                      {activeDest.recommendedDurationHours} giờ
                    </dd>
                  </div>
                  <div className="py-3 flex justify-between gap-4">
                    <dt className="text-[#525C68]">Mùa đẹp nhất</dt>
                    <dd className="text-right font-medium text-[#11161D]">
                      {activeDest.bestMonths}
                    </dd>
                  </div>
                  <div className="py-3 flex justify-between gap-4">
                    <dt className="text-[#525C68]">Vé tham quan</dt>
                    <dd className="text-right text-[#11161D]">
                      <div className="font-mono tabular-nums font-medium">
                        {activeDest.ticketFeeVnd === 0
                          ? 'Miễn phí'
                          : formatVnd(activeDest.ticketFeeVnd)}
                      </div>
                      <div className="mt-0.5 text-xs text-[#667281]">
                        {activeDest.ticketNote}
                      </div>
                    </dd>
                  </div>
                  <div className="py-3 flex justify-between gap-4">
                    <dt className="text-[#525C68]">Chi tiêu ước tính / người</dt>
                    <dd className="text-right font-mono text-xs tabular-nums text-[#11161D]">
                      {formatVnd(activeDest.estimatedSpendVnd['tiet-kiem'])} –{' '}
                      {formatVnd(activeDest.estimatedSpendVnd['cao-cap'])}
                    </dd>
                  </div>
                  <div className="py-3 flex justify-between gap-4">
                    <dt className="text-[#525C68]">Từ trung tâm Tuy Hòa</dt>
                    <dd className="text-right font-mono tabular-nums text-[#11161D]">
                      {activeDest.clusterId === 'tuy-hoa'
                        ? '0 – 14 km (nội cụm)'
                        : `~${getClusterRoute('tuy-hoa', activeDest.clusterId).distanceKm} km · ${getClusterRoute('tuy-hoa', activeDest.clusterId).durationMinutes} phút`}
                    </dd>
                  </div>
                  <div className="py-3 flex justify-between gap-4">
                    <dt className="text-[#525C68]">Tọa độ tham chiếu</dt>
                    <dd className="text-right font-mono text-xs tabular-nums text-[#525C68]">
                      {activeDest.coordinates}
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
