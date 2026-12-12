import { useState } from 'react';
import { Calendar, Clock, Eye, X } from 'lucide-react';
import { BLOG_GUIDES, type BlogGuide } from '../data/propertyData';
import { ResilientImage } from './ResilientImage';

interface BlogGuidesSectionProps {
  onOpenPostModal: () => void;
}

export function BlogGuidesSection({ onOpenPostModal }: BlogGuidesSectionProps) {
  const [selectedGuide, setSelectedGuide] = useState<BlogGuide | null>(null);

  return (
    <section
      id="useful-guides"
      className="py-9 sm:py-12 bg-white border-t border-[#e6eee8] scroll-mt-20"
    >
      <div className="w-full max-w-[1140px] mx-auto px-6">
        <div className="text-center mb-7 sm:mb-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#212832] tracking-tight">
            Useful Guides &amp; Insights for Property Owners
          </h2>
          <p className="mt-2 max-w-[640px] mx-auto text-sm sm:text-[15px] text-[#52565b] leading-relaxed">
            Read practical guides on listing properties, home loans, and using MaadiVeedu tools.
          </p>
        </div>

        <div className="grid grid-cols-1 min-[992px]:grid-cols-3 gap-6 items-stretch">
          {BLOG_GUIDES.map((post) => (
            <article
              key={post.id}
              className="group relative flex flex-col h-full rounded-[18px] bg-white border border-[#e6eee8] overflow-hidden transition-all duration-200 hover:-translate-y-1 hover:border-[#cde4d4] hover:shadow-[0_14px_30px_rgba(33,40,50,0.08)] focus-within:ring-2 focus-within:ring-[#309255] focus-within:ring-offset-2 motion-reduce:transform-none"
            >
              {/* Top Thumbnail Image (16:10) */}
              <div className="relative w-full aspect-[16/10] bg-[#f3fcf7] overflow-hidden shrink-0">
                <div className="absolute top-3 left-3 right-3 z-[2] flex flex-wrap gap-1.5 pointer-events-none">
                  {post.categories.map((category) => (
                    <span
                      key={category}
                      className="inline-flex items-center rounded-full bg-white/[0.94] px-[10px] py-[4px] text-[11px] font-semibold text-[#0b7c24] leading-tight shadow-[0_2px_6px_rgba(0,0,0,0.08)] whitespace-nowrap"
                    >
                      {category}
                    </span>
                  ))}
                </div>

                <ResilientImage
                  src={post.image}
                  alt={post.imageAlt}
                  fallbackTitle={post.title}
                  className="w-full h-full object-cover block transition-transform duration-300 ease-out group-hover:scale-[1.03] motion-reduce:transform-none"
                />
              </div>

              {/* Card Body */}
              <div className="p-5 flex flex-col flex-1 w-full">
                {/* Top Row: Read Time */}
                <div className="flex items-center mb-2">
                  <span className="inline-flex items-center gap-1 text-[11.5px] font-medium text-[#52565b] whitespace-nowrap shrink-0 tabular-nums">
                    <Clock className="w-3.5 h-3.5 text-[#309255]" aria-hidden="true" />
                    {post.readTime}
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-[17px] font-bold text-[#212832] leading-[1.35] tracking-tight mb-2.5 group-hover:text-[#309255] transition-colors line-clamp-3 min-[992px]:min-h-[69px]">
                  <button
                    type="button"
                    onClick={() => setSelectedGuide(post)}
                    className="text-left cursor-pointer focus:outline-none after:absolute after:inset-0"
                  >
                    {post.title}
                  </button>
                </h3>

                {/* Excerpt */}
                <p className="text-[13.5px] text-[#52565b] leading-[1.6] mb-5">
                  {post.excerpt}
                </p>

                {/* Footer Metadata Pinned Cleanly at Bottom */}
                <div className="mt-auto pt-[14px] border-t border-[#eef3ef] flex flex-wrap items-center justify-between gap-2 text-[12px] text-[#52565b] w-full">
                  <div className="flex items-center gap-2 min-w-0">
                    <span
                      aria-hidden="true"
                      className="w-7 h-7 rounded-full bg-[#e7f8ee] border border-[#cde8d8] text-[#309255] text-[11px] font-bold flex items-center justify-center shrink-0"
                    >
                      {post.authorInitials}
                    </span>
                    <span className="font-semibold text-[#212832] truncate">
                      {post.authorName}
                    </span>
                  </div>

                  <div className="flex items-center gap-3 shrink-0 tabular-nums">
                    <span className="inline-flex items-center gap-1 whitespace-nowrap">
                      <Calendar className="w-3.5 h-3.5 text-[#6b7280]" aria-hidden="true" />
                      {post.publishedDate}
                    </span>
                    <span className="inline-flex items-center gap-1 whitespace-nowrap">
                      <Eye className="w-3.5 h-3.5 text-[#6b7280]" aria-hidden="true" />
                      {post.views}
                    </span>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Article Reader Modal */}
      {selectedGuide && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/55 backdrop-blur-[2px] p-4"
          onClick={() => setSelectedGuide(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="blog-guide-modal-title"
            className="bg-white rounded-2xl border border-[#e6eee8] shadow-2xl w-full max-w-xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/9] w-full bg-[#f3fcf7] overflow-hidden">
              <ResilientImage
                src={selectedGuide.image}
                alt={selectedGuide.imageAlt}
                fallbackTitle={selectedGuide.title}
                className="w-full h-full object-cover block"
              />
              <button
                type="button"
                onClick={() => setSelectedGuide(null)}
                aria-label="Close guide"
                className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/95 text-[#212832] hover:bg-white flex items-center justify-center shadow-md cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <div className="flex flex-wrap items-center gap-1.5">
                  {selectedGuide.categories.map((category) => (
                    <span
                      key={category}
                      className="inline-flex items-center rounded-full bg-[#e7f8ee] border border-[#d5eee0] px-2.5 py-0.5 text-[11px] font-semibold text-[#309255]"
                    >
                      {category}
                    </span>
                  ))}
                </div>
                <span className="text-xs font-medium text-[#52565b] tabular-nums">
                  {selectedGuide.readTime}
                </span>
              </div>

              <h3
                id="blog-guide-modal-title"
                className="text-xl font-bold text-[#212832] leading-snug"
              >
                {selectedGuide.title}
              </h3>

              <p className="mt-2.5 text-sm text-[#52565b] leading-relaxed">
                {selectedGuide.excerpt}
              </p>

              <div className="mt-4 pt-4 border-t border-[#eef3ef]">
                <p className="text-xs font-bold uppercase tracking-wider text-[#309255] mb-2.5">
                  Key Highlights
                </p>
                <ul className="space-y-2 text-sm text-[#52565b]">
                  {selectedGuide.keyTakeaways.map((point) => (
                    <li key={point} className="flex items-start gap-2.5 leading-relaxed">
                      <span
                        aria-hidden="true"
                        className="mt-2 w-1.5 h-1.5 rounded-full bg-[#309255] shrink-0"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 pt-4 border-t border-[#eef3ef] flex flex-wrap items-center justify-between gap-3">
                <div className="text-xs text-[#52565b] tabular-nums">
                  By <span className="font-semibold text-[#212832]">{selectedGuide.authorName}</span>{' '}
                  &middot; {selectedGuide.publishedDate} &middot; {selectedGuide.views} views
                </div>

                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedGuide(null);
                      onOpenPostModal();
                    }}
                    className="px-4 py-2 rounded-lg bg-[#309255] hover:bg-[#267a46] text-white text-xs font-bold transition-colors cursor-pointer whitespace-nowrap"
                  >
                    Post Your Property
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedGuide(null)}
                    className="px-4 py-2 rounded-lg border border-[#d5eee0] text-[#212832] hover:bg-[#f3fcf7] text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
