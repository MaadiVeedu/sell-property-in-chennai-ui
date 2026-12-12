interface BuyerActivityStripProps {
  onSelectLocality: (localityName: string) => void;
}

const TOP_AREAS_BY_BUYERS = [
  { name: 'Anna Nagar', count: 10, barWidthClass: 'w-full' },
  { name: 'Ashok Nagar', count: 7, barWidthClass: 'w-[70%]' },
  { name: 'Velachery', count: 6, barWidthClass: 'w-[60%]' },
  { name: 'Porur', count: 5, barWidthClass: 'w-[50%]' },
  { name: 'West Mambalam', count: 5, barWidthClass: 'w-[50%]' },
] as const;

const HIGH_DEMAND_POCKETS = [
  { name: 'Sholinganallur', count: 4, dotClass: 'bg-[#1b4332]' },
  { name: 'Thoraipakkam', count: 4, dotClass: 'bg-[#309255]' },
  { name: 'Vadapalani', count: 4, dotClass: 'bg-[#4fb374]' },
  { name: 'Adambakkam', count: 4, dotClass: 'bg-[#8fd3aa]' },
] as const;

function toLocalityHref(name: string): string {
  return `/sell-property-in-${name.toLowerCase().replace(/\s+/g, '-')}-chennai`;
}

function BuyerDemandDonut() {
  // Circle radius = 34 -> Circumference = 2 * pi * 34 ≈ 213.63
  return (
    <div className="relative w-[88px] h-[88px] shrink-0 flex items-center justify-center">
      <svg
        viewBox="0 0 88 88"
        className="w-[88px] h-[88px] -rotate-90"
        aria-hidden="true"
      >
        <circle
          cx="44"
          cy="44"
          r="34"
          fill="none"
          stroke="#eef6f1"
          strokeWidth="12"
        />
        {/* Deep Forest segment */}
        <circle
          cx="44"
          cy="44"
          r="34"
          fill="none"
          stroke="#1b4332"
          strokeWidth="12"
          strokeDasharray="65 148.63"
          strokeDashoffset="0"
        />
        {/* Leaf Emerald segment */}
        <circle
          cx="44"
          cy="44"
          r="34"
          fill="none"
          stroke="#309255"
          strokeWidth="12"
          strokeDasharray="57 156.63"
          strokeDashoffset="-68"
        />
        {/* Medium Emerald segment */}
        <circle
          cx="44"
          cy="44"
          r="34"
          fill="none"
          stroke="#4fb374"
          strokeWidth="12"
          strokeDasharray="44 169.63"
          strokeDashoffset="-128"
        />
        {/* Soft Mint segment */}
        <circle
          cx="44"
          cy="44"
          r="34"
          fill="none"
          stroke="#8fd3aa"
          strokeWidth="12"
          strokeDasharray="35.63 178"
          strokeDashoffset="-175"
        />
      </svg>

      <div className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none">
        <span className="text-[16px] font-extrabold text-[#212832] leading-none tabular-nums">
          207
        </span>
        <span className="text-[10px] font-medium text-[#6c727a] leading-tight mt-0.5">
          Buyers
        </span>
      </div>
    </div>
  );
}

