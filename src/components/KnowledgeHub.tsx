import { useEffect, useState } from 'react';
import { ArrowRight, BookOpen, MapPin, X } from 'lucide-react';
import { CLUSTER_MAP } from '../data/clusters';
import { DESTINATION_MAP } from '../data/destinations';
import {
  HISTORICAL_TIMELINE,
  KNOWLEDGE_ARTICLES,
  OCOP_PRODUCTS,
} from '../data/knowledge';
import {
  KNOWLEDGE_CATEGORY_LABELS,
  type KnowledgeArticle,
  type KnowledgeCategory,
} from '../types/phuyen';
import { MediaFrame } from './MediaFrame';

interface KnowledgeHubProps {
  initialCategory?: KnowledgeCategory | 'all';
  selectedArticleId: string | null;
  onSelectArticle: (id: string | null) => void;
  onOpenDestination: (destId: string) => void;
}

const CATEGORY_TABS: Array<{ id: KnowledgeCategory | 'all'; label: string }> = [
  { id: 'all', label: 'Tất cả' },
  { id: 'history', label: 'Lịch sử' },
  { id: 'heritage', label: 'Di sản văn hóa' },
  { id: 'geography', label: 'Địa lý – Tự nhiên' },
  { id: 'economy', label: 'Kinh tế – Du lịch' },
];

