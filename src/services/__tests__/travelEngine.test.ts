import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { ADMIN_UNIT_MAP, ADMIN_UNITS, CLUSTERS, CLUSTER_MAP, getClusterRoute } from '../../data/clusters';
import { DESTINATIONS, DESTINATION_MAP } from '../../data/destinations';
import { SPECIALTY_DISHES, getDishesForCluster } from '../../data/dishes';
import {
  HISTORICAL_TIMELINE,
  KNOWLEDGE_ARTICLES,
  OCOP_PRODUCTS,
} from '../../data/knowledge';
import {
  checkSessionTransitConflict,
  filterDestinations,
  normalizeVietnamese,
} from '../destinationService';
import {
  exportItineraryToMarkdown,
  generateItinerary,
  recalculateItinerary,
  validateCustomDaySchedule,
} from '../travelEngine';
import type { ItineraryStop } from '../../types/phuyen';

describe('1. Kiểm chứng chuẩn xác dữ liệu văn hóa – lịch sử Phú Yên (Constitution #3)', () => {
  it('bao gồm đầy đủ các mốc lịch sử trọng đại 1578, 1611 và Bài Chòi 2017', () => {
    const years = HISTORICAL_TIMELINE.map((m) => m.year).join(' | ');
    assert.ok(years.includes('1578'), 'Thiếu mốc khai phá 1578');
    assert.ok(years.includes('1611'), 'Thiếu mốc thành lập phủ Phú Yên 1611');
    assert.ok(years.includes('2017'), 'Thiếu mốc UNESCO Bài Chòi 2017');

    const fullKnowledgeText = KNOWLEDGE_ARTICLES.map(
      (a) => `${a.title} ${a.lead} ${a.paragraphs.join(' ')}`
    ).join(' ');
    assert.ok(fullKnowledgeText.includes('Lương Văn Chánh'), 'Thiếu danh tướng Lương Văn Chánh');
    assert.ok(fullKnowledgeText.includes('Bài Chòi'), 'Thiếu nghệ thuật Bài Chòi');
    assert.ok(fullKnowledgeText.includes('Đàn đá'), 'Thiếu Đàn đá Tuy An');
    assert.ok(fullKnowledgeText.includes('Gành Đá Đĩa'), 'Thiếu Gành Đá Đĩa');
  });

  it('phủ đủ 4 chuyên mục tri thức và danh mục OCOP', () => {
    const categories = new Set(KNOWLEDGE_ARTICLES.map((a) => a.category));
    assert.deepEqual(
      [...categories].sort(),
      ['economy', 'geography', 'heritage', 'history']
    );
    assert.ok(OCOP_PRODUCTS.length >= 6, 'Cần tối thiểu 6 sản phẩm OCOP/làng nghề');
  });

  it('có đầy đủ 9 đơn vị hành chính cấp huyện của Phú Yên liên kết cụm hợp lệ', () => {
    assert.equal(ADMIN_UNITS.length, 9, 'Phú Yên phải có đủ 9 đơn vị hành chính cấp huyện');
    const names = ADMIN_UNITS.map((u) => u.name);
    for (const required of [
      'Thành phố Tuy Hòa',
      'Thị xã Sông Cầu',
      'Thị xã Đông Hòa',
      'Huyện Tuy An',
      'Huyện Đồng Xuân',
      'Huyện Phú Hòa',
      'Huyện Tây Hòa',
      'Huyện Sơn Hòa',
      'Huyện Sông Hinh',
    ]) {
      assert.ok(names.includes(required), `Thiếu đơn vị hành chính: ${required}`);
    }
    for (const unit of ADMIN_UNITS) {
      assert.ok(CLUSTER_MAP[unit.clusterId], `Cluster không hợp lệ ở ${unit.name}`);
      assert.ok(unit.svgPolygonPoints.trim().length > 10, `Thiếu tọa độ đa giác cho ${unit.name}`);
    }
  });

  it('có tối thiểu 15 địa danh phủ đủ 5 cụm và mọi địa danh đều có alt/fallback plate', () => {
    assert.equal(CLUSTERS.length, 5);
    assert.ok(DESTINATIONS.length >= 15);
    const coveredClusters = new Set(DESTINATIONS.map((d) => d.clusterId));
    assert.equal(coveredClusters.size, 5, 'Phải phủ đủ 5 cụm du lịch');

    for (const id of ['ganh-da-dia', 'mui-dien-bai-mon', 'thap-nhan', 'thap-nghinh-phong']) {
      assert.ok(DESTINATION_MAP[id], `Thiếu địa danh biểu tượng: ${id}`);
    }

    for (const dest of DESTINATIONS) {
      assert.ok(dest.imageAlt.trim().length > 5, `Thiếu imageAlt cho ${dest.id}`);
      assert.ok(dest.plateMotif.trim().length > 0, `Thiếu plateMotif fallback cho ${dest.id}`);
      assert.ok(ADMIN_UNIT_MAP[dest.adminUnitId], `Thiếu adminUnitId hợp lệ cho ${dest.id}`);
    }

    for (const unit of ADMIN_UNITS) {
      assert.ok(
        DESTINATIONS.some((d) => d.adminUnitId === unit.id),
        `Đơn vị hành chính ${unit.name} phải có ít nhất 1 địa danh hoặc đặc sản`
      );
    }

    assert.ok(DESTINATION_MAP['lau-ga-la-e-phu-yen'], 'Thiếu điểm ẩm thực Lẩu gà lá é Phú Yên');
    assert.ok(
      SPECIALTY_DISHES.some((dish) => dish.id === 'lau-ga-la-e'),
      'Thiếu món đặc sản Lẩu gà lá é Phú Yên'
    );
    for (const cluster of CLUSTERS) {
      assert.ok(
        getDishesForCluster(cluster.id).length >= 2,
        `Cụm ${cluster.name} cần tối thiểu 2 món ăn đặc sản`
      );
    }
  });
});

