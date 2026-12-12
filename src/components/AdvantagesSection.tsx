import {
  Bell,
  Check,
  Gift,
  MessageSquare,
  MessageSquareText,
  Phone,
  Plus,
  Smartphone,
  UserCheck,
} from 'lucide-react';
import { MAADIVEEDU_ADVANTAGES } from '../data/propertyData';

function AccountOnboardingMockup() {
  return (
    <div className="w-full max-w-[266px] mx-auto bg-white rounded-t-[20px] border-[2px] border-b-0 border-[#cfe9da] shadow-[0_8px_24px_rgba(33,40,50,0.08)] px-3.5 pt-2.5 pb-4 text-left -mb-2">
      {/* Subtle Mobile Handle Pill */}
      <div aria-hidden="true" className="w-9 h-1 rounded-full bg-[#d5eee0] mx-auto mb-2.5" />

      <div className="flex items-center gap-1.5 text-[9.5px] font-semibold text-[#52565b] mb-1.5">
        <Smartphone className="w-3 h-3 text-[#309255]" strokeWidth={2.2} aria-hidden="true" />
        <span>Mobile Number</span>
      </div>

      {/* Mobile Number Input + Verified Checkmark */}
      <div className="flex items-center justify-between gap-2 bg-[#f6fcf8] border border-[#cde8d8] rounded-lg px-2.5 py-1.5">
        <span className="text-[11px] font-bold text-[#212832] tracking-wide tabular-nums">
          +91 98XXX XXXXX
        </span>
        <span
          aria-hidden="true"
          className="w-4.5 h-4.5 rounded-full bg-[#309255] text-white flex items-center justify-center shrink-0"
        >
          <Check className="w-2.5 h-2.5" strokeWidth={3} />
        </span>
      </div>

      {/* Green Create Account Button */}
      <div className="mt-2.5 w-full py-1.5 rounded-lg bg-[#309255] text-white text-[10.5px] font-bold text-center shadow-2xs">
        Create Account
      </div>
    </div>
  );
}

function MultiplePropertiesMockup() {
  return (
    <div className="w-full max-w-[274px] mx-auto bg-white rounded-t-2xl border border-b-0 border-slate-200 shadow-[0_8px_24px_rgba(33,40,50,0.08)] px-3.5 pt-3 pb-4 text-left -mb-2">
      {/* Header Row */}
      <div className="flex items-center justify-between gap-2 mb-2.5">
        <span className="text-[10.5px] font-bold text-[#212832]">My Properties</span>
        <span className="inline-flex items-center gap-0.5 px-2 py-1 rounded-lg bg-[#309255] text-white text-[9.5px] font-bold shrink-0">
          <Plus className="w-2.5 h-2.5" strokeWidth={3} aria-hidden="true" />
          Add Property
        </span>
      </div>

      {/* Stacked Active Property Rows */}
      <div className="space-y-1.5">
        <div className="rounded-lg bg-[#f6fcf8] border border-[#d5eee0] px-2.5 py-1.5 flex items-center justify-between gap-2">
          <span className="text-[10px] font-bold text-[#212832] truncate">
            2BHK Flat &bull; Velachery
          </span>
          <span className="px-1.5 py-0.5 rounded bg-[#e7f8ee] text-[#309255] text-[8.5px] font-bold shrink-0">
            Active
          </span>
        </div>

        <div className="rounded-lg bg-[#f6fcf8] border border-[#d5eee0] px-2.5 py-1.5 flex items-center justify-between gap-2">
          <span className="text-[10px] font-bold text-[#212832] truncate">
            Residential Plot &bull; OMR
          </span>
          <span className="px-1.5 py-0.5 rounded bg-[#e7f8ee] text-[#309255] text-[8.5px] font-bold shrink-0">
            Active
          </span>
        </div>
      </div>
    </div>
  );
}

