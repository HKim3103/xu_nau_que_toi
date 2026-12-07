import { getClusterRoute } from '../data/clusters';
import type {
  Destination,
  DestinationFilterCriteria,
  RouteDistance,
} from '../types/phuyen';

export const TRANSIT_CONFLICT_KM = 45;
export const TRANSIT_CONFLICT_MINUTES = 60;

/**
 * Chuẩn hóa chuỗi tiếng Việt về chữ thường không dấu (xử lý cả đ/Đ)
 * để hỗ trợ tìm kiếm linh hoạt như "ghenh da dia", "ganh da dia", "luong van chanh".
 */
export function normalizeVietnamese(input: string): string {
  return input
    .toLowerCase()
    .replace(/đ/g, 'd')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Hỗ trợ biến thể chính tả phổ biến địa danh Phú Yên ("ghềnh" / "gành").
 */
function buildSearchTokens(query: string): string[] {
  const normalized = normalizeVietnamese(query).replace(/\bghenh\b/g, 'ganh');
  if (!normalized) return [];
  return normalized.split(' ').filter(Boolean);
}

export function filterDestinations(
  destinations: Destination[],
  criteria: DestinationFilterCriteria
): Destination[] {
  const {
    query = '',
    clusterId = 'all',
    adminUnitId = 'all',
    interest = 'all',
    freeOnly = false,
    sortBy = 'featured',
  } = criteria;

  const tokens = buildSearchTokens(query);

  const filtered = destinations.filter((dest) => {
    if (clusterId !== 'all' && dest.clusterId !== clusterId) {
      return false;
    }

    if (adminUnitId !== 'all' && dest.adminUnitId !== adminUnitId) {
      return false;
    }

    if (interest !== 'all' && !dest.interests.includes(interest)) {
      return false;
    }

    if (freeOnly && dest.ticketFeeVnd > 0) {
      return false;
    }

    if (tokens.length > 0) {
      const haystack = normalizeVietnamese(
        [
          dest.name,
          dest.locality,
          dest.categoryLabel,
          dest.designation,
          dest.summary,
          ...dest.highlights,
        ].join(' ')
      ).replace(/\bghenh\b/g, 'ganh');

      return tokens.every((token) => haystack.includes(token));
    }

    return true;
  });

  const sorted = [...filtered];
  switch (sortBy) {
    case 'duration-asc':
      sorted.sort((a, b) => a.recommendedDurationHours - b.recommendedDurationHours);
      break;
    case 'cost-asc':
      sorted.sort(
        (a, b) => a.estimatedSpendVnd['tieu-chuan'] - b.estimatedSpendVnd['tieu-chuan']
      );
      break;
    case 'name-asc':
      sorted.sort((a, b) => a.name.localeCompare(b.name, 'vi'));
      break;
    case 'featured':
    default:
      sorted.sort((a, b) => {
        if (a.isIconic !== b.isIconic) return a.isIconic ? -1 : 1;
        return a.accessionCode.localeCompare(b.accessionCode, 'vi');
      });
      break;
  }

  return sorted;
}

export interface TransitConflictCheck {
  route: RouteDistance;
  isSameSessionConflict: boolean;
  isSameDayFarJump: boolean;
  advisory: string;
}

/**
 * Kiểm tra xung đột thời gian / khoảng cách di chuyển giữa 2 địa danh.
 */
export function checkSessionTransitConflict(
  fromDest: Destination,
  toDest: Destination
): TransitConflictCheck {
  const route = getClusterRoute(fromDest.clusterId, toDest.clusterId);
  const isSameSessionConflict =
    fromDest.clusterId !== toDest.clusterId &&
    (route.distanceKm > TRANSIT_CONFLICT_KM ||
      route.durationMinutes > TRANSIT_CONFLICT_MINUTES);

  const isSameDayFarJump =
    fromDest.clusterId !== toDest.clusterId &&
    (route.distanceKm > 60 || route.durationMinutes > 75);

  let advisory = 'Thuận tuyến, có thể ghép cùng một buổi.';
  if (isSameDayFarJump) {
    advisory = `Khoảng cách rất xa (${route.distanceKm} km, ~${route.durationMinutes} phút). Nên tách sang hai ngày riêng biệt.`;
  } else if (isSameSessionConflict) {
    advisory = `Quãng đường khá dài (${route.distanceKm} km, ~${route.durationMinutes} phút). Nên tách sang hai buổi khác nhau.`;
  }

  return {
    route,
    isSameSessionConflict,
    isSameDayFarJump,
    advisory,
  };
}

export function formatVnd(amount: number): string {
  const rounded = Math.round(amount);
  return `${rounded.toLocaleString('vi-VN')} đ`;
}

export function formatDurationMinutes(minutes: number): string {
  if (minutes < 60) return `${minutes} phút`;
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return m === 0 ? `${h} giờ` : `${h} giờ ${m} phút`;
}
