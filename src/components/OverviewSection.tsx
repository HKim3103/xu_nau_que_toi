import { ArrowRight, Compass, BookOpen, MapPin } from 'lucide-react';
import { CLUSTERS } from '../data/clusters';
import { DESTINATIONS } from '../data/destinations';
import { KNOWLEDGE_ARTICLES } from '../data/knowledge';
import { SAMPLE_ITINERARIES } from '../data/sampleItineraries';
import type { AppView, KnowledgeCategory, SampleItinerary } from '../types/phuyen';
import { MediaFrame } from './MediaFrame';

interface OverviewSectionProps {
  onNavigate: (view: AppView) => void;
  onOpenArticle: (articleId: string) => void;
  onOpenDestination: (destId: string) => void;
  onOpenKnowledgeCategory: (cat: KnowledgeCategory) => void;
  onApplySample: (sample: SampleItinerary) => void;
}

const HERO_IMAGE = '/src/assets/images/hero_ghenh_da_dia_1796615399073.jpg';

const KEY_FACTS = [
  { label: 'Dấu mốc thành lập', value: '1611', note: 'Phủ Phú Yên · Khai phá 1578' },
  { label: 'Đường bờ biển', value: '189 km', note: 'Chuỗi vịnh, đầm & gành đá' },
  { label: 'Diện tích tự nhiên', value: '5.023 km²', note: 'Giữa đèo Cù Mông & đèo Cả' },
  { label: 'Mùa biển đẹp nhất', value: 'Tháng 1 – 8', note: 'Trời trong, biển êm, ít mưa' },
];

