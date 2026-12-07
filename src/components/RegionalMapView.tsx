import { useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  MapPin,
  Navigation,
} from 'lucide-react';
import {
  ADMIN_UNITS,
  ADMIN_UNIT_MAP,
  CLUSTERS,
  CLUSTER_MAP,
  getClusterRoute,
} from '../data/clusters';
import { DESTINATIONS, DESTINATION_MAP } from '../data/destinations';
import {
  TRANSIT_CONFLICT_KM,
  TRANSIT_CONFLICT_MINUTES,
  formatDurationMinutes,
} from '../services/destinationService';
import type { AdminUnitId, ClusterId } from '../types/phuyen';

interface RegionalMapViewProps {
  onOpenDestination: (id: string) => void;
  onExploreCluster: (clusterId: ClusterId) => void;
  onPlanForCluster: (clusterId: ClusterId) => void;
}

export function RegionalMapView({
  onOpenDestination,
  onExploreCluster,
  onPlanForCluster,
}: RegionalMapViewProps) {
  const [selectedAdminId, setSelectedAdminId] = useState<AdminUnitId>('tp-tuy-hoa');
  const [routeFrom, setRouteFrom] = useState<ClusterId>('tuy-hoa');
  const [routeTo, setRouteTo] = useState<ClusterId>('tuy-an');

  const selectedUnit = ADMIN_UNIT_MAP[selectedAdminId];
  const linkedCluster = CLUSTER_MAP[selectedUnit.clusterId];

  const unitDestinations = selectedUnit.relatedDestinationIds
    .map((id) => DESTINATION_MAP[id])
    .filter((d): d is NonNullable<typeof d> => Boolean(d));

  const clusterDestinations = DESTINATIONS.filter(
    (d) => d.clusterId === selectedUnit.clusterId
  );

  const route = getClusterRoute(routeFrom, routeTo);
  const isFarSameDay =
    routeFrom !== routeTo && (route.distanceKm > 60 || route.durationMinutes > 75);
  const isSameSessionConflict =
    routeFrom !== routeTo &&
    (route.distanceKm > TRANSIT_CONFLICT_KM ||
      route.durationMinutes > TRANSIT_CONFLICT_MINUTES);

  const fromPt = CLUSTER_MAP[routeFrom].mapPoint;
  const toPt = CLUSTER_MAP[routeTo].mapPoint;

  const handleSelectAdminUnit = (unitId: AdminUnitId) => {
    setSelectedAdminId(unitId);
  };

  return (
    <div className="mx-auto max-w-[1200px] px-4 py-10 sm:px-6 lg:py-14">
      <div className="max-w-3xl border-b border-[#DFE4EA] pb-8">
        <p className="text-xs font-mono text-[#0F3D5E]">
          Bản đồ hành chính &amp; cụm du lịch
        </p>
        <h1 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-[#11161D] sm:text-4xl">
          Bản đồ 9 đơn vị hành chính tỉnh Phú Yên
        </h1>
        <p className="mt-3 text-base leading-relaxed text-[#4B5664]">
          Hiển thị đầy đủ 9 đơn vị hành chính cấp huyện (1 thành phố, 2 thị xã, 6 huyện)
          nằm giữa đèo Cù Mông và đèo Cả, gắn kết với 5 cụm du lịch và công cụ đo khoảng
          cách giữa các tuyến.
        </p>
      </div>

      <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-start">
        {/* Left: Interactive 9-District SVG Map + 9-Unit Selector Grid */}
        <div className="space-y-4 lg:col-span-6">
          <div className="rounded-lg border border-[#DFE4EA] bg-[#F6F8FA] p-4 sm:p-6">
            <div className="flex items-center justify-between text-xs text-[#525C68]">
              <span className="font-mono">9 đơn vị hành chính · Bắc ↑</span>
              <span>Nhấn vào từng huyện/thị/thành phố</span>
            </div>

            <svg
              viewBox="0 0 420 470"
              className="mt-3 w-full h-auto select-none"
              role="img"
              aria-label="Bản đồ 9 đơn vị hành chính tỉnh Phú Yên"
            >
              {/* Sea backdrop */}
              <rect x="0" y="0" width="420" height="470" fill="#EDF3F7" rx="6" />

              {/* Subtle coordinate grid */}
              <g stroke="#D4E0E8" strokeWidth="0.75" strokeDasharray="3 4">
                <line x1="0" y1="94" x2="420" y2="94" />
                <line x1="0" y1="188" x2="420" y2="188" />
                <line x1="0" y1="282" x2="420" y2="282" />
                <line x1="0" y1="376" x2="420" y2="376" />
                <line x1="105" y1="0" x2="105" y2="470" />
                <line x1="210" y1="0" x2="210" y2="470" />
                <line x1="315" y1="0" x2="315" y2="470" />
              </g>

              {/* Geographic borders labels */}
              <text x="200" y="30" textAnchor="middle" fontSize="10" fill="#525C68" fontFamily="Plus Jakarta Sans">
                Giáp Bình Định (Đèo Cù Mông)
              </text>
              <text x="215" y="452" textAnchor="middle" fontSize="10" fill="#525C68" fontFamily="Plus Jakarta Sans">
                Giáp Khánh Hòa (Đèo Cả)
              </text>
              <text
                x="22"
                y="245"
                fontSize="9.5"
                fill="#525C68"
                fontFamily="Plus Jakarta Sans"
                transform="rotate(-90 22 245)"
                textAnchor="middle"
              >
                Gia Lai · Đắk Lắk (Tây Nguyên)
              </text>
              <text
                x="358"
                y="205"
                fontSize="11.5"
                fill="#466982"
                fontStyle="italic"
                fontFamily="Playfair Display"
              >
                Biển Đông
              </text>

              {/* 9 Administrative Unit Polygons */}
              {ADMIN_UNITS.map((unit) => {
                const isSelected = unit.id === selectedAdminId;
                const isInSelectedCluster = unit.clusterId === selectedUnit.clusterId;
                return (
                  <g
                    key={unit.id}
                    onClick={() => handleSelectAdminUnit(unit.id)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        handleSelectAdminUnit(unit.id);
                      }
                    }}
                    role="button"
                    tabIndex={0}
                    aria-label={`Chọn ${unit.name}`}
                    className="cursor-pointer group"
                  >
                    <polygon
                      points={unit.svgPolygonPoints}
                      fill={
                        isSelected
                          ? '#0F3D5E'
                          : isInSelectedCluster
                            ? '#DCE8F2'
                            : '#FFFFFF'
                      }
                      stroke={isSelected ? '#0A2C44' : '#8FA3B5'}
                      strokeWidth={isSelected ? '1.8' : '1.1'}
                      className="transition-colors duration-150 hover:fill-[#E5EEF5]"
                    />
                  </g>
                );
              })}

              {/* Major Rivers: Sông Kỳ Lộ & Sông Đà Rằng (Sông Ba) */}
              <path
                d="M 150 96 C 185 118, 224 146, 256 178 C 272 192, 282 204, 290 212"
                fill="none"
                stroke="#7EA6C2"
                strokeWidth="1.6"
                strokeLinecap="round"
                pointerEvents="none"
              />
              <path
                d="M 88 260 C 138 258, 184 282, 226 292 C 258 298, 282 292, 304 290"
                fill="none"
                stroke="#5F92B6"
                strokeWidth="2.4"
                strokeLinecap="round"
                pointerEvents="none"
              />
              <text
                x="156"
                y="272"
                fontSize="8"
                fill="#355B76"
                fontStyle="italic"
                pointerEvents="none"
              >
                Sông Đà Rằng (Sông Ba)
              </text>

              {/* Coastal landmark markers: Gành Đá Đĩa & Mũi Điện */}
              <circle cx="294" cy="176" r="2.5" fill="#9A3412" pointerEvents="none" />
              <text x="301" y="179" fontSize="8.5" fill="#7C2D12" fontWeight="600" pointerEvents="none">
                Gành Đá Đĩa
              </text>

              <circle cx="344" cy="368" r="2.5" fill="#9A3412" pointerEvents="none" />
              <text x="351" y="371" fontSize="8.5" fill="#7C2D12" fontWeight="600" pointerEvents="none">
                Mũi Điện
              </text>

              {/* Checked Cluster Route Overlay */}
              {routeFrom !== routeTo && (
                <g pointerEvents="none">
                  <line
                    x1={fromPt.x}
                    y1={fromPt.y}
                    x2={toPt.x}
                    y2={toPt.y}
                    stroke={isFarSameDay ? '#B45309' : '#0F3D5E'}
                    strokeWidth="2.4"
                    strokeDasharray="5 3"
                    strokeLinecap="round"
                  />
                  <circle cx={fromPt.x} cy={fromPt.y} r="4.5" fill="#FFFFFF" stroke="#0F3D5E" strokeWidth="2" />
                  <circle cx={toPt.x} cy={toPt.y} r="4.5" fill="#0F3D5E" stroke="#FFFFFF" strokeWidth="1.5" />
                </g>
              )}

              {/* 9 Administrative Unit Labels (rendered on top of lines) */}
              {ADMIN_UNITS.map((unit) => {
                const isSelected = unit.id === selectedAdminId;
                return (
                  <g
                    key={`label-${unit.id}`}
                    onClick={() => handleSelectAdminUnit(unit.id)}
                    className="cursor-pointer"
                  >
                    <text
                      x={unit.labelPoint.x}
                      y={unit.labelPoint.y}
                      textAnchor="middle"
                      fontSize={unit.id === 'tp-tuy-hoa' ? '9.5' : '10.5'}
                      fontWeight={isSelected ? '700' : '600'}
                      fill={isSelected ? '#FFFFFF' : '#11161D'}
                      fontFamily="Plus Jakarta Sans"
                    >
                      {unit.shortName}
                    </text>
                  </g>
                );
              })}
            </svg>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-[#525C68]">
              <span>Đậm: ĐVHC đang chọn · Nhạt: Cùng cụm du lịch</span>
              <span className="font-mono tabular-nums">
                {routeFrom === routeTo
                  ? `Nội cụm ${CLUSTER_MAP[routeFrom].shortName}`
                  : `${CLUSTER_MAP[routeFrom].shortName} → ${CLUSTER_MAP[routeTo].shortName}: ~${route.distanceKm} km`}
              </span>
            </div>
          </div>

          {/* 9 Administrative Units Quick Grid */}
          <div className="rounded-lg border border-[#DFE4EA] bg-white p-4">
            <p className="text-xs font-semibold text-[#11161D]">
              Danh sách 9 đơn vị hành chính trực thuộc
            </p>
            <div className="mt-3 grid grid-cols-3 gap-1.5">
              {ADMIN_UNITS.map((unit) => {
                const active = unit.id === selectedAdminId;
                return (
                  <button
                    key={unit.id}
                    type="button"
                    onClick={() => handleSelectAdminUnit(unit.id)}
                    className={`min-h-[38px] rounded-md px-2.5 py-1.5 text-left text-xs transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#0F3D5E] text-white font-medium'
                        : 'bg-[#F6F8FA] text-[#334155] hover:bg-[#EAF1F6] hover:text-[#0F3D5E]'
                    }`}
                  >
                    <span className="block truncate">{unit.shortName}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right: Selected Admin Unit Profile + 5-Cluster Route Calculator */}
        <div className="space-y-8 lg:col-span-6">
          {/* Selected Administrative Unit Detail */}
          <section className="rounded-lg border border-[#DFE4EA] bg-white p-6">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#525C68]">
              <span className="font-medium text-[#0F3D5E]">{selectedUnit.unitType}</span>
              <span aria-hidden="true">·</span>
              <span>{selectedUnit.direction}</span>
            </div>

            <h2 className="mt-2 font-serif text-2xl font-semibold text-[#11161D]">
              {selectedUnit.name}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#4B5664]">
              {selectedUnit.summary}
            </p>

            <dl className="mt-4 grid grid-cols-3 gap-3 border-t border-b border-[#DFE4EA] py-3.5 text-xs">
              <div>
                <dt className="text-[#667281]">Trung tâm</dt>
                <dd className="mt-0.5 font-medium text-[#11161D]">
                  {selectedUnit.capital}
                </dd>
              </div>
              <div>
                <dt className="text-[#667281]">Diện tích</dt>
                <dd className="mt-0.5 font-mono tabular-nums font-medium text-[#11161D]">
                  {selectedUnit.areaKm2}
                </dd>
              </div>
              <div>
                <dt className="text-[#667281]">Cách Tuy Hòa</dt>
                <dd className="mt-0.5 font-mono tabular-nums font-medium text-[#11161D]">
                  {selectedUnit.distanceFromTuyHoaKm === 0
                    ? 'Trung tâm'
                    : `~${selectedUnit.distanceFromTuyHoaKm} km`}
                </dd>
              </div>
            </dl>

            <div className="mt-4">
              <p className="text-xs font-semibold text-[#11161D]">
                Dấu ấn nổi bật tại địa phương
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[#4B5664]">
                {selectedUnit.highlights.join(' · ')}
              </p>
            </div>

            <div className="mt-5 border-t border-[#DFE4EA] pt-4">
              <p className="text-xs font-semibold text-[#11161D]">
                Địa danh gợi ý ({linkedCluster.name})
              </p>
              <ul className="mt-2 divide-y divide-[#EDF1F5]">
                {(unitDestinations.length > 0 ? unitDestinations : clusterDestinations).map(
                  (dest) => (
                    <li key={dest.id}>
                      <button
                        type="button"
                        onClick={() => onOpenDestination(dest.id)}
                        className="flex w-full items-center justify-between gap-3 py-2.5 text-left hover:text-[#0F3D5E] transition-colors cursor-pointer"
                      >
                        <div className="min-w-0">
                          <p className="text-sm font-medium text-[#11161D]">
                            {dest.name}
                          </p>
                          <p className="text-xs text-[#667281] truncate">
                            {dest.locality} · {dest.recommendedDurationHours} giờ
                          </p>
                        </div>
                        <MapPin
                          className="h-4 w-4 shrink-0 text-[#667281]"
                          aria-hidden="true"
                        />
                      </button>
                    </li>
                  )
                )}
              </ul>
            </div>

            <div className="mt-5 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onPlanForCluster(selectedUnit.clusterId)}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md bg-[#0F3D5E] px-4 py-2 text-xs font-medium text-white hover:bg-[#0A2C44] cursor-pointer"
              >
                <span>Gợi ý lịch trình ưu tiên vùng này</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => onExploreCluster(selectedUnit.clusterId)}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md border border-[#C8D1DC] px-4 py-2 text-xs font-medium text-[#11161D] hover:bg-[#F6F8FA] cursor-pointer"
              >
                <span>Xem điểm đến {linkedCluster.shortName}</span>
              </button>
            </div>
          </section>

          {/* Interactive Route Distance & Feasibility Calculator */}
          <section className="rounded-lg border border-[#DFE4EA] bg-white p-6">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#0F3D5E]">
              <Navigation className="h-4 w-4" aria-hidden="true" />
              <span>Kiểm tra khoảng cách &amp; xung đột giữa 5 cụm du lịch</span>
            </div>

            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="route-from"
                  className="block text-xs font-medium text-[#4B5664]"
                >
                  Điểm xuất phát
                </label>
                <select
                  id="route-from"
                  value={routeFrom}
                  onChange={(e) => setRouteFrom(e.target.value as ClusterId)}
                  className="mt-1 h-10 w-full rounded-md border border-[#C8D1DC] bg-white px-3 text-sm text-[#11161D]"
                >
                  {CLUSTERS.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label
                  htmlFor="route-to"
                  className="block text-xs font-medium text-[#4B5664]"
                >
                  Điểm đến tiếp theo
                </label>
                <select
                  id="route-to"
                  value={routeTo}
                  onChange={(e) => setRouteTo(e.target.value as ClusterId)}
                  className="mt-1 h-10 w-full rounded-md border border-[#C8D1DC] bg-white px-3 text-sm text-[#11161D]"
                >
                  {CLUSTERS.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-4 border-t border-[#DFE4EA] pt-4">
              <div>
                <p className="text-xs text-[#525C68]">Quãng đường ước tính</p>
                <p className="mt-0.5 font-mono text-2xl font-medium tabular-nums text-[#11161D]">
                  {route.distanceKm} km
                </p>
              </div>
              <div>
                <p className="text-xs text-[#525C68]">Thời gian di chuyển</p>
                <p className="mt-0.5 font-mono text-2xl font-medium tabular-nums text-[#11161D]">
                  {formatDurationMinutes(route.durationMinutes)}
                </p>
              </div>
            </div>

            <p className="mt-3 text-xs text-[#525C68]">
              <strong className="text-[#11161D]">Hành lang đường bộ:</strong>{' '}
              {route.corridor}
            </p>

            <div
              className={`mt-4 flex items-start gap-2.5 rounded-md border p-3 text-xs ${
                isFarSameDay
                  ? 'border-amber-300 bg-amber-50 text-amber-950'
                  : isSameSessionConflict
                    ? 'border-amber-200 bg-amber-50/70 text-amber-900'
                    : 'border-emerald-200 bg-emerald-50 text-emerald-950'
              }`}
            >
              {isSameSessionConflict ? (
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" aria-hidden="true" />
              ) : (
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" aria-hidden="true" />
              )}
              <div>
                <p className="font-semibold">
                  {isFarSameDay
                    ? 'Xung đột nặng — Không nên đi cùng 1 ngày'
                    : isSameSessionConflict
                      ? 'Quãng đường dài — Nên tách khác buổi'
                      : 'Thuận tuyến — Phù hợp ghép chung buổi/ngày'}
                </p>
                <p className="mt-0.5 leading-relaxed">
                  {isFarSameDay
                    ? 'Vượt ngưỡng 60 km / 75 phút di chuyển giữa hai cụm. Nên chia thành 2 ngày riêng với Tuy Hòa làm điểm trung chuyển.'
                    : isSameSessionConflict
                      ? 'Vượt ngưỡng 45 km / 60 phút cho một buổi tham quan. Nên bố trí một cụm buổi sáng, cụm còn lại buổi chiều hoặc quay về Tuy Hòa buổi tối.'
                      : 'Khoảng cách hợp lý, đảm bảo thời gian tham quan và nghỉ ngơi thoải mái.'}
                </p>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
