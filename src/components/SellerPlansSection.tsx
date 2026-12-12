import { ArrowRight, Check, X } from 'lucide-react';

interface PlanFeature {
  label: string;
  included: boolean;
}

interface SellerPlanTier {
  id: 'free' | 'starter' | 'pro';
  name: string;
  taglineLines: [string, string];
  features: PlanFeature[];
  ctaLabel: string;
  ctaHref: string;
  showCtaArrow: boolean;
  isPopular?: boolean;
  headerClass: string;
  headerTitleClass: string;
  outerBorderClass: string;
  bodyBorderClass: string;
  cardVariantClass: string;
  ctaClass: string;
}

const SELLER_PLAN_TIERS: SellerPlanTier[] = [
  {
    id: 'free',
    name: 'FREE',
    taglineLines: ['List your property.', 'Get started.'],
    features: [
      { label: 'Unlimited Property Listings', included: true },
      { label: '2 Buyer Leads / month', included: true },
      { label: 'Ask Maadiveedu AI Chat (10 / day)', included: true },
      { label: 'Property Boost', included: false },
      { label: 'Verified Seller badge', included: false },
      { label: 'Property Reels', included: false },
      { label: 'Instant Buyer Notifications', included: false },
      { label: 'Social Media Posts', included: false },
      { label: 'Homepage spotlight', included: false },
      { label: 'Relationship manager', included: false },
    ],
    ctaLabel: 'Post Free Listing',
    ctaHref: '/post-property',
    showCtaArrow: false,
    headerClass: 'plan-header-free',
    headerTitleClass: 'text-slate-950',
    outerBorderClass:
      'border border-[#d9dfe4] shadow-[0_10px_28px_-14px_rgba(15,23,42,0.12)]',
    bodyBorderClass: 'border-t border-[#d9dfe4]',
    cardVariantClass: 'plan-card-free',
    ctaClass:
      'bg-white border-[1.5px] border-[#0b5d36] text-[#0b5d36] hover:bg-[#e8f5ec]',
  },
  {
    id: 'starter',
    name: 'STARTER',
    taglineLines: ['More leads. More visibility.', 'More chances.'],
    features: [
      { label: 'Unlimited Property Listings', included: true },
      { label: '10 Buyer Leads / month', included: true },
      { label: 'Ask Maadiveedu AI Chat (25 / day)', included: true },
      { label: '1 Property Boost', included: true },
      { label: 'Verified Seller Badge', included: true },
      { label: '2 property reels / month', included: true },
      { label: 'Instant Buyer Notifications', included: true },
      { label: 'Social Media Posts', included: false },
      { label: 'Homepage spotlight', included: false },
      { label: 'Relationship manager', included: false },
    ],
    ctaLabel: 'View Starter Plan',
    ctaHref: '/plans',
    showCtaArrow: true,
    isPopular: true,
    headerClass: 'plan-header-starter',
    headerTitleClass: 'text-white',
    outerBorderClass:
      'border-[1.5px] border-[#ff9a7a] shadow-[0_16px_38px_-14px_rgba(255,77,0,0.20)]',
    bodyBorderClass: 'border-t border-[#ffc2ae]',
    cardVariantClass: 'plan-card-starter',
    ctaClass:
      'bg-gradient-to-r from-[#ff5a00] to-[#ff2a00] hover:from-[#e64d00] hover:to-[#dc1f00] text-white shadow-xs',
  },
  {
    id: 'pro',
    name: 'PRO',
    taglineLines: ['Maximum exposure.', 'Serious buyers. Priority visibility.'],
    features: [
      { label: 'Unlimited Property Listings', included: true },
      { label: '25 Buyer Leads / month', included: true },
      { label: 'Ask Maadiveedu AI Chat (50 / day)', included: true },
      { label: '3 Property Boosts', included: true },
      { label: 'Verified Seller Badge', included: true },
      { label: '10 property Reels / month', included: true },
      { label: 'Instant Buyer Notifications', included: true },
      { label: 'Social Media Posts', included: true },
      { label: 'Homepage spotlight (7 days)', included: true },
      { label: 'Relationship manager', included: true },
    ],
    ctaLabel: 'View Pro Plan',
    ctaHref: '/plans',
    showCtaArrow: true,
    headerClass: 'plan-header-pro',
    headerTitleClass: 'text-white',
    outerBorderClass:
      'border border-[#b5e4a0] shadow-[0_10px_28px_-14px_rgba(33,157,12,0.14)]',
    bodyBorderClass: 'border-t border-[#ccecb9]',
    cardVariantClass: 'plan-card-pro',
    ctaClass: 'bg-[#2b9e12] hover:bg-[#22820d] text-white shadow-xs',
  },
];