describe('2. Tìm kiếm & Lọc địa danh (Happy Path + Edge Cases)', () => {
  it('chuẩn hóa tiếng Việt đúng cả chữ đ/Đ và dấu thanh', () => {
    assert.equal(normalizeVietnamese('Gành Đá Đĩa'), 'ganh da dia');
    assert.equal(normalizeVietnamese('Lương Văn Chánh'), 'luong van chanh');
  });

  it('tìm kiếm không dấu và biến thể "ghenh da dia" ra đúng Gành Đá Đĩa', () => {
    const results = filterDestinations(DESTINATIONS, { query: 'ghenh da dia' });
    assert.ok(results.some((d) => d.id === 'ganh-da-dia'));
  });

  it('tìm kiếm "Dan da" trả về Bảo tàng tỉnh Phú Yên', () => {
    const results = filterDestinations(DESTINATIONS, { query: 'Dan da' });
    assert.ok(results.some((d) => d.id === 'bao-tang-phu-yen'));
  });

  it('lọc kết hợp theo cụm Tuy An và sở thích Biển đảo', () => {
    const results = filterDestinations(DESTINATIONS, {
      clusterId: 'tuy-an',
      interest: 'bien-dao',
    });
    assert.ok(results.length >= 2);
    assert.ok(
      results.every((d) => d.clusterId === 'tuy-an' && d.interests.includes('bien-dao'))
    );
  });

  it('lọc theo từng đơn vị hành chính cấp huyện và tìm món gà lá é không dấu', () => {
    const dongXuan = filterDestinations(DESTINATIONS, { adminUnitId: 'huyen-dong-xuan' });
    assert.ok(dongXuan.length >= 2);
    assert.ok(dongXuan.every((d) => d.adminUnitId === 'huyen-dong-xuan'));

    const phuHoa = filterDestinations(DESTINATIONS, { adminUnitId: 'huyen-phu-hoa' });
    assert.ok(phuHoa.some((d) => d.id === 'mo-luong-van-chanh'));

    const gaLaE = filterDestinations(DESTINATIONS, { query: 'ga la e' });
    assert.ok(gaLaE.some((d) => d.id === 'lau-ga-la-e-phu-yen'));
  });

  it('trả về mảng rỗng khi không có địa danh khớp bộ lọc (EC-08)', () => {
    const results = filterDestinations(DESTINATIONS, {
      query: 'khong ton tai xyz 999',
    });
    assert.equal(results.length, 0);
  });
});

