import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { ResilientImage } from './ResilientImage';
import type { PropertyCategoryId } from '../data/propertyData';

export type ShowcaseCategoryTabId =
  | 'residential'
  | 'commercial'
  | 'agricultural'
  | 'plots';

interface SplitShowcaseTab {
  id: ShowcaseCategoryTabId;
  tabLabel: string;
  title: string;
  subtitle: string;
  image: string;
  imageAlt: string;
  propertyTypes: string[];
  detailsToInclude: string[];
  documentsToKeepReady: string[];
  modalCategory: PropertyCategoryId;
}

const SPLIT_SHOWCASE_TABS: SplitShowcaseTab[] = [
  {
    id: 'residential',
    tabLabel: 'Residential',
    title: 'Sell Residential Property in Chennai',
    subtitle:
      'List apartments, independent houses, and gated community homes in Chennai and connect directly with homebuyers.',
    image: '/src/assets/images/property_chennai_flat_1795686257853.jpg',
    imageAlt:
      'Modern residential apartment building and gated community residences in Chennai',
    propertyTypes: [
      'Flat / Apartment',
      'Independent House',
      'Villa',
      'Builder Floor',
      'Row House',
      'Penthouse',
      'Studio Apartment',
      'Gated Community Home',
    ],
    detailsToInclude: [
      'BHK configuration & floor',
      'Carpet or built-up area',
      'Facing, parking & building age',
      'Society & amenity details',
    ],
    documentsToKeepReady: ['Sale deed', 'Patta / UDS', 'Society NOC'],
    modalCategory: 'flats',
  },
  {
    id: 'commercial',
    tabLabel: 'Commercial',
    title: 'Sell Commercial Property in Chennai',
    subtitle:
      'Showcase shops, showrooms, office spaces, and commercial buildings in Chennai to business owners and investors.',
    image: '/src/assets/images/chennai_commercial_showroom_1796991989645.jpg',
    imageAlt:
      'Modern glass-front retail showroom and commercial office building in Chennai',
    propertyTypes: [
      'Shop',
      'Showroom',
      'Office Space',
      'Commercial Building',
      'Warehouse / Godown',
      'Industrial Shed',
      'Restaurant Space',
      'Co-working Space',
    ],
    detailsToInclude: [
      'Carpet / super built-up area',
      'Main-road frontage & floor',
      'Power load, backup & parking',
      'Vacant or tenanted status',
    ],
    documentsToKeepReady: [
      'Sale deed',
      'Commercial approval',
      'Property tax receipts',
    ],
    modalCategory: 'flats',
  },
  {
    id: 'agricultural',
    tabLabel: 'Agricultural',
    title: 'Sell Agricultural Land in Chennai',
    subtitle:
      'Reach genuine buyers looking for farmland, groves, and cultivable land parcels around Chennai and across Tamil Nadu.',
    image: '/src/assets/images/property_tn_farmland_1795686258816.jpg',
    imageAlt:
      'Lush green agricultural farmland and coconut groves near Chennai, Tamil Nadu',
    propertyTypes: [
      'Agricultural Land',
      'Farmland',
      'Coconut Grove (Thoppu)',
      'Mango / Fruit Orchard',
      'Plantation',
      'Wet Land (Nanjai)',
      'Dry Land (Punjai)',
    ],
    detailsToInclude: [
      'Total acreage or cents',
      'Access road width & connectivity',
      'Water source (borewell / canal)',
      'Soil type & fencing details',
    ],
    documentsToKeepReady: [
      'Patta, Chitta & Adangal',
      'Encumbrance (EC)',
      'Survey sketch',
    ],
    modalCategory: 'farmland',
  },
  {
    id: 'plots',
    tabLabel: 'Plots & Land',
    title: 'Sell Plots & Land in Chennai',
    subtitle:
      'List residential plots, gated layout plots, and vacant land in Chennai for buyers looking to build or invest.',
    image: '/src/assets/images/property_chennai_plot_1795686262268.jpg',
    imageAlt:
      'Demarcated CMDA and DTCP approved residential layout plots and land parcels in Chennai',
    propertyTypes: [
      'Residential Plot',
      'Gated Layout Plot',
      'Corner Plot',
      'Villa Plot',
      'Commercial Plot',
      'Industrial Land',
      'Vacant Land',
    ],
    detailsToInclude: [
      'Plot dimensions & sq.ft / ground',
      'Road width & corner status',
      'Facing & boundary markings',
      'Approval status (CMDA / DTCP / Panchayat)',
    ],
    documentsToKeepReady: [
      'Sale deed',
      'Encumbrance (EC)',
      'Patta & Chitta',
    ],
    modalCategory: 'plots',
  },
];

