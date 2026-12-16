import { useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  Check,
  Minus,
  Plus,
} from 'lucide-react';
import ctaFamilyCutout from './assets/images/cta_tamil_family_cutout_final.png';
import { AdvantagesSection } from './components/AdvantagesSection';
import { BlogGuidesSection } from './components/BlogGuidesSection';
import { BuyerActivityStrip } from './components/BuyerActivityStrip';
import { CostsAndApproachSection } from './components/CostsAndApproachSection';
import { DocumentsShowcaseSection } from './components/DocumentsShowcaseSection';
import { BreadcrumbBar, Header } from './components/Header';
import { HowItWorksSection } from './components/HowItWorksSection';
import {
  AreaConverterModal,
  LocalityDetailModal,
  PostPropertyModal,
  StampDutyCalculatorModal,
} from './components/InteractiveModals';
import { ResilientImage } from './components/ResilientImage';
import { SellerPlansSection } from './components/SellerPlansSection';
import { TestimonialsCarousel } from './components/TestimonialsCarousel';
import {
  WhatYouCanSellSection,
  type ShowcaseCategoryTabId,
} from './components/WhatYouCanSellSection';
import {
  CHENNAI_LOCALITIES,
  COMMON_MISTAKES,
  FAQ_ITEMS,
  IMAGES,
  OWNER_TESTIMONIALS,
  PRICING_TIPS,
  SELLING_TIMELINE_STEPS,
  type LocalityInfo,
  type PropertyCategoryId,
} from './data/propertyData';

function AccentWord({
  children,
  textClassName = 'text-[#309255]',
  underlineClassName = 'text-[#309255]',
}: {
  children: string;
  textClassName?: string;
  underlineClassName?: string;
}) {
  return (
    <span className={`relative inline-block ${textClassName}`}>
      {children}
      <svg
        aria-hidden="true"
        viewBox="0 0 120 10"
        fill="none"
        className={`absolute -bottom-1.5 left-0 w-full h-2.5 ${underlineClassName}`}
      >
        <path
          d="M2 7.5C32 2 88 1.5 118 7"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      </svg>
    </span>
  );
}

