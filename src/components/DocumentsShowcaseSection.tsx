import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';

type DocumentIllustrationId =
  | 'sale-deed'
  | 'encumbrance'
  | 'patta-chitta'
  | 'approved-plan'
  | 'tax-utility'
  | 'society-noc'
  | 'loan-foreclosure'
  | 'id-pan';

interface SellerDocumentSlide {
  id: DocumentIllustrationId;
  title: string;
  description: string;
  keyCheck: string;
  appliesTo: string;
}

const SELLER_DOCUMENT_SLIDES: SellerDocumentSlide[] = [
  {
    id: 'sale-deed',
    title: 'Sale Deed & Parent Documents',
    description:
      'Shows legal ownership and the complete chain of title from previous owners. Buyers and banks verify these original registered deeds before paying an advance.',
    keyCheck:
      'Keep both the current registered Sale Deed and prior parent link deeds ready for legal verification.',
    appliesTo: 'Applies to: All Properties',
  },
  {
    id: 'encumbrance',
    title: 'Recent Encumbrance Certificate (EC)',
    description:
      'Lists all registered sales, mortgages, or legal claims on the property for the searched period, confirming the title is free from registered encumbrances.',
    keyCheck:
      'Pull a recent EC covering at least 15–30 years from TNREGINET before finalizing negotiations.',
    appliesTo: 'Applies to: All Properties',
  },
  {
    id: 'patta-chitta',
    title: 'Patta & Chitta for Land',
    description:
      'Tamil Nadu government land revenue records confirming the current registered owner, survey number, and land classification for plots, houses, and farmland.',
    keyCheck:
      'Verify that the owner name, survey number, and sub-division match your Sale Deed exactly.',
    appliesTo: 'Applies to: Plots, Houses & Land',
  },
  {
    id: 'approved-plan',
    title: 'Approved Plan or Layout Approval (CMDA / DTCP)',
    description:
      'Official building plan sanction or layout approval (such as CMDA or DTCP in Chennai) verifying that the plot or construction meets local planning norms.',
    keyCheck:
      'Keep sanctioned CMDA or DTCP approval copies ready to help buyers clear bank home loan checks faster.',
    appliesTo: 'Applies to: Flats, Houses & Plots',
  },
  {
    id: 'tax-utility',
    title: 'Property Tax Receipts & Utility Bills',
    description:
      'Latest Greater Chennai Corporation / municipal property tax receipts along with electricity (TNEB) and water/sewerage bills showing all dues are cleared up to date.',
    keyCheck:
      'Clear any pending property tax, TNEB electricity, or Metro Water arrears before executing the sale agreement.',
    appliesTo: 'Applies to: All Properties',
  },
  {
    id: 'society-noc',
    title: 'Society NOC & Maintenance Clearance',
    description:
      'A No Objection Certificate and dues-cleared letter from the apartment association confirming no pending monthly maintenance charges or society restrictions.',
    keyCheck:
      'Request the association NOC and maintenance clearance early, as committee sign-offs can take 1–2 weeks.',
    appliesTo: 'Applies to: Flats & Gated Communities',
  },
  {
    id: 'loan-foreclosure',
    title: 'Loan Outstanding & Foreclosure Details',
    description:
      'If the property has an active home loan, keep the latest loan outstanding statement and lender foreclosure procedure ready so original deeds can be released on time.',
    keyCheck:
      'Request a List of Documents (LOD) and current foreclosure statement from your lender so timelines stay clear.',
    appliesTo: 'Applies to: Mortgaged Properties',
  },
  {
    id: 'id-pan',
    title: 'Seller Identity Proof & PAN',
    description:
      'Valid government photo ID (Aadhaar / Passport) and PAN card of all co-owners, required for sale agreement execution, TDS compliance, and Sub-Registrar registration.',
    keyCheck:
      'Confirm every co-owner’s name on PAN and Aadhaar matches the title deed, and check TDS rules with a CA.',
    appliesTo: 'Applies to: All Sellers',
  },
];