interface WhatYouCanSellSectionProps {
  activeTab: ShowcaseCategoryTabId;
  onChangeTab: (tab: ShowcaseCategoryTabId) => void;
  onPostListing: (category: PropertyCategoryId) => void;
}

const TAB_ORDER: ShowcaseCategoryTabId[] = [
  'residential',
  'commercial',
  'agricultural',
  'plots',
];

const AUTO_ADVANCE_MS = 3500;

export function WhatYouCanSellSection({
  activeTab,
  onChangeTab,
  onPostListing,
}: WhatYouCanSellSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [isInView, setIsInView] = useState(false);
  const [isCardHovered, setIsCardHovered] = useState(false);
  const [isManualOverride, setIsManualOverride] = useState(false);

  // Scroll-triggered visibility detection via IntersectionObserver
  useEffect(() => {
    const target = sectionRef.current;
    if (!target || typeof IntersectionObserver === 'undefined') {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) {
          setIsInView(entry.isIntersecting);
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(target);
    return () => observer.disconnect();
  }, []);

  // Automatic 3.5s tab progression while visible, unhovered, and not manually overridden
  useEffect(() => {
    if (!isInView || isCardHovered || isManualOverride) {
      return;
    }

    const timerId = window.setTimeout(() => {
      const currentIdx = TAB_ORDER.indexOf(activeTab);
      const nextIdx = (currentIdx + 1) % TAB_ORDER.length;
      onChangeTab(TAB_ORDER[nextIdx]);
    }, AUTO_ADVANCE_MS);

    return () => window.clearTimeout(timerId);
  }, [isInView, isCardHovered, isManualOverride, activeTab, onChangeTab]);

  const handleManualTabClick = (tabId: ShowcaseCategoryTabId) => {
    setIsManualOverride(true);
    onChangeTab(tabId);
  };

  return (
    <section
      ref={sectionRef}
      id="what-you-can-sell"
      aria-labelledby="what-you-can-sell-heading"
      className="bg-white border-b border-[#d5eee0] scroll-mt-20"
    >
      <div className="w-full max-w-[1140px] mx-auto px-4 sm:px-6 py-12">
        {/* 1. Centered Header */}
        <h2
          id="what-you-can-sell-heading"
          className="text-[28px] sm:text-[32px] font-extrabold text-[#212832] text-center tracking-tight leading-tight"
        >
          Property Types You Can Sell in Chennai
        </h2>

        {/* 2. Top 4-Tab Pill Bar */}
        <div className="mt-5 flex justify-center">
          <div
            role="tablist"
            aria-label="Property categories you can sell"
            className="inline-flex flex-wrap justify-center gap-1.5 p-1.5 bg-[#f3fcf7] border border-[#d5eee0] rounded-[14px]"
          >
            {SPLIT_SHOWCASE_TABS.map((category) => {
              const isActive = activeTab === category.id;
              return (
                <button
                  key={category.id}
                  id={`category-tab-${category.id}`}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  aria-controls={`category-panel-${category.id}`}
                  onClick={() => handleManualTabClick(category.id)}
                  className={`px-4 sm:px-5 py-2 rounded-[10px] text-sm transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#309255] ${
                    isActive
                      ? 'bg-[#309255] text-white font-bold shadow-xs'
                      : 'bg-transparent text-[#52565b] font-semibold hover:bg-[#e7f8ee] hover:text-[#212832]'
                  }`}
                >
                  {category.tabLabel}
                </button>
              );
            })}
          </div>
        </div>

        {/* 3. Wide Split Showcase Card (All 4 Tab Panels Mounted in DOM for Full SEO Indexability) */}
        <div
          onMouseEnter={() => setIsCardHovered(true)}
          onMouseLeave={() => setIsCardHovered(false)}
          className="mt-6 w-full max-w-[1140px] mx-auto bg-white border border-[#d5eee0] rounded-[24px] shadow-[0_12px_30px_rgba(48,146,85,0.06)] p-6 overflow-visible"
        >
          {SPLIT_SHOWCASE_TABS.map((category) => {
            const isActive = activeTab === category.id;
            return (
              <div
                key={category.id}
                id={`category-panel-${category.id}`}
                role="tabpanel"
                aria-labelledby={`category-tab-${category.id}`}
                className={
                  isActive
                    ? 'category-panel-enter grid grid-cols-1 gap-6 items-stretch min-[992px]:grid-cols-[440px_1fr] min-[992px]:gap-[36px] min-[992px]:min-h-[402px]'
                    : 'hidden'
                }
              >
                {/* Left Column: Full-Height Rounded Real Estate Photo */}
                <div className="w-full h-[240px] sm:h-[300px] min-[992px]:h-full min-[992px]:min-h-full rounded-[18px] overflow-hidden flex bg-[#f3fcf7]">
                  <ResilientImage
                    src={category.image}
                    alt={category.imageAlt}
                    fallbackTitle={category.title}
                    className="w-full h-full object-cover object-center block"
                  />
                </div>

                {/* Right Column: Property Sub-Types, Details, Documents & Pinned Bottom-Left CTA */}
                <div className="min-w-0 h-full py-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-[22px] min-[992px]:text-[24px] font-bold text-[#212832] tracking-tight leading-[1.25]">
                      {category.title}
                    </h3>

                    <p className="text-[14px] text-[#52565b] mt-1 leading-snug">
                      {category.subtitle}
                    </p>

                    {/* Block 1: Comprehensive Sub-Type Pill Badges */}
                    <div className="mt-3.5">
                      <h4 className="text-[13px] font-bold text-[#212832]">
                        Property types you can list
                      </h4>

                      <div className="mt-2 flex flex-wrap gap-[7px]">
                        {category.propertyTypes.map((typeLabel) => (
                          <span
                            key={typeLabel}
                            className="inline-flex items-center px-[11px] py-[5px] rounded-full bg-[#f3fcf7] border border-[#cfe8d8] text-[#1e5f37] text-[12.5px] font-semibold leading-none whitespace-nowrap"
                          >
                            {typeLabel}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Block 2: Details to Include (2x2 Green Checkmarks) */}
                    <div className="mt-3.5">
                      <h4 className="text-[13px] font-bold text-[#212832]">
                        Details to include
                      </h4>

                      <ul className="mt-2 grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {category.detailsToInclude.map((detail) => (
                          <li
                            key={detail}
                            className="flex items-start gap-2 text-[13px] text-[#52565b] leading-snug"
                          >
                            <span
                              aria-hidden="true"
                              className="mt-0.5 w-[18px] h-[18px] rounded-full bg-[#e7f8ee] text-[#309255] flex items-center justify-center shrink-0"
                            >
                              <Check className="w-3 h-3" strokeWidth={2.75} />
                            </span>
                            <span>{detail}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Block 3: Documents to Keep Ready */}
                    <div className="mt-3.5">
                      <h4 className="text-[13px] font-bold text-[#212832]">
                        Documents to keep ready
                      </h4>

                      <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-[13px] text-[#52565b] leading-relaxed">
                        {category.documentsToKeepReady.map((doc, idx) => (
                          <span key={doc} className="inline-flex items-center gap-2">
                            <span>{doc}</span>
                            {idx < category.documentsToKeepReady.length - 1 && (
                              <span aria-hidden="true" className="text-[#94a3b8]">
                                &bull;
                              </span>
                            )}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Primary Solid Emerald CTA Pinned at Bottom-Left */}
                  <a
                    href="/post-property"
                    onClick={(e) => {
                      e.preventDefault();
                      onPostListing(category.modalCategory);
                    }}
                    className="self-start mt-4 inline-flex items-center justify-center gap-2 px-6 py-3 rounded-[10px] bg-[#309255] hover:bg-[#267a46] active:scale-[0.99] text-white text-sm font-bold transition-all duration-150 cursor-pointer whitespace-nowrap shadow-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#309255]"
                  >
                    Post Your Property
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