export function BuyerActivityStrip({
  onSelectLocality,
}: BuyerActivityStripProps) {
  return (
    <section
      aria-labelledby="buyer-demand-heading"
      className="py-9 bg-white border-b border-[#e8f2ec]"
    >
      <div className="w-full max-w-[1140px] mx-auto px-4 sm:px-6">
        {/* 1. Top Header Row */}
        <div className="mb-5">
          <h2
            id="buyer-demand-heading"
            className="text-[22px] sm:text-[24px] font-bold text-[#212832] tracking-tight leading-snug"
          >
            Greater Chennai Property Buyer Demand
          </h2>
          <p className="text-[14px] text-[#52565b] mt-1 leading-snug">
            Verified buyer enquiries across Chennai, Chengalpattu, Kanchipuram
            &amp; Tiruvallur
          </p>
        </div>

        {/* 2. Main Dashboard Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-[1.05fr_1.05fr] gap-[18px] items-stretch">
          {/* LEFT SIDE: 3 KPI Stat Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 items-stretch">
            {/* KPI Card 1 */}
            <div className="bg-white border border-[#e2ece7] rounded-[16px] px-[18px] py-5 shadow-[0_6px_18px_rgba(48,146,85,0.04)] flex flex-col justify-between">
              <p className="text-[13px] font-semibold text-[#52565b]">
                Active Buyers
              </p>
              <p className="text-[32px] font-extrabold text-[#212832] tracking-tight leading-none my-2 tabular-nums">
                207
              </p>
              <p className="text-[12px] font-semibold text-[#309255] leading-snug">
                <span aria-hidden="true">&#8599;</span> Enquired in last 6 months
              </p>
            </div>

            {/* KPI Card 2 */}
            <div className="bg-white border border-[#e2ece7] rounded-[16px] px-[18px] py-5 shadow-[0_6px_18px_rgba(48,146,85,0.04)] flex flex-col justify-between">
              <p className="text-[13px] font-semibold text-[#52565b]">
                New Enquiries
              </p>
              <p className="text-[32px] font-extrabold text-[#212832] tracking-tight leading-none my-2 tabular-nums">
                97
              </p>
              <p className="text-[12px] font-semibold text-[#309255] leading-snug">
                <span aria-hidden="true">&#8599;</span> Verified enquiries in last 30 days
              </p>
            </div>

            {/* KPI Card 3 */}
            <div className="bg-white border border-[#e2ece7] rounded-[16px] px-[18px] py-5 shadow-[0_6px_18px_rgba(48,146,85,0.04)] flex flex-col justify-between">
              <p className="text-[13px] font-semibold text-[#52565b]">
                Areas Covered
              </p>
              <p className="text-[26px] xl:text-[28px] font-extrabold text-[#212832] tracking-tight leading-none my-2 tabular-nums whitespace-nowrap">
                144 Areas
              </p>
              <p className="text-[12px] text-[#6c727a] leading-snug">
                Top: Anna Nagar, Ashok Nagar
              </p>
            </div>
          </div>

          {/* RIGHT SIDE: 2 Compact Visual Data Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-[1.08fr_0.92fr] gap-3.5 items-stretch">
            {/* Visual Card 1: Horizontal Bar Chart — Top Areas by Buyers */}
            <div className="bg-white border border-[#e2ece7] rounded-[16px] p-[18px] shadow-[0_6px_18px_rgba(48,146,85,0.04)] flex flex-col justify-between">
              <h3 className="text-[13px] font-bold text-[#212832] mb-3 leading-snug">
                Top Areas by Buyers
              </h3>

              <div className="space-y-2.5">
                {TOP_AREAS_BY_BUYERS.map((area) => (
                  <div
                    key={area.name}
                    className="group w-full flex items-center gap-2.5 text-left"
                  >
                    <a
                      href={toLocalityHref(area.name)}
                      onClick={(e) => {
                        e.preventDefault();
                        onSelectLocality(area.name);
                      }}
                      className="w-[96px] shrink-0 text-[11.5px] font-medium text-[#52565b] hover:text-[#309255] hover:underline decoration-[#309255]/45 underline-offset-2 truncate transition-colors rounded focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#309255]"
                    >
                      {area.name}
                    </a>

                    <div className="flex-1 h-2 rounded-full bg-[#eef6f1] overflow-hidden">
                      <div
                        className={`h-full rounded-full bg-[#309255] group-hover:bg-[#267a46] transition-colors ${area.barWidthClass}`}
                      />
                    </div>

                    <span className="w-5 text-right shrink-0 text-[11.5px] font-bold text-[#212832] tabular-nums">
                      {area.count}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Visual Card 2: Compact Donut + High-Demand Pockets */}
            <div className="bg-white border border-[#e2ece7] rounded-[16px] p-[18px] shadow-[0_6px_18px_rgba(48,146,85,0.04)] flex flex-col justify-between">
              <h3 className="text-[13px] font-bold text-[#212832] mb-2 leading-snug">
                High-Demand Pockets
              </h3>

              <div className="flex items-center gap-3 my-auto">
                <BuyerDemandDonut />

                <ul className="flex-1 min-w-0 space-y-2">
                  {HIGH_DEMAND_POCKETS.map((pocket) => (
                    <li
                      key={pocket.name}
                      className="w-full flex items-center justify-between gap-1.5 text-left"
                    >
                      <span className="flex items-center gap-1.5 min-w-0">
                        <span
                          aria-hidden="true"
                          className={`w-2 h-2 rounded-full shrink-0 ${pocket.dotClass}`}
                        />
                        <a
                          href={toLocalityHref(pocket.name)}
                          onClick={(e) => {
                            e.preventDefault();
                            onSelectLocality(pocket.name);
                          }}
                          className="text-[11px] font-medium text-[#52565b] hover:text-[#309255] hover:underline decoration-[#309255]/45 underline-offset-2 truncate transition-colors rounded focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#309255]"
                        >
                          {pocket.name}
                        </a>
                      </span>
                      <span className="text-[11px] font-bold text-[#212832] tabular-nums shrink-0">
                        ({pocket.count})
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
