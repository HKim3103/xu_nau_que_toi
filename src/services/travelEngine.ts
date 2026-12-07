import { CLUSTER_MAP, getClusterRoute } from '../data/clusters';
import { DESTINATIONS, DESTINATION_MAP } from '../data/destinations';
import { getDishesForCluster } from '../data/dishes';
import {
  BUDGET_TIER_LABELS,
  INTEREST_LABELS,
  PACE_LABELS,
  SESSION_LABELS,
  type BudgetTier,
  type ClusterId,
  type Destination,
  type InterestTag,
  type ItineraryDay,
  type ItineraryRequest,
  type ItineraryResult,
  type ItineraryStop,
  type ItinerarySummary,
  type ItineraryWarning,
  type SessionSlot,
  type SpecialtyDish,
  type TransitSegment,
  type ValidationError,
} from '../types/phuyen';
import {
  TRANSIT_CONFLICT_KM,
  TRANSIT_CONFLICT_MINUTES,
  formatVnd,
} from './destinationService';

export const MIN_DAYS = 1;
export const MAX_DAYS = 7;

const CLUSTER_DINING_GUIDE: Record<ClusterId, string> = {
  'tuy-hoa':
    'Gợi ý ẩm thực: Lẩu gà lá é Phú Yên, mắt cá ngừ đại dương tiềm thuốc bắc, cơm gà Tuy Hòa, bánh canh hẹ và bánh ướt thịt nướng Tây Hòa.',
  'tuy-an':
    'Gợi ý ẩm thực: Sò huyết đầm Ô Loan nướng mỡ hành, bánh hỏi lòng heo Hòa Đa, cá niên sông Kỳ Lộ và gà nướng lá é La Hai (Đồng Xuân).',
  'song-cau':
    'Gợi ý ẩm thực: Tôm hùm Vịnh Xuân Đài, ghẹ xanh Sông Cầu, gỏi sứa Đầm Cù Mông và bánh ít lá gai.',
  'dong-hoa':
    'Gợi ý ẩm thực: Lẩu cá bớp & hải sản nhà bè Vũng Rô (mực hấp gừng, ốc nón) và bánh căn hải sản Đông Hòa.',
  'tay-nguyen-giap-ranh':
    'Gợi ý ẩm thực: Bò một nắng chấm muối kiến vàng Sơn Hòa, gà thả vườn Vân Hòa nấu lá é, cá lăng Sông Hinh nướng nghệ và cơm lam.',
};

const CLUSTER_DAY_TITLE: Record<ClusterId, string> = {
  'tuy-hoa': 'Trung tâm Tuy Hòa — Di sản Chăm & Đô thị biển',
  'tuy-an': 'Cung đường Bắc Tuy An — Gành Đá Đĩa & Đầm Ô Loan',
  'dong-hoa': 'Cung đường Nam Đông Hòa — Bình minh Mũi Điện & Vũng Rô',
  'song-cau': 'Cực Bắc Sông Cầu — Vịnh Xuân Đài & Làng nghề Gành Đỏ',
  'tay-nguyen-giap-ranh': 'Cao nguyên Vân Hòa – Sông Hinh — Sắc màu giáp Tây Nguyên',
};

const ALL_CLUSTER_ORDER: ClusterId[] = [
  'tuy-an',
  'dong-hoa',
  'tuy-hoa',
  'song-cau',
  'tay-nguyen-giap-ranh',
];

const SESSION_ORDER: Record<SessionSlot, number> = {
  sang: 0,
  chieu: 1,
  toi: 2,
};

function getTimeRange(session: SessionSlot, indexInSession: number, dest: Destination): string {
  if (dest.sunriseSpecial && session === 'sang' && indexInSession === 0) {
    return '04:30 – 07:30';
  }
  if (session === 'sang') {
    return indexInSession === 0 ? '07:30 – 09:30' : '09:45 – 11:30';
  }
  if (session === 'chieu') {
    return indexInSession === 0 ? '13:45 – 15:45' : '16:00 – 17:45';
  }
  return indexInSession === 0 ? '18:30 – 20:30' : '20:30 – 21:45';
}

