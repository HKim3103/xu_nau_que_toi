import type {
  AdminUnitId,
  AdminUnitInfo,
  ClusterId,
  ClusterInfo,
  RouteDistance,
} from '../types/phuyen';

export const CLUSTERS: ClusterInfo[] = [
  {
    id: 'tuy-hoa',
    name: 'Cụm Tuy Hòa',
    shortName: 'Tuy Hòa',
    adminUnit: 'TP. Tuy Hòa · Phú Hòa · Tây Hòa',
    direction: 'Trung tâm đồng bằng sông Ba',
    summary:
      'Đô thị hạt nhân bên hạ lưu sông Đà Rằng, nơi giao thoa giữa Tháp Nhạn Chăm Pa nghìn năm, Tháp Nghinh Phong đương đại, Mộ & Đền thờ Lương Văn Chánh (Phú Hòa) và không gian ẩm thực cá ngừ đại dương.',
    distanceFromTuyHoaKm: 0,
    driveMinutesFromTuyHoa: 0,
    signatureAttractions: ['Tháp Nhạn', 'Tháp Nghinh Phong', 'Bãi Xép – Gành Ông', 'Mộ & Đền thờ Lương Văn Chánh'],
    recommendedBaseNote: 'Điểm lưu trú thuận lợi nhất để tỏa đi cả hai hướng Bắc – Nam và cao nguyên.',
    mapPoint: { x: 282, y: 276, labelAlign: 'right' },
  },
  {
    id: 'tuy-an',
    name: 'Cụm Tuy An',
    shortName: 'Tuy An',
    adminUnit: 'Huyện Tuy An & Đồng Xuân',
    direction: 'Phía Bắc Tuy Hòa',
    summary:
      'Vùng lõi di sản địa chất và văn hóa với Gành Đá Đĩa bazan cột hiếm có, Nhà thờ Mằng Lăng lưu giữ sách chữ Quốc ngữ đầu tiên, Đầm Ô Loan, Hòn Yến và quê hương Đàn đá Tuy An, kết nối lên Đồng Xuân.',
    distanceFromTuyHoaKm: 34,
    driveMinutesFromTuyHoa: 45,
    signatureAttractions: ['Gành Đá Đĩa', 'Nhà thờ Mằng Lăng', 'Đầm Ô Loan', 'Hòn Yến'],
    recommendedBaseNote: 'Nên gom trọn 1 ngày đi cung đường ven biển từ Hòn Yến → Đầm Ô Loan → Mằng Lăng → Gành Đá Đĩa.',
    mapPoint: { x: 266, y: 202, labelAlign: 'right' },
  },
  {
    id: 'song-cau',
    name: 'Cụm Sông Cầu',
    shortName: 'Sông Cầu',
    adminUnit: 'TX. Sông Cầu',
    direction: 'Cực Bắc (giáp đèo Cù Mông)',
    summary:
      'Xứ dừa và thủ phủ tôm hùm Phú Yên, nổi bật với Vịnh Xuân Đài phẳng lặng, làng nước mắm Gành Đỏ và chuỗi bãi tắm nguyên sơ như Bãi Ôm, Bãi Rạng, Vịnh Hòa.',
    distanceFromTuyHoaKm: 52,
    driveMinutesFromTuyHoa: 65,
    signatureAttractions: ['Vịnh Xuân Đài', 'Làng nước mắm Gành Đỏ', 'Bãi Vịnh Hòa'],
    recommendedBaseNote: 'Cách xa Đông Hòa (~85 km), nên bố trí thành ngày riêng hoặc kết hợp nhẹ với Bắc Tuy An.',
    mapPoint: { x: 256, y: 106, labelAlign: 'right' },
  },
  {
    id: 'dong-hoa',
    name: 'Cụm Đông Hòa',
    shortName: 'Đông Hòa',
    adminUnit: 'TX. Đông Hòa',
    direction: 'Phía Nam (giáp đèo Cả)',
    summary:
      'Cửa ngõ phía Nam ôm trọn tuyến đường ven biển đẹp bậc nhất miền Trung, nổi danh với Mũi Điện – Bãi Môn đón ánh bình minh sớm, di tích Tàu Không Số Vũng Rô và đảo Hòn Nưa.',
    distanceFromTuyHoaKm: 35,
    driveMinutesFromTuyHoa: 48,
    signatureAttractions: ['Mũi Điện – Bãi Môn', 'Vịnh Vũng Rô', 'Đảo Hòn Nưa'],
    recommendedBaseNote: 'Khởi hành sớm từ 4:30 sáng tại Tuy Hòa nếu muốn ngắm bình minh trên hải đăng Đại Lãnh.',
    mapPoint: { x: 300, y: 366, labelAlign: 'right' },
  },
  {
    id: 'tay-nguyen-giap-ranh',
    name: 'Cụm Tây Nguyên giáp ranh',
    shortName: 'Vân Hòa – Sông Hinh',
    adminUnit: 'Huyện Sơn Hòa & Sông Hinh',
    direction: 'Phía Tây (giáp Gia Lai & Đắk Lắk)',
    summary:
      'Không gian cao nguyên mát mẻ ở độ cao ~400 m với Cao nguyên Vân Hòa, Nhà thờ Bác Hồ, thác H’Ly, văn hóa cồng chiêng Ê Đê – Ba Na – Chăm H’roi và đặc sản bò một nắng muối kiến vàng.',
    distanceFromTuyHoaKm: 44,
    driveMinutesFromTuyHoa: 60,
    signatureAttractions: ['Cao nguyên Vân Hòa', 'Nhà thờ Bác Hồ', 'Thác H’Ly – Sông Hinh'],
    recommendedBaseNote: 'Đường đèo thoai thoải qua ĐT643 hoặc QL25; thích hợp đi cả ngày để trải nghiệm khí hậu và ẩm thực vùng cao.',
    mapPoint: { x: 148, y: 226, labelAlign: 'left' },
  },
];