function DocumentVectorIllustration({
  id,
  stepNumber,
}: {
  id: DocumentIllustrationId;
  stepNumber: number;
}) {
  const numGradId = `doc-num-fade-${id}`;
  const deepGradId = `doc-deep-${id}`;
  const midGradId = `doc-mid-${id}`;
  const lightGradId = `doc-light-${id}`;
  const softGradId = `doc-soft-${id}`;

  const sharedDefs = (
    <defs>
      {/* Oversized background numeral vertical fade gradient */}
      <linearGradient id={numGradId} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#309255" stopOpacity="0.22" />
        <stop offset="72%" stopColor="#309255" stopOpacity="0.09" />
        <stop offset="100%" stopColor="#309255" stopOpacity="0.02" />
      </linearGradient>

      {/* Deep forest-to-emerald gradient */}
      <linearGradient id={deepGradId} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#185a32" />
        <stop offset="100%" stopColor="#267a46" />
      </linearGradient>

      {/* Mid leaf-emerald gradient */}
      <linearGradient id={midGradId} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#309255" />
        <stop offset="100%" stopColor="#63c789" />
      </linearGradient>

      {/* Soft mint gradient */}
      <linearGradient id={lightGradId} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#c3eed3" />
        <stop offset="100%" stopColor="#74d498" />
      </linearGradient>

      {/* Ultra-soft sage surface gradient */}
      <linearGradient id={softGradId} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#effbf3" />
        <stop offset="100%" stopColor="#d3f2df" />
      </linearGradient>
    </defs>
  );

  const backgroundNumeral = (
    <text
      x="6"
      y="102"
      fill={`url(#${numGradId})`}
      fontSize="115"
      fontWeight="800"
      fontFamily="Plus Jakarta Sans, DM Sans, system-ui, sans-serif"
    >
      {stepNumber}
    </text>
  );

  const groundingBase = (
    <rect x="28" y="156" width="174" height="6" rx="3" fill="#185a32" />
  );

  const floatingCheckBadge = (cx = 192, cy = 46) => (
    <g>
      <circle cx={cx} cy={cy} r="16" fill="#2ecc71" />
      <path
        d={`M${cx - 6} ${cy + 0.5}L${cx - 1.5} ${cy + 5}L${cx + 7} ${cy - 4.5}`}
        fill="none"
        stroke="#ffffff"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </g>
  );

  const floatingShieldBadge = (cx = 192, cy = 46) => (
    <g>
      <circle cx={cx} cy={cy} r="16" fill="#2ecc71" />
      <path
        d={`M${cx} ${cy - 8.5}L${cx + 7} ${cy - 5.5}V${cy + 0.5}C${cx + 7} ${cy + 5} ${cx + 3.8} ${cy + 7.8} ${cx} ${cy + 9.2}C${cx - 3.8} ${cy + 7.8} ${cx - 7} ${cy + 5} ${cx - 7} ${cy + 0.5}V${cy - 5.5}L${cx} ${cy - 8.5}Z`}
        fill="#ffffff"
      />
      <path
        d={`M${cx - 3} ${cy + 0.5}L${cx - 0.8} ${cy + 2.8}L${cx + 3.4} ${cy - 2}`}
        fill="none"
        stroke="#309255"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </g>
  );

  switch (id) {
    case 'sale-deed':
      return (
        <svg viewBox="0 0 220 180" fill="none" className="w-[220px] h-[180px]" aria-hidden="true">
          {sharedDefs}
          {backgroundNumeral}

          {/* Left flanking lighter gradient-mint parent deed sheet */}
          <rect x="44" y="48" width="42" height="100" rx="6" fill={`url(#${lightGradId})`} />
          <rect x="52" y="64" width="24" height="3.2" rx="1.6" fill="#185a32" opacity="0.48" />
          <rect x="52" y="75" width="20" height="3.2" rx="1.6" fill="#185a32" opacity="0.35" />
          <rect x="52" y="86" width="26" height="3.2" rx="1.6" fill="#185a32" opacity="0.28" />

          {/* Right flanking lighter gradient-mint parent deed sheet */}
          <rect x="148" y="48" width="42" height="100" rx="6" fill={`url(#${lightGradId})`} />
          <rect x="157" y="64" width="24" height="3.2" rx="1.6" fill="#185a32" opacity="0.48" />
          <rect x="157" y="75" width="18" height="3.2" rx="1.6" fill="#185a32" opacity="0.35" />
          <rect x="157" y="86" width="24" height="3.2" rx="1.6" fill="#185a32" opacity="0.28" />

          {/* Center darkest emerald primary Sale Deed card (Step 2 Housing.com staggered card motif) */}
          <rect x="89" y="34" width="56" height="118" rx="8" fill={`url(#${deepGradId})`} />
          <rect x="101" y="54" width="32" height="3.5" rx="1.75" fill="#c3eed3" opacity="0.92" />
          <rect x="101" y="68" width="26" height="3.5" rx="1.75" fill="#c3eed3" opacity="0.72" />
          <rect x="101" y="82" width="32" height="3.5" rx="1.75" fill="#c3eed3" opacity="0.56" />
          <rect x="101" y="96" width="22" height="3.5" rx="1.75" fill="#c3eed3" opacity="0.45" />

          {/* Bright green circular checkmark badge inside center deed */}
          <circle cx="117" cy="126" r="11" fill="#2ecc71" />
          <path
            d="M112.5 126L115.6 129.2L121.8 122.8"
            fill="none"
            stroke="#ffffff"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {groundingBase}
          {floatingCheckBadge(190, 48)}
        </svg>
      );

    case 'encumbrance':
      return (
        <svg viewBox="0 0 220 180" fill="none" className="w-[220px] h-[180px]" aria-hidden="true">
          {sharedDefs}
          {backgroundNumeral}

          {/* Wide rounded emerald-framed sub-registrar ledger screen */}
          <rect x="40" y="42" width="150" height="114" rx="12" fill="#185a32" />
          <rect x="44" y="46" width="142" height="106" rx="9" fill={`url(#${softGradId})`} />

          {/* Top ledger header bar */}
          <rect x="54" y="56" width="122" height="18" rx="6" fill={`url(#${deepGradId})`} />
          <rect x="64" y="63" width="46" height="4" rx="2" fill="#c3eed3" />
          <rect x="138" y="62.5" width="28" height="5" rx="2.5" fill="#74d498" />

          {/* Soft gradient-mint property ledger rows */}
          {[82, 102, 122].map((y, idx) => (
            <g key={y}>
              <rect
                x="54"
                y={y}
                width="122"
                height="14"
                rx="5"
                fill={idx === 0 ? `url(#${lightGradId})` : '#ffffff'}
                opacity={idx === 0 ? 0.92 : 0.96}
              />
              <circle cx="64" cy={y + 7} r="4.2" fill={idx === 0 ? '#185a32' : '#309255'} />
              <path
                d={`M62.2 ${y + 7}L63.6 ${y + 8.5}L66 ${y + 5.7}`}
                fill="none"
                stroke="#ffffff"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <rect
                x="74"
                y={y + 5}
                width={idx === 1 ? 66 : 54}
                height="4"
                rx="2"
                fill="#185a32"
                opacity={idx === 0 ? 0.55 : 0.25}
              />
              <rect
                x="148"
                y={y + 4.5}
                width="20"
                height="5"
                rx="2.5"
                fill={`url(#${midGradId})`}
                opacity="0.7"
              />
            </g>
          ))}

          {groundingBase}
          {floatingCheckBadge(190, 46)}
        </svg>
      );

    case 'patta-chitta':
      return (
        <svg viewBox="0 0 220 180" fill="none" className="w-[220px] h-[180px]" aria-hidden="true">
          {sharedDefs}
          {backgroundNumeral}

          {/* Gradient-emerald land survey plot grid card */}
          <rect x="42" y="48" width="146" height="106" rx="12" fill={`url(#${softGradId})`} />

          {/* Survey plot grid blocks (zero strokes, pure gradient fills) */}
          <rect x="52" y="58" width="54" height="40" rx="6" fill={`url(#${lightGradId})`} />
          <rect x="112" y="58" width="66" height="40" rx="6" fill={`url(#${midGradId})`} opacity="0.42" />
          <rect x="52" y="104" width="76" height="40" rx="6" fill={`url(#${midGradId})`} opacity="0.28" />
          <rect x="134" y="104" width="44" height="40" rx="6" fill={`url(#${lightGradId})`} />

          {/* Subtle plot parcel indicator bars */}
          <rect x="60" y="70" width="24" height="3.2" rx="1.6" fill="#185a32" opacity="0.35" />
          <rect x="60" y="78" width="16" height="3.2" rx="1.6" fill="#185a32" opacity="0.22" />
          <rect x="142" y="122" width="24" height="3.2" rx="1.6" fill="#185a32" opacity="0.35" />

          {/* Smooth gradient-green map pin centered on surveyed land */}
          <ellipse cx="115" cy="124" rx="18" ry="5" fill="#185a32" opacity="0.18" />
          <path
            d="M115 44C99.5 44 87 56.5 87 72C87 91 115 120 115 120C115 120 143 91 143 72C143 56.5 130.5 44 115 44Z"
            fill={`url(#${deepGradId})`}
          />
          <circle cx="115" cy="71" r="11" fill="#c3eed3" />
          <circle cx="115" cy="71" r="5" fill="#2ecc71" />

          {groundingBase}
          {floatingCheckBadge(188, 50)}
        </svg>
      );

    case 'approved-plan':
      return (
        <svg viewBox="0 0 220 180" fill="none" className="w-[220px] h-[180px]" aria-hidden="true">
          {sharedDefs}
          {backgroundNumeral}

          {/* Rounded approval frame matching Housing.com Steps 1 & 3 laptop/screen aesthetic */}
          <rect x="40" y="42" width="150" height="114" rx="12" fill="#185a32" />
          <rect x="44" y="46" width="142" height="106" rx="9" fill="#f7fdf9" />

          {/* Soft ambient cloud behind roofline */}
          <rect x="58" y="54" width="28" height="8" rx="4" fill="#c3eed3" opacity="0.85" />
          <circle cx="68" cy="54" r="6" fill="#c3eed3" opacity="0.85" />

          {/* Smooth multi-tone gradient-emerald house silhouette (matching reference Step 1/3 building) */}
          {/* Left main gable facade */}
          <path d="M62 126V86L84 68L106 86V126H62Z" fill={`url(#${midGradId})`} />
          {/* Right roof wing */}
          <path d="M84 68H126L142 86H106L84 68Z" fill={`url(#${deepGradId})`} />
          <rect x="106" y="86" width="36" height="40" fill={`url(#${lightGradId})`} />
          {/* Lower porch / terrace wing */}
          <path d="M98 102H150L158 112H106L98 102Z" fill={`url(#${deepGradId})`} />
          <rect x="106" y="112" width="52" height="14" fill={`url(#${lightGradId})`} />
          {/* Crisp white-mint architectural windows */}
          <rect x="72" y="92" width="10" height="10" rx="1.8" fill="#ffffff" opacity="0.92" />
          <rect x="86" y="92" width="10" height="10" rx="1.8" fill="#ffffff" opacity="0.92" />
          <rect x="118" y="91" width="11" height="8" rx="1.5" fill="#ffffff" opacity="0.85" />
          <rect x="74" y="110" width="18" height="16" rx="2" fill="#e7f8ee" />
          {/* Slender soft-mint tree silhouette on right */}
          <path d="M166 126L171 98L176 126H166Z" fill={`url(#${lightGradId})`} />

          {/* Vibrant green APPROVED pill bar inside approval frame */}
          <rect x="70" y="132" width="90" height="16" rx="8" fill="#2ecc71" />
          <text
            x="115"
            y="143"
            textAnchor="middle"
            fill="#ffffff"
            fontSize="8.5"
            fontWeight="800"
            letterSpacing="0.8"
            fontFamily="Plus Jakarta Sans, DM Sans, system-ui, sans-serif"
          >
            APPROVED
          </text>

          {groundingBase}
          {floatingCheckBadge(190, 46)}
        </svg>
      );

    case 'tax-utility':
      return (
        <svg viewBox="0 0 220 180" fill="none" className="w-[220px] h-[180px]" aria-hidden="true">
          {sharedDefs}
          {backgroundNumeral}

          {/* Left flanking gradient-mint water utility bill card */}
          <rect x="44" y="50" width="44" height="100" rx="7" fill={`url(#${lightGradId})`} />
          <path
            d="M66 72C66 72 56 84 56 90.5C56 96 60.5 100 66 100C71.5 100 76 96 76 90.5C76 84 66 72 66 72Z"
            fill={`url(#${deepGradId})`}
          />
          <rect x="54" y="114" width="24" height="3.2" rx="1.6" fill="#185a32" opacity="0.45" />
          <rect x="57" y="124" width="18" height="3.2" rx="1.6" fill="#185a32" opacity="0.28" />

          {/* Right flanking gradient-mint electricity utility bill card */}
          <rect x="146" y="50" width="44" height="100" rx="7" fill={`url(#${lightGradId})`} />
          <path
            d="M170 72L159 89H167.5L165 102L177 84.5H168.5L170 72Z"
            fill={`url(#${deepGradId})`}
          />
          <rect x="156" y="114" width="24" height="3.2" rx="1.6" fill="#185a32" opacity="0.45" />
          <rect x="159" y="124" width="18" height="3.2" rx="1.6" fill="#185a32" opacity="0.28" />

          {/* Center deep-emerald municipal property tax receipt card */}
          <rect x="90" y="36" width="54" height="116" rx="8" fill={`url(#${deepGradId})`} />
          <rect x="102" y="54" width="30" height="3.5" rx="1.75" fill="#c3eed3" opacity="0.95" />
          <rect x="102" y="67" width="22" height="3.5" rx="1.75" fill="#c3eed3" opacity="0.7" />
          <rect x="102" y="80" width="30" height="3.5" rx="1.75" fill="#c3eed3" opacity="0.55" />

          {/* White checkmark inside bright green circle */}
          <circle cx="117" cy="118" r="12" fill="#2ecc71" />
          <path
            d="M112 118L115.4 121.5L122.4 114.5"
            fill="none"
            stroke="#ffffff"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {groundingBase}
          {floatingCheckBadge(190, 48)}
        </svg>
      );

    case 'society-noc':
      return (
        <svg viewBox="0 0 220 180" fill="none" className="w-[220px] h-[180px]" aria-hidden="true">
          {sharedDefs}
          {backgroundNumeral}

          {/* Gradient-emerald apartment complex silhouette */}
          <rect x="44" y="46" width="76" height="110" rx="8" fill={`url(#${deepGradId})`} />
          <rect x="56" y="38" width="52" height="10" rx="4" fill={`url(#${midGradId})`} />
          {/* Apartment windows grid */}
          {[60, 80, 100, 120].map((y) => (
            <g key={y}>
              <rect x="56" y={y} width="14" height="11" rx="2.5" fill="#c3eed3" opacity="0.9" />
              <rect x="76" y={y} width="14" height="11" rx="2.5" fill="#c3eed3" opacity="0.72" />
              <rect x="96" y={y} width="14" height="11" rx="2.5" fill="#c3eed3" opacity="0.9" />
            </g>
          ))}
          <rect x="73" y="138" width="18" height="18" rx="3" fill="#74d498" />

          {/* Overlapping soft-mint Association NOC certificate card */}
          <rect x="108" y="64" width="84" height="90" rx="10" fill={`url(#${lightGradId})`} />
          <rect x="118" y="76" width="44" height="7" rx="3.5" fill="#185a32" />
          <rect x="118" y="92" width="60" height="4" rx="2" fill="#185a32" opacity="0.4" />
          <rect x="118" y="103" width="48" height="4" rx="2" fill="#185a32" opacity="0.28" />
          <rect x="118" y="114" width="54" height="4" rx="2" fill="#185a32" opacity="0.22" />

          {/* Bottom NOC verified ribbon pill */}
          <rect x="118" y="128" width="46" height="16" rx="8" fill="#2ecc71" />
          <text
            x="141"
            y="139"
            textAnchor="middle"
            fill="#ffffff"
            fontSize="8.5"
            fontWeight="800"
            letterSpacing="0.8"
            fontFamily="Plus Jakarta Sans, DM Sans, system-ui, sans-serif"
          >
            NOC
          </text>

          {groundingBase}
          {floatingShieldBadge(190, 56)}
        </svg>
      );

    case 'loan-foreclosure':
      return (
        <svg viewBox="0 0 220 180" fill="none" className="w-[220px] h-[180px]" aria-hidden="true">
          {sharedDefs}
          {backgroundNumeral}

          {/* Multi-pillar gradient-emerald bank facade (zero strokes) */}
          <path d="M40 72L98 38L156 72H40Z" fill={`url(#${deepGradId})`} />
          <circle cx="98" cy="57" r="5" fill="#c3eed3" />
          <rect x="46" y="72" width="104" height="8" rx="2.5" fill={`url(#${midGradId})`} />

          {/* 4 smooth gradient bank columns */}
          {[54, 78, 102, 126].map((x) => (
            <rect
              key={x}
              x={x}
              y="80"
              width="12"
              height="66"
              rx="2"
              fill={`url(#${lightGradId})`}
            />
          ))}
          <rect x="44" y="146" width="108" height="10" rx="3" fill={`url(#${deepGradId})`} />

          {/* Overlapping soft-mint loan clearance statement card */}
          <rect x="114" y="76" width="78" height="78" rx="10" fill={`url(#${softGradId})`} />
          <rect x="125" y="88" width="46" height="6" rx="3" fill="#185a32" />
          <rect x="125" y="102" width="54" height="4" rx="2" fill="#309255" opacity="0.45" />
          <rect x="125" y="113" width="40" height="4" rx="2" fill="#309255" opacity="0.3" />
          <rect x="125" y="128" width="52" height="16" rx="8" fill={`url(#${midGradId})`} />
          <text
            x="151"
            y="139"
            textAnchor="middle"
            fill="#ffffff"
            fontSize="8.5"
            fontWeight="800"
            letterSpacing="0.8"
            fontFamily="Plus Jakarta Sans, DM Sans, system-ui, sans-serif"
          >
            NOC
          </text>

          {groundingBase}
          {floatingCheckBadge(190, 68)}
        </svg>
      );

    case 'id-pan':
      return (
        <svg viewBox="0 0 220 180" fill="none" className="w-[220px] h-[180px]" aria-hidden="true">
          {sharedDefs}
          {backgroundNumeral}

          {/* Back soft-mint PAN card */}
          <rect x="74" y="42" width="116" height="74" rx="10" fill={`url(#${lightGradId})`} />
          <rect x="74" y="42" width="116" height="18" rx="10" fill={`url(#${midGradId})`} />
          <rect x="86" y="72" width="54" height="4.5" rx="2.25" fill="#185a32" opacity="0.45" />
          <rect x="86" y="84" width="38" height="4.5" rx="2.25" fill="#185a32" opacity="0.28" />
          <rect x="156" y="70" width="22" height="22" rx="4" fill="#ffffff" opacity="0.85" />

          {/* Front deep-emerald Seller Identity Proof card */}
          <rect x="42" y="76" width="124" height="76" rx="10" fill={`url(#${deepGradId})`} />
          {/* Avatar badge */}
          <rect x="54" y="90" width="34" height="46" rx="7" fill={`url(#${lightGradId})`} />
          <circle cx="71" cy="105" r="7.5" fill="#185a32" />
          <path
            d="M59.5 128C59.5 121 64.5 117 71 117C77.5 117 82.5 121 82.5 128H59.5Z"
            fill="#185a32"
          />
          {/* Clean white horizontal detail bars */}
          <rect x="98" y="95" width="54" height="5.5" rx="2.75" fill="#ffffff" opacity="0.95" />
          <rect x="98" y="109" width="42" height="4.5" rx="2.25" fill="#c3eed3" opacity="0.82" />
          <rect x="98" y="121" width="48" height="4.5" rx="2.25" fill="#74d498" opacity="0.75" />

          {groundingBase}
          {floatingCheckBadge(190, 44)}
        </svg>
      );
  }
}