export function validateItineraryRequest(req: ItineraryRequest): ValidationError[] {
  const errors: ValidationError[] = [];

  if (
    typeof req.days !== 'number' ||
    !Number.isFinite(req.days) ||
    !Number.isInteger(req.days) ||
    req.days < MIN_DAYS ||
    req.days > MAX_DAYS
  ) {
    errors.push({
      code: 'INVALID_DAYS',
      field: 'days',
      message: `Số ngày đi phải là số nguyên từ ${MIN_DAYS} đến ${MAX_DAYS} ngày (hiện nhận: ${String(req.days)}).`,
    });
  }

  if (!Array.isArray(req.interests) || req.interests.length === 0) {
    errors.push({
      code: 'EMPTY_INTERESTS',
      field: 'interests',
      message: 'Vui lòng chọn ít nhất 1 nhóm sở thích để hệ thống tối ưu lịch trình.',
    });
  }

  if (req.customBudgetVnd !== undefined && req.customBudgetVnd !== null) {
    if (
      typeof req.customBudgetVnd !== 'number' ||
      !Number.isFinite(req.customBudgetVnd) ||
      req.customBudgetVnd <= 0
    ) {
      errors.push({
        code: 'INVALID_BUDGET',
        field: 'budget',
        message: 'Ngân sách tùy chỉnh phải là số tiền lớn hơn 0 đ.',
      });
    }
  }

  if (
    typeof req.travelMonth !== 'number' ||
    !Number.isInteger(req.travelMonth) ||
    req.travelMonth < 1 ||
    req.travelMonth > 12
  ) {
    errors.push({
      code: 'INVALID_MONTH',
      field: 'travelMonth',
      message: 'Tháng khởi hành phải nằm trong khoảng từ tháng 1 đến tháng 12.',
    });
  }

  return errors;
}

function scoreDestination(
  dest: Destination,
  interests: InterestTag[],
  travelMonth: number,
  pinnedSet: Set<string>
): number {
  const matchCount = dest.interests.filter((tag) => interests.includes(tag)).length;
  let score = matchCount * 10;
  if (dest.isIconic) score += 4;
  if (pinnedSet.has(dest.id)) score += 30;
  // Mùa mưa (tháng 9–12): ưu tiên nhẹ các điểm di sản/văn hóa/ẩm thực trong nhà
  if (travelMonth >= 9 && travelMonth <= 12) {
    if (dest.coastalSensitive) score -= 2;
    if (dest.interests.includes('van-hoa-lich-su') || dest.interests.includes('am-thuc')) {
      score += 2;
    }
  }
  return score;
}

function selectDayClusterPlan(
  days: number,
  interests: InterestTag[],
  pinnedIds: string[],
  preferredClusters?: ClusterId[]
): ClusterId[] {
  const pinnedByCluster = new Map<ClusterId, number>();
  for (const id of pinnedIds) {
    const d = DESTINATION_MAP[id];
    if (d) {
      pinnedByCluster.set(d.clusterId, (pinnedByCluster.get(d.clusterId) ?? 0) + 1);
    }
  }

  const clusterScores = ALL_CLUSTER_ORDER.map((clusterId, baseIndex) => {
    const destsInCluster = DESTINATIONS.filter((d) => d.clusterId === clusterId);
    const interestScore = destsInCluster.reduce(
      (sum, d) => sum + d.interests.filter((t) => interests.includes(t)).length,
      0
    );
    const pinBonus = (pinnedByCluster.get(clusterId) ?? 0) * 15;
    const prefBonus = preferredClusters?.includes(clusterId) ? 12 : 0;
    const iconicBonus = clusterId === 'tuy-an' ? 3 : clusterId === 'dong-hoa' ? 2 : 0;
    return {
      clusterId,
      score: interestScore + pinBonus + prefBonus + iconicBonus,
      baseIndex,
    };
  });

  clusterScores.sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    return a.baseIndex - b.baseIndex;
  });

  const plan: ClusterId[] = [];
  if (days === 1) {
    // 1 ngày: ưu tiên cụm có nhiều điểm ghim nhất hoặc Tuy An / Tuy Hòa
    const topPinned = [...pinnedByCluster.entries()].sort((a, b) => b[1] - a[1])[0];
    if (topPinned) {
      plan.push(topPinned[0]);
    } else if (interests.length === 1 && interests[0] === 'van-hoa-lich-su') {
      plan.push('tuy-hoa');
    } else if (interests.length === 1 && interests[0] === 'nghi-duong') {
      plan.push('song-cau');
    } else {
      plan.push('tuy-an');
    }
    return plan;
  }

  // Với 2–5 ngày: mỗi ngày gán 1 cụm distinct theo thứ tự điểm cao
  const ordered = clusterScores.map((c) => c.clusterId);
  for (let i = 0; i < days; i++) {
    if (i < ordered.length) {
      plan.push(ordered[i]);
    } else {
      // Ngày 6–7: quay lại các cụm giàu điểm nhất còn chỗ trống (Tuy Hòa, Tuy An)
      plan.push(i % 2 === 1 ? 'tuy-hoa' : 'tuy-an');
    }
  }

  return plan;
}