describe('3. Validation đầu vào lịch trình (EC-01, EC-02, EC-03)', () => {
  it('từ chối days = 0, âm, > 7 và số thập phân', () => {
    for (const badDays of [0, -1, 8, 2.5, Number.NaN]) {
      const res = generateItinerary({
        days: badDays,
        budgetTier: 'tieu-chuan',
        interests: ['bien-dao'],
        pace: 'can-bang',
        travelMonth: 5,
      });
      assert.equal(res.ok, false, `Lẽ ra phải từ chối days=${badDays}`);
      assert.ok(res.errors.some((e) => e.code === 'INVALID_DAYS'));
    }
  });

  it('từ chối khi không chọn sở thích nào (EC-02)', () => {
    const res = generateItinerary({
      days: 3,
      budgetTier: 'tieu-chuan',
      interests: [],
      pace: 'can-bang',
      travelMonth: 5,
    });
    assert.equal(res.ok, false);
    assert.ok(res.errors.some((e) => e.code === 'EMPTY_INTERESTS'));
  });

  it('từ chối ngân sách tùy chỉnh <= 0 hoặc NaN (EC-03)', () => {
    for (const badBudget of [-500_000, 0, Number.NaN]) {
      const res = generateItinerary({
        days: 2,
        budgetTier: 'tiet-kiem',
        customBudgetVnd: badBudget,
        interests: ['am-thuc'],
        pace: 'thu-thai',
        travelMonth: 4,
      });
      assert.equal(res.ok, false);
      assert.ok(res.errors.some((e) => e.code === 'INVALID_BUDGET'));
    }
  });
});

