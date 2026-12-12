import { useEffect, useState, type FormEvent } from 'react';
import {
  ArrowRightLeft,
  Calculator,
  CheckCircle2,
  MapPin,
  ShieldCheck,
  X,
} from 'lucide-react';
import {
  ALL_CHENNAI_LOCALITY_OPTIONS,
  PROPERTY_CATEGORIES,
  type LocalityInfo,
  type PropertyCategoryId,
} from '../data/propertyData';
import { ResilientImage } from './ResilientImage';

interface ModalShellProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  maxWidth?: string;
  children: React.ReactNode;
}

function ModalShell({
  isOpen,
  onClose,
  title,
  subtitle,
  maxWidth = 'max-w-xl',
  children,
}: ModalShellProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/55 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      onClick={onClose}
    >
      <div
        className={`w-full ${maxWidth} bg-white rounded-2xl border border-[#d5eee0] shadow-2xl overflow-hidden max-h-[90vh] flex flex-col`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 px-6 py-5 border-b border-[#d5eee0]">
          <div>
            <h3 id="modal-title" className="text-lg sm:text-xl font-bold text-[#212832]">
              {title}
            </h3>
            {subtitle && <p className="text-sm text-[#7c8187] mt-1">{subtitle}</p>}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="w-9 h-9 rounded-lg flex items-center justify-center text-[#7c8187] hover:bg-[#e7f8ee] hover:text-[#212832] transition-colors cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="p-6 overflow-y-auto">{children}</div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 1. Post Your Property Modal                                                */
/* -------------------------------------------------------------------------- */

interface PostPropertyModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultCategory: PropertyCategoryId;
  defaultLocality?: string;
}

export function PostPropertyModal({
  isOpen,
  onClose,
  defaultCategory,
  defaultLocality,
}: PostPropertyModalProps) {
  const [category, setCategory] = useState<PropertyCategoryId>(defaultCategory);
  const [locality, setLocality] = useState<string>(defaultLocality || 'Anna Nagar');
  const [area, setArea] = useState<string>('');
  const [areaUnit, setAreaUnit] = useState<'sq.ft' | 'cents' | 'grounds' | 'acres'>('sq.ft');
  const [askingPrice, setAskingPrice] = useState<string>('');
  const [ownerName, setOwnerName] = useState<string>('');
  const [phone, setPhone] = useState<string>('');
  const [notes, setNotes] = useState<string>('');
  const [error, setError] = useState<string>('');
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen) {
      setCategory(defaultCategory);
      if (defaultLocality) {
        const matched = ALL_CHENNAI_LOCALITY_OPTIONS.find((loc) =>
          loc.toLowerCase().startsWith(defaultLocality.toLowerCase())
        );
        setLocality(matched || defaultLocality);
      }
      setError('');
      setSubmittedRef(null);
    }
  }, [isOpen, defaultCategory, defaultLocality]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleanedPhone = phone.replace(/\D/g, '');
    if (!ownerName.trim()) {
      setError('Please enter the property owner name.');
      return;
    }
    if (cleanedPhone.length !== 10) {
      setError('Please enter a valid 10-digit Indian mobile number.');
      return;
    }
    if (!area.trim() || Number(area) <= 0) {
      setError('Please enter a valid property area.');
      return;
    }
    if (!askingPrice.trim()) {
      setError('Please enter your expected asking price.');
      return;
    }
    setError('');
    const refId = `MV-CHN-${Math.floor(100000 + Math.random() * 900000)}`;
    setSubmittedRef(refId);
  };

  const resetAndClose = () => {
    setArea('');
    setAskingPrice('');
    setOwnerName('');
    setPhone('');
    setNotes('');
    setError('');
    setSubmittedRef(null);
    onClose();
  };

  return (
    <ModalShell
      isOpen={isOpen}
      onClose={resetAndClose}
      title="Post Your Property in Chennai"
      subtitle="Share accurate property details so verified Chennai buyers can contact you directly."
      maxWidth="max-w-2xl"
    >
      {submittedRef ? (
        <div className="py-4 text-center space-y-4">
          <div className="w-14 h-14 rounded-full bg-[#e7f8ee] text-[#309255] flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-8 h-8" />
          </div>
          <div className="space-y-1.5">
            <h4 className="text-xl font-bold text-slate-900">Listing Submitted for Review</h4>
            <p className="text-sm text-slate-600 max-w-md mx-auto">
              Your property in <span className="font-semibold text-slate-900">{locality}</span> has
              been queued for verification. Reference:{' '}
              <span className="font-mono font-semibold text-[#309255]">{submittedRef}</span>.
            </p>
          </div>
          <div className="bg-[#f6fcf8] border border-[#d5eee0] rounded-xl p-4 text-left text-sm text-slate-600 max-w-md mx-auto space-y-1.5">
            <p>
              <span className="font-semibold text-slate-800">Property Type:</span>{' '}
              {PROPERTY_CATEGORIES.find((c) => c.id === category)?.tabLabel}
            </p>
            <p>
              <span className="font-semibold text-slate-800">Size:</span>{' '}
              <span className="tabular-nums">
                {area} {areaUnit}
              </span>
            </p>
            <p>
              <span className="font-semibold text-slate-800">Asking Price:</span>{' '}
              <span className="tabular-nums">{askingPrice}</span>
            </p>
            <p>
              <span className="font-semibold text-slate-800">Owner Contact:</span> {ownerName} (
              <span className="tabular-nums">+91 {phone.replace(/\D/g, '')}</span>)
            </p>
          </div>
          <div className="pt-2">
            <button
              type="button"
              onClick={resetAndClose}
              className="px-6 py-2.5 text-sm font-semibold text-white bg-[#309255] hover:bg-[#267a46] rounded-xl transition-colors cursor-pointer"
            >
              Done
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-5" noValidate>
          {/* Property Type Selector */}
          <div>
            <label className="block text-sm font-semibold text-slate-800 mb-2">
              What are you selling?
            </label>
            <div className="grid grid-cols-2 gap-2">
              {PROPERTY_CATEGORIES.map((item) => {
                const active = category === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setCategory(item.id)}
                    className={`px-3.5 py-2.5 text-left rounded-xl border text-sm font-medium transition-all cursor-pointer ${
                      active
                        ? 'bg-[#e7f8ee] border-[#309255] text-[#309255] shadow-2xs'
                        : 'bg-white border-slate-200 text-slate-700 hover:border-slate-300'
                    }`}
                  >
                    {item.shortTitle}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Locality & Area */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="post-locality" className="block text-sm font-semibold text-slate-800 mb-1.5">
                Chennai Locality
              </label>
              <select
                id="post-locality"
                value={locality}
                onChange={(e) => setLocality(e.target.value)}
                className="w-full h-11 px-3.5 rounded-xl border border-slate-300 bg-white text-sm text-slate-900 focus:border-[#309255] focus:outline-none"
              >
                {ALL_CHENNAI_LOCALITY_OPTIONS.map((loc) => (
                  <option key={loc} value={loc}>
                    {loc}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="post-area" className="block text-sm font-semibold text-slate-800 mb-1.5">
                Property Size
              </label>
              <div className="flex gap-2">
                <input
                  id="post-area"
                  type="number"
                  min="1"
                  placeholder="e.g. 1200"
                  value={area}
                  onChange={(e) => setArea(e.target.value)}
                  className="w-full h-11 px-3.5 rounded-xl border border-slate-300 text-sm text-slate-900 tabular-nums focus:border-[#309255] focus:outline-none"
                />
                <select
                  aria-label="Area unit"
                  value={areaUnit}
                  onChange={(e) =>
                    setAreaUnit(e.target.value as 'sq.ft' | 'cents' | 'grounds' | 'acres')
                  }
                  className="h-11 px-2.5 rounded-xl border border-slate-300 bg-white text-sm text-slate-800 focus:border-[#309255] focus:outline-none"
                >
                  <option value="sq.ft">sq.ft</option>
                  <option value="cents">cents</option>
                  <option value="grounds">grounds</option>
                  <option value="acres">acres</option>
                </select>
              </div>
            </div>
          </div>

          {/* Asking Price & Owner Name */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="post-price" className="block text-sm font-semibold text-slate-800 mb-1.5">
                Expected Asking Price (₹)
              </label>
              <input
                id="post-price"
                type="text"
                placeholder="e.g. ₹85 Lakhs or ₹1.4 Cr"
                value={askingPrice}
                onChange={(e) => setAskingPrice(e.target.value)}
                className="w-full h-11 px-3.5 rounded-xl border border-slate-300 text-sm text-slate-900 tabular-nums focus:border-[#309255] focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="post-owner" className="block text-sm font-semibold text-slate-800 mb-1.5">
                Owner Name
              </label>
              <input
                id="post-owner"
                type="text"
                placeholder="e.g. Karthik Subramanian"
                value={ownerName}
                onChange={(e) => setOwnerName(e.target.value)}
                className="w-full h-11 px-3.5 rounded-xl border border-slate-300 text-sm text-slate-900 focus:border-[#309255] focus:outline-none"
              />
            </div>
          </div>

          {/* Phone & Key Details */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="post-phone" className="block text-sm font-semibold text-slate-800 mb-1.5">
                Mobile Number (+91)
              </label>
              <input
                id="post-phone"
                type="tel"
                inputMode="numeric"
                maxLength={10}
                placeholder="10-digit mobile number"
                value={phone}
                onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
                className="w-full h-11 px-3.5 rounded-xl border border-slate-300 text-sm text-slate-900 tabular-nums focus:border-[#309255] focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="post-notes" className="block text-sm font-semibold text-slate-800 mb-1.5">
                Key Highlights (Optional)
              </label>
              <input
                id="post-notes"
                type="text"
                placeholder="e.g. East facing, CMDA approved, covered parking"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="w-full h-11 px-3.5 rounded-xl border border-slate-300 text-sm text-slate-900 focus:border-[#309255] focus:outline-none"
              />
            </div>
          </div>

          {error && (
            <p role="alert" className="text-sm text-red-700 bg-red-50 border border-red-200 rounded-xl px-3.5 py-2.5">
              {error}
            </p>
          )}

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2 border-t border-slate-100">
            <span className="inline-flex items-center gap-1.5 text-xs text-slate-500">
              <ShieldCheck className="w-4 h-4 text-[#309255] shrink-0" />
              Reviewed before publishing to protect owner privacy
            </span>
            <button
              type="submit"
              className="px-6 py-3 text-sm font-semibold text-white bg-[#309255] hover:bg-[#267a46] rounded-xl transition-colors cursor-pointer whitespace-nowrap"
            >
              Submit Listing for Approval
            </button>
          </div>
        </form>
      )}
    </ModalShell>
  );
}

/* -------------------------------------------------------------------------- */
/* 2. Tamil Nadu Stamp Duty & Registration Calculator                         */
/* -------------------------------------------------------------------------- */

interface SimpleModalProps {
  isOpen: boolean;
  onClose: () => void;
}

function formatINR(value: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(value);
}

export function StampDutyCalculatorModal({ isOpen, onClose }: SimpleModalProps) {
  const [propertyValue, setPropertyValue] = useState<number>(8500000);

  const stampDuty = Math.round(propertyValue * 0.07);
  const registrationFee = Math.round(propertyValue * 0.02);
  const totalCharges = stampDuty + registrationFee;
  const tdsApplicable = propertyValue >= 5000000;
  const tdsAmount = tdsApplicable ? Math.round(propertyValue * 0.01) : 0;

  return (
    <ModalShell
      isOpen={isOpen}
      onClose={onClose}
      title="Tamil Nadu Stamp Duty & Registration Estimator"
      subtitle="Indicative Chennai sale deed charges based on standard Tamil Nadu rates (7% Stamp Duty + 2% Registration)."
    >
      <div className="space-y-5">
        <div>
          <div className="flex items-center justify-between mb-2">
            <label htmlFor="sd-value" className="text-sm font-semibold text-slate-800">
              Sale Consideration / Guideline Value
            </label>
            <span className="text-base font-bold text-[#309255] tabular-nums">
              {formatINR(propertyValue)}
            </span>
          </div>
          <input
            id="sd-value"
            type="range"
            min={1000000}
            max={50000000}
            step={100000}
            value={propertyValue}
            onChange={(e) => setPropertyValue(Number(e.target.value))}
            className="w-full accent-[#309255] cursor-pointer"
          />
          <div className="flex justify-between text-xs text-slate-500 mt-1 tabular-nums">
            <span>₹10 Lakh</span>
            <span>₹2.5 Cr</span>
            <span>₹5 Cr</span>
          </div>
        </div>

        <div>
          <label htmlFor="sd-input" className="block text-xs font-medium text-slate-600 mb-1">
            Or enter exact amount (₹)
          </label>
          <input
            id="sd-input"
            type="number"
            min={100000}
            step={50000}
            value={propertyValue}
            onChange={(e) => setPropertyValue(Math.max(0, Number(e.target.value)))}
            className="w-full h-11 px-3.5 rounded-xl border border-slate-300 text-sm font-medium text-slate-900 tabular-nums focus:border-[#309255] focus:outline-none"
          />
        </div>

        <div className="bg-[#f6fcf8] border border-[#d5eee0] rounded-xl p-4 space-y-3">
          <div className="flex items-center justify-between text-sm">
            <span className="text-slate-600">Stamp Duty (7%)</span>
            <span className="font-semibold text-slate-900 tabular-nums">
              {formatINR(stampDuty)}
            </span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-slate-600">Registration Fee (2%)</span>
            <span className="font-semibold text-slate-900 tabular-nums">
              {formatINR(registrationFee)}
            </span>
          </div>
          <div className="border-t border-slate-200 pt-3 flex items-center justify-between">
            <span className="text-sm font-bold text-slate-900 inline-flex items-center gap-1.5">
              <Calculator className="w-4 h-4 text-[#309255]" />
              Estimated Total (9%)
            </span>
            <span className="text-lg font-bold text-[#309255] tabular-nums">
              {formatINR(totalCharges)}
            </span>
          </div>
        </div>

        <div className="bg-[#e7f8ee]/70 border border-emerald-200/80 rounded-xl p-3.5 text-xs text-slate-700 space-y-1">
          <p>
            <span className="font-semibold text-slate-900">TDS Note (Section 194-IA):</span>{' '}
            {tdsApplicable
              ? `Since sale value is ₹50 Lakh or above, buyer typically deducts 1% TDS (${formatINR(tdsAmount)}) against seller PAN.`
              : '1% TDS under Section 194-IA applies only when property sale value is ₹50 Lakh or more.'}
          </p>
          <p className="text-slate-600">
            Stamp duty and registration are calculated on the higher of sale price or TNREGINET guideline value. Confirm exact charges with your Sub-Registrar Office.
          </p>
        </div>
      </div>
    </ModalShell>
  );
}

/* -------------------------------------------------------------------------- */
/* 3. Tamil Nadu Land Area Converter                                          */
/* -------------------------------------------------------------------------- */

const AREA_UNITS = [
  { id: 'sqft', label: 'Square Feet (sq.ft)', toSqFt: 1 },
  { id: 'ground', label: 'Ground (Chennai)', toSqFt: 2400 },
  { id: 'cent', label: 'Cent (Tamil Nadu)', toSqFt: 435.6 },
  { id: 'acre', label: 'Acre', toSqFt: 43560 },
  { id: 'sqmt', label: 'Square Meter (sq.m)', toSqFt: 10.7639 },
  { id: 'sqyd', label: 'Square Yard (sq.yd)', toSqFt: 9 },
] as const;

type AreaUnitId = (typeof AREA_UNITS)[number]['id'];

export function AreaConverterModal({ isOpen, onClose }: SimpleModalProps) {
  const [amount, setAmount] = useState<string>('1');
  const [fromUnit, setFromUnit] = useState<AreaUnitId>('ground');

  const numericAmount = Number(amount) || 0;
  const sourceFactor = AREA_UNITS.find((u) => u.id === fromUnit)?.toSqFt ?? 1;
  const totalSqFt = numericAmount * sourceFactor;

  return (
    <ModalShell
      isOpen={isOpen}
      onClose={onClose}
      title="Chennai & Tamil Nadu Area Converter"
      subtitle="Convert between Ground, Cent, Sq.Ft, Acre, and Square Meters accurately."
    >
      <div className="space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label htmlFor="area-value" className="block text-sm font-semibold text-slate-800 mb-1.5">
              Enter Value
            </label>
            <input
              id="area-value"
              type="number"
              min="0"
              step="any"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="w-full h-11 px-3.5 rounded-xl border border-slate-300 text-sm font-semibold text-slate-900 tabular-nums focus:border-[#309255] focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="area-unit" className="block text-sm font-semibold text-slate-800 mb-1.5">
              Unit
            </label>
            <select
              id="area-unit"
              value={fromUnit}
              onChange={(e) => setFromUnit(e.target.value as AreaUnitId)}
              className="w-full h-11 px-3.5 rounded-xl border border-slate-300 bg-white text-sm text-slate-900 focus:border-[#309255] focus:outline-none"
            >
              {AREA_UNITS.map((u) => (
                <option key={u.id} value={u.id}>
                  {u.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {AREA_UNITS.map((unit) => {
            const converted = totalSqFt / unit.toSqFt;
            const formatted =
              converted >= 100
                ? converted.toLocaleString('en-IN', { maximumFractionDigits: 2 })
                : converted.toLocaleString('en-IN', { maximumFractionDigits: 4 });
            const isSelected = unit.id === fromUnit;

            return (
              <div
                key={unit.id}
                className={`rounded-xl border px-4 py-3 ${
                  isSelected
                    ? 'bg-[#e7f8ee] border-[#309255]/40'
                    : 'bg-[#F8FAFC] border-slate-200'
                }`}
              >
                <div className="text-xs text-slate-500">{unit.label}</div>
                <div className="text-base font-bold text-slate-900 tabular-nums mt-0.5">
                  {formatted}
                </div>
              </div>
            );
          })}
        </div>

        <p className="text-xs text-slate-500 inline-flex items-center gap-1.5">
          <ArrowRightLeft className="w-3.5 h-3.5 text-[#309255] shrink-0" />
          Standard Chennai benchmark: 1 Ground = 2,400 sq.ft = 5.51 Cents.
        </p>
      </div>
    </ModalShell>
  );
}

/* -------------------------------------------------------------------------- */
/* 4. Chennai Locality Details Modal                                          */
/* -------------------------------------------------------------------------- */

interface LocalityDetailModalProps {
  locality: LocalityInfo | null;
  onClose: () => void;
  onPostInLocality: (localityName: string) => void;
}

export function LocalityDetailModal({
  locality,
  onClose,
  onPostInLocality,
}: LocalityDetailModalProps) {
  if (!locality) return null;

  return (
    <ModalShell
      isOpen={Boolean(locality)}
      onClose={onClose}
      title={`Selling Property in ${locality.name}`}
      subtitle={`${locality.zone} · Locality Guide`}
    >
      <div className="space-y-5">
        <div className="aspect-[16/9] rounded-xl overflow-hidden border border-slate-200">
          <ResilientImage
            src={locality.image}
            alt={locality.imageAlt}
            fallbackTitle={locality.name}
          />
        </div>

        <div className="bg-[#f6fcf8] border border-[#d5eee0] rounded-xl p-4">
          <div className="text-xs font-medium text-slate-500">Common property types sellers list</div>
          <div className="text-sm sm:text-[15px] font-semibold text-slate-900 mt-1">
            {locality.commonPropertyTypes}
          </div>
        </div>

        <div className="space-y-2.5 text-sm text-slate-600">
          <p>
            <span className="font-semibold text-slate-900">Buyer Demand:</span>{' '}
            {locality.demandProfile}
          </p>
          <p className="inline-flex items-start gap-2 bg-[#e7f8ee]/70 border border-emerald-200/70 rounded-xl p-3 text-xs text-slate-700">
            <MapPin className="w-4 h-4 text-[#309255] shrink-0 mt-0.5" />
            <span>{locality.sroNote}</span>
          </p>
        </div>

        <div className="flex flex-col sm:flex-row justify-end gap-2.5 pt-2 border-t border-slate-100">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2.5 text-sm font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors cursor-pointer"
          >
            Close
          </button>
          <button
            type="button"
            onClick={() => {
              const name = locality.name;
              onClose();
              onPostInLocality(name);
            }}
            className="px-5 py-2.5 text-sm font-semibold text-white bg-[#309255] hover:bg-[#267a46] rounded-xl transition-colors cursor-pointer"
          >
            Post Your Property in {locality.name}
          </button>
        </div>
      </div>
    </ModalShell>
  );
}