export const CLUSTER_MAP: Record<ClusterId, ClusterInfo> = CLUSTERS.reduce(
  (acc, cluster) => {
    acc[cluster.id] = cluster;
    return acc;
  },
  {} as Record<ClusterId, ClusterInfo>
);

export const ADMIN_UNITS: AdminUnitInfo[] = [
  {
    id: 'tx-song-cau',
    name: 'Thị xã Sông Cầu',
    shortName: 'Sông Cầu',
    unitType: 'Thị xã',
    capital: 'Phường Xuân Yên',
    clusterId: 'song-cau',
    areaKm2: '492,8 km²',
    distanceFromTuyHoaKm: 52,
    direction: 'Đông Bắc · Giáp Bình Định (Đèo Cù Mông)',
    summary:
      'Cửa ngõ phía Bắc ven biển của Phú Yên, nơi có Vịnh Xuân Đài, Đầm Cù Mông, làng nghề nước mắm Gành Đỏ và thủ phủ nuôi tôm hùm nổi tiếng.',
    highlights: ['Vịnh Xuân Đài', 'Đầm Cù Mông', 'Làng nước mắm Gành Đỏ', 'Tôm hùm & Bãi Vịnh Hòa'],
    relatedDestinationIds: ['vinh-xuan-dai', 'lang-nuoc-mam-ganh-do', 'bai-vinh-hoa-tram'],
    svgPolygonPoints:
      '235,50 272,58 286,82 274,106 285,132 278,154 254,156 228,156 232,128 226,92',
    labelPoint: { x: 256, y: 108 },
  },
  {
    id: 'huyen-dong-xuan',
    name: 'Huyện Đồng Xuân',
    shortName: 'Đồng Xuân',
    unitType: 'Huyện',
    capital: 'Thị trấn La Hai',
    clusterId: 'tuy-an',
    areaKm2: '1.065,2 km²',
    distanceFromTuyHoaKm: 46,
    direction: 'Tây Bắc · Giáp Bình Định & Gia Lai',
    summary:
      'Một trong hai huyện đầu tiên khi lập phủ Phú Yên năm 1611 (cùng Tuy Hòa), nổi bật với suối khoáng nóng Triêm Đức, Thác Dốc Mỏ, cá niên sông Kỳ Lộ và gà đồi lá é La Hai.',
    highlights: ['Suối khoáng nóng Triêm Đức', 'Thác Dốc Mỏ', 'Cá niên sông Kỳ Lộ', 'Gà nướng lá é La Hai'],
    relatedDestinationIds: ['triem-duc-la-hai-dong-xuan', 'thac-doc-mo-dong-xuan'],
    svgPolygonPoints:
      '125,62 185,48 235,50 226,92 232,128 228,156 214,156 162,158 112,152 116,104',
    labelPoint: { x: 173, y: 108 },
  },
  {
    id: 'huyen-tuy-an',
    name: 'Huyện Tuy An',
    shortName: 'Tuy An',
    unitType: 'Huyện',
    capital: 'Thị trấn Chí Thạnh',
    clusterId: 'tuy-an',
    areaKm2: '435,0 km²',
    distanceFromTuyHoaKm: 34,
    direction: 'Trung Bắc ven biển',
    summary:
      'Vùng đất hội tụ mật độ di sản dày đặc bậc nhất tỉnh: Gành Đá Đĩa, Đầm Ô Loan, Quần thể Hòn Yến, Nhà thờ Mằng Lăng (1892), Chùa Đá Trắng và bánh hỏi lòng heo Hòa Đa.',
    highlights: ['Gành Đá Đĩa', 'Đầm Ô Loan (Sò huyết)', 'Nhà thờ Mằng Lăng', 'Bánh hỏi Hòa Đa & Đàn đá Tuy An'],
    relatedDestinationIds: ['ganh-da-dia', 'nha-tho-mang-lang', 'dam-o-loan', 'hon-yen', 'chua-da-trang-hoa-da'],
    svgPolygonPoints:
      '214,156 228,156 254,156 278,154 294,174 288,198 295,224 292,246 262,248 248,246 218,242 222,196',
    labelPoint: { x: 256, y: 204 },
  },
  {
    id: 'huyen-son-hoa',
    name: 'Huyện Sơn Hòa',
    shortName: 'Sơn Hòa',
    unitType: 'Huyện',
    capital: 'Thị trấn Củng Sơn',
    clusterId: 'tay-nguyen-giap-ranh',
    areaKm2: '950,3 km²',
    distanceFromTuyHoaKm: 44,
    direction: 'Trung Tây · Giáp Gia Lai (QL25)',
    summary:
      'Huyện miền núi có Cao nguyên Vân Hòa khí hậu dịu mát, Khu di tích Nhà thờ Bác Hồ (1969), gà thả vườn lá é Vân Hòa và đặc sản OCOP 4 sao bò một nắng – muối kiến vàng.',
    highlights: ['Cao nguyên Vân Hòa', 'Nhà thờ Bác Hồ', 'Bò một nắng – Muối kiến vàng', 'Gà đồi lá é & Mắm thơm'],
    relatedDestinationIds: ['cao-nguyen-van-hoa', 'nha-tho-bac-ho-son-hoa'],
    svgPolygonPoints:
      '112,152 162,158 214,156 222,196 218,242 198,266 195,296 138,286 82,294 84,248 98,196',
    labelPoint: { x: 152, y: 222 },
  },
  {
    id: 'huyen-phu-hoa',
    name: 'Huyện Phú Hòa',
    shortName: 'Phú Hòa',
    unitType: 'Huyện',
    capital: 'Thị trấn Phú Hòa',
    clusterId: 'tuy-hoa',
    areaKm2: '264,2 km²',
    distanceFromTuyHoaKm: 12,
    direction: 'Nội đồng · Bờ Bắc sông Đà Rằng',
    summary:
      'Vùng đồng bằng trù phú bên tả ngạn sông Đà Rằng, lưu giữ Mộ & Đền thờ Lương Văn Chánh (1578), Đập Đồng Cam và ẩm thực bánh bèo chén, bánh xèo, gà lá é.',
    highlights: ['Mộ & Đền thờ Lương Văn Chánh', 'Đập Đồng Cam (1924–1932)', 'Bánh bèo chén & Lẩu gà lá é Phú Hòa'],
    relatedDestinationIds: ['mo-luong-van-chanh', 'dap-dong-cam-phu-hoa'],
    svgPolygonPoints:
      '218,242 248,246 262,248 265,278 262,306 228,304 195,296 198,266',
    labelPoint: { x: 230, y: 278 },
  },
  {
    id: 'tp-tuy-hoa',
    name: 'Thành phố Tuy Hòa',
    shortName: 'TP. Tuy Hòa',
    unitType: 'Thành phố',
    capital: 'Tỉnh lỵ Phú Yên',
    clusterId: 'tuy-hoa',
    areaKm2: '106,8 km²',
    distanceFromTuyHoaKm: 0,
    direction: 'Trung tâm ven biển · Cửa sông Đà Rằng',
    summary:
      'Trung tâm chính trị, văn hóa và du lịch của tỉnh Phú Yên; nổi bật với Tháp Nhạn, Tháp Nghinh Phong, Bảo tàng tỉnh, Bãi Xép cùng lẩu gà lá é và mắt cá ngừ đại dương.',
    highlights: ['Tháp Nhạn & Tháp Nghinh Phong', 'Lẩu gà lá é Phú Yên', 'Mắt cá ngừ & Bánh canh hẹ', 'Bãi Xép – Gành Ông'],
    relatedDestinationIds: ['thap-nhan', 'thap-nghinh-phong', 'bai-xep-ganh-ong', 'lau-ga-la-e-phu-yen', 'am-thuc-tuy-hoa', 'bao-tang-phu-yen'],
    svgPolygonPoints:
      '262,248 292,246 302,275 308,306 286,308 262,306 265,278',
    labelPoint: { x: 284, y: 278 },
  },
  {
    id: 'huyen-song-hinh',
    name: 'Huyện Sông Hinh',
    shortName: 'Sông Hinh',
    unitType: 'Huyện',
    capital: 'Thị trấn Hai Riêng',
    clusterId: 'tay-nguyen-giap-ranh',
    areaKm2: '885,3 km²',
    distanceFromTuyHoaKm: 62,
    direction: 'Tây Nam · Giáp Đắk Lắk (QL29)',
    summary:
      'Cửa ngõ giao lưu văn hóa Tây Nguyên với không gian buôn làng Ê Đê – Ba Na, di sản cồng chiêng, Thác H’Ly, Hồ Sông Hinh và đặc sản cá lăng nướng nghệ – cơm lam.',
    highlights: ['Thác H’Ly', 'Hồ Sông Hinh', 'Cá lăng Sông Hinh & Cơm lam', 'Cồng chiêng Ê Đê – Ba Na'],
    relatedDestinationIds: ['thac-hly-song-hinh', 'ho-song-hinh-am-thuc'],
    svgPolygonPoints:
      '82,294 138,286 195,296 188,344 194,382 205,405 165,412 120,398 88,372 72,336',
    labelPoint: { x: 136, y: 348 },
  },
  {
    id: 'huyen-tay-hoa',
    name: 'Huyện Tây Hòa',
    shortName: 'Tây Hòa',
    unitType: 'Huyện',
    capital: 'Thị trấn Phú Thứ',
    clusterId: 'tuy-hoa',
    areaKm2: '610,4 km²',
    distanceFromTuyHoaKm: 18,
    direction: 'Trung Nam · Bờ Nam sông Ba',
    summary:
      'Vùng đất giàu truyền thống cách mạng phía Nam sông Đà Rằng với Di tích Đồng Khởi Hòa Thịnh và ẩm thực bánh ướt thịt nướng Phú Thứ, mì Quảng, gà đồng quê.',
    highlights: ['Di tích Đồng Khởi Hòa Thịnh', 'Bánh ướt thịt nướng Phú Thứ', 'Mì Quảng & Gà thả vườn Tây Hòa'],
    relatedDestinationIds: ['dong-khoi-hoa-thinh-tay-hoa', 'dap-dong-cam-phu-hoa'],
    svgPolygonPoints:
      '195,296 228,304 262,306 266,348 258,392 245,418 205,405 194,382 188,344',
    labelPoint: { x: 228, y: 354 },
  },
  {
    id: 'tx-dong-hoa',
    name: 'Thị xã Đông Hòa',
    shortName: 'Đông Hòa',
    unitType: 'Thị xã',
    capital: 'Phường Hòa Vinh',
    clusterId: 'dong-hoa',
    areaKm2: '269,6 km²',
    distanceFromTuyHoaKm: 35,
    direction: 'Đông Nam · Giáp Khánh Hòa (Đèo Cả)',
    summary:
      'Vùng biển Nam Phú Yên quyến rũ với Mũi Điện – Bãi Môn đón bình minh sớm, Di tích Tàu Không Số Vũng Rô, Đảo Hòn Nưa cùng lẩu cá bớp nhà bè và bánh căn hải sản.',
    highlights: ['Mũi Điện – Hải đăng Đại Lãnh', 'Bãi Môn', 'Vịnh Vũng Rô & Lẩu cá bớp nhà bè', 'Đảo Hòn Nưa'],
    relatedDestinationIds: ['mui-dien-bai-mon', 'vung-ro', 'dao-hon-nua'],
    svgPolygonPoints:
      '262,306 286,308 308,306 326,338 344,368 336,396 314,418 285,424 245,418 258,392 266,348',
    labelPoint: { x: 300, y: 366 },
  },
];