export function KnowledgeHub({
  initialCategory = 'all',
  selectedArticleId,
  onSelectArticle,
  onOpenDestination,
}: KnowledgeHubProps) {
  const [category, setCategory] = useState<KnowledgeCategory | 'all'>(initialCategory);
  const [activeMilestoneIndex, setActiveMilestoneIndex] = useState<number>(4); // Mặc định mốc 1611

  useEffect(() => {
    setCategory(initialCategory);
  }, [initialCategory]);

  useEffect(() => {
    if (!selectedArticleId) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onSelectArticle(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedArticleId, onSelectArticle]);

  const filteredArticles =
    category === 'all'
      ? KNOWLEDGE_ARTICLES
      : KNOWLEDGE_ARTICLES.filter((a) => a.category === category);

  const activeArticle: KnowledgeArticle | null = selectedArticleId
    ? KNOWLEDGE_ARTICLES.find((a) => a.id === selectedArticleId) ?? null
    : null;

  const activeMilestone = HISTORICAL_TIMELINE[activeMilestoneIndex];

  return (
    <div className="mx-auto max-w-[1200px] px-4 py-10 sm:px-6 lg:py-14">
      {/* Page Title */}
      <div className="max-w-3xl border-b border-[#DFE4EA] pb-8">
        <p className="text-xs font-mono text-[#0F3D5E]">Trụ cột 01 · Hồ sơ vùng đất</p>
        <h1 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-[#11161D] sm:text-4xl">
          Kho tri thức toàn diện về Phú Yên
        </h1>
        <p className="mt-3 text-base leading-relaxed text-[#4B5664]">
          Biên soạn có hệ thống theo tư liệu Địa chí Phú Yên và hồ sơ di sản quốc gia –
          UNESCO: dòng chảy lịch sử từ năm 1578 và 1611, di sản Bài Chòi – Đàn đá Tuy An,
          kiến tạo địa chất và tiềm năng kinh tế biển – cao nguyên.
        </p>
      </div>

      {/* Interactive Historical Timeline Rail */}
      <section aria-labelledby="timeline-heading" className="mt-10 border-b border-[#DFE4EA] pb-12">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
          <h2 id="timeline-heading" className="font-serif text-2xl font-semibold text-[#11161D]">
            Niên biểu lịch sử Phú Yên
          </h2>
          <p className="text-xs text-[#525C68]">
            Chọn một cột mốc để xem bối cảnh và mở bài chuyên khảo
          </p>
        </div>

        <div className="mt-5 flex gap-1.5 overflow-x-auto pb-2" role="tablist" aria-label="Các mốc lịch sử">
          {HISTORICAL_TIMELINE.map((item, idx) => {
            const isActive = idx === activeMilestoneIndex;
            return (
              <button
                key={item.year}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveMilestoneIndex(idx)}
                className={`min-h-[40px] rounded-md px-3.5 py-2 text-xs font-mono tabular-nums whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-[#0F3D5E] text-white'
                    : 'bg-[#F0F3F6] text-[#334155] hover:bg-[#E2E8F0]'
                }`}
              >
                {item.year}
              </button>
            );
          })}
        </div>

        {activeMilestone && (
          <div className="mt-5 grid gap-6 rounded-lg border border-[#DFE4EA] bg-[#F6F8FA] p-6 md:grid-cols-12 md:items-center">
            <div className="md:col-span-3">
              <p className="font-mono text-2xl font-medium tabular-nums text-[#0F3D5E]">
                {activeMilestone.year}
              </p>
              <p className="mt-1 text-xs text-[#525C68]">{activeMilestone.era}</p>
            </div>
            <div className="md:col-span-6">
              <h3 className="font-serif text-xl font-semibold text-[#11161D]">
                {activeMilestone.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#4B5664]">
                {activeMilestone.summary}
              </p>
              <p className="mt-2 text-xs text-[#525C68]">
                <span className="font-semibold text-[#11161D]">Ý nghĩa:</span>{' '}
                {activeMilestone.significance}
              </p>
            </div>
            <div className="md:col-span-3 md:text-right">
              {activeMilestone.articleId && (
                <button
                  type="button"
                  onClick={() => onSelectArticle(activeMilestone.articleId!)}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md border border-[#0F3D5E] bg-white px-4 py-2 text-xs font-medium text-[#0F3D5E] transition-colors hover:bg-[#0F3D5E] hover:text-white whitespace-nowrap cursor-pointer"
                >
                  <span>Đọc bài chuyên khảo</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>
        )}
      </section>

      {/* Filter Tabs + Editorial Article Catalog */}
      <section aria-labelledby="articles-heading" className="mt-12">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 id="articles-heading" className="font-serif text-2xl font-semibold text-[#11161D]">
              Chuyên khảo &amp; Tư liệu
            </h2>
            <p className="mt-0.5 text-xs text-[#525C68] tabular-nums">
              Hiển thị {filteredArticles.length} / {KNOWLEDGE_ARTICLES.length} bài viết
            </p>
          </div>

          <div
            className="flex flex-wrap items-center gap-1 rounded-lg bg-[#F0F3F6] p-1"
            role="tablist"
            aria-label="Lọc chuyên mục tri thức"
          >
            {CATEGORY_TABS.map((tab) => {
              const active = category === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setCategory(tab.id)}
                  className={`rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    active
                      ? 'bg-white text-[#0F3D5E] shadow-xs'
                      : 'text-[#4B5664] hover:text-[#11161D]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-8 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {filteredArticles.map((article) => (
            <article
              key={article.id}
              className="group flex flex-col overflow-hidden rounded-lg border border-[#DFE4EA] bg-white"
            >
              <button
                type="button"
                onClick={() => onSelectArticle(article.id)}
                className="flex h-full flex-col text-left cursor-pointer"
              >
                <MediaFrame
                  src={article.image}
                  alt={article.imageAlt}
                  title={article.title}
                  subtitle={article.period}
                  code={article.accessionCode}
                  motif={article.plateMotif}
                  aspectClass="aspect-[4/3]"
                />
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex flex-wrap items-center gap-1.5 text-xs text-[#525C68]">
                    <span className="font-medium text-[#0F3D5E]">
                      {KNOWLEDGE_CATEGORY_LABELS[article.category]}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">{article.period}</span>
                    <span aria-hidden="true">·</span>
                    <span>{article.readingMinutes} phút đọc</span>
                  </div>
                  <h3 className="mt-2 font-serif text-xl font-semibold leading-snug text-[#11161D] group-hover:text-[#0F3D5E] transition-colors">
                    {article.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#4B5664] line-clamp-3">
                    {article.lead}
                  </p>
                  <span className="mt-auto pt-4 inline-flex items-center gap-1.5 text-xs font-medium text-[#0F3D5E]">
                    <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Mở bài đọc chi tiết</span>
                  </span>
                </div>
              </button>
            </article>
          ))}
        </div>
      </section>

      {/* OCOP & Traditional Crafts Specification Table */}
      <section aria-labelledby="ocop-heading" className="mt-16 border-t border-[#DFE4EA] pt-12">
        <div className="max-w-2xl">
          <p className="text-xs font-mono text-[#0F3D5E]">Kinh tế – Bản sắc địa phương</p>
          <h2 id="ocop-heading" className="mt-2 font-serif text-2xl font-semibold text-[#11161D]">
            Sản phẩm OCOP &amp; Làng nghề tiêu biểu
          </h2>
          <p className="mt-2 text-sm text-[#4B5664]">
            Danh mục đặc sản đã được chứng nhận hoặc gắn liền với sinh kế truyền thống qua
            nhiều thế hệ tại các địa phương tỉnh Phú Yên.
          </p>
        </div>

        <div className="mt-6 overflow-x-auto rounded-lg border border-[#DFE4EA]">
          <table className="w-full min-w-[720px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-[#DFE4EA] bg-[#F6F8FA] text-xs font-semibold text-[#334155]">
                <th className="px-4 py-3.5">Sản phẩm / Làng nghề</th>
                <th className="px-4 py-3.5">Địa phương</th>
                <th className="px-4 py-3.5">Phân loại</th>
                <th className="px-4 py-3.5">Ghi nhận</th>
                <th className="px-4 py-3.5">Đặc trưng &amp; Mùa vụ</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#DFE4EA] bg-white">
              {OCOP_PRODUCTS.map((item) => (
                <tr key={item.id} className="align-top hover:bg-[#F9FBFD] transition-colors">
                  <td className="px-4 py-4 font-medium text-[#11161D]">{item.name}</td>
                  <td className="px-4 py-4 text-[#4B5664]">
                    <div>{item.locality}</div>
                    <div className="mt-0.5 text-xs text-[#667281]">
                      {CLUSTER_MAP[item.clusterId].shortName}
                    </div>
                  </td>
                  <td className="px-4 py-4 text-[#4B5664]">{item.category}</td>
                  <td className="px-4 py-4 font-mono text-xs tabular-nums text-[#0F3D5E]">
                    {item.ocopRating}
                  </td>
                  <td className="px-4 py-4 text-[#4B5664] max-w-sm">
                    <p className="leading-relaxed">{item.highlight}</p>
                    <p className="mt-1 text-xs text-[#667281]">{item.seasonOrCraft}</p>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Asymmetric Editorial Reading View Modal (70% prose / 30% margin notes) */}
      {activeArticle && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-[#11161D]/60 p-3 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="article-modal-title"
          onClick={() => onSelectArticle(null)}
        >
          <div
            className="my-4 w-full max-w-[1040px] rounded-lg border border-[#DFE4EA] bg-white shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Top Bar */}
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[#DFE4EA] bg-white/95 px-5 py-3.5 backdrop-blur-sm sm:px-8 rounded-t-lg">
              <div className="flex items-center gap-2 text-xs text-[#525C68] min-w-0">
                <span className="font-mono tabular-nums text-[#0F3D5E]">
                  {activeArticle.accessionCode}
                </span>
                <span aria-hidden="true">/</span>
                <span className="truncate">{activeArticle.categoryLabel}</span>
                <span aria-hidden="true">·</span>
                <span className="whitespace-nowrap">{activeArticle.readingMinutes} phút đọc</span>
              </div>
              <button
                type="button"
                onClick={() => onSelectArticle(null)}
                aria-label="Đóng bài viết"
                className="inline-flex h-9 items-center gap-1.5 rounded-md border border-[#DFE4EA] px-3 text-xs font-medium text-[#11161D] hover:bg-[#F6F8FA] cursor-pointer"
              >
                <X className="h-4 w-4" />
                <span>Đóng</span>
              </button>
            </div>

            <div className="px-5 py-8 sm:px-10 sm:py-10">
              {/* Article Heading */}
              <div className="max-w-3xl">
                <h2
                  id="article-modal-title"
                  className="font-serif text-3xl font-semibold leading-tight text-[#11161D] sm:text-4xl"
                >
                  {activeArticle.title}
                </h2>
                <p className="mt-2.5 text-base text-[#525C68]">{activeArticle.subtitle}</p>
              </div>

              {activeArticle.image && (
                <figure className="mt-7">
                  <div className="overflow-hidden rounded-lg border border-[#DFE4EA]">
                    <MediaFrame
                      src={activeArticle.image}
                      alt={activeArticle.imageAlt}
                      title={activeArticle.title}
                      motif={activeArticle.plateMotif}
                      aspectClass="aspect-[16/9]"
                    />
                  </div>
                  {activeArticle.imageCaption && (
                    <figcaption className="mt-2 font-serif text-xs italic text-[#525C68]">
                      {activeArticle.imageCaption}
                    </figcaption>
                  )}
                </figure>
              )}

              {/* Asymmetric 70/30 Reading Canvas */}
              <div className="mt-9 grid gap-10 border-t border-[#DFE4EA] pt-8 lg:grid-cols-12">
                <div className="lg:col-span-8 max-w-prose">
                  <p className="drop-cap text-base leading-[1.85] font-medium text-[#11161D]">
                    {activeArticle.lead}
                  </p>

                  {activeArticle.paragraphs.map((para, idx) => (
                    <p
                      key={idx}
                      className="mt-5 text-[15.5px] leading-[1.85] text-[#2B3440]"
                    >
                      {para}
                    </p>
                  ))}

                  {activeArticle.pullQuote && (
                    <blockquote className="my-8 border-t border-b border-[#C8D1DC] py-6">
                      <p className="font-serif text-xl italic leading-relaxed text-[#0F3D5E] sm:text-2xl">
                        “{activeArticle.pullQuote.text}”
                      </p>
                      <footer className="mt-3 text-xs text-[#525C68]">
                        — {activeArticle.pullQuote.attribution}
                      </footer>
                    </blockquote>
                  )}

                  {/* Citations */}
                  <div className="mt-10 border-t border-[#DFE4EA] pt-5">
                    <h3 className="font-sans text-xs font-semibold text-[#11161D]">
                      Nguồn tư liệu đối chiếu
                    </h3>
                    <ol className="mt-2.5 list-decimal space-y-1.5 pl-4 text-xs leading-relaxed text-[#525C68]">
                      {activeArticle.citations.map((cite, idx) => (
                        <li key={idx}>{cite}</li>
                      ))}
                    </ol>
                  </div>
                </div>

                {/* Right Margin Rail: Archival Notes & Related Destinations */}
                <aside className="space-y-8 lg:col-span-4">
                  <div>
                    <h3 className="font-sans text-xs font-semibold text-[#11161D]">
                      Ghi chú lưu trữ
                    </h3>
                    <dl className="mt-3 divide-y divide-[#DFE4EA] border-t border-b border-[#DFE4EA]">
                      {activeArticle.marginNotes.map((note) => (
                        <div key={note.label} className="py-3.5">
                          <dt className="text-xs font-medium text-[#0F3D5E]">{note.label}</dt>
                          <dd className="mt-1 text-xs leading-relaxed text-[#4B5664]">
                            {note.content}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </div>

                  {activeArticle.relatedDestinationIds.length > 0 && (
                    <div>
                      <h3 className="font-sans text-xs font-semibold text-[#11161D]">
                        Địa danh gắn với bài viết
                      </h3>
                      <div className="mt-3 space-y-2.5">
                        {activeArticle.relatedDestinationIds.map((destId) => {
                          const dest = DESTINATION_MAP[destId];
                          if (!dest) return null;
                          return (
                            <button
                              key={dest.id}
                              type="button"
                              onClick={() => {
                                onSelectArticle(null);
                                onOpenDestination(dest.id);
                              }}
                              className="flex w-full items-start justify-between gap-3 rounded-md border border-[#DFE4EA] bg-[#F6F8FA] p-3 text-left transition-colors hover:border-[#0F3D5E] cursor-pointer"
                            >
                              <div className="min-w-0">
                                <p className="text-sm font-medium text-[#11161D]">
                                  {dest.name}
                                </p>
                                <p className="mt-0.5 flex items-center gap-1 text-xs text-[#525C68]">
                                  <MapPin className="h-3 w-3 shrink-0" />
                                  <span className="truncate">
                                    {CLUSTER_MAP[dest.clusterId].shortName}
                                  </span>
                                </p>
                              </div>
                              <ArrowRight className="mt-0.5 h-4 w-4 shrink-0 text-[#0F3D5E]" />
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </aside>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