function buildSessionSlots(pace: ItineraryRequest['pace']): SessionSlot[] {
  switch (pace) {
    case 'thu-thai':
      return ['sang', 'chieu'];
    case 'kham-pha':
      return ['sang', 'sang', 'chieu', 'toi'];
    case 'can-bang':
    default:
      return ['sang', 'chieu', 'toi'];
  }
}

function isSegmentConflict(
  prev: { destination: Destination; session: SessionSlot },
  next: { destination: Destination; session: SessionSlot },
  distanceKm: number,
  durationMinutes: number
): boolean {
  if (prev.destination.clusterId === next.destination.clusterId) {
    return false;
  }

  // Cùng 1 buổi mà di chuyển > 45 km hoặc > 60 phút -> xung đột rõ ràng
  if (
    prev.session === next.session &&
    (distanceKm > TRANSIT_CONFLICT_KM || durationMinutes > TRANSIT_CONFLICT_MINUTES)
  ) {
    return true;
  }

  // Khác buổi: nếu buổi tối quay về trung tâm lưu trú Tuy Hòa thì được phép
  const returningToTuyHoaForEvening =
    next.session === 'toi' && next.destination.clusterId === 'tuy-hoa';

  if (
    !returningToTuyHoaForEvening &&
    (distanceKm > 60 || durationMinutes > 75)
  ) {
    return true;
  }

  return false;
}

/**
 * Kiểm tra xung đột di chuyển cho danh sách điểm trong 1 ngày (hỗ trợ cả tùy chỉnh thủ công).
 */
export function validateCustomDaySchedule(
  stops: ItineraryStop[],
  dayNumber = 1
): ItineraryWarning[] {
  const warnings: ItineraryWarning[] = [];
  for (let i = 1; i < stops.length; i++) {
    const prev = stops[i - 1];
    const curr = stops[i];
    const route = getClusterRoute(prev.destination.clusterId, curr.destination.clusterId);
    const conflict = isSegmentConflict(prev, curr, route.distanceKm, route.durationMinutes);
    if (conflict) {
      warnings.push({
        code: 'TRANSIT_CONFLICT',
        severity: 'warning',
        dayNumber,
        title: `Cảnh báo di chuyển xa (Ngày ${dayNumber})`,
        message: `Chặng ${prev.destination.name} (${CLUSTER_MAP[prev.destination.clusterId].shortName}) → ${curr.destination.name} (${CLUSTER_MAP[curr.destination.clusterId].shortName}) dài khoảng ${route.distanceKm} km (~${route.durationMinutes} phút). Nên tách sang hai ngày hoặc buổi khác nhau để tránh mất sức.`,
      });
    }
  }
  return warnings;
}