function StarterCrownSvg() {
  return (
    <svg
      viewBox="0 0 48 32"
      fill="none"
      aria-hidden="true"
      className="plan-card-crown w-9 h-6 -mb-1.5 -ml-2 -rotate-12 drop-shadow-[0_1px_2px_rgba(0,0,0,0.18)]"
    >
      <path
        d="M7 25L4 10L16 18L24 5L32 18L44 10L41 25H7Z"
        stroke="#FFE033"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="4" cy="8.5" r="2" fill="#FFE033" />
      <circle cx="24" cy="3.5" r="2.2" fill="#FFE033" />
      <circle cx="44" cy="8.5" r="2" fill="#FFE033" />
      <path d="M9 29H39" stroke="#FFE033" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  );
}

export function SellerPlansSection() {
  return (
    <section
      id="seller-plans"
      aria-labelledby="seller-plans-heading"
      className="plan-section-bg py-9 sm:py-12 border-b border-slate-200/70 scroll-mt-20"
    >
      <div className="w-full max-w-[1140px] mx-auto px-4 sm:px-6">
        {/* Centered Header */}
        <div className="max-w-2xl mx-auto text-center mb-8">
          <h2
            id="seller-plans-heading"
            className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight"
          >
            Choose Your Seller Plan
          </h2>
          <p className="text-sm sm:text-base text-slate-600 mt-3 leading-relaxed">
            Start with a free listing or explore Starter and Pro plans for stronger visibility
            across Chennai searches.
          </p>
        </div>

        {/* 3-Column Reference Card Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-7 lg:gap-6 items-stretch pt-2">
          {SELLER_PLAN_TIERS.map((tier) => (
            <article
              key={tier.id}
              className={`plan-card ${tier.cardVariantClass} relative rounded-[20px] bg-white overflow-hidden flex flex-col ${tier.outerBorderClass}`}
            >
              {/* Colored Gradient Top Banner */}
              <div
                className={`plan-card-header ${tier.headerClass} relative px-6 ${
                  tier.isPopular ? 'pt-8 pb-11' : 'pt-7 pb-10'
                } flex items-center justify-center`}
              >
                {/* Diagonal Lime-Green "Most Popular" Corner Ribbon on Starter */}
                {tier.isPopular && (
                  <span className="plan-popular-ribbon absolute top-[18px] -right-[34px] z-20 w-[140px] py-1 text-center text-[11px] font-bold tracking-tight text-slate-950 rotate-45 select-none">
                    Most Popular
                  </span>
                )}

                <div className="relative z-10 inline-flex flex-col items-start">
                  {tier.isPopular && <StarterCrownSvg />}
                  <h3
                    className={`${
                      tier.isPopular ? 'text-[30px]' : 'text-[26px]'
                    } font-black tracking-tight uppercase leading-none ${tier.headerTitleClass}`}
                  >
                    {tier.name}
                  </h3>
                </div>
              </div>

              {/* Overlapping Rounded White Body Panel */}
              <div
                className={`relative z-10 -mt-5 rounded-t-[20px] bg-white ${tier.bodyBorderClass} flex-1 flex flex-col justify-between`}
              >
                <div>
                  {/* 2-Line Tagline Section (No Prices Displayed) */}
                  <div className="px-6 sm:px-7 py-5 border-b border-slate-200/80">
                    <p className="text-sm font-medium text-slate-500 leading-relaxed">
                      {tier.taglineLines[0]}
                      <br />
                      {tier.taglineLines[1]}
                    </p>
                  </div>

                  {/* Exact 10-Point Feature List */}
                  <ul className="px-6 sm:px-7 py-6 space-y-3">
                    {tier.features.map((feature) => (
                      <li
                        key={feature.label}
                        className="flex items-start gap-3 text-[13.5px] sm:text-sm leading-snug"
                      >
                        {feature.included ? (
                          <Check
                            className="w-4 h-4 text-[#239b18] shrink-0 mt-0.5"
                            strokeWidth={2.75}
                            aria-hidden="true"
                          />
                        ) : (
                          <X
                            className="w-4 h-4 text-[#dc2626] shrink-0 mt-0.5"
                            strokeWidth={2.5}
                            aria-hidden="true"
                          />
                        )}
                        <span
                          className={
                            feature.included
                              ? 'text-slate-800 font-medium'
                              : 'text-slate-600'
                          }
                        >
                          {feature.label}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Bottom CTA Button */}
                <div className="px-6 sm:px-7 pb-6 pt-2">
                  <a
                    href={tier.ctaHref}
                    className={`plan-cta-btn w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm font-bold active:scale-[0.99] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0b5d36] ${tier.ctaClass}`}
                  >
                    {tier.ctaLabel}
                    {tier.showCtaArrow && (
                      <ArrowRight
                        className="plan-cta-arrow w-4 h-4"
                        aria-hidden="true"
                      />
                    )}
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
