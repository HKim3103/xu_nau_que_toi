export type AppView = 'overview' | 'knowledge' | 'destinations' | 'map' | 'planner';

export type KnowledgeCategory = 'history' | 'heritage' | 'geography' | 'economy';

export type ClusterId =
  | 'tuy-hoa'
  | 'tuy-an'
  | 'song-cau'
  | 'dong-hoa'
  | 'tay-nguyen-giap-ranh';

export type InterestTag =
  | 'bien-dao'
  | 'van-hoa-lich-su'
  | 'am-thuc'
  | 'nghi-duong';

export type BudgetTier = 'tiet-kiem' | 'tieu-chuan' | 'cao-cap';

export type TripPace = 'thu-thai' | 'can-bang' | 'kham-pha';

export type SessionSlot = 'sang' | 'chieu' | 'toi';

export type PlateMotif =
  | 'basalt'
  | 'coast'
  | 'tower'
  | 'heritage'
  | 'highland'
  | 'lagoon'
  | 'culinary'
  | 'maritime';

export interface MarginNote {
  label: string;
  content: string;
}

export interface KnowledgeArticle {
  id: string;
  slug: string;
  accessionCode: string;
  category: KnowledgeCategory;
  categoryLabel: string;
  title: string;
  subtitle: string;
  period: string;
  readingMinutes: number;
  lead: string;
  paragraphs: string[];
  pullQuote?: {
    text: string;
    attribution: string;
  };
  marginNotes: MarginNote[];
  citations: string[];
  relatedDestinationIds: string[];
  image?: string;
  imageCaption?: string;
  imageAlt: string;
  plateMotif: PlateMotif;
  featured?: boolean;
}

export interface TimelineMilestone {
  year: string;
  sortYear: number;
  title: string;
  era: string;
  summary: string;
  significance: string;
  articleId?: string;
}

export interface OcopProduct {
  id: string;
  name: string;
  locality: string;
  clusterId: ClusterId;
  category: string;
  ocopRating: string;
  highlight: string;
  seasonOrCraft: string;
}

export interface ClusterInfo {
  id: ClusterId;
  name: string;
  shortName: string;
  adminUnit: string;
  direction: string;
  summary: string;
  distanceFromTuyHoaKm: number;
  driveMinutesFromTuyHoa: number;
  signatureAttractions: string[];
  recommendedBaseNote: string;
  mapPoint: {
    x: number;
    y: number;
    labelAlign: 'left' | 'right';
  };
}

export type AdminUnitId =
  | 'tp-tuy-hoa'
  | 'tx-song-cau'
  | 'tx-dong-hoa'
  | 'huyen-tuy-an'
  | 'huyen-dong-xuan'
  | 'huyen-phu-hoa'
  | 'huyen-tay-hoa'
  | 'huyen-son-hoa'
  | 'huyen-song-hinh';

export interface AdminUnitInfo {
  id: AdminUnitId;
  name: string;
  shortName: string;
  unitType: 'Thành phố' | 'Thị xã' | 'Huyện';
  capital: string;
  clusterId: ClusterId;
  areaKm2: string;
  distanceFromTuyHoaKm: number;
  direction: string;
  summary: string;
  highlights: string[];
  relatedDestinationIds: string[];
  svgPolygonPoints: string;
  labelPoint: { x: number; y: number };
}

export interface RouteDistance {
  from: ClusterId;
  to: ClusterId;
  distanceKm: number;
  durationMinutes: number;
  corridor: string;
}

export interface Destination {
  id: string;
  accessionCode: string;
  name: string;
  clusterId: ClusterId;
  adminUnitId: AdminUnitId;
  locality: string;
  categoryLabel: string;
  designation: string;
  interests: InterestTag[];
  summary: string;
  description: string;
  highlights: string[];
  openingHours: string;
  recommendedDurationHours: number;
  bestSessions: SessionSlot[];
  bestMonths: string;
  ticketFeeVnd: number;
  ticketNote: string;
  estimatedSpendVnd: Record<BudgetTier, number>;
  localTip: string;
  coordinates: string;
  image?: string;
  imageAlt: string;
  plateMotif: PlateMotif;
  isIconic: boolean;
  coastalSensitive?: boolean;
  sunriseSpecial?: boolean;
  tideSensitive?: boolean;
}

export type DestinationSort = 'featured' | 'duration-asc' | 'cost-asc' | 'name-asc';

export interface DestinationFilterCriteria {
  query?: string;
  clusterId?: ClusterId | 'all';
  adminUnitId?: AdminUnitId | 'all';
  interest?: InterestTag | 'all';
  freeOnly?: boolean;
  sortBy?: DestinationSort;
}

export interface ItineraryRequest {
  days: number;
  budgetTier: BudgetTier;
  customBudgetVnd?: number | null;
  interests: InterestTag[];
  pace: TripPace;
  travelMonth: number;
  pinnedDestinationIds?: string[];
  preferredClusters?: ClusterId[];
}