export function buildDayFromRawStops(
  dayNumber: number,
  primaryClusterId: ClusterId,
  rawStops: Array<{
    destination: Destination;
    session: SessionSlot;
    isPinned: boolean;
    matchNote: string;
  }>,
  budgetTier: BudgetTier
): ItineraryDay {
  // Sắp xếp điểm theo thứ tự buổi: sáng → chiều → tối; trong buổi sáng ưu tiên điểm bình minh
  const sortedRaw = [...rawStops].sort((a, b) => {
    const sDiff = SESSION_ORDER[a.session] - SESSION_ORDER[b.session];
    if (sDiff !== 0) return sDiff;
    if (a.destination.sunriseSpecial && !b.destination.sunriseSpecial) return -1;
    if (!a.destination.sunriseSpecial && b.destination.sunriseSpecial) return 1;
    return 0;
  });

  const sessionCounters: Record<SessionSlot, number> = { sang: 0, chieu: 0, toi: 0 };
  const stops: ItineraryStop[] = [];
  let dayDistanceKm = 0;
  let dayTransitMinutes = 0;
  let dayActivityCostVnd = 0;

  for (let i = 0; i < sortedRaw.length; i++) {
    const item = sortedRaw[i];
    const idxInSession = sessionCounters[item.session];
    sessionCounters[item.session] += 1;

    let transitFromPrevious: TransitSegment | null = null;
    if (i > 0) {
      const prev = sortedRaw[i - 1];
      const route = getClusterRoute(prev.destination.clusterId, item.destination.clusterId);
      const isConflict = isSegmentConflict(prev, item, route.distanceKm, route.durationMinutes);
      transitFromPrevious = {
        fromClusterId: prev.destination.clusterId,
        toClusterId: item.destination.clusterId,
        distanceKm: route.distanceKm,
        durationMinutes: route.durationMinutes,
        corridor: route.corridor,
        isConflict,
      };
      dayDistanceKm += route.distanceKm;
      dayTransitMinutes += route.durationMinutes;
    } else if (item.destination.clusterId !== 'tuy-hoa') {
      // Quãng đường khởi hành từ trung tâm Tuy Hòa tới cụm đầu tiên trong ngày
      const departure = getClusterRoute('tuy-hoa', item.destination.clusterId);
      dayDistanceKm += departure.distanceKm;
      dayTransitMinutes += departure.durationMinutes;
    }

    const spend = item.destination.estimatedSpendVnd[budgetTier];
    dayActivityCostVnd += spend;

    stops.push({
      destination: item.destination,
      session: item.session,
      timeRange: getTimeRange(item.session, idxInSession, item.destination),
      estimatedSpendVnd: spend,
      isPinned: item.isPinned,
      matchNote: item.matchNote,
      transitFromPrevious,
    });
  }

  // Nếu điểm cuối không ở Tuy Hòa, cộng thêm quãng đường về khách sạn trung tâm
  const lastStop = sortedRaw[sortedRaw.length - 1];
  if (lastStop && lastStop.destination.clusterId !== 'tuy-hoa') {
    const returnTrip = getClusterRoute(lastStop.destination.clusterId, 'tuy-hoa');
    dayDistanceKm += returnTrip.distanceKm;
    dayTransitMinutes += returnTrip.durationMinutes;
  }

  const clustersVisited: ClusterId[] = [];
  for (const s of stops) {
    if (!clustersVisited.includes(s.destination.clusterId)) {
      clustersVisited.push(s.destination.clusterId);
    }
  }

  const dominantCluster = clustersVisited[0] ?? primaryClusterId;
  const dayBaseCostVnd = BUDGET_TIER_LABELS[budgetTier].perDayBaseVnd;
  const warnings = validateCustomDaySchedule(stops, dayNumber);

  // Tập hợp đặc sản nên ghé thưởng thức trong ngày theo cụm chính và các cụm đã đi qua
  const dishPool: SpecialtyDish[] = [];
  const seenDishIds = new Set<string>();
  const orderedClustersForDishes = [
    dominantCluster,
    ...clustersVisited.filter((cid) => cid !== dominantCluster),
  ];
  for (const cid of orderedClustersForDishes) {
    for (const dish of getDishesForCluster(cid)) {
      if (!seenDishIds.has(dish.id)) {
        seenDishIds.add(dish.id);
        dishPool.push(dish);
      }
    }
  }
  const recommendedDishes = dishPool.slice(0, 4);

  return {
    dayNumber,
    title: CLUSTER_DAY_TITLE[dominantCluster],
    primaryClusterId: dominantCluster,
    clustersVisited,
    stops,
    dayDistanceKm,
    dayTransitMinutes,
    dayActivityCostVnd,
    dayBaseCostVnd,
    dayTotalCostVnd: dayBaseCostVnd + dayActivityCostVnd,
    diningSuggestion: CLUSTER_DINING_GUIDE[dominantCluster],
    recommendedDishes,
    warnings,
  };
}

