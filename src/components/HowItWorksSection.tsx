import { HOW_IT_WORKS_STEPS } from '../data/propertyData';

function Step1PostPropertySvg() {
  return (
    <svg
      viewBox="0 0 176 112"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="w-[158px] h-[102px]"
    >
      <defs>
        <linearGradient id="hiw-house-1" x1="88" y1="22" x2="88" y2="82" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#1e5f37" />
          <stop offset="55%" stopColor="#309255" />
          <stop offset="100%" stopColor="#bce3cb" />
        </linearGradient>
        <linearGradient id="hiw-screen-1" x1="88" y1="30" x2="88" y2="96" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#eaf8f0" />
        </linearGradient>
      </defs>

      {/* Soft mint cloud accents */}
      <path
        d="M52 21C52 18.8 53.8 17 56 17C57.6 17 59 17.9 59.6 19.3C60.1 19.1 60.7 19 61.3 19C63.3 19 65 20.6 65 22.5H50.5C50.5 21.7 51.2 21 52 21Z"
        fill="#bce3cb"
      />
      <rect x="38" y="25" width="12" height="3" rx="1.5" fill="#d5eee0" />

      {/* Laptop screen frame */}
      <rect
        x="24"
        y="30"
        width="128"
        height="68"
        rx="8"
        fill="url(#hiw-screen-1)"
        stroke="#1e5f37"
        strokeWidth="2.4"
      />

      {/* Subtle backdrop trees inside screen */}
      <path d="M40 76L44 62L48 76H40Z" fill="#bce3cb" />
      <path d="M128 76L132 60L136 76H128Z" fill="#bce3cb" />

      {/* Layered emerald house vector */}
      <path
        d="M56 44L68 30H102L114 44V76H56V44Z"
        fill="url(#hiw-house-1)"
      />
      <path
        d="M84 52L96 42H118L126 52V76H84V52Z"
        fill="#309255"
      />
      {/* Roof edge highlight */}
      <path d="M54 44L68 29H102L115 44" stroke="#1e5f37" strokeWidth="1.6" strokeLinejoin="round" />
      {/* House windows & warm gold detail */}
      <rect x="64" y="47" width="6" height="6" rx="1" fill="#e7f8ee" />
      <rect x="73" y="47" width="6" height="6" rx="1" fill="#e7f8ee" />
      <rect x="64" y="57" width="6" height="6" rx="1" fill="#fef3c7" />
      <rect x="73" y="57" width="6" height="6" rx="1" fill="#e7f8ee" />
      <rect x="94" y="56" width="18" height="20" rx="2" fill="#e7f8ee" opacity="0.88" />
      <line x1="94" y1="62" x2="112" y2="62" stroke="#309255" strokeWidth="1" opacity="0.5" />
      <line x1="94" y1="68" x2="112" y2="68" stroke="#309255" strokeWidth="1" opacity="0.5" />
      <circle cx="103" cy="48" r="2.2" fill="#f59e0b" />

      {/* Emerald "Post Property" Button Pill */}
      <rect x="52" y="79" width="72" height="14" rx="7" fill="#309255" />
      <text
        x="88"
        y="88.5"
        textAnchor="middle"
        fill="#ffffff"
        fontSize="7.5"
        fontWeight="700"
        fontFamily="DM Sans, system-ui, sans-serif"
      >
        Post Property
      </text>

      {/* Laptop Base */}
      <path
        d="M12 98H164C164 101.8 160.8 104 156.5 104H19.5C15.2 104 12 101.8 12 98Z"
        fill="#1e5f37"
      />
      <rect x="74" y="98" width="28" height="2.4" rx="1.2" fill="#bce3cb" />
    </svg>
  );
}