const AUTO_PLAY_MS = 2000;

export function DocumentsShowcaseSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isInView, setIsInView] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [timerResetKey, setTimerResetKey] = useState(0);

  const sectionRef = useRef<HTMLElement | null>(null);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);
  const total = SELLER_DOCUMENT_SLIDES.length;

  // Detect when section enters/leaves viewport for scroll-triggered auto-play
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
      { threshold: 0.2 }
    );

    observer.observe(target);
    return () => observer.disconnect();
  }, []);

  // Automatic 2-second slide progression while in view & unhovered; resets on manual navigation
  useEffect(() => {
    if (!isInView || isPaused) {
      return;
    }

    const intervalId = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, AUTO_PLAY_MS);

    return () => window.clearInterval(intervalId);
  }, [isInView, isPaused, timerResetKey, total]);

  const goToPrevManual = useCallback(() => {
    setActiveIndex((prev) => (prev === 0 ? total - 1 : prev - 1));
    setTimerResetKey((prev) => prev + 1);
  }, [total]);

  const goToNextManual = useCallback(() => {
    setActiveIndex((prev) => (prev === total - 1 ? 0 : prev + 1));
    setTimerResetKey((prev) => prev + 1);
  }, [total]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      goToPrevManual();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      goToNextManual();
    }
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    const touch = e.touches[0];
    if (!touch) return;
    touchStartRef.current = { x: touch.clientX, y: touch.clientY };
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    const start = touchStartRef.current;
    touchStartRef.current = null;
    const touch = e.changedTouches[0];
    if (!start || !touch) return;

    const deltaX = touch.clientX - start.x;
    const deltaY = touch.clientY - start.y;

    if (Math.abs(deltaX) > 40 && Math.abs(deltaX) > Math.abs(deltaY)) {
      if (deltaX < 0) goToNextManual();
      else goToPrevManual();
    }
  };

  const scrollToSellingGuide = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const target = document.getElementById('how-to-sell');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const activeDoc = SELLER_DOCUMENT_SLIDES[activeIndex];
  const formattedTotal = String(total).padStart(2, '0');

  return (
    <section
      ref={sectionRef}
      id="documents"
      aria-labelledby="documents-heading"
      className="py-9 sm:py-12 bg-white border-y border-[#d5eee0] scroll-mt-20"
    >
      <div
        className="w-full max-w-[1140px] mx-auto px-4 sm:px-6 outline-none"
        onKeyDown={handleKeyDown}
      >
        {/* Centered Header */}
        <div className="text-center">
          <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-[#e7f8ee] text-[#309255] text-[12px] font-bold uppercase tracking-[0.08em]">
            SELLER CHECKLIST
          </span>

          <h2
            id="documents-heading"
            className="text-2xl sm:text-3xl font-bold text-[#212832] tracking-tight mt-3"
          >
            Documents Generally Required to Sell
          </h2>

          <p className="text-sm sm:text-[15px] text-[#52565b] max-w-[680px] mx-auto mt-2.5 leading-relaxed">
            Keep these essential ownership, tax, and approval records ready before finalizing a
            buyer. Requirements vary by property—confirm the exact list with a property lawyer.
          </p>
        </div>

        {/* Live region announcing active document */}
        <p className="sr-only" aria-live="polite" aria-atomic="true">
          Document {activeIndex + 1} of {total}: {activeDoc.title}
        </p>

        {/* Outer Side Arrows + Smooth Horizontal Sliding Split Card */}
        <div
          className="mt-7"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <div className="flex items-center gap-5">
            {/* Left Outer Circular Previous Button (Desktop / Tablet) */}
            <button
              type="button"
              onClick={goToPrevManual}
              aria-label="Previous document"
              className="hidden md:flex w-11 h-11 rounded-full bg-white border border-[#309255] text-[#309255] hover:bg-[#e7f8ee] active:scale-[0.97] items-center justify-center shrink-0 transition-all duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#309255]"
            >
              <ChevronLeft className="w-5 h-5" strokeWidth={2.2} aria-hidden="true" />
            </button>

            {/* Horizontal Sliding Viewport Card (All 8 Slides Mounted in DOM for Full SEO Indexability) */}
            <div
              className="flex-1 min-w-0 bg-white border border-[#d5eee0] rounded-[20px] shadow-[0_12px_30px_rgba(48,146,85,0.06)] overflow-hidden"
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
            >
              <div
                data-doc-slide={activeIndex}
                className="doc-carousel-track items-stretch"
              >
                {SELLER_DOCUMENT_SLIDES.map((doc, idx) => {
                  const isActive = idx === activeIndex;
                  const formattedNum = String(idx + 1).padStart(2, '0');
                  return (
                    <article
                      key={doc.id}
                      aria-hidden={!isActive ? true : undefined}
                      className="w-full shrink-0 grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] items-stretch"
                    >
                      {/* Left Content Area */}
                      <div className="p-6 sm:p-9 flex flex-col justify-between">
                        <div>
                          <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#e7f8ee] text-[#309255] text-[12px] font-bold tabular-nums">
                            Document {formattedNum} of {formattedTotal}
                          </span>

                          <h3 className="text-[22px] sm:text-[24px] font-bold text-[#212832] tracking-tight leading-snug mt-3.5">
                            {doc.title}
                          </h3>

                          <p className="text-[15px] text-[#52565b] leading-[1.65] mt-2.5">
                            {doc.description}
                          </p>

                          <div className="mt-[18px] bg-[#f6fcf8] border-l-[3px] border-l-[#309255] px-4 py-3 rounded-[8px]">
                            <p className="text-[13.5px] leading-relaxed text-[#52565b]">
                              <span className="font-bold text-[#309255]">Key Check: </span>
                              {doc.keyCheck}
                            </p>
                          </div>
                        </div>

                        {/* Subtle Bottom Help Link (No Bottom Arrows Inside Card) */}
                        <div className="mt-6 pt-4 border-t border-[#eaf4ee]">
                          <a
                            href="#how-to-sell"
                            onClick={scrollToSellingGuide}
                            tabIndex={isActive ? 0 : -1}
                            className="group inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#309255] hover:text-[#267a46] transition-colors whitespace-nowrap"
                          >
                            Need help with documents? View selling guide
                            <ArrowRight
                              className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5"
                              aria-hidden="true"
                            />
                          </a>
                        </div>
                      </div>

                      {/* Right Illustration Area with Oversized Faded Step Numeral 1–8 Behind Vector */}
                      <div className="bg-[#f3fcf7] border-t lg:border-t-0 lg:border-l border-[#e3f4ea] p-6 sm:p-8 flex flex-col justify-between items-center gap-3 min-h-[290px]">
                        <span className="self-end inline-flex items-center px-3.5 py-[5px] rounded-full bg-white border border-[#cfe8d8] text-[#309255] text-[12px] font-semibold whitespace-nowrap">
                          {doc.appliesTo}
                        </span>

                        <div className="my-auto flex items-center justify-center py-1">
                          <DocumentVectorIllustration id={doc.id} stepNumber={idx + 1} />
                        </div>

                        <div aria-hidden="true" className="h-1" />
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>

            {/* Right Outer Circular Next Button (Desktop / Tablet) */}
            <button
              type="button"
              onClick={goToNextManual}
              aria-label="Next document"
              className="hidden md:flex w-11 h-11 rounded-full bg-[#309255] hover:bg-[#267a46] text-white active:scale-[0.97] items-center justify-center shrink-0 shadow-xs transition-all duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#309255]"
            >
              <ChevronRight className="w-5 h-5" strokeWidth={2.2} aria-hidden="true" />
            </button>
          </div>

          {/* Mobile-Only Centered Arrow Buttons Below Card */}
          <div className="mt-5 flex md:hidden items-center justify-center gap-3">
            <button
              type="button"
              onClick={goToPrevManual}
              aria-label="Previous document"
              className="w-11 h-11 rounded-full bg-white border border-[#309255] text-[#309255] hover:bg-[#e7f8ee] active:scale-[0.97] flex items-center justify-center transition-all duration-150 cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" strokeWidth={2.2} aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={goToNextManual}
              aria-label="Next document"
              className="w-11 h-11 rounded-full bg-[#309255] hover:bg-[#267a46] text-white active:scale-[0.97] flex items-center justify-center shadow-xs transition-all duration-150 cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" strokeWidth={2.2} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