function summarizeAndCollectWarnings(
  days: ItineraryDay[],
  req: ItineraryRequest,
  extraWarnings: ItineraryWarning[]
): { summary: ItinerarySummary; warnings: ItineraryWarning[] } {
  const totalStops = days.reduce((s, d) => s + d.stops.length, 0);
  const totalDistanceKm = days.reduce((s, d) => s + d.dayDistanceKm, 0);
  const totalTransitMinutes = days.reduce((s, d) => s + d.dayTransitMinutes, 0);
  const activityAndTicketVnd = days.reduce((s, d) => s + d.dayActivityCostVnd, 0);
  const lodgingAndFoodVnd = days.reduce((s, d) => s + d.dayBaseCostVnd, 0);
  const estimatedCostVnd = activityAndTicketVnd + lodgingAndFoodVnd;

  const targetBudgetVnd =
    req.customBudgetVnd && req.customBudgetVnd > 0
      ? req.customBudgetVnd
      : req.days * (BUDGET_TIER_LABELS[req.budgetTier].perDayBaseVnd + 550_000);

  const budgetDeltaVnd = targetBudgetVnd - estimatedCostVnd;

  const warnings: ItineraryWarning[] = [...extraWarnings];

  // Cảnh báo xung đột di chuyển từng ngày
  for (const day of days) {
    warnings.push(...day.warnings);
  }

  // Cảnh báo ngân sách eo hẹp (EC-04)
  if (req.customBudgetVnd && req.customBudgetVnd > 0 && budgetDeltaVnd < 0) {
    warnings.push({
      code: 'BUDGET_TIGHT',
      severity: 'warning',
      title: 'Ngân sách dự kiến thấp hơn chi phí ước tính',
      message: `Chi phí ước tính là ${formatVnd(estimatedCostVnd)}, vượt ngân sách bạn nhập khoảng ${formatVnd(Math.abs(budgetDeltaVnd))}. Gợi ý chuyển sang mức Tiết kiệm, giảm số điểm thu phí hoặc chọn lưu trú homestay.`,
    });
  }

  // Cảnh báo mùa mưa tháng 9–12 (EC-06)
  const hasCoastalActivity =
    req.interests.includes('bien-dao') ||
    days.some((d) => d.stops.some((st) => st.destination.coastalSensitive));
  if (req.travelMonth >= 9 && req.travelMonth <= 12 && hasCoastalActivity) {
    warnings.push({
      code: 'SEASONAL_WEATHER',
      severity: 'warning',
      title: `Lưu ý mùa mưa Phú Yên (Tháng ${req.travelMonth})`,
      message:
        'Từ tháng 9 đến tháng 12 là mùa mưa và sóng lớn ven biển. Nên theo dõi dự báo thời tiết trước khi ra đảo Hòn Nưa, Gành Đá Đĩa và ưu tiên phương án dự phòng như Bảo tàng Phú Yên, Nhà thờ Mằng Lăng, ẩm thực Tuy Hòa.',
    });
  }

  // Lưu ý đặc thù Mũi Điện & Hòn Yến
  const allDests = days.flatMap((d) => d.stops.map((s) => s.destination));
  if (allDests.some((d) => d.sunriseSpecial)) {
    warnings.push({
      code: 'SUNRISE_NOTICE',
      severity: 'info',
      title: 'Mẹo đón bình minh Mũi Điện',
      message:
        'Nên xuất phát từ trung tâm Tuy Hòa lúc 04:15 – 04:30 sáng để kịp leo dốc lên hải đăng Đại Lãnh trước khi mặt trời mọc.',
    });
  }
  if (allDests.some((d) => d.tideSensitive)) {
    warnings.push({
      code: 'TIDE_NOTICE',
      severity: 'info',
      title: 'Lưu ý thủy triều tại Hòn Yến',
      message:
        'Rạn san hô Hòn Yến lộ thiên đẹp nhất khi triều rút sâu vào chiều mùng 1–3 và 14–16 âm lịch mùa hè. Vui lòng không giẫm đạp lên san hô.',
    });
  }

  return {
    summary: {
      totalDays: days.length,
      totalStops,
      totalDistanceKm,
      totalTransitMinutes,
      activityAndTicketVnd,
      lodgingAndFoodVnd,
      estimatedCostVnd,
      targetBudgetVnd,
      budgetDeltaVnd,
    },
    warnings,
  };
}

