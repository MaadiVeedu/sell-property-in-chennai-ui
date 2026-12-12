import {
  Briefcase,
  Calculator,
  FileCheck2,
  Files,
  Handshake,
  KeyRound,
  Landmark,
  Percent,
  ReceiptText,
} from 'lucide-react';
import { COSTS_AND_TAXES, OWNER_VS_AGENT } from '../data/propertyData';

interface CostsAndApproachSectionProps {
  onOpenStampDuty: () => void;
}

const COST_ROW_META = [
  { tag: 'Usually Buyer', Icon: FileCheck2 },
  { tag: 'Consult CA', Icon: Landmark },
  { tag: 'Threshold Rules', Icon: Percent },
  { tag: 'Transaction Specific', Icon: Files },
] as const;

const APPROACH_CARD_META = [
  {
    pill: 'Direct Control',
    Icon: KeyRound,
    containerClass: 'bg-[#f4fbf7] border-[#d5eee0]',
    iconWrapClass: 'bg-[#e7f8ee] text-[#309255]',
    pillClass: 'bg-white text-[#309255] border-[#cce8d7]',
    dividerClass: 'border-[#dff2e7]',
    metaTextClass: 'text-[#267a46]',
    microTags: ['No agent fee', 'More personal time needed'],
  },
  {
    pill: 'Assisted Process',
    Icon: Briefcase,
    containerClass: 'bg-[#f8fafc] border-[#e2e8f0]',
    iconWrapClass: 'bg-slate-100 text-[#212832]',
    pillClass: 'bg-white text-[#52565b] border-[#e2e8f0]',
    dividerClass: 'border-[#e2e8f0]/80',
    metaTextClass: 'text-[#52565b]',
    microTags: ['Visit & enquiry support', 'Put terms & fee in writing'],
  },
] as const;

function WrittenAgreementIllustration() {
  return (
    <svg
      viewBox="0 0 124 84"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="w-[106px] sm:w-[116px] h-[72px] sm:h-[78px] shrink-0"
    >
      {/* Soft sage backdrop blob */}
      <ellipse cx="62" cy="46" rx="54" ry="32" fill="#e7f8ee" />
      <path
        d="M14 68H110"
        stroke="#cce8d7"
        strokeWidth="2"
        strokeLinecap="round"
      />

      {/* Left: Modern Chennai Home */}
      <g>
        <path
          d="M19 41L36 27L53 41V67H19V41Z"
          fill="#ffffff"
          stroke="#212832"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <path
          d="M15 43L36 25L57 43"
          stroke="#309255"
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Door */}
        <rect
          x="31"
          y="50"
          width="10"
          height="17"
          rx="1.5"
          fill="#d5eee0"
          stroke="#309255"
          strokeWidth="1.4"
        />
        {/* Window */}
        <rect
          x="23"
          y="42"
          width="6"
          height="6"
          rx="1"
          fill="#e7f8ee"
          stroke="#309255"
          strokeWidth="1.2"
        />
        <rect
          x="43"
          y="42"
          width="6"
          height="6"
          rx="1"
          fill="#e7f8ee"
          stroke="#309255"
          strokeWidth="1.2"
        />
      </g>

      {/* Right: Written Checklist Document */}
      <g>
        <rect
          x="66"
          y="16"
          width="38"
          height="51"
          rx="5"
          fill="#ffffff"
          stroke="#212832"
          strokeWidth="1.8"
        />
        {/* Header bar on document */}
        <rect x="73" y="22" width="24" height="4" rx="2" fill="#d5eee0" />
        {/* Check row 1 */}
        <circle cx="75.5" cy="34" r="3" fill="#309255" />
        <path
          d="M74.2 34L75.2 35L77 33"
          stroke="#ffffff"
          strokeWidth="1.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <line
          x1="81.5"
          y1="34"
          x2="97"
          y2="34"
          stroke="#212832"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        {/* Check row 2 */}
        <circle cx="75.5" cy="44" r="3" fill="#309255" />
        <path
          d="M74.2 44L75.2 45L77 43"
          stroke="#ffffff"
          strokeWidth="1.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <line
          x1="81.5"
          y1="44"
          x2="95"
          y2="44"
          stroke="#52565b"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        {/* Check row 3 */}
        <circle cx="75.5" cy="54" r="3" fill="#309255" />
        <path
          d="M74.2 54L75.2 55L77 53"
          stroke="#ffffff"
          strokeWidth="1.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <line
          x1="81.5"
          y1="54"
          x2="92"
          y2="54"
          stroke="#52565b"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        {/* Signature flourish */}
        <path
          d="M84 61.5C86.5 59.5 89 62.5 92 60.5C94 59.5 96 61.5 97.5 60.5"
          stroke="#309255"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
      </g>

      {/* Center Foreground: Golden Key Badge */}
      <g>
        <circle
          cx="58"
          cy="56"
          r="12"
          fill="#fef3c7"
          stroke="#f59e0b"
          strokeWidth="1.6"
        />
        <circle
          cx="54.2"
          cy="56"
          r="3.2"
          fill="#ffffff"
          stroke="#f59e0b"
          strokeWidth="1.8"
        />
        <path
          d="M57.5 56H65.5M62.5 56V59M65 56V58.5"
          stroke="#f59e0b"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
    </svg>
  );
}