export type ValidationErrorCode =
  | 'INVALID_DAYS'
  | 'EMPTY_INTERESTS'
  | 'INVALID_BUDGET'
  | 'INVALID_MONTH';

export interface ValidationError {
  code: ValidationErrorCode;
  field: 'days' | 'interests' | 'budget' | 'travelMonth';
  message: string;
}

export type ItineraryWarningCode =
  | 'TRANSIT_CONFLICT'
  | 'BUDGET_TIGHT'
  | 'SEASONAL_WEATHER'
  | 'PARTIAL_MATCH'
  | 'PINNED_OVERFLOW'
  | 'SUNRISE_NOTICE'
  | 'TIDE_NOTICE';

export interface ItineraryWarning {
  code: ItineraryWarningCode;
  severity: 'warning' | 'info';
  title: string;
  message: string;
  dayNumber?: number;
}

export interface TransitSegment {
  fromClusterId: ClusterId;
  toClusterId: ClusterId;
  distanceKm: number;
  durationMinutes: number;
  corridor: string;
  isConflict: boolean;
}

export interface ItineraryStop {
  destination: Destination;
  session: SessionSlot;
  timeRange: string;
  estimatedSpendVnd: number;
  isPinned: boolean;
  matchNote: string;
  transitFromPrevious: TransitSegment | null;
}

export interface SpecialtyDish {
  id: string;
  name: string;
  clusterId: ClusterId;
  locality: string;
  description: string;
  priceRange: string;
  bestTime: string;
  signatureNote: string;
}

export interface ItineraryDay {
  dayNumber: number;
  title: string;
  primaryClusterId: ClusterId;
  clustersVisited: ClusterId[];
  stops: ItineraryStop[];
  dayDistanceKm: number;
  dayTransitMinutes: number;
  dayActivityCostVnd: number;
  dayBaseCostVnd: number;
  dayTotalCostVnd: number;
  diningSuggestion: string;
  recommendedDishes: SpecialtyDish[];
  warnings: ItineraryWarning[];
}

export interface ItinerarySummary {
  totalDays: number;
  totalStops: number;
  totalDistanceKm: number;
  totalTransitMinutes: number;
  activityAndTicketVnd: number;
  lodgingAndFoodVnd: number;
  estimatedCostVnd: number;
  targetBudgetVnd: number;
  budgetDeltaVnd: number;
}

export interface ItineraryResult {
  ok: boolean;
  errors: ValidationError[];
  warnings: ItineraryWarning[];
  days: ItineraryDay[];
  summary: ItinerarySummary | null;
}

export interface SampleItinerary {
  id: string;
  title: string;
  subtitle: string;
  durationLabel: string;
  request: ItineraryRequest;
}

export const INTEREST_LABELS: Record<InterestTag, string> = {
  'bien-dao': 'Biển đảo',
  'van-hoa-lich-su': 'Văn hóa – lịch sử',
  'am-thuc': 'Ẩm thực',
  'nghi-duong': 'Nghỉ dưỡng',
};

export const BUDGET_TIER_LABELS: Record<
  BudgetTier,
  { label: string; perDayBaseVnd: number; description: string }
> = {
  'tiet-kiem': {
    label: 'Tiết kiệm',
    perDayBaseVnd: 650_000,
    description: 'Homestay sạch đẹp, ẩm thực địa phương, thuê xe máy.',
  },
  'tieu-chuan': {
    label: 'Tiêu chuẩn',
    perDayBaseVnd: 1_350_000,
    description: 'Khách sạn 3–4 sao trung tâm Tuy Hòa, xe du lịch/taxi, hải sản đầm vịnh.',
  },
  'cao-cap': {
    label: 'Cao cấp',
    perDayBaseVnd: 2_800_000,
    description: 'Resort ven biển, xe riêng linh hoạt, trải nghiệm ẩm thực chọn lọc.',
  },
};

export const PACE_LABELS: Record<
  TripPace,
  { label: string; stopsPerDay: number; description: string }
> = {
  'thu-thai': {
    label: 'Thư thái',
    stopsPerDay: 2,
    description: '2 điểm/ngày, nhiều thời gian nghỉ dưỡng và thưởng thức ẩm thực.',
  },
  'can-bang': {
    label: 'Cân bằng',
    stopsPerDay: 3,
    description: '3 điểm/ngày (sáng – chiều – tối), tối ưu trải nghiệm và di chuyển.',
  },
  'kham-pha': {
    label: 'Khám phá',
    stopsPerDay: 4,
    description: '4 điểm/ngày dành cho người thích đi trọn vẹn từng cụm tuyến.',
  },
};

export const SESSION_LABELS: Record<SessionSlot, string> = {
  sang: 'Buổi sáng',
  chieu: 'Buổi chiều',
  toi: 'Buổi tối',
};

export const KNOWLEDGE_CATEGORY_LABELS: Record<KnowledgeCategory, string> = {
  history: 'Lịch sử',
  heritage: 'Di sản văn hóa',
  geography: 'Địa lý – Tự nhiên',
  economy: 'Kinh tế – Du lịch',
};