function Step2UploadPhotosSvg() {
  return (
    <svg
      viewBox="0 0 176 112"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="w-[158px] h-[102px]"
    >
      <defs>
        <linearGradient id="hiw-side-frame" x1="0" y1="24" x2="0" y2="96" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#d7f2e2" />
          <stop offset="100%" stopColor="#9cd9b4" />
        </linearGradient>
        <linearGradient id="hiw-center-frame" x1="88" y1="16" x2="88" y2="104" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#1e5f37" />
          <stop offset="100%" stopColor="#267a46" />
        </linearGradient>
      </defs>

      {/* Left Photo Frame */}
      <rect
        x="24"
        y="24"
        width="40"
        height="72"
        rx="6"
        fill="url(#hiw-side-frame)"
      />
      <rect x="31" y="34" width="26" height="18" rx="3" fill="#ffffff" opacity="0.65" />
      <path d="M33 49L40 41L46 47L50 43L55 49H33Z" fill="#309255" opacity="0.65" />
      <rect x="33" y="59" width="22" height="2.6" rx="1.3" fill="#1e5f37" opacity="0.45" />
      <rect x="35" y="66" width="18" height="2.6" rx="1.3" fill="#1e5f37" opacity="0.3" />
      <rect x="37" y="73" width="14" height="2.6" rx="1.3" fill="#1e5f37" opacity="0.25" />

      {/* Right Photo Frame */}
      <rect
        x="112"
        y="24"
        width="40"
        height="72"
        rx="6"
        fill="url(#hiw-side-frame)"
      />
      <rect x="119" y="34" width="26" height="18" rx="3" fill="#ffffff" opacity="0.65" />
      <path d="M121 49L127 42L133 47L138 40L143 49H121Z" fill="#309255" opacity="0.65" />
      <rect x="121" y="59" width="22" height="2.6" rx="1.3" fill="#1e5f37" opacity="0.45" />
      <rect x="123" y="66" width="18" height="2.6" rx="1.3" fill="#1e5f37" opacity="0.3" />
      <rect x="125" y="73" width="14" height="2.6" rx="1.3" fill="#1e5f37" opacity="0.25" />

      {/* Center Featured Photo Frame */}
      <rect
        x="62"
        y="14"
        width="52"
        height="90"
        rx="8"
        fill="url(#hiw-center-frame)"
        stroke="#f3fcf7"
        strokeWidth="2.5"
      />
      {/* Gallery photo preview inside center card */}
      <rect x="71" y="24" width="34" height="24" rx="4" fill="#e7f8ee" opacity="0.18" stroke="#bce3cb" strokeWidth="1.2" />
      <circle cx="80" cy="32" r="3" fill="#f59e0b" />
      <path d="M73 46L82 37L89 43L94 38L103 46H73Z" fill="#bce3cb" />
      {/* Crisp caption bars */}
      <rect x="74" y="55" width="28" height="2.6" rx="1.3" fill="#bce3cb" opacity="0.85" />
      <rect x="78" y="62" width="20" height="2.4" rx="1.2" fill="#bce3cb" opacity="0.55" />

      {/* Bright Emerald Verified Checkmark Badge */}
      <circle cx="88" cy="83" r="10.5" fill="#309255" stroke="#e7f8ee" strokeWidth="2.2" />
      <path
        d="M83.8 83L86.8 86L92.5 80"
        stroke="#ffffff"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function Step3PublishListingSvg() {
  return (
    <svg
      viewBox="0 0 176 112"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="w-[158px] h-[102px]"
    >
      <defs>
        <linearGradient id="hiw-house-3" x1="82" y1="32" x2="82" y2="88" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#1e5f37" />
          <stop offset="58%" stopColor="#309255" />
          <stop offset="100%" stopColor="#bce3cb" />
        </linearGradient>
        <linearGradient id="hiw-screen-3" x1="82" y1="26" x2="82" y2="96" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#eaf8f0" />
        </linearGradient>
      </defs>

      {/* Soft mint cloud accents */}
      <path
        d="M36 22C36 19.8 37.8 18 40 18C41.5 18 42.8 18.8 43.4 20.1C43.9 19.9 44.5 19.8 45 19.8C46.9 19.8 48.5 21.3 48.5 23.2H34.5C34.5 22.5 35.1 22 36 22Z"
        fill="#bce3cb"
      />

      {/* Laptop Listing Window */}
      <rect
        x="18"
        y="28"
        width="128"
        height="70"
        rx="8"
        fill="url(#hiw-screen-3)"
        stroke="#1e5f37"
        strokeWidth="2.4"
      />

      {/* Stylized trees */}
      <path d="M35 88L39 71L43 88H35Z" fill="#bce3cb" />
      <path d="M123 88L127 69L131 88H123Z" fill="#bce3cb" />

      {/* House silhouette inside window */}
      <path
        d="M46 52L60 36H96L108 52V88H46V52Z"
        fill="url(#hiw-house-3)"
      />
      <path d="M78 60L90 49H114L122 60V88H78V60Z" fill="#309255" />
      {/* Windows */}
      <rect x="55" y="55" width="7" height="7" rx="1" fill="#e7f8ee" />
      <rect x="65" y="55" width="7" height="7" rx="1" fill="#e7f8ee" />
      <rect x="55" y="66" width="7" height="7" rx="1" fill="#fef3c7" />
      <rect x="65" y="66" width="7" height="7" rx="1" fill="#e7f8ee" />
      <rect x="90" y="66" width="18" height="22" rx="2" fill="#e7f8ee" opacity="0.9" />
      {/* Ground line */}
      <line x1="30" y1="88" x2="134" y2="88" stroke="#bce3cb" strokeWidth="1.6" strokeLinecap="round" />

      {/* Floating Top-Right Emerald Approval / Notification Badge */}
      <circle cx="144" cy="28" r="16" fill="#309255" stroke="#f3fcf7" strokeWidth="3" />
      <path
        d="M137.5 28.2L142 32.5L151 23.5"
        stroke="#ffffff"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Subtle warm gold sparkle dot */}
      <circle cx="158" cy="14" r="3" fill="#f59e0b" />

      {/* Laptop Base */}
      <path
        d="M6 98H158C158 101.8 154.8 104 150.5 104H13.5C9.2 104 6 101.8 6 98Z"
        fill="#1e5f37"
      />
      <rect x="68" y="98" width="28" height="2.4" rx="1.2" fill="#bce3cb" />
    </svg>
  );
}

function Step4BuyerEnquiriesSvg() {
  return (
    <svg
      viewBox="0 0 176 112"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="w-[158px] h-[102px]"
    >
      <defs>
        <linearGradient id="hiw-house-4" x1="56" y1="42" x2="56" y2="92" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#309255" stopOpacity="0.65" />
          <stop offset="100%" stopColor="#bce3cb" stopOpacity="0.45" />
        </linearGradient>
        <linearGradient id="hiw-screen-4" x1="88" y1="28" x2="88" y2="96" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#eaf8f0" />
        </linearGradient>
      </defs>

      {/* Listing Screen */}
      <rect
        x="22"
        y="28"
        width="126"
        height="70"
        rx="8"
        fill="url(#hiw-screen-4)"
        stroke="#1e5f37"
        strokeWidth="2.4"
      />

      {/* Subtle Property Listing Preview on Left Side of Screen */}
      <path d="M36 58L49 46H74L84 58V92H36V58Z" fill="url(#hiw-house-4)" />
      <rect x="44" y="62" width="6" height="6" rx="1" fill="#ffffff" opacity="0.85" />
      <rect x="53" y="62" width="6" height="6" rx="1" fill="#ffffff" opacity="0.85" />
      <rect x="44" y="72" width="6" height="6" rx="1" fill="#ffffff" opacity="0.7" />
      <rect x="53" y="72" width="6" height="6" rx="1" fill="#ffffff" opacity="0.7" />

      {/* Friendly Homeowner / Buyer Connection Character */}
      {/* Shoulders & Shirt */}
      <path
        d="M84 96V70C84 62.5 90.2 57 98 57H124C131.8 57 138 62.5 138 70V96H84Z"
        fill="#1e5f37"
      />
      {/* Shirt collar & emerald tie */}
      <path d="M103 57L111 72L119 57H103Z" fill="#ffffff" />
      <path d="M111 63L108.5 76L111 81L113.5 76L111 63Z" fill="#309255" />
      {/* Suit pocket subtle detail */}
      <rect x="122" y="74" width="8" height="2" rx="1" fill="#bce3cb" />
      {/* Neck */}
      <rect x="106.5" y="48" width="9" height="11" rx="4" fill="#f6c7a4" />
      {/* Face */}
      <rect x="99" y="25" width="24" height="27" rx="11" fill="#f9d2b4" />
      {/* Hair */}
      <path
        d="M98.5 34C98.5 25.5 104 20.5 111 20.5C118.5 20.5 123.5 25.5 123.5 34C121 29.5 117 28 111 28C105 28 101 29.5 98.5 34Z"
        fill="#1e293b"
      />
      {/* Friendly Eyes & Smile */}
      <circle cx="106.5" cy="37.5" r="1.4" fill="#1e293b" />
      <circle cx="115.5" cy="37.5" r="1.4" fill="#1e293b" />
      <path
        d="M107.5 43.5C109.5 45.2 112.5 45.2 114.5 43.5"
        stroke="#1e293b"
        strokeWidth="1.5"
        strokeLinecap="round"
      />

      {/* Floating Buyer Enquiry Chat & Call Badge (Top Right) */}
      <rect
        x="128"
        y="12"
        width="34"
        height="24"
        rx="8"
        fill="#309255"
        stroke="#f3fcf7"
        strokeWidth="2.5"
      />
      <path d="M134 35L131 41L141 35H134Z" fill="#309255" />
      {/* Chat lines + Warm Gold Notification Dot */}
      <rect x="136" y="20" width="18" height="2.4" rx="1.2" fill="#ffffff" />
      <rect x="136" y="25.5" width="12" height="2.4" rx="1.2" fill="#bce3cb" />
      <circle cx="160" cy="14" r="4" fill="#f59e0b" stroke="#f3fcf7" strokeWidth="1.5" />

      {/* Verified Connection Check Pill (Bottom Left of Person) */}
      <circle cx="85" cy="64" r="8.5" fill="#309255" stroke="#ffffff" strokeWidth="2" />
      <path
        d="M81.5 64L84 66.5L88.8 61.5"
        stroke="#ffffff"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Laptop Base */}
      <path
        d="M10 98H160C160 101.8 156.8 104 152.5 104H17.5C13.2 104 10 101.8 10 98Z"
        fill="#1e5f37"
      />
      <rect x="71" y="98" width="28" height="2.4" rx="1.2" fill="#bce3cb" />
    </svg>
  );
}