export const ADMIN_UNIT_MAP: Record<AdminUnitId, AdminUnitInfo> = ADMIN_UNITS.reduce(
  (acc, unit) => {
    acc[unit.id] = unit;
    return acc;
  },
  {} as Record<AdminUnitId, AdminUnitInfo>
);

const RAW_ROUTES: RouteDistance[] = [
  {
    from: 'tuy-hoa',
    to: 'tuy-an',
    distanceKm: 34,
    durationMinutes: 45,
    corridor: 'QL1A hoặc đường ven biển ĐT649 qua An Chấn – Ô Loan',
  },
  {
    from: 'tuy-hoa',
    to: 'song-cau',
    distanceKm: 52,
    durationMinutes: 65,
    corridor: 'QL1A qua đèo Quán Cau – Vịnh Xuân Đài',
  },
  {
    from: 'tuy-hoa',
    to: 'dong-hoa',
    distanceKm: 35,
    durationMinutes: 48,
    corridor: 'Đường ven biển Phước Tân – Bãi Ngà qua cầu Hùng Vương',
  },
  {
    from: 'tuy-hoa',
    to: 'tay-nguyen-giap-ranh',
    distanceKm: 44,
    durationMinutes: 60,
    corridor: 'ĐT643 lên cao nguyên Vân Hòa / QL25 hướng Sơn Hòa',
  },
  {
    from: 'tuy-an',
    to: 'song-cau',
    distanceKm: 28,
    durationMinutes: 38,
    corridor: 'QL1A qua Chí Thạnh – cầu Ngân Sơn – Gành Đỏ',
  },
  {
    from: 'tuy-an',
    to: 'dong-hoa',
    distanceKm: 67,
    durationMinutes: 88,
    corridor: 'QL1A xuyên Tuy Hòa nối đường ven biển Phước Tân – Bãi Ngà',
  },
  {
    from: 'tuy-an',
    to: 'tay-nguyen-giap-ranh',
    distanceKm: 46,
    durationMinutes: 65,
    corridor: 'ĐT643 qua Sơn Long – Sơn Định (Cao nguyên Vân Hòa)',
  },
  {
    from: 'song-cau',
    to: 'dong-hoa',
    distanceKm: 85,
    durationMinutes: 105,
    corridor: 'QL1A dọc toàn tuyến Bắc – Nam tỉnh Phú Yên',
  },
  {
    from: 'song-cau',
    to: 'tay-nguyen-giap-ranh',
    distanceKm: 92,
    durationMinutes: 118,
    corridor: 'QL1A về Tuy An rồi rẽ ĐT643/QL25 lên miền Tây',
  },
  {
    from: 'dong-hoa',
    to: 'tay-nguyen-giap-ranh',
    distanceKm: 74,
    durationMinutes: 95,
    corridor: 'QL29 hướng Tây Hòa – Sông Hinh',
  },
];