export default function App() {
  const [activeCategoryTab, setActiveCategoryTab] =
    useState<ShowcaseCategoryTabId>('residential');
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  // Interactive Modal States
  const [postModalOpen, setPostModalOpen] = useState(false);
  const [postDefaultCategory, setPostDefaultCategory] = useState<PropertyCategoryId>('flats');
  const [postDefaultLocality, setPostDefaultLocality] = useState<string | undefined>(undefined);
  const [stampDutyOpen, setStampDutyOpen] = useState(false);
  const [areaConverterOpen, setAreaConverterOpen] = useState(false);
  const [selectedLocality, setSelectedLocality] = useState<LocalityInfo | null>(null);

  const openPostModal = (category: PropertyCategoryId = 'flats', locality?: string) => {
    setPostDefaultCategory(category);
    setPostDefaultLocality(locality);
    setPostModalOpen(true);
  };

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div id="top" className="min-h-screen bg-white text-[#212832]">
      <Header onOpenPostModal={() => openPostModal()} />
      <BreadcrumbBar />

      <main>
        {/* ================================================================= */}
        {/* 1. HERO SECTION (SOFT SAGE-MINT SURFACE WITH LEFT FADE)           */}
        {/* ================================================================= */}
        <section className="relative bg-[#e7f8ee] text-[#212832] overflow-hidden border-b border-[#d5eee0]">
          {/* Subtle Decorative Corner Dot Accents */}
          <div
            aria-hidden="true"
            className="hidden lg:flex items-center gap-2 absolute top-7 left-7 z-10 pointer-events-none select-none"
          >
            <span className="w-2.5 h-2.5 rounded-full bg-[#ffa200]/75" />
            <span className="w-2 h-2 rounded-full bg-[#309255]/50" />
            <span className="w-1.5 h-1.5 rounded-full bg-[#309255]/30" />
          </div>

          <div className="relative w-full lg:min-h-[466px] flex flex-col lg:flex-row lg:items-center">
            {/* Desktop Full-Bleed Right-Shifted Photography + Left Sage-Mint Fade */}
            <div className="hidden lg:block absolute inset-0 pointer-events-none select-none">
              <div className="absolute inset-0 bg-[#e7f8ee]" />

              {/* Photo shifted right so family sits cleanly on the right side */}
              <div className="absolute inset-y-0 left-[45%] xl:left-[46%] right-0 overflow-hidden">
                <ResilientImage
                  src={IMAGES.heroFamily}
                  alt="Happy middle-class Tamil family smiling outside their modern independent house in Chennai"
                  fallbackTitle="Chennai Homeowner Family"
                  loading="eager"
                  className="w-full h-full object-cover object-[46%_50%]"
                />
              </div>

              {/* Seamless multi-stop left sage-mint fade */}
              <div aria-hidden="true" className="absolute inset-0 hero-emerald-fade" />
            </div>

            {/* Main Hero Content Container */}
            <div className="relative z-10 w-full max-w-[1140px] mx-auto px-4 sm:px-6 pt-10 pb-8 sm:pt-12 sm:pb-10 lg:py-10">
              <div className="max-w-lg xl:max-w-[540px] space-y-3.5 sm:space-y-4">
                <h1 className="text-3xl sm:text-4xl lg:text-[40px] xl:text-[46px] font-extrabold tracking-tight leading-[1.15] text-[#212832]">
                  Sell Your Property in <AccentWord>Chennai</AccentWord>
                </h1>

                <p className="text-base sm:text-lg xl:text-xl font-medium text-[#212832]/90 leading-snug max-w-md xl:max-w-lg">
                  List your flat, house, or plot with zero brokerage and reach verified buyers searching in Chennai.
                </p>

                <p className="text-[12px] text-[#52565b] leading-relaxed max-w-md xl:max-w-lg">
                  Whether you own an apartment, independent house, or residential plot in Tambaram,
                  Velachery, Porur, Pallavaram, or Anna Nagar, post your property directly on
                  MaadiVeedu and connect with genuine buyers without broker commission.
                </p>

                <div className="flex flex-wrap items-center gap-4 pt-1.5">
                  <button
                    type="button"
                    onClick={() => openPostModal()}
                    className="cta-flame-btn inline-flex items-center justify-center gap-2 px-6 py-3 text-sm sm:text-[15px] font-bold text-white active:scale-[0.99] cursor-pointer whitespace-nowrap motion-reduce:transform-none"
                  >
                    Post Your Property
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    onClick={() => scrollToSection('how-it-works')}
                    className="inline-flex items-center justify-center px-4 py-2.5 text-sm sm:text-[15px] font-semibold text-[#309255] bg-white/85 hover:bg-white border border-[#cde8d8] rounded-full transition-colors cursor-pointer whitespace-nowrap"
                  >
                    See How It Works
                  </button>
                </div>
              </div>
            </div>

            {/* Mobile & Tablet Seamless Full-Fit Photo with Top Sage-Mint Fade */}
            <div className="lg:hidden relative w-full aspect-[4/3] sm:aspect-[16/10] bg-[#e7f8ee]">
              <ResilientImage
                src={IMAGES.heroFamily}
                alt="Happy middle-class Tamil family smiling outside their modern independent house in Chennai"
                fallbackTitle="Chennai Homeowner Family"
                loading="eager"
                className="w-full h-full object-cover object-[50%_20%]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[#e7f8ee] via-[#e7f8ee]/65 to-transparent"
              />
            </div>
          </div>
        </section>

        {/* ================================================================= */}
        {/* 1.5 CHENNAI BUYER ACTIVITY & PLATFORM HIGHLIGHTS STRIP            */}
        {/* ================================================================= */}
        <BuyerActivityStrip
          onSelectLocality={(localityName) => openPostModal('flats', localityName)}
        />

        {/* ================================================================= */}
        {/* 2. "WHAT YOU CAN SELL" (2-LEVEL CATEGORY SHOWCASE)                */}
        {/* ================================================================= */}
        <WhatYouCanSellSection
          activeTab={activeCategoryTab}
          onChangeTab={setActiveCategoryTab}
          onPostListing={(category) => openPostModal(category)}
        />

        {/* ================================================================= */}
        {/* 3. "HOW POSTING ON MAADIVEEDU WORKS" (OPEN 4-STEP EDITORIAL)      */}
        {/* ================================================================= */}
        <HowItWorksSection />

        {/* ================================================================= */}
        {/* 4. "ADVANTAGES OF POSTING YOUR PROPERTY ON MAADIVEEDU"            */}
        {/* ================================================================= */}
        <AdvantagesSection />

        {/* ================================================================= */}
        {/* 4.5 MID-PAGE CTA BANNER (3D POP-OUT FAMILY CUTOUT + REAL TEXT)    */}
        {/* ================================================================= */}
        <section className="py-10 sm:py-12 bg-white border-b border-[#d5eee0]">
          <div className="w-full max-w-[1140px] mx-auto px-4 md:px-6 box-border">
            <div className="cta-popout-banner">
              <div aria-hidden="true" className="cta-popout-bg" />

              <div className="relative z-[4] w-full md:max-w-[440px] lg:max-w-[520px] px-[22px] pt-[28px] pb-[16px] md:px-10 md:py-10 lg:px-12 lg:py-[44px]">
                <h2 className="text-[26px] md:text-[32px] lg:text-[34px] font-extrabold leading-[47.8px] tracking-tight text-white">
                  Ready to sell your property in{' '}
                  <AccentWord textClassName="text-[#f9ff09]" underlineClassName="text-[#f7e728]">
                    Chennai
                  </AccentWord>
                  ?
                </h2>
                <p className="text-[15px] leading-[1.55] text-[#e2eee7] mt-[14px] mb-[24px]">
                  Add your property details, upload clear photos, and connect with serious buyers
                  searching across Chennai localities.
                </p>
                <a
                  href="/post-property"
                  onClick={(e) => {
                    e.preventDefault();
                    openPostModal();
                  }}
                  className="cta-banner-action-btn cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  Post Your Property
                  <ArrowRight className="cta-banner-action-arrow w-4 h-4" aria-hidden="true" />
                </a>
              </div>

              <div className="cta-popout-family-stage">
                <img
                  src={ctaFamilyCutout}
                  alt="Happy Tamil family showing MaadiVeedu property listing on smartphone"
                  className="cta-popout-family relative z-[3] block self-end h-[250px] w-auto max-w-[92%] mr-3 object-contain object-bottom pointer-events-none select-none md:absolute md:right-[24px] md:bottom-[-6px] md:h-[346px] lg:right-[68px] lg:h-[362px] md:max-w-none md:mr-0"
                />
              </div>
            </div>
          </div>
        </section>

        {/* ================================================================= */}
        {/* 4.75 "CHOOSE YOUR SELLER PLAN" (3-TIER CARDS - COLORS UNCHANGED)  */}
        {/* ================================================================= */}
        <SellerPlansSection />

        {/* ================================================================= */}
        {/* 4.9 "DOCUMENTS GENERALLY REQUIRED TO SELL" (INTERACTIVE SHOWCASE) */}
        {/* ================================================================= */}
        <DocumentsShowcaseSection />

        {/* ================================================================= */}
        {/* 5. "HOW TO SELL" STEPPER TIMELINE + "DECIDE YOUR ASKING PRICE"    */}
        {/* ================================================================= */}
        <section id="how-to-sell" className="py-9 sm:py-12 bg-[#f6fcf8] scroll-mt-20">
          <div className="w-full max-w-[1140px] mx-auto px-6">
            <div className="grid grid-cols-1 min-[992px]:grid-cols-2 gap-[28px] items-stretch">
              {/* Left: Vertical Stepper Timeline */}
              <div className="bg-white rounded-2xl border border-[#d5eee0] p-6 sm:p-8 lg:p-9 shadow-[0_8px_24px_rgba(48,146,85,0.06)] flex flex-col justify-between">
                <div>
                  <h2 className="text-xl sm:text-2xl font-bold text-[#212832] tracking-tight mb-7">
                    How to Sell Your Property in Chennai
                  </h2>

                  <ol className="relative space-y-6">
                    {SELLING_TIMELINE_STEPS.map((item, idx) => {
                      const isLast = idx === SELLING_TIMELINE_STEPS.length - 1;
                      return (
                        <li key={item.step} className="relative flex gap-4">
                          {/* Vertical connecting line */}
                          {!isLast && (
                            <span
                              aria-hidden="true"
                              className="absolute left-[15px] top-9 bottom-[-20px] w-px bg-[#cde8d8]"
                            />
                          )}

                          {/* Step Node */}
                          <span className="relative z-10 w-8 h-8 rounded-full bg-[#e7f8ee] border border-[#c3e6d1] text-[#309255] text-xs font-bold flex items-center justify-center shrink-0 tabular-nums mt-0.5">
                            {item.step}
                          </span>

                          {/* Step Copy */}
                          <div className="pb-1">
                            <h3 className="text-[15.5px] font-bold text-[#212832] leading-snug">
                              {item.title}
                            </h3>
                            <p className="text-sm text-[#52565b] mt-1 leading-relaxed">
                              {item.description}
                            </p>
                          </div>
                        </li>
                      );
                    })}
                  </ol>
                </div>
              </div>

              {/* Right: Property Valuation Card with Homeowner Tablet Photo */}
              <div
                id="asking-price"
                className="bg-white rounded-2xl border border-[#d5eee0] overflow-hidden shadow-[0_8px_24px_rgba(48,146,85,0.06)] flex flex-col scroll-mt-24"
              >
                <div className="aspect-[16/10] w-full bg-[#f3fcf7] overflow-hidden">
                  <ResilientImage
                    src={IMAGES.homeownerTablet}
                    alt="Tamil homeowner reviewing property valuation documents on a tablet at home in Chennai"
                    fallbackTitle="Property Valuation Review"
                    className="w-full h-full object-cover object-top"
                  />
                </div>

                <div className="p-6 sm:p-8 flex-1 flex flex-col">
                  <h2 className="text-xl sm:text-2xl font-bold text-[#212832] tracking-tight">
                    How to Decide Your Asking Price
                  </h2>

                  <ul className="mt-5 space-y-3.5">
                    {PRICING_TIPS.map((tip) => (
                      <li
                        key={tip}
                        className="flex items-start gap-3 text-sm text-[#52565b] leading-relaxed"
                      >
                        <span className="mt-0.5 w-5 h-5 rounded-full bg-[#e7f8ee] text-[#309255] flex items-center justify-center shrink-0">
                          <Check className="w-3.5 h-3.5" strokeWidth={2.5} />
                        </span>
                        <span>{tip}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================================================================= */}
        {/* 8. "COSTS & TAXES" + "SELLING DIRECTLY OR USING AN AGENT"         */}
        {/* ================================================================= */}
        <CostsAndApproachSection
          onOpenStampDuty={() => setStampDutyOpen(true)}
        />

        {/* ================================================================= */}
        {/* 9. "SELLING IN CHENNAI LOCALITIES" (6 PASTEL CUTOUT CARDS)        */}
        {/* ================================================================= */}
        <section
          id="localities"
          className="bg-white border-y border-[#d5eee0] scroll-mt-20"
        >
          <div className="w-full max-w-[1140px] mx-auto px-6 py-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#212832] text-center tracking-tight mb-7 sm:mb-8">
              Selling in <AccentWord>Chennai</AccentWord> Localities
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-[22px]">
              {CHENNAI_LOCALITIES.map((locality) => {
                const isMint = locality.cardTheme === 'mint';
                const isAerialLand = locality.id === 'tambaram';
                return (
                  <article
                    key={locality.id}
                    className={`group rounded-[20px] border overflow-hidden pt-6 px-6 pb-0 flex flex-col justify-between min-h-[390px] transition-all duration-[260ms] ease-out hover:-translate-y-1 hover:shadow-[0_14px_30px_rgba(33,40,50,0.08)] motion-reduce:transform-none ${
                      isMint
                        ? 'bg-[#e7f8ee] border-[#cfe8d8]'
                        : 'bg-[#f8f2e7] border-[#eadcc5]'
                    }`}
                  >
                    <div className="flex flex-col items-start text-left">
                      <h3 className="text-[20px] font-extrabold text-[#212832] leading-tight tracking-tight">
                        {locality.name}
                      </h3>
                      <p
                        className={`text-[13.5px] font-bold mt-1 leading-snug ${
                          isMint ? 'text-[#309255]' : 'text-[#c26400]'
                        }`}
                      >
                        {locality.propertyStats}
                      </p>
                      <p className="text-[13px] text-[#52565b] leading-[1.45] mt-[6px]">
                        {locality.commonPropertyTypes}
                      </p>

                      <button
                        type="button"
                        onClick={() => setSelectedLocality(locality)}
                        className="mt-[14px] self-start inline-flex items-center gap-1.5 bg-white text-[#212832] border border-black/[0.06] text-[13px] font-bold px-4 py-2 rounded-[10px] shadow-[0_2px_6px_rgba(0,0,0,0.04)] hover:bg-[#309255] hover:text-white hover:border-[#309255] active:scale-[0.98] transition-all duration-200 cursor-pointer whitespace-nowrap"
                      >
                        Explore {locality.name}
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </div>

                    <div className="w-[calc(100%+48px)] -mx-6 mt-4 h-[175px] flex items-end justify-center overflow-hidden">
                      <img
                        src={locality.cutoutImage}
                        alt={locality.imageAlt}
                        loading="lazy"
                        className={
                          isAerialLand
                            ? 'w-full h-full object-cover object-bottom block select-none transition-transform duration-300 ease-out group-hover:scale-[1.03] motion-reduce:transform-none'
                            : locality.id === 'velachery'
                              ? 'max-h-[175px] w-[350.65px] object-contain object-bottom block select-none transition-transform duration-300 ease-out group-hover:scale-[1.03] motion-reduce:transform-none'
                              : locality.id === 'pallavaram'
                                ? 'w-[350.525px] h-[181.988px] object-contain object-bottom block select-none transition-transform duration-300 ease-out group-hover:scale-[1.03] motion-reduce:transform-none'
                                : 'max-h-[175px] w-auto max-w-full object-contain object-bottom block select-none transition-transform duration-300 ease-out group-hover:scale-[1.03] motion-reduce:transform-none'
                        }
                      />
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* ================================================================= */}
        {/* 9.5 "WHAT CHENNAI PROPERTY OWNERS SAY" (CENTER-FOCUSED CAROUSEL)  */}
        {/* ================================================================= */}
        <TestimonialsCarousel items={OWNER_TESTIMONIALS} />

        {/* ================================================================= */}
        {/* 11. "COMMON MISTAKES TO AVOID"                                    */}
        {/* ================================================================= */}
        <section className="py-9 sm:py-12 bg-white">
          <div className="w-full max-w-[1140px] mx-auto px-6">
            <div className="bg-white border border-[#d5eee0] shadow-[0_8px_24px_rgba(48,146,85,0.06)] rounded-2xl p-6 sm:p-8 lg:p-10">
              <div className="text-center mb-7">
                <h2 className="text-xl sm:text-2xl font-bold text-[#212832] tracking-tight">
                  Common Mistakes to Avoid When Selling Property in Chennai
                </h2>
                <p className="mt-2 max-w-[640px] mx-auto text-sm text-[#52565b] leading-relaxed">
                  Avoid these common pitfalls to prevent price delays, legal hurdles, and buyer drop-offs.
                </p>
              </div>

              <ul className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                {COMMON_MISTAKES.map((mistake) => (
                  <li
                    key={mistake}
                    className="flex items-center gap-3 rounded-xl bg-[#f3fcf7] border border-[#d5eee0] px-4 py-3.5 text-sm text-[#52565b]"
                  >
                    <AlertCircle
                      className="w-5 h-5 text-[#ffa200] shrink-0"
                      strokeWidth={2}
                      aria-hidden="true"
                    />
                    <span className="font-medium leading-snug text-[#212832]">{mistake}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* ================================================================= */}
        {/* 10.5 "USEFUL GUIDES & INSIGHTS FOR PROPERTY OWNERS"               */}
        {/* ================================================================= */}
        <BlogGuidesSection onOpenPostModal={() => openPostModal()} />

        {/* ================================================================= */}
        {/* 11. "FREQUENTLY ASKED QUESTIONS"                                  */}
        {/* ================================================================= */}
        <section
          id="faq"
          className="py-9 sm:py-12 bg-[#f6fcf8] border-y border-[#d5eee0] scroll-mt-20"
        >
          <div className="w-full max-w-[1140px] mx-auto px-6">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#212832] text-center tracking-tight mb-7 sm:mb-8">
              Frequently Asked Questions About Selling Property in Chennai
            </h2>

            <div className="space-y-3">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openFaqIndex === idx;
                return (
                  <div
                    key={item.question}
                    className="bg-white rounded-xl border border-[#d5eee0] shadow-[0_8px_24px_rgba(48,146,85,0.06)] overflow-hidden transition-colors"
                  >
                    <h3 className="m-0">
                      <button
                        type="button"
                        onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                        aria-expanded={isOpen}
                        className="w-full px-5 sm:px-6 py-4 text-left flex items-center justify-between gap-4 hover:bg-[#f3fcf7] transition-colors cursor-pointer"
                      >
                        <span className="text-sm sm:text-[15.5px] font-semibold text-[#212832]">
                          {item.question}
                        </span>
                        <span className="w-7 h-7 rounded-full bg-[#e7f8ee] text-[#309255] flex items-center justify-center shrink-0">
                          {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                        </span>
                      </button>
                    </h3>

                    <div
                      hidden={!isOpen}
                      className="px-5 sm:px-6 pb-5 pt-2 border-t border-[#e7f8ee]"
                    >
                      <p className="text-sm text-[#52565b] leading-relaxed">
                        {item.answer}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      {/* Interactive Modals */}
      <PostPropertyModal
        isOpen={postModalOpen}
        onClose={() => setPostModalOpen(false)}
        defaultCategory={postDefaultCategory}
        defaultLocality={postDefaultLocality}
      />

      <StampDutyCalculatorModal
        isOpen={stampDutyOpen}
        onClose={() => setStampDutyOpen(false)}
      />

      <AreaConverterModal
        isOpen={areaConverterOpen}
        onClose={() => setAreaConverterOpen(false)}
      />

      <LocalityDetailModal
        locality={selectedLocality}
        onClose={() => setSelectedLocality(null)}
        onPostInLocality={(localityName) => openPostModal('flats', localityName)}
      />
    </div>
  );
}