function renderStepIllustration(step: number) {
  switch (step) {
    case 1:
      return <Step1PostPropertySvg />;
    case 2:
      return <Step2UploadPhotosSvg />;
    case 3:
      return <Step3PublishListingSvg />;
    default:
      return <Step4BuyerEnquiriesSvg />;
  }
}

export function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="how-it-works-heading"
      className="bg-[#f3fcf7] border-b border-[#d5eee0] py-14 scroll-mt-20"
    >
      <div className="w-full max-w-[1140px] mx-auto px-6">
        {/* Centered Section Header */}
        <div className="text-center">
          <span className="block text-[12px] font-bold uppercase tracking-[1.5px] text-[#309255]">
            HOW IT WORKS
          </span>
          <h2
            id="how-it-works-heading"
            className="text-[26px] sm:text-[32px] font-bold text-[#212832] tracking-tight mt-2 mb-2 leading-tight"
          >
            How posting on MaadiVeedu works
          </h2>
          <p className="max-w-[580px] mx-auto mt-0 mb-[28px] text-[14px] sm:text-[15px] text-[#52565b] leading-relaxed">
            List your property online in four simple steps and connect directly with verified buyers across Chennai.
          </p>
        </div>

        {/* 4-Column Open Editorial Step Grid with Refined Hover Micro-Interactions */}
        <div className="mt-0 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {HOW_IT_WORKS_STEPS.map((item) => (
            <div
              key={item.step}
              className="group flex flex-col text-left rounded-[18px] px-[18px] py-[22px] border border-transparent transition-all duration-[280ms] ease-[cubic-bezier(0.25,1,0.5,1)] hover:-translate-y-[5px] hover:bg-white/85 hover:border-[#cfe8d8] hover:shadow-[0_12px_28px_rgba(48,146,85,0.08)] motion-reduce:transform-none"
            >
              {/* Top Illustration Block with Oversized Faded Background Numeral */}
              <div className="relative h-[120px] flex items-end justify-start">
                <span
                  aria-hidden="true"
                  className="absolute -top-3 left-0 text-[96px] font-extrabold leading-none select-none pointer-events-none bg-gradient-to-b from-[#309255] via-[#309255]/75 to-transparent bg-clip-text text-transparent opacity-[0.15] transition-all duration-300 ease-out group-hover:opacity-[0.28] group-hover:-translate-y-[3px] motion-reduce:transform-none tabular-nums"
                >
                  {item.step}
                </span>

                <div className="relative z-[2] ml-7 transition-transform duration-300 ease-out group-hover:-translate-y-1 group-hover:scale-[1.04] motion-reduce:transform-none">
                  {renderStepIllustration(item.step)}
                </div>
              </div>

              {/* Step Eyebrow */}
              <span className="block mt-5 text-[13px] font-bold text-[#309255]">
                Step {item.step}
              </span>

              {/* Step Title */}
              <h3 className="mt-1.5 text-[18px] font-bold text-[#212832] group-hover:text-[#309255] transition-colors duration-250 leading-snug">
                {item.title}
              </h3>

              {/* Step Description */}
              <p className="mt-2 text-[14px] leading-[1.6] text-[#52565b]">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