function BuyerEnquiryMockup() {
  return (
    <div className="w-full max-w-[274px] mx-auto bg-white rounded-t-2xl border border-b-0 border-[#cfe9da] shadow-[0_8px_24px_rgba(33,40,50,0.08)] px-3.5 pt-3.5 pb-4 text-left -mb-2">
      {/* Interested Buyer Profile Badge Row */}
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <span
            aria-hidden="true"
            className="w-8 h-8 rounded-full bg-[#e7f8ee] border border-[#cde8d8] text-[#309255] flex items-center justify-center shrink-0"
          >
            <UserCheck className="w-4 h-4" strokeWidth={2.2} />
          </span>
          <div className="min-w-0">
            <p className="text-[10.5px] font-bold text-[#212832] truncate leading-tight">
              Buyer Interested
            </p>
            <p className="text-[9.5px] font-semibold text-[#309255] truncate mt-0.5">
              2BHK Flat &bull; Chennai
            </p>
          </div>
        </div>

        {/* Phone & Message Icons */}
        <div className="flex items-center gap-1.5 shrink-0">
          <span
            aria-hidden="true"
            className="w-6.5 h-6.5 rounded-full bg-[#309255] text-white flex items-center justify-center"
          >
            <Phone className="w-3 h-3" strokeWidth={2.2} />
          </span>
          <span
            aria-hidden="true"
            className="w-6.5 h-6.5 rounded-full bg-[#e7f8ee] text-[#309255] flex items-center justify-center"
          >
            <MessageSquare className="w-3 h-3" strokeWidth={2.2} />
          </span>
        </div>
      </div>

      {/* Enquiry Note Preview */}
      <div className="mt-2.5 rounded-lg bg-[#f6fcf8] border border-[#e2f3e9] px-2.5 py-2">
        <p className="text-[9.5px] text-[#52565b] leading-snug">
          &ldquo;Interested in your listed flat. Looking to schedule a visit.&rdquo;
        </p>
      </div>
    </div>
  );
}

function SmsNotificationMockup() {
  return (
    <div className="w-full max-w-[270px] mx-auto bg-white rounded-t-[20px] border-[2px] border-b-0 border-slate-200 shadow-[0_8px_24px_rgba(33,40,50,0.08)] px-3.5 pt-2.5 pb-4 text-left -mb-2">
      {/* Subtle Mobile Handle Pill */}
      <div aria-hidden="true" className="w-9 h-1 rounded-full bg-slate-200 mx-auto mb-2.5" />

      {/* Instant SMS Notification Toast */}
      <div className="rounded-xl bg-[#f6fcf8] border border-[#d5eee0] p-2.5">
        <div className="flex items-center justify-between gap-2 mb-1">
          <span className="inline-flex items-center gap-1 text-[9px] font-bold uppercase tracking-wide text-[#309255]">
            <MessageSquareText className="w-3 h-3" strokeWidth={2.2} aria-hidden="true" />
            SMS Notification
          </span>
          <span className="inline-flex items-center gap-0.5 text-[8.5px] font-medium text-[#7c8187]">
            <Bell className="w-2.5 h-2.5 text-[#309255]" strokeWidth={2.2} aria-hidden="true" />
            Now
          </span>
        </div>
        <p className="text-[10px] font-bold text-[#212832] leading-snug">
          MaadiVeedu Alert: New enquiry received for your Chennai property
        </p>
      </div>
    </div>
  );
}