export const SAME_CLUSTER_ROUTE: Record<ClusterId, { distanceKm: number; durationMinutes: number; corridor: string }> = {
  'tuy-hoa': { distanceKm: 6, durationMinutes: 14, corridor: 'Đường nội đô TP. Tuy Hòa / Độc Lập ven biển' },
  'tuy-an': { distanceKm: 13, durationMinutes: 22, corridor: 'Tuyến liên xã ven biển Tuy An' },
  'song-cau': { distanceKm: 14, durationMinutes: 24, corridor: 'QL1D / QL1A ven vịnh Xuân Đài' },
  'dong-hoa': { distanceKm: 12, durationMinutes: 20, corridor: 'Đường ven biển Bãi Môn – Vũng Rô' },
  'tay-nguyen-giap-ranh': { distanceKm: 22, durationMinutes: 35, corridor: 'ĐT643 / QL29 vùng cao nguyên' },
};

export function getClusterRoute(from: ClusterId, to: ClusterId): RouteDistance {
  if (from === to) {
    const local = SAME_CLUSTER_ROUTE[from];
    return {
      from,
      to,
      distanceKm: local.distanceKm,
      durationMinutes: local.durationMinutes,
      corridor: local.corridor,
    };
  }

  const found = RAW_ROUTES.find(
    (r) => (r.from === from && r.to === to) || (r.from === to && r.to === from)
  );

  if (found) {
    return {
      from,
      to,
      distanceKm: found.distanceKm,
      durationMinutes: found.durationMinutes,
      corridor: found.corridor,
    };
  }

  return {
    from,
    to,
    distanceKm: 50,
    durationMinutes: 65,
    corridor: 'Tuyến QL1A qua trung tâm Tuy Hòa',
  };
}