export function CostsAndApproachSection({
  onOpenStampDuty,
}: CostsAndApproachSectionProps) {
  return (
    <section className="py-9 sm:py-12 bg-[#f6fcf8]">
      <div className="w-full max-w-[1140px] mx-auto px-6">
        <div className="grid grid-cols-1 min-[992px]:grid-cols-2 gap-[28px] items-stretch">
          {/* =============================================================== */}
          {/* LEFT CARD: COSTS & TAXES                                        */}
          {/* =============================================================== */}
          <div className="bg-white rounded-[20px] border border-[#d5eee0] shadow-[0_8px_24px_rgba(48,146,85,0.06)] p-6 sm:p-7 flex flex-col justify-between">
            <div>
              {/* Card Header Row */}
              <div className="flex items-start justify-between gap-4 pb-5 mb-5 border-b border-[#e7f8ee]">
                <div>
                  <span className="inline-flex items-center bg-[#e7f8ee] text-[#309255] text-[11px] font-bold uppercase tracking-[0.06em] px-2.5 py-1 rounded-full mb-2">
                    FINANCIAL OVERVIEW
                  </span>
                  <h2 className="text-[22px] font-bold text-[#212832] tracking-tight leading-snug">
                    Costs &amp; Taxes
                  </h2>
                </div>
                <div
                  className="w-12 h-12 rounded-2xl bg-[#e7f8ee] border border-[#d5eee0] text-[#309255] flex items-center justify-center shrink-0"
                  aria-hidden="true"
                >
                  <ReceiptText className="w-6 h-6" strokeWidth={1.85} />
                </div>
              </div>

              {/* 4 Structured Cost Rows */}
              <div className="divide-y divide-[#edf7f1]">
                {COSTS_AND_TAXES.map((item, idx) => {
                  const meta = COST_ROW_META[idx] ?? COST_ROW_META[0];
                  const Icon = meta.Icon;
                  return (
                    <div
                      key={item.title}
                      className="py-3.5 first:pt-0 last:pb-0 flex items-start gap-3.5"
                    >
                      <div
                        className="w-[34px] h-[34px] rounded-full bg-[#e7f8ee] text-[#309255] flex items-center justify-center shrink-0 mt-0.5"
                        aria-hidden="true"
                      >
                        <Icon className="w-4 h-4" strokeWidth={2} />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2 flex-wrap">
                          <h3 className="text-[15px] font-bold text-[#212832] leading-snug">
                            {item.title}
                          </h3>
                          <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-[#f3fcf7] text-[#309255] border border-[#d5eee0] whitespace-nowrap shrink-0">
                            {meta.tag}
                          </span>
                        </div>
                        <p className="text-[13.5px] text-[#52565b] mt-1 leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Bottom Action Bar */}
            <div className="mt-6">
              <button
                type="button"
                onClick={onOpenStampDuty}
                className="w-full flex items-center justify-between gap-3 bg-[#f3fcf7] hover:bg-[#e7f8ee] border border-[#cce8d7] hover:border-[#309255]/45 rounded-[12px] px-4 py-3 text-left transition-all duration-150 cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#309255]/40"
              >
                <span className="flex items-center gap-3 min-w-0">
                  <span
                    className="w-9 h-9 rounded-lg bg-[#e7f8ee] group-hover:bg-white text-[#309255] flex items-center justify-center shrink-0 transition-colors"
                    aria-hidden="true"
                  >
                    <Calculator className="w-[18px] h-[18px]" strokeWidth={2} />
                  </span>
                  <span className="text-sm font-bold text-[#309255] group-hover:text-[#267a46] leading-snug transition-colors">
                    Estimate stamp duty and registration charges{' '}
                    <span
                      aria-hidden="true"
                      className="inline-block transition-transform duration-150 group-hover:translate-x-0.5"
                    >
                      &raquo;
                    </span>
                  </span>
                </span>
              </button>
            </div>
          </div>

          {/* =============================================================== */}
          {/* RIGHT CARD: SELLING DIRECTLY OR USING AN AGENT                  */}
          {/* =============================================================== */}
          <div className="bg-white rounded-[20px] border border-[#d5eee0] shadow-[0_8px_24px_rgba(48,146,85,0.06)] p-6 sm:p-7 flex flex-col justify-between">
            <div>
              {/* Card Header Row */}
              <div className="flex items-start justify-between gap-4 pb-5 mb-5 border-b border-[#e7f8ee]">
                <div>
                  <span className="inline-flex items-center bg-[#e7f8ee] text-[#309255] text-[11px] font-bold uppercase tracking-[0.06em] px-2.5 py-1 rounded-full mb-2">
                    SELLING APPROACH
                  </span>
                  <h2 className="text-[22px] font-bold text-[#212832] tracking-tight leading-snug">
                    Selling Directly or Using an Agent
                  </h2>
                </div>
                <div
                  className="w-12 h-12 rounded-2xl bg-[#e7f8ee] border border-[#d5eee0] text-[#309255] flex items-center justify-center shrink-0"
                  aria-hidden="true"
                >
                  <Handshake className="w-6 h-6" strokeWidth={1.85} />
                </div>
              </div>

              {/* Two Distinct Visual Sub-Cards */}
              <div className="flex flex-col gap-3.5">
                {OWNER_VS_AGENT.map((item, idx) => {
                  const style = APPROACH_CARD_META[idx] ?? APPROACH_CARD_META[0];
                  const Icon = style.Icon;
                  return (
                    <div
                      key={item.title}
                      className={`rounded-[14px] border p-[18px] ${style.containerClass}`}
                    >
                      <div className="flex items-center justify-between gap-2 flex-wrap">
                        <div className="flex items-center gap-2.5 min-w-0">
                          <span
                            className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${style.iconWrapClass}`}
                            aria-hidden="true"
                          >
                            <Icon className="w-4 h-4" strokeWidth={2} />
                          </span>
                          <h3 className="text-[15px] font-bold text-[#212832] leading-snug">
                            {item.title}
                          </h3>
                        </div>
                        <span
                          className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full border whitespace-nowrap shrink-0 ${style.pillClass}`}
                        >
                          {style.pill}
                        </span>
                      </div>

                      <p className="text-[13.5px] text-[#52565b] mt-2.5 leading-relaxed">
                        {item.description}
                      </p>

                      <div
                        className={`mt-3 pt-2.5 border-t flex flex-wrap items-center gap-x-2 gap-y-1 text-[12px] font-medium ${style.dividerClass} ${style.metaTextClass}`}
                      >
                        <span>{style.microTags[0]}</span>
                        <span aria-hidden="true" className="opacity-60">
                          &bull;
                        </span>
                        <span>{style.microTags[1]}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Bottom Visual Graphic Strip */}
            <div className="mt-6 min-h-[96px] bg-[#f3fcf7] border border-[#d5eee0] rounded-[14px] px-[18px] py-3.5 flex flex-col sm:flex-row items-start sm:items-center gap-3.5 sm:gap-4">
              <WrittenAgreementIllustration />
              <p className="text-[13px] text-[#52565b] leading-relaxed">
                <span className="font-bold text-[#212832]">Tip:</span> Whichever
                route you choose, always document price, payment schedule, and
                responsibilities in writing.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