/**
 * Engine gợi ý lịch trình du lịch Phú Yên cá nhân hóa (rule-based tất định).
 */
export function generateItinerary(req: ItineraryRequest): ItineraryResult {
  const errors = validateItineraryRequest(req);
  if (errors.length > 0) {
    return {
      ok: false,
      errors,
      warnings: [],
      days: [],
      summary: null,
    };
  }

  const validPinnedIds = (req.pinnedDestinationIds ?? []).filter((id) =>
    Boolean(DESTINATION_MAP[id])
  );
  const pinnedSet = new Set(validPinnedIds);
  const effectiveBudgetTier: BudgetTier =
    req.customBudgetVnd && req.customBudgetVnd > 0 && req.customBudgetVnd / req.days < 1_050_000
      ? 'tiet-kiem'
      : req.budgetTier;

  const slotsTemplate = buildSessionSlots(req.pace);
  const capacityPerDay = slotsTemplate.length;
  const totalCapacity = req.days * capacityPerDay;

  const extraWarnings: ItineraryWarning[] = [];
  if (validPinnedIds.length > totalCapacity) {
    extraWarnings.push({
      code: 'PINNED_OVERFLOW',
      severity: 'info',
      title: 'Một số điểm ghim vượt sức chứa lịch trình',
      message: `Bạn đã chọn ${validPinnedIds.length} điểm nhưng lịch trình ${req.days} ngày (${PACE_LABELS[req.pace].label}) chứa tối đa ${totalCapacity} điểm. Hệ thống ưu tiên ${totalCapacity} điểm đầu tiên.`,
    });
  }

  const clusterPlan = selectDayClusterPlan(
    req.days,
    req.interests,
    validPinnedIds,
    req.preferredClusters
  );

  const dayBuckets: Array<
    Array<{
      destination: Destination;
      session: SessionSlot;
      isPinned: boolean;
      matchNote: string;
    }>
  > = Array.from({ length: req.days }, () => []);

  const visitedIds = new Set<string>();
  let usedPartialFallback = false;

  // Bước 1: Phân bổ các điểm người dùng ghim vào đúng ngày mang cụm tương ứng
  const cappedPinned = validPinnedIds.slice(0, totalCapacity);
  for (const id of cappedPinned) {
    const dest = DESTINATION_MAP[id];
    if (!dest || visitedIds.has(dest.id)) continue;

    let targetDayIndex = clusterPlan.findIndex(
      (cid, idx) => cid === dest.clusterId && dayBuckets[idx].length < capacityPerDay
    );

    if (targetDayIndex === -1) {
      // Chọn ngày gần cụm nhất còn chỗ
      let bestIdx = -1;
      let bestDist = Infinity;
      for (let idx = 0; idx < req.days; idx++) {
        if (dayBuckets[idx].length >= capacityPerDay) continue;
        const dist = getClusterRoute(clusterPlan[idx], dest.clusterId).distanceKm;
        if (dist < bestDist) {
          bestDist = dist;
          bestIdx = idx;
        }
      }
      targetDayIndex = bestIdx;
    }

    if (targetDayIndex !== -1) {
      const preferredSession = dest.bestSessions[0] ?? 'sang';
      dayBuckets[targetDayIndex].push({
        destination: dest,
        session: preferredSession,
        isPinned: true,
        matchNote: 'Điểm bạn ưu tiên chọn',
      });
      visitedIds.add(dest.id);
    }
  }

  // Bước 2: Lấp đầy các buổi còn trống theo nguyên tắc gom cụm chống chạy zích-zắc
  for (let dayIdx = 0; dayIdx < req.days; dayIdx++) {
    const primaryCluster = clusterPlan[dayIdx];
    const bucket = dayBuckets[dayIdx];

    // Xác định các buổi còn trống cho ngày này
    const usedSessions = bucket.map((b) => b.session);
    const remainingSlots: SessionSlot[] = [];
    const copyUsed = [...usedSessions];
    for (const slot of slotsTemplate) {
      const foundIdx = copyUsed.indexOf(slot);
      if (foundIdx !== -1) {
        copyUsed.splice(foundIdx, 1);
      } else {
        remainingSlots.push(slot);
      }
    }

    for (const slot of remainingSlots) {
      if (bucket.length >= capacityPerDay) break;

      const available = DESTINATIONS.filter((d) => !visitedIds.has(d.id));
      if (available.length === 0) break;

      const pickFromPool = (pool: Destination[], exactInterestOnly: boolean): Destination | null => {
        const filtered = exactInterestOnly
          ? pool.filter((d) => d.interests.some((t) => req.interests.includes(t)))
          : pool;
        if (filtered.length === 0) return null;

        const ranked = [...filtered].sort((a, b) => {
          const slotBonusA = a.bestSessions.includes(slot) ? 6 : 0;
          const slotBonusB = b.bestSessions.includes(slot) ? 6 : 0;
          const scoreA = scoreDestination(a, req.interests, req.travelMonth, pinnedSet) + slotBonusA;
          const scoreB = scoreDestination(b, req.interests, req.travelMonth, pinnedSet) + slotBonusB;
          if (scoreB !== scoreA) return scoreB - scoreA;
          return a.accessionCode.localeCompare(b.accessionCode, 'vi');
        });
        return ranked[0];
      };

      // Buổi tối ưu tiên điểm nội đô Tuy Hòa (nơi lưu trú trung tâm)
      let chosen: Destination | null = null;
      let isExact = true;

      if (slot === 'toi') {
        const eveningTuyHoa = available.filter(
          (d) => d.clusterId === 'tuy-hoa' && d.bestSessions.includes('toi')
        );
        chosen = pickFromPool(eveningTuyHoa, true) ?? pickFromPool(eveningTuyHoa, false);
        if (chosen && !chosen.interests.some((t) => req.interests.includes(t))) {
          isExact = false;
        }
      }

      // 1. Ưu tiên cùng cụm trọng tâm trong ngày (khớp sở thích)
      if (!chosen) {
        const sameCluster = available.filter((d) => d.clusterId === primaryCluster);
        chosen = pickFromPool(sameCluster, true);
      }

      // 2. Cùng cụm trọng tâm (mở rộng sở thích để giữ tuyến gần)
      if (!chosen) {
        const sameCluster = available.filter((d) => d.clusterId === primaryCluster);
        const alt = pickFromPool(sameCluster, false);
        if (alt) {
          chosen = alt;
          isExact = false;
        }
      }

      // 3. Cụm kề cận an toàn (<= 45 km, không gây xung đột di chuyển)
      if (!chosen) {
        const nearby = available.filter(
          (d) => getClusterRoute(primaryCluster, d.clusterId).distanceKm <= TRANSIT_CONFLICT_KM
        );
        chosen = pickFromPool(nearby, true);
        if (!chosen) {
          const altNear = pickFromPool(nearby, false);
          if (altNear) {
            chosen = altNear;
            isExact = false;
          }
        }
      }

      if (!chosen) {
        // Không ép ghép cụm đối cực quá xa (> 45 km) nếu sẽ phá vỡ quy tắc chống xung đột
        break;
      }

      if (!isExact) {
        usedPartialFallback = true;
      }

      const matchedTags = chosen.interests
        .filter((t) => req.interests.includes(t))
        .map((t) => INTEREST_LABELS[t]);

      bucket.push({
        destination: chosen,
        session: slot,
        isPinned: false,
        matchNote:
          matchedTags.length > 0
            ? `Phù hợp: ${matchedTags.join(', ')}`
            : `Điểm tiêu biểu thuận tuyến cụm ${CLUSTER_MAP[chosen.clusterId].shortName}`,
      });
      visitedIds.add(chosen.id);
    }
  }

  if (usedPartialFallback || req.days >= 5) {
    const totalExactAvailable = DESTINATIONS.filter((d) =>
      d.interests.some((t) => req.interests.includes(t))
    ).length;
    if (usedPartialFallback || totalExactAvailable < totalCapacity) {
      extraWarnings.push({
        code: 'PARTIAL_MATCH',
        severity: 'info',
        title: 'Đã bổ sung điểm thuận tuyến để lịch trình cân đối',
        message:
          'Số lượng địa danh trùng khớp hoàn toàn với sở thích tại một số cụm còn hạn chế, nên hệ thống tự động gợi ý thêm điểm nổi bật cùng tuyến (không trùng lặp).',
      });
    }
  }

  const days: ItineraryDay[] = dayBuckets.map((bucket, idx) =>
    buildDayFromRawStops(idx + 1, clusterPlan[idx], bucket, effectiveBudgetTier)
  );

  const { summary, warnings } = summarizeAndCollectWarnings(days, req, extraWarnings);

  return {
    ok: true,
    errors: [],
    warnings,
    days,
    summary,
  };
}