describe('4. Thuật toán gợi ý lịch trình & Xung đột di chuyển (Happy Path + EC-04..07)', () => {
  it('tạo lịch trình 3 ngày hợp lệ, không trùng lặp địa danh và không xung đột di chuyển', () => {
    const res = generateItinerary({
      days: 3,
      budgetTier: 'tieu-chuan',
      interests: ['bien-dao', 'van-hoa-lich-su', 'am-thuc'],
      pace: 'can-bang',
      travelMonth: 5,
    });

    assert.equal(res.ok, true);
    assert.equal(res.days.length, 3);
    assert.ok(res.summary && res.summary.totalStops >= 6);

    const ids = res.days.flatMap((d) => d.stops.map((s) => s.destination.id));
    assert.equal(new Set(ids).size, ids.length, 'Không được lặp lại địa danh');

    const transitConflicts = res.warnings.filter((w) => w.code === 'TRANSIT_CONFLICT');
    assert.equal(transitConflicts.length, 0, 'Lịch trình tự động không được nhảy xa gây xung đột');

    for (const day of res.days) {
      assert.ok(day.recommendedDishes.length > 0, `Ngày ${day.dayNumber} cần có món đặc sản gợi ý`);
    }
    const tuyHoaDay = res.days.find((d) => d.primaryClusterId === 'tuy-hoa');
    assert.ok(tuyHoaDay);
    assert.ok(tuyHoaDay.recommendedDishes.some((dish) => dish.id === 'lau-ga-la-e'));
  });

  it('phát hiện xung đột di chuyển giữa Sông Cầu và Đông Hòa trong cùng 1 buổi (EC-05)', () => {
    const xuanDai = DESTINATION_MAP['vinh-xuan-dai'];
    const muiDien = DESTINATION_MAP['mui-dien-bai-mon'];
    const route = getClusterRoute('song-cau', 'dong-hoa');
    assert.ok(route.distanceKm > 70);

    const check = checkSessionTransitConflict(xuanDai, muiDien);
    assert.equal(check.isSameSessionConflict, true);
    assert.equal(check.isSameDayFarJump, true);

    const fakeStops: ItineraryStop[] = [
      {
        destination: xuanDai,
        session: 'sang',
        timeRange: '07:30 – 09:30',
        estimatedSpendVnd: 180_000,
        isPinned: true,
        matchNote: '',
        transitFromPrevious: null,
      },
      {
        destination: muiDien,
        session: 'sang',
        timeRange: '09:45 – 11:30',
        estimatedSpendVnd: 70_000,
        isPinned: true,
        matchNote: '',
        transitFromPrevious: null,
      },
    ];
    const warnings = validateCustomDaySchedule(fakeStops, 1);
    assert.ok(warnings.some((w) => w.code === 'TRANSIT_CONFLICT'));
  });

  it('cảnh báo TRANSIT_CONFLICT khi người dùng ép ghim 2 điểm cực Bắc & cực Nam trong chuyến đi 1 ngày', () => {
    const res = generateItinerary({
      days: 1,
      budgetTier: 'tieu-chuan',
      interests: ['bien-dao'],
      pace: 'can-bang',
      travelMonth: 5,
      pinnedDestinationIds: ['vinh-xuan-dai', 'mui-dien-bai-mon'],
    });
    assert.equal(res.ok, true);
    assert.ok(res.warnings.some((w) => w.code === 'TRANSIT_CONFLICT'));
  });

  it('cảnh báo BUDGET_TIGHT khi ngân sách tùy chỉnh quá thấp (EC-04)', () => {
    const res = generateItinerary({
      days: 3,
      budgetTier: 'tieu-chuan',
      customBudgetVnd: 800_000,
      interests: ['bien-dao', 'am-thuc'],
      pace: 'can-bang',
      travelMonth: 4,
    });
    assert.equal(res.ok, true);
    assert.ok(res.warnings.some((w) => w.code === 'BUDGET_TIGHT'));
    assert.ok(res.summary && res.summary.budgetDeltaVnd < 0);
  });

  it('cảnh báo SEASONAL_WEATHER khi đi biển đảo vào mùa mưa tháng 10–11 (EC-06)', () => {
    const res = generateItinerary({
      days: 2,
      budgetTier: 'tieu-chuan',
      interests: ['bien-dao'],
      pace: 'can-bang',
      travelMonth: 11,
    });
    assert.equal(res.ok, true);
    assert.ok(res.warnings.some((w) => w.code === 'SEASONAL_WEATHER'));
  });

  it('bổ sung điểm thuận tuyến không trùng lặp và báo PARTIAL_MATCH cho chuyến đi dài 5 ngày 1 sở thích (EC-07)', () => {
    const res = generateItinerary({
      days: 5,
      budgetTier: 'tieu-chuan',
      interests: ['am-thuc'],
      pace: 'can-bang',
      travelMonth: 6,
    });
    assert.equal(res.ok, true);
    const ids = res.days.flatMap((d) => d.stops.map((s) => s.destination.id));
    assert.equal(new Set(ids).size, ids.length);
    assert.ok(res.warnings.some((w) => w.code === 'PARTIAL_MATCH'));
  });

  it('tính lại chi phí/cảnh báo khi tùy chỉnh thêm điểm xa và xuất Markdown chuẩn', () => {
    const req = {
      days: 2,
      budgetTier: 'tieu-chuan' as const,
      interests: ['bien-dao' as const, 'van-hoa-lich-su' as const],
      pace: 'thu-thai' as const,
      travelMonth: 5,
    };
    const base = generateItinerary(req);
    assert.equal(base.ok, true);

    const md = exportItineraryToMarkdown(base, req);
    assert.ok(md.includes('Lịch trình khám phá Phú Yên — 2 ngày'));
    assert.ok(md.includes('Đặc sản nên ghé thử'));

    // Chèn Thác H'Ly (Sông Hinh) và Vịnh Xuân Đài (Sông Cầu) cùng ngày 1
    const modifiedDays = base.days.map((d, idx) =>
      idx === 0
        ? {
            ...d,
            stops: [
              {
                destination: DESTINATION_MAP['vinh-xuan-dai'],
                session: 'sang' as const,
                timeRange: '07:30 – 09:30',
                estimatedSpendVnd: 420_000,
                isPinned: true,
                matchNote: 'Tùy chỉnh',
                transitFromPrevious: null,
              },
              {
                destination: DESTINATION_MAP['thac-hly-song-hinh'],
                session: 'chieu' as const,
                timeRange: '13:45 – 15:45',
                estimatedSpendVnd: 260_000,
                isPinned: true,
                matchNote: 'Tùy chỉnh',
                transitFromPrevious: null,
              },
            ],
          }
        : d
    );

    const recalculated = recalculateItinerary(modifiedDays, req);
    assert.ok(recalculated.warnings.some((w) => w.code === 'TRANSIT_CONFLICT'));
  });
});