function OnlineEnquiriesInboxMockup() {
  return (
    <div className="w-full max-w-[274px] mx-auto bg-white rounded-t-2xl border border-b-0 border-[#cfe9da] shadow-[0_8px_24px_rgba(33,40,50,0.08)] px-3.5 pt-3 pb-4 text-left -mb-2">
      <div className="flex items-center justify-between gap-2 mb-2">
        <span className="text-[10px] font-bold text-[#212832]">Buyer Enquiries Inbox</span>
        <span className="px-1.5 py-0.5 rounded-full bg-[#e7f8ee] text-[#309255] text-[8.5px] font-bold">
          2 New
        </span>
      </div>

      {/* Lead Rows with Call & View Details Pills */}
      <div className="space-y-1.5">
        <div className="rounded-lg bg-[#f6fcf8] border border-[#e2f3e9] px-2.5 py-1.5 flex items-center justify-between gap-1.5">
          <div className="min-w-0">
            <p className="text-[9.5px] font-bold text-[#212832] truncate">Karthik S.</p>
            <p className="text-[8.5px] text-[#7c8187] truncate">Velachery 2BHK</p>
          </div>
          <div className="flex items-center gap-1 shrink-0">
            <span className="px-2 py-0.5 rounded-full bg-[#309255] text-white text-[8.5px] font-bold">
              Call
            </span>
            <span className="px-2 py-0.5 rounded-full bg-white border border-[#cde8d8] text-[#309255] text-[8.5px] font-semibold">
              View Details
            </span>
          </div>
        </div>

        <div className="rounded-lg bg-[#f6fcf8] border border-[#e2f3e9] px-2.5 py-1.5 flex items-center justify-between gap-1.5">
          <div className="min-w-0">
            <p className="text-[9.5px] font-bold text-[#212832] truncate">Priya M.</p>
            <p className="text-[8.5px] text-[#7c8187] truncate">OMR Plot</p>
          </div>
          <div className="flex items-center gap-1 shrink-0">
            <span className="px-2 py-0.5 rounded-full bg-[#309255] text-white text-[8.5px] font-bold">
              Call
            </span>
            <span className="px-2 py-0.5 rounded-full bg-white border border-[#cde8d8] text-[#309255] text-[8.5px] font-semibold">
              View Details
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

function FreeBuyerLeadsMockup() {
  return (
    <div className="w-full max-w-[274px] mx-auto bg-white rounded-t-2xl border border-b-0 border-slate-200 shadow-[0_8px_24px_rgba(33,40,50,0.08)] px-3.5 pt-3.5 pb-4 text-left -mb-2">
      {/* Offer Header with Green Gift Badge */}
      <div className="flex items-center gap-2.5 mb-2.5">
        <span
          aria-hidden="true"
          className="w-9 h-9 rounded-xl bg-[#e7f8ee] border border-[#cde8d8] text-[#309255] flex items-center justify-center shrink-0"
        >
          <Gift className="w-4.5 h-4.5" strokeWidth={2.2} />
        </span>
        <div className="min-w-0">
          <p className="text-[10.5px] font-bold text-[#212832] leading-tight">
            2 Free Buyer Leads Unlocked
          </p>
          <p className="text-[9px] font-semibold text-[#309255] mt-0.5">
            Complimentary seller offer
          </p>
        </div>
      </div>

      {/* View Leads Button */}
      <div className="w-full py-1.5 rounded-lg bg-[#309255] text-white text-[10px] font-bold text-center shadow-2xs">
        View Leads
      </div>
    </div>
  );
}

function renderAdvantageMockup(iconName: (typeof MAADIVEEDU_ADVANTAGES)[number]['iconName']) {
  switch (iconName) {
    case 'create-account':
      return <AccountOnboardingMockup />;
    case 'multiple-properties':
      return <MultiplePropertiesMockup />;
    case 'buyer-enquiries':
      return <BuyerEnquiryMockup />;
    case 'sms-notifications':
      return <SmsNotificationMockup />;
    case 'view-online':
      return <OnlineEnquiriesInboxMockup />;
    case 'free-leads':
      return <FreeBuyerLeadsMockup />;
  }
}

export function AdvantagesSection() {
  return (
    <section className="py-9 sm:py-12 bg-white border-b border-[#d5eee0]">
      <div className="w-full max-w-[1140px] mx-auto px-4 sm:px-6">
        <div className="max-w-2xl mx-auto text-center mb-7 sm:mb-8">
          <h2 className="w-[690px] max-w-[calc(100vw-2rem)] h-[75px] leading-[40px] text-2xl sm:text-3xl font-bold text-[#212832] tracking-tight">
            Advantages of Posting Your Property on MaadiVeedu
          </h2>
          <p className="w-[697px] max-w-[calc(100vw-2rem)] text-sm sm:text-base text-[#52565b] mt-3 leading-relaxed">
            Reach Chennai buyers, share your property details easily and manage your listing in one
            place.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {MAADIVEEDU_ADVANTAGES.map((advantage, index) => {
            const isMintCard = index % 2 === 0;
            return (
              <article
                key={advantage.title}
                className={`group overflow-hidden rounded-[16px] min-h-[296px] pt-7 px-6 pb-0 flex flex-col justify-between items-center text-center transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:shadow-[0_14px_30px_rgba(48,146,85,0.10)] motion-reduce:transform-none ${
                  isMintCard
                    ? 'bg-[#e7f8ee] border border-[#d1edd9]'
                    : 'bg-[#f1f5f9] border border-[#e2e8f0]'
                }`}
              >
                {/* Top Half: Centered Title + Concise Description */}
                <div className="flex flex-col items-center">
                  <h3 className="text-[18px] font-bold text-[#212832] leading-snug">
                    {advantage.title}
                  </h3>
                  <p className="text-[14px] text-[#52565b] mt-2.5 leading-relaxed max-w-[286px]">
                    {advantage.description}
                  </p>
                </div>

                {/* Bottom Half: Cropped UI Mockup Graphic */}
                <div
                  aria-hidden="true"
                  className="mt-6 w-full flex items-end justify-center transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1.5 motion-reduce:transform-none select-none pointer-events-none"
                >
                  {renderAdvantageMockup(advantage.iconName)}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