/**
 * Tính lại toàn bộ lịch trình sau khi người dùng thêm/xóa điểm dừng thủ công.
 */
export function recalculateItinerary(
  days: ItineraryDay[],
  req: ItineraryRequest
): ItineraryResult {
  const effectiveBudgetTier: BudgetTier =
    req.customBudgetVnd && req.customBudgetVnd > 0 && req.customBudgetVnd / req.days < 1_050_000
      ? 'tiet-kiem'
      : req.budgetTier;

  const rebuiltDays = days.map((day, idx) =>
    buildDayFromRawStops(
      idx + 1,
      day.primaryClusterId,
      day.stops.map((st) => ({
        destination: st.destination,
        session: st.session,
        isPinned: st.isPinned,
        matchNote: st.matchNote,
      })),
      effectiveBudgetTier
    )
  );

  const { summary, warnings } = summarizeAndCollectWarnings(rebuiltDays, req, []);

  return {
    ok: true,
    errors: [],
    warnings,
    days: rebuiltDays,
    summary,
  };
}

/**
 * Xuất lịch trình sang văn bản Markdown gọn gàng để sao chép/chia sẻ.
 */
export function exportItineraryToMarkdown(
  result: ItineraryResult,
  req: ItineraryRequest
): string {
  if (!result.ok || !result.summary) {
    return '# Lịch trình Phú Yên chưa hợp lệ';
  }

  const lines: string[] = [
    `# Lịch trình khám phá Phú Yên — ${result.summary.totalDays} ngày`,
    `- **Mức chi tiêu:** ${BUDGET_TIER_LABELS[req.budgetTier].label}`,
    `- **Nhịp độ:** ${PACE_LABELS[req.pace].label}`,
    `- **Tháng dự kiến:** Tháng ${req.travelMonth}`,
    `- **Sở thích:** ${req.interests.map((i) => INTEREST_LABELS[i]).join(', ')}`,
    `- **Tổng quãng đường ước tính:** ${result.summary.totalDistanceKm} km`,
    `- **Tổng chi phí ước tính:** ${formatVnd(result.summary.estimatedCostVnd)}`,
    '',
  ];

  for (const day of result.days) {
    lines.push(`## Ngày ${day.dayNumber}: ${day.title}`);
    lines.push(
      `_Di chuyển ~${day.dayDistanceKm} km · Chi phí dự kiến ${formatVnd(day.dayTotalCostVnd)}_`
    );
    for (const stop of day.stops) {
      lines.push(
        `- **${SESSION_LABELS[stop.session]} (${stop.timeRange}) — ${stop.destination.name}** (${CLUSTER_MAP[stop.destination.clusterId].shortName}): ${stop.destination.summary}`
      );
      if (stop.transitFromPrevious) {
        lines.push(
          `  - _Di chuyển từ điểm trước:_ ~${stop.transitFromPrevious.distanceKm} km (~${stop.transitFromPrevious.durationMinutes} phút)${stop.transitFromPrevious.isConflict ? ' **[CẢNH BÁO XA]**' : ''}`
        );
      }
    }
    lines.push(`- ${day.diningSuggestion}`);
    if (day.recommendedDishes.length > 0) {
      lines.push(
        `- **Đặc sản nên ghé thử:** ${day.recommendedDishes
          .map((dish) => `${dish.name} (${dish.locality} · ${dish.priceRange})`)
          .join('; ')}`
      );
    }
    lines.push('');
  }

  if (result.warnings.length > 0) {
    lines.push('## Lưu ý & Cảnh báo quan trọng');
    for (const w of result.warnings) {
      lines.push(`- **${w.title}:** ${w.message}`);
    }
  }

  return lines.join('\n');
}