export function OverviewSection({
  onNavigate,
  onOpenArticle,
  onOpenDestination,
  onOpenKnowledgeCategory,
  onApplySample,
}: OverviewSectionProps) {
  const featuredDestinations = [
    DESTINATIONS.find((d) => d.id === 'mui-dien-bai-mon'),
    DESTINATIONS.find((d) => d.id === 'thap-nhan'),
    DESTINATIONS.find((d) => d.id === 'thap-nghinh-phong'),
    DESTINATIONS.find((d) => d.id === 'vinh-xuan-dai'),
  ].filter((d): d is NonNullable<typeof d> => Boolean(d));

  const leadArticle = KNOWLEDGE_ARTICLES.find((a) => a.id === 'phu-phu-yen-1611')!;
  const secondaryArticles = [
    KNOWLEDGE_ARTICLES.find((a) => a.id === 'dan-da-tuy-an')!,
    KNOWLEDGE_ARTICLES.find((a) => a.id === 'nghe-thuat-bai-choi-unesco')!,
    KNOWLEDGE_ARTICLES.find((a) => a.id === 'kinh-te-bien-ca-ngu-tom-hum')!,
  ];

  return (
    <div>
      {/* Institutional Marquee Hero (2-column balanced split, single dominant visual anchor) */}
      <section className="border-b border-[#DFE4EA] bg-white">
        <div className="mx-auto max-w-[1200px] px-4 py-10 sm:px-6 lg:py-16">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-stretch">
            <div className="flex flex-col justify-between lg:col-span-5">
              <div>
                <p className="text-xs font-mono tabular-nums tracking-wide text-[#525C68]">
                  Duyên hải Nam Trung Bộ · 1578 – 1611 – Nay
                </p>
                <h1 className="mt-4 font-serif text-4xl font-semibold leading-[1.12] tracking-tight text-[#11161D] sm:text-5xl">
                  Xứ Nẫu Quê Tôi — Phú Yên bình minh và di sản đá bazan
                </h1>
                <p className="mt-5 text-base leading-relaxed text-[#4B5664]">
                  Cổng thông tin tra cứu chính thống về lịch sử hơn 400 năm, di sản Bài
                  Chòi, Đàn đá Tuy An, đặc sản OCOP cùng công cụ gợi ý lịch trình du lịch
                  tối ưu theo cụm địa lý, ngân sách và sở thích.
                </p>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('planner')}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#0F3D5E] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#0A2C44] whitespace-nowrap cursor-pointer"
                >
                  <span>Lập lịch trình cá nhân</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('knowledge')}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-[#C8D1DC] bg-white px-5 py-2.5 text-sm font-medium text-[#11161D] transition-colors hover:bg-[#F6F8FA] whitespace-nowrap cursor-pointer"
                >
                  <span>Đọc kho tri thức</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="group relative h-full min-h-[300px] overflow-hidden rounded-lg border border-[#DFE4EA] lg:min-h-[440px]">
                <MediaFrame
                  src={HERO_IMAGE}
                  alt="Gành Đá Đĩa Phú Yên với hàng nghìn trụ đá bazan lục giác đón ánh bình minh trên Biển Đông"
                  title="Gành Đá Đĩa"
                  subtitle="Tuy An, Phú Yên"
                  code="TA.01"
                  motif="basalt"
                  aspectClass="aspect-[16/10] lg:aspect-auto lg:h-full"
                  priority
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent p-5 sm:p-6">
                  <p className="text-xs font-mono text-white/80">
                    Di tích danh thắng quốc gia đặc biệt · Huyện Tuy An
                  </p>
                  <p className="mt-1 font-serif text-lg font-medium text-white">
                    Gành Đá Đĩa dưới ánh nắng sớm Biển Đông
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Full-width 4-column operational fact strip below hero split */}
          <dl className="mt-10 grid grid-cols-2 gap-6 border-t border-[#DFE4EA] pt-8 lg:grid-cols-4">
            {KEY_FACTS.map((fact) => (
              <div key={fact.label}>
                <dt className="text-xs text-[#525C68]">{fact.label}</dt>
                <dd className="mt-1 font-mono text-2xl font-medium tabular-nums text-[#11161D]">
                  {fact.value}
                </dd>
                <p className="mt-1 text-xs text-[#667281]">{fact.note}</p>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Two Core Pillars Section */}
      <section className="border-b border-[#DFE4EA] bg-[#F6F8FA]">
        <div className="mx-auto max-w-[1200px] px-4 py-14 sm:px-6 lg:py-16">
          <div className="max-w-2xl">
            <p className="text-xs font-mono text-[#0F3D5E]">01. Hai trụ cột nội dung</p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-[#11161D]">
              Hiểu sâu vùng đất trước khi lên đường khám phá
            </h2>
          </div>

          <div className="mt-8 grid gap-8 md:grid-cols-2">
            <div className="flex flex-col justify-between border-t border-[#C8D1DC] pt-6">
              <div>
                <div className="flex items-center gap-2 text-xs font-medium text-[#0F3D5E]">
                  <BookOpen className="h-4 w-4" aria-hidden="true" />
                  <span>Trụ cột thứ nhất</span>
                </div>
                <h3 className="mt-3 font-serif text-2xl font-semibold text-[#11161D]">
                  Kho tri thức toàn diện về Phú Yên
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#4B5664]">
                  Tổng hợp có hệ thống niên biểu lịch sử từ năm 1578 (Lương Văn Chánh) và
                  1611 (phủ Phú Yên) đến hiện đại, di sản văn hóa Bài Chòi – Đàn đá Tuy An,
                  đặc điểm địa lý hai mùa và danh mục sản phẩm OCOP – làng nghề.
                </p>
                <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm">
                  {(
                    [
                      ['history', 'Lịch sử'],
                      ['heritage', 'Di sản văn hóa'],
                      ['geography', 'Địa lý – Tự nhiên'],
                      ['economy', 'Kinh tế & OCOP'],
                    ] as Array<[KnowledgeCategory, string]>
                  ).map(([cat, label]) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => onOpenKnowledgeCategory(cat)}
                      className="text-[#11161D] underline decoration-[#C8D1DC] underline-offset-4 hover:decoration-[#0F3D5E] hover:text-[#0F3D5E] transition-colors cursor-pointer"
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>
              <div className="mt-6">
                <button
                  type="button"
                  onClick={() => onNavigate('knowledge')}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0F3D5E] hover:text-[#0A2C44] cursor-pointer"
                >
                  <span>Khám phá {KNOWLEDGE_ARTICLES.length} bài chuyên khảo</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="flex flex-col justify-between border-t border-[#C8D1DC] pt-6">
              <div>
                <div className="flex items-center gap-2 text-xs font-medium text-[#0F3D5E]">
                  <Compass className="h-4 w-4" aria-hidden="true" />
                  <span>Trụ cột thứ hai</span>
                </div>
                <h3 className="mt-3 font-serif text-2xl font-semibold text-[#11161D]">
                  Tra cứu địa danh &amp; Gợi ý lịch trình
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#4B5664]">
                  {DESTINATIONS.length} danh thắng được phân nhóm theo {CLUSTERS.length}{' '}
                  cụm du lịch (Tuy Hòa, Tuy An, Sông Cầu, Đông Hòa, Tây Nguyên giáp ranh).
                  Thuật toán gợi ý tự động gom cụm chống chạy ngược đường và cảnh báo sớm
                  xung đột di chuyển, ngân sách, mùa mưa.
                </p>
                <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm text-[#4B5664]">
                  <button
                    type="button"
                    onClick={() => onNavigate('destinations')}
                    className="text-[#11161D] underline decoration-[#C8D1DC] underline-offset-4 hover:decoration-[#0F3D5E] hover:text-[#0F3D5E] transition-colors cursor-pointer"
                  >
                    Lọc theo cụm &amp; sở thích
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('map')}
                    className="text-[#11161D] underline decoration-[#C8D1DC] underline-offset-4 hover:decoration-[#0F3D5E] hover:text-[#0F3D5E] transition-colors cursor-pointer"
                  >
                    Bản đồ khoảng cách
                  </button>
                </div>
              </div>
              <div className="mt-6">
                <button
                  type="button"
                  onClick={() => onNavigate('planner')}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0F3D5E] hover:text-[#0A2C44] cursor-pointer"
                >
                  <span>Mở trợ lý lịch trình thông minh</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3-Tier Editorial Front-Page Highlights from Knowledge Hub */}
      <section className="mx-auto max-w-[1200px] px-4 py-16 sm:px-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-mono text-[#0F3D5E]">02. Tuyển chọn hồ sơ tư liệu</p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-[#11161D]">
              Dấu ấn lịch sử &amp; Di sản tiêu biểu
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('knowledge')}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0F3D5E] hover:text-[#0A2C44] whitespace-nowrap cursor-pointer"
          >
            <span>Xem toàn bộ kho tri thức</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-12">
          {/* Lead Story */}
          <article className="group lg:col-span-7">
            <button
              type="button"
              onClick={() => onOpenArticle(leadArticle.id)}
              className="block w-full text-left cursor-pointer"
            >
              <div className="overflow-hidden rounded-lg border border-[#DFE4EA]">
                <MediaFrame
                  src={leadArticle.image}
                  alt={leadArticle.imageAlt}
                  title={leadArticle.title}
                  code={leadArticle.accessionCode}
                  motif={leadArticle.plateMotif}
                  aspectClass="aspect-[16/10]"
                />
              </div>
              <div className="mt-4 flex flex-wrap items-center gap-2 text-xs text-[#525C68]">
                <span className="font-medium text-[#0F3D5E]">{leadArticle.categoryLabel}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono tabular-nums">{leadArticle.period}</span>
                <span aria-hidden="true">·</span>
                <span>{leadArticle.readingMinutes} phút đọc</span>
              </div>
              <h3 className="mt-2 font-serif text-2xl font-semibold leading-snug text-[#11161D] group-hover:text-[#0F3D5E] transition-colors sm:text-3xl">
                {leadArticle.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#4B5664] max-w-prose">
                {leadArticle.lead}
              </p>
            </button>
          </article>

          {/* Secondary Archive Rows */}
          <div className="divide-y divide-[#DFE4EA] border-t border-b border-[#DFE4EA] lg:col-span-5">
            {secondaryArticles.map((article) => (
              <article key={article.id} className="py-5 first:pt-5 last:pb-5">
                <button
                  type="button"
                  onClick={() => onOpenArticle(article.id)}
                  className="group block w-full text-left cursor-pointer"
                >
                  <div className="flex items-center gap-2 text-xs text-[#525C68]">
                    <span className="font-medium text-[#0F3D5E]">{article.categoryLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">{article.accessionCode}</span>
                    <span aria-hidden="true">·</span>
                    <span>{article.readingMinutes} phút đọc</span>
                  </div>
                  <h3 className="mt-1.5 font-serif text-xl font-semibold leading-snug text-[#11161D] group-hover:text-[#0F3D5E] transition-colors">
                    {article.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#4B5664] line-clamp-2">
                    {article.lead}
                  </p>
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Iconic Destinations Grid */}
      <section className="border-t border-[#DFE4EA] bg-[#F6F8FA]">
        <div className="mx-auto max-w-[1200px] px-4 py-16 sm:px-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-mono text-[#0F3D5E]">03. Địa danh biểu tượng</p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-[#11161D]">
                Từ cực Bắc Sông Cầu đến Mũi Điện cực Nam
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('destinations')}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0F3D5E] hover:text-[#0A2C44] whitespace-nowrap cursor-pointer"
            >
              <span>Tra cứu toàn bộ {DESTINATIONS.length} địa danh</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featuredDestinations.map((dest) => (
              <article
                key={dest.id}
                className="group flex flex-col overflow-hidden rounded-lg border border-[#DFE4EA] bg-white"
              >
                <button
                  type="button"
                  onClick={() => onOpenDestination(dest.id)}
                  className="flex h-full flex-col text-left cursor-pointer"
                >
                  <MediaFrame
                    src={dest.image}
                    alt={dest.imageAlt}
                    title={dest.name}
                    subtitle={dest.locality}
                    code={dest.accessionCode}
                    motif={dest.plateMotif}
                    aspectClass="aspect-[4/3]"
                  />
                  <div className="flex flex-1 flex-col p-4">
                    <p className="text-xs text-[#525C68]">
                      <span className="font-mono tabular-nums">{dest.accessionCode}</span>
                      <span className="mx-1.5" aria-hidden="true">·</span>
                      <span>{dest.categoryLabel}</span>
                    </p>
                    <h3 className="mt-1.5 font-serif text-lg font-semibold leading-snug text-[#11161D] group-hover:text-[#0F3D5E] transition-colors">
                      {dest.name}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#4B5664] line-clamp-2">
                      {dest.summary}
                    </p>
                    <p className="mt-auto pt-3 flex items-center gap-1 text-xs text-[#667281]">
                      <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span className="truncate">{dest.locality}</span>
                    </p>
                  </div>
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Curated Sample Itineraries Quick Start */}
      <section className="mx-auto max-w-[1200px] px-4 pt-16 sm:px-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-mono text-[#0F3D5E]">04. Lịch trình mẫu đề xuất</p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-[#11161D]">
              Khởi tạo nhanh chuyến đi theo số ngày
            </h2>
          </div>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {SAMPLE_ITINERARIES.map((sample) => (
            <div
              key={sample.id}
              className="flex flex-col justify-between rounded-lg border border-[#DFE4EA] bg-white p-6"
            >
              <div>
                <p className="text-xs font-mono tabular-nums text-[#0F3D5E]">
                  {sample.durationLabel}
                </p>
                <h3 className="mt-2 font-serif text-xl font-semibold text-[#11161D]">
                  {sample.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#4B5664]">
                  {sample.subtitle}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onApplySample(sample)}
                className="mt-6 inline-flex min-h-[40px] items-center justify-center gap-2 rounded-md border border-[#0F3D5E] px-4 py-2 text-sm font-medium text-[#0F3D5E] transition-colors hover:bg-[#0F3D5E] hover:text-white cursor-pointer"
              >
                <span>Mở &amp; tùy chỉnh lịch trình</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
