import { useEffect, useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  CheckCircle2,
  Clock,
  MapPin,
  Phone,
  Sparkles,
  User,
  X,
} from 'lucide-react';
import {
  AVAILABLE_SLOTS,
  BRANCHES,
  CLINIC_INFO,
  SERVICES,
  buildWhatsAppUrl,
  type BranchName,
  type ClinicService,
  type DoctorProfile,
  type PreferredTime,
  type ServiceCategory,
} from '../data/clinicData';
import { useLanguage } from '../i18n/LanguageContext';
import {
  getBranchInfo,
  getBranchName,
  getCategoryLabel,
  getLocalizedDoctor,
  getLocalizedService,
  getPeriodLabel,
  getSlotLabel,
} from '../i18n/translations';
import { Reveal } from './Reveal';
import { WhatsAppIcon } from './WhatsAppIcon';

const CATEGORIES: ServiceCategory[] = [
  'الجلدية',
  'الليزر',
  'التجميل غير الجراحي',
  'العناية بالبشرة',
  'طب وتجميل الأسنان',
];

const TIMES: PreferredTime[] = ['صباحاً', 'مساءً'];

interface BookingSummary {
  reference: string;
  branch: BranchName;
  category: ServiceCategory;
  serviceId: string;
  preferredTime: PreferredTime;
  timeSlot: string;
  doctorId: string | null;
  fullName: string;
  phone: string;
}

interface BookingSectionProps {
  selectedService: ClinicService | null;
  selectedDoctor: DoctorProfile | null;
  onClearDoctor: () => void;
  highlightKey: number;
}

function normalizeDigits(input: string): string {
  return input
    .replace(/[٠-٩]/g, (d) => String(d.charCodeAt(0) - 0x0660))
    .replace(/[۰-۹]/g, (d) => String(d.charCodeAt(0) - 0x06f0))
    .replace(/[\s\-()]/g, '');
}

const EASE_SETTLE = [0.16, 1, 0.3, 1] as const;

export function BookingSection({
  selectedService,
  selectedDoctor,
  onClearDoctor,
  highlightKey,
}: BookingSectionProps) {
  const { copy, lang } = useLanguage();
  const [branch, setBranch] = useState<BranchName>('العليا');
  const [category, setCategory] = useState<ServiceCategory>('الجلدية');
  const [serviceId, setServiceId] = useState<string>(SERVICES[0].id);
  const [preferredTime, setPreferredTime] = useState<PreferredTime>('مساءً');
  const [timeSlot, setTimeSlot] = useState<string>('05:30 م');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [errors, setErrors] = useState<{ fullName?: boolean; phone?: boolean }>({});
  const [confirmation, setConfirmation] = useState<BookingSummary | null>(null);
  const [justSelectedNotice, setJustSelectedNotice] = useState(false);

  const servicesInCategory = SERVICES.filter((s) => s.category === category);
  const slotsForPeriod = AVAILABLE_SLOTS.filter((slot) => slot.period === preferredTime);

  useEffect(() => {
    if (!selectedService) return;
    setCategory(selectedService.category);
    setServiceId(selectedService.id);
    setJustSelectedNotice(true);
    const timer = window.setTimeout(() => setJustSelectedNotice(false), 2800);
    return () => window.clearTimeout(timer);
  }, [selectedService, highlightKey]);

  useEffect(() => {
    if (!selectedDoctor) return;
    if (selectedDoctor.branch.includes('الملقا')) {
      setBranch('الملقا');
    } else if (selectedDoctor.branch.includes('حطين') && !selectedDoctor.branch.includes('العليا')) {
      setBranch('حطين');
    } else if (selectedDoctor.branch.includes('العليا')) {
      setBranch('العليا');
    }
    if (selectedDoctor.id === 'dr-tariq') {
      setCategory('طب وتجميل الأسنان');
      const firstDental = SERVICES.find((s) => s.category === 'طب وتجميل الأسنان');
      if (firstDental) setServiceId(firstDental.id);
    } else if (selectedDoctor.id === 'dr-faisal') {
      setCategory('الليزر');
      const firstLaser = SERVICES.find((s) => s.category === 'الليزر');
      if (firstLaser) setServiceId(firstLaser.id);
    } else if (selectedDoctor.id === 'dr-reem') {
      setCategory('التجميل غير الجراحي');
      const firstAes = SERVICES.find((s) => s.category === 'التجميل غير الجراحي');
      if (firstAes) setServiceId(firstAes.id);
    } else if (selectedDoctor.id === 'dr-noura') {
      setCategory('الجلدية');
      const firstDerm = SERVICES.find((s) => s.category === 'الجلدية');
      if (firstDerm) setServiceId(firstDerm.id);
    }
    setJustSelectedNotice(true);
    const timer = window.setTimeout(() => setJustSelectedNotice(false), 2800);
    return () => window.clearTimeout(timer);
  }, [selectedDoctor, highlightKey]);

  useEffect(() => {
    if (!confirmation) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setConfirmation(null);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [confirmation]);

  const handleCategoryChange = (nextCategory: ServiceCategory) => {
    setCategory(nextCategory);
    const first = SERVICES.find((s) => s.category === nextCategory);
    if (first) setServiceId(first.id);
  };

  const handlePeriodChange = (period: PreferredTime) => {
    setPreferredTime(period);
    const firstSlot = AVAILABLE_SLOTS.find((slot) => slot.period === period);
    if (firstSlot) setTimeSlot(firstSlot.value);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleanedName = fullName.trim();
    const cleanedPhone = normalizeDigits(phone);

    const nextErrors: { fullName?: boolean; phone?: boolean } = {};
    if (cleanedName.length < 2) {
      nextErrors.fullName = true;
    }
    if (!/^05\d{8}$/.test(cleanedPhone)) {
      nextErrors.phone = true;
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const chosenService = SERVICES.find((s) => s.id === serviceId) ?? servicesInCategory[0];
    const refNumber = `NDR-${String(Math.floor(10000 + Math.random() * 89999))}`;

    setConfirmation({
      reference: refNumber,
      branch,
      category,
      serviceId: chosenService.id,
      preferredTime,
      timeSlot,
      doctorId: selectedDoctor?.id ?? null,
      fullName: cleanedName,
      phone: cleanedPhone,
    });
  };

  const handleResetAfterConfirm = () => {
    setConfirmation(null);
    setFullName('');
    setPhone('');
    setErrors({});
  };

  const confirmService = confirmation
    ? SERVICES.find((s) => s.id === confirmation.serviceId)
    : undefined;
  const confirmServiceName = confirmService ? getLocalizedService(confirmService, lang).name : '';
  const confirmDoctorName = confirmation?.doctorId
    ? (() => {
        const doc = selectedDoctor?.id === confirmation.doctorId ? selectedDoctor : null;
        return doc ? getLocalizedDoctor(doc, lang).name : null;
      })()
    : null;

  const whatsappConfirmMessage = confirmation
    ? lang === 'en'
      ? [
          `Hello, I would like to confirm my booking request at ${copy.brandFull}:`,
          `• Reference: ${confirmation.reference}`,
          `• Name: ${confirmation.fullName}`,
          `• Mobile: ${confirmation.phone}`,
          `• Branch: ${getBranchName(confirmation.branch, lang)}`,
          `• Category: ${getCategoryLabel(confirmation.category, lang)}`,
          `• Service: ${confirmServiceName}`,
          confirmDoctorName ? `• Preferred Doctor: ${confirmDoctorName}` : null,
          `• Preferred Time: ${getPeriodLabel(confirmation.preferredTime, lang).label} (${getSlotLabel(confirmation.timeSlot, lang)})`,
        ]
          .filter(Boolean)
          .join('\n')
      : [
          `السلام عليكم، أرغب في تأكيد طلب الحجز لدى ${copy.brandFull}:`,
          `• رقم الطلب: ${confirmation.reference}`,
          `• الاسم: ${confirmation.fullName}`,
          `• رقم الجوال: ${confirmation.phone}`,
          `• الفرع: حي ${confirmation.branch}`,
          `• التصنيف: ${confirmation.category}`,
          `• الخدمة: ${confirmServiceName}`,
          confirmDoctorName ? `• الطبيب المفضل: ${confirmDoctorName}` : null,
          `• الفترة المفضلة: ${confirmation.preferredTime} (${confirmation.timeSlot})`,
        ]
          .filter(Boolean)
          .join('\n')
    : '';

  const selectedDoctorDisplay = selectedDoctor ? getLocalizedDoctor(selectedDoctor, lang).name : '';
  const selectedServiceDisplay = selectedService ? getLocalizedService(selectedService, lang).name : '';

  return (
    <section
      id="booking"
      className="py-16 sm:py-24 bg-white dark:bg-[#091517] border-y border-[#D8EAE9] dark:border-[#1E3A3F] scroll-mt-16"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <Reveal className="lg:col-span-5 lg:sticky lg:top-24">
            <p className="text-sm font-semibold text-[#168A8B] dark:text-[#2FB3B5] mb-2.5">
              {copy.booking.eyebrow}
            </p>
            <h2 className="text-[clamp(1.75rem,3vw,2.35rem)] font-bold text-[#132629] dark:text-[#EAF4F3] leading-[1.3] mb-4">
              {copy.booking.title}
            </h2>
            <p className="text-[15.5px] leading-[1.82] text-[#586E71] dark:text-[#8FB0B2] mb-8">
              {copy.booking.subtitle}
            </p>

            <div className="space-y-4 border-t border-[#D8EAE9] dark:border-[#1E3A3F] pt-6">
              {BRANCHES.map((b) => {
                const loc = getBranchInfo(b, lang);
                return (
                  <div key={b.name} className="flex items-start gap-3">
                    <span className="w-8 h-8 rounded-lg bg-[#E6F6F5] dark:bg-[#143235] text-[#168A8B] dark:text-[#2FB3B5] flex items-center justify-center shrink-0 mt-0.5">
                      <MapPin className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-[15px] font-bold text-[#132629] dark:text-[#EAF4F3]">
                        {lang === 'ar' ? `فرع ${loc.name}` : `${loc.name} Branch`}
                      </p>
                      <p className="text-[13.5px] text-[#586E71] dark:text-[#8FB0B2] mt-0.5">
                        {loc.address}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-6 pt-6 border-t border-[#D8EAE9] dark:border-[#1E3A3F] flex flex-wrap items-center gap-x-6 gap-y-2 text-[14px] text-[#586E71] dark:text-[#8FB0B2]">
              <span className="inline-flex items-center gap-2">
                <Clock className="h-4 w-4 text-[#168A8B] dark:text-[#2FB3B5]" strokeWidth={1.8} aria-hidden="true" />
                <span>{copy.booking.workingHours}</span>
              </span>
              <span className="inline-flex items-center gap-2 tabular-nums" dir="ltr">
                <Phone className="h-4 w-4 text-[#168A8B] dark:text-[#2FB3B5]" strokeWidth={1.8} aria-hidden="true" />
                <span>{CLINIC_INFO.displayPhone}</span>
              </span>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className={`card-elevated bg-[#F5FBFB] dark:bg-[#0F2023] border rounded-[24px] p-6 sm:p-8 transition-colors duration-300 ${
                justSelectedNotice
                  ? 'border-[#168A8B] dark:border-[#2FB3B5]'
                  : 'border-[#D8EAE9] dark:border-[#1E3A3F]'
              }`}
            >
              <AnimatePresence>
                {(justSelectedNotice || selectedDoctor) && (
                  <motion.div
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.2 }}
                    className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-xl bg-[#E3F3F2] dark:bg-[#143235] border border-[#BDE0DE] dark:border-[#235056] px-4 py-3 text-[13.5px] text-[#0E4D51] dark:text-[#EAF4F3]"
                  >
                    <span className="inline-flex items-center gap-2 font-medium">
                      <Sparkles
                        className="h-4 w-4 text-[#168A8B] dark:text-[#2FB3B5] shrink-0"
                        aria-hidden="true"
                      />
                      {selectedDoctor
                        ? `${copy.booking.selectedDoctorPrefix} ${selectedDoctorDisplay}`
                        : `${copy.booking.selectedServicePrefix} ${selectedServiceDisplay}`}
                    </span>
                    {selectedDoctor && (
                      <button
                        type="button"
                        onClick={onClearDoctor}
                        className="text-[12.5px] underline underline-offset-4 hover:text-[#168A8B] dark:hover:text-[#2FB3B5] cursor-pointer"
                      >
                        {copy.booking.clearSelection}
                      </button>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-bold text-[#132629] dark:text-[#EAF4F3] mb-2.5">
                    {copy.booking.chooseBranch}
                  </label>
                  <div className="grid grid-cols-3 gap-2.5">
                    {BRANCHES.map((b) => {
                      const active = branch === b.name;
                      return (
                        <button
                          key={b.name}
                          type="button"
                          onClick={() => setBranch(b.name)}
                          className={`min-h-[46px] rounded-xl px-2 sm:px-3 py-2.5 text-[13px] sm:text-sm font-semibold whitespace-nowrap transition-colors duration-200 border cursor-pointer ${
                            active
                              ? 'bg-[#168A8B] dark:bg-[#2FB3B5] text-white dark:text-[#072022] border-[#168A8B] dark:border-[#2FB3B5]'
                              : 'bg-white dark:bg-[#142A2E] text-[#132629] dark:text-[#EAF4F3] border-[#D8EAE9] dark:border-[#1E3A3F] hover:border-[#168A8B] dark:hover:border-[#2FB3B5]'
                          }`}
                        >
                          {getBranchName(b.name, lang)}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="booking-category"
                      className="block text-sm font-bold text-[#132629] dark:text-[#EAF4F3] mb-2"
                    >
                      {copy.booking.categoryLabel}
                    </label>
                    <select
                      id="booking-category"
                      value={category}
                      onChange={(e) => handleCategoryChange(e.target.value as ServiceCategory)}
                      className="w-full min-h-[48px] rounded-xl border border-[#D8EAE9] dark:border-[#1E3A3F] bg-white dark:bg-[#142A2E] px-4 py-2.5 text-[14.5px] text-[#132629] dark:text-[#EAF4F3] focus:border-[#168A8B] dark:focus:border-[#2FB3B5] focus:outline-none transition-colors"
                    >
                      {CATEGORIES.map((cat) => (
                        <option key={cat} value={cat}>
                          {getCategoryLabel(cat, lang)}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="booking-service"
                      className="block text-sm font-bold text-[#132629] dark:text-[#EAF4F3] mb-2"
                    >
                      {copy.booking.serviceLabel}
                    </label>
                    <select
                      id="booking-service"
                      value={serviceId}
                      onChange={(e) => setServiceId(e.target.value)}
                      className="w-full min-h-[48px] rounded-xl border border-[#D8EAE9] dark:border-[#1E3A3F] bg-white dark:bg-[#142A2E] px-4 py-2.5 text-[14.5px] text-[#132629] dark:text-[#EAF4F3] focus:border-[#168A8B] dark:focus:border-[#2FB3B5] focus:outline-none transition-colors"
                    >
                      {servicesInCategory.map((s) => (
                        <option key={s.id} value={s.id}>
                          {getLocalizedService(s, lang).name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-bold text-[#132629] dark:text-[#EAF4F3] mb-2.5">
                    {copy.booking.periodLabel}
                  </label>
                  <div className="grid grid-cols-2 gap-3 mb-4">
                    {TIMES.map((period) => {
                      const active = preferredTime === period;
                      const loc = getPeriodLabel(period, lang);
                      return (
                        <button
                          key={period}
                          type="button"
                          onClick={() => handlePeriodChange(period)}
                          className={`min-h-[58px] rounded-xl px-4 py-2.5 border text-start transition-colors duration-200 cursor-pointer ${
                            active
                              ? 'bg-[#168A8B] dark:bg-[#2FB3B5] text-white dark:text-[#072022] border-[#168A8B] dark:border-[#2FB3B5]'
                              : 'bg-white dark:bg-[#142A2E] text-[#132629] dark:text-[#EAF4F3] border-[#D8EAE9] dark:border-[#1E3A3F] hover:border-[#168A8B] dark:hover:border-[#2FB3B5]'
                          }`}
                        >
                          <span className="block text-sm font-bold">{loc.label}</span>
                          <span
                            className={`block text-[12px] mt-0.5 tabular-nums ${
                              active
                                ? 'text-white/85 dark:text-[#072022]/80'
                                : 'text-[#586E71] dark:text-[#8FB0B2]'
                            }`}
                          >
                            {loc.hint}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  <div aria-label={copy.booking.slotsLabel}>
                    <span className="block text-[13px] font-medium text-[#586E71] dark:text-[#8FB0B2] mb-2">
                      {copy.booking.slotsLabel}
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {slotsForPeriod.map((slot) => {
                        const isSelected = timeSlot === slot.value;
                        return (
                          <button
                            key={slot.value}
                            type="button"
                            onClick={() => setTimeSlot(slot.value)}
                            className={`min-h-[42px] px-4 py-2 rounded-xl border text-[13.5px] font-semibold tabular-nums whitespace-nowrap transition-colors duration-200 cursor-pointer ${
                              isSelected
                                ? 'bg-[#168A8B] dark:bg-[#2FB3B5] text-white dark:text-[#072022] border-[#168A8B] dark:border-[#2FB3B5] shadow-[0_6px_14px_rgba(22,138,139,0.22)] dark:shadow-none'
                                : 'bg-white dark:bg-[#142A2E] text-[#132629] dark:text-[#EAF4F3] border-[#D8EAE9] dark:border-[#1E3A3F] hover:border-[#168A8B] dark:hover:border-[#2FB3B5]'
                            }`}
                          >
                            {getSlotLabel(slot.value, lang)}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="booking-name"
                      className="block text-sm font-bold text-[#132629] dark:text-[#EAF4F3] mb-2"
                    >
                      {copy.booking.nameLabel}
                    </label>
                    <div className="relative">
                      <User
                        className="h-4 w-4 text-[#586E71] dark:text-[#8FB0B2] absolute start-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                      <input
                        id="booking-name"
                        type="text"
                        autoComplete="name"
                        value={fullName}
                        onChange={(e) => {
                          setFullName(e.target.value);
                          if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: false }));
                        }}
                        placeholder={copy.booking.namePlaceholder}
                        aria-invalid={Boolean(errors.fullName)}
                        aria-describedby={errors.fullName ? 'name-error' : undefined}
                        className={`w-full min-h-[48px] rounded-xl border bg-white dark:bg-[#142A2E] ps-10 pe-4 py-2.5 text-[14.5px] text-[#132629] dark:text-[#EAF4F3] placeholder:text-[#586E71]/60 dark:placeholder:text-[#8FB0B2]/50 focus:outline-none transition-colors ${
                          errors.fullName
                            ? 'border-[#C9443A] focus:border-[#C9443A]'
                            : 'border-[#D8EAE9] dark:border-[#1E3A3F] focus:border-[#168A8B] dark:focus:border-[#2FB3B5]'
                        }`}
                      />
                    </div>
                    {errors.fullName && (
                      <p id="name-error" className="text-[12.5px] text-[#C9443A] dark:text-[#F0857C] mt-1.5">
                        {copy.booking.nameError}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="booking-phone"
                      className="block text-sm font-bold text-[#132629] dark:text-[#EAF4F3] mb-2"
                    >
                      {copy.booking.phoneLabel}
                    </label>
                    <div className="relative">
                      <Phone
                        className="h-4 w-4 text-[#586E71] dark:text-[#8FB0B2] absolute start-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                      <input
                        id="booking-phone"
                        type="tel"
                        inputMode="numeric"
                        autoComplete="tel"
                        dir="ltr"
                        value={phone}
                        onChange={(e) => {
                          setPhone(e.target.value);
                          if (errors.phone) setErrors((prev) => ({ ...prev, phone: false }));
                        }}
                        placeholder="05xxxxxxxx"
                        aria-invalid={Boolean(errors.phone)}
                        aria-describedby={errors.phone ? 'phone-error' : undefined}
                        className={`w-full min-h-[48px] rounded-xl border bg-white dark:bg-[#142A2E] py-2.5 tabular-nums text-[14.5px] text-[#132629] dark:text-[#EAF4F3] placeholder:text-[#586E71]/60 dark:placeholder:text-[#8FB0B2]/50 focus:outline-none transition-colors ${
                          lang === 'ar' ? 'pr-10 pl-4 text-right' : 'pl-10 pr-4 text-left'
                        } ${
                          errors.phone
                            ? 'border-[#C9443A] focus:border-[#C9443A]'
                            : 'border-[#D8EAE9] dark:border-[#1E3A3F] focus:border-[#168A8B] dark:focus:border-[#2FB3B5]'
                        }`}
                      />
                    </div>
                    {errors.phone && (
                      <p id="phone-error" className="text-[12.5px] text-[#C9443A] dark:text-[#F0857C] mt-1.5">
                        {copy.booking.phoneError}
                      </p>
                    )}
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full min-h-[54px] rounded-xl bg-[#168A8B] dark:bg-[#2FB3B5] px-6 py-3.5 text-[15.5px] font-bold text-white dark:text-[#072022] hover:bg-[#117172] dark:hover:bg-[#3FC3C5] transition-colors duration-200 cursor-pointer shadow-[0_10px_24px_rgba(22,138,139,0.22)] dark:shadow-none"
                  >
                    {copy.booking.submitBtn}
                  </button>
                  <p className="text-[12.5px] text-[#586E71] dark:text-[#8FB0B2] text-center mt-3">
                    {copy.booking.disclaimer}
                  </p>
                </div>
              </div>
            </form>
          </Reveal>
        </div>
      </div>

      <AnimatePresence>
        {confirmation && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
            role="dialog"
            aria-modal="true"
            aria-labelledby="booking-confirmed-title"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
              onClick={() => setConfirmation(null)}
              className="fixed inset-0 bg-[#091517]/60 backdrop-blur-[2px]"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 8 }}
              transition={{ duration: 0.28, ease: EASE_SETTLE }}
              className="relative z-10 w-full max-w-lg max-h-[90dvh] overflow-y-auto rounded-[24px] bg-white dark:bg-[#0F2023] border border-[#D8EAE9] dark:border-[#1E3A3F] p-5 sm:p-8 shadow-[0_24px_60px_rgba(9,21,23,0.3)]"
            >
              <button
                type="button"
                onClick={() => setConfirmation(null)}
                className="absolute end-5 top-5 w-9 h-9 rounded-xl border border-[#D8EAE9] dark:border-[#1E3A3F] flex items-center justify-center text-[#586E71] dark:text-[#8FB0B2] hover:text-[#132629] dark:hover:text-[#EAF4F3] hover:border-[#168A8B] dark:hover:border-[#2FB3B5] transition-colors cursor-pointer"
                aria-label={copy.booking.modalCloseAria}
              >
                <X className="h-4.5 w-4.5" />
              </button>

              <div className="w-12 h-12 rounded-2xl bg-[#E6F6F5] dark:bg-[#143235] text-[#168A8B] dark:text-[#2FB3B5] flex items-center justify-center mb-4">
                <CheckCircle2 className="h-6 w-6" strokeWidth={1.8} aria-hidden="true" />
              </div>

              <h3
                id="booking-confirmed-title"
                className="text-xl sm:text-2xl font-bold text-[#132629] dark:text-[#EAF4F3]"
              >
                {copy.booking.modalTitle}
              </h3>
              <p className="text-[14.5px] text-[#586E71] dark:text-[#8FB0B2] mt-2 leading-relaxed">
                {copy.booking.modalSubtitle}
              </p>

              <dl className="mt-6 rounded-2xl bg-[#F5FBFB] dark:bg-[#142A2E] border border-[#D8EAE9] dark:border-[#1E3A3F] divide-y divide-[#D8EAE9] dark:divide-[#1E3A3F] text-[14px]">
                <div className="px-4 py-3 flex items-center justify-between gap-4">
                  <dt className="text-[#586E71] dark:text-[#8FB0B2]">{copy.booking.summaryRef}</dt>
                  <dd className="font-bold text-[#168A8B] dark:text-[#2FB3B5] tabular-nums" dir="ltr">
                    {confirmation.reference}
                  </dd>
                </div>
                <div className="px-4 py-3 flex items-center justify-between gap-4">
                  <dt className="text-[#586E71] dark:text-[#8FB0B2]">{copy.booking.summaryName}</dt>
                  <dd className="font-medium text-[#132629] dark:text-[#EAF4F3]">
                    {confirmation.fullName}
                  </dd>
                </div>
                <div className="px-4 py-3 flex items-center justify-between gap-4">
                  <dt className="text-[#586E71] dark:text-[#8FB0B2]">{copy.booking.summaryPhone}</dt>
                  <dd className="font-medium text-[#132629] dark:text-[#EAF4F3] tabular-nums" dir="ltr">
                    {confirmation.phone}
                  </dd>
                </div>
                <div className="px-4 py-3 flex items-center justify-between gap-4">
                  <dt className="text-[#586E71] dark:text-[#8FB0B2]">{copy.booking.summaryBranch}</dt>
                  <dd className="font-medium text-[#132629] dark:text-[#EAF4F3]">
                    {lang === 'ar'
                      ? `حي ${confirmation.branch}`
                      : getBranchName(confirmation.branch, lang)}
                  </dd>
                </div>
                <div className="px-4 py-3 flex items-center justify-between gap-4">
                  <dt className="text-[#586E71] dark:text-[#8FB0B2] shrink-0">{copy.booking.summaryService}</dt>
                  <dd className="font-medium text-[#132629] dark:text-[#EAF4F3] text-end break-words min-w-0">
                    {confirmServiceName}
                  </dd>
                </div>
                {confirmDoctorName && (
                  <div className="px-4 py-3 flex items-center justify-between gap-4">
                    <dt className="text-[#586E71] dark:text-[#8FB0B2]">{copy.booking.summaryDoctor}</dt>
                    <dd className="font-medium text-[#132629] dark:text-[#EAF4F3]">
                      {confirmDoctorName}
                    </dd>
                  </div>
                )}
                <div className="px-4 py-3 flex items-center justify-between gap-4">
                  <dt className="text-[#586E71] dark:text-[#8FB0B2]">{copy.booking.summaryTime}</dt>
                  <dd className="font-medium text-[#132629] dark:text-[#EAF4F3] tabular-nums">
                    {getPeriodLabel(confirmation.preferredTime, lang).label} ·{' '}
                    {getSlotLabel(confirmation.timeSlot, lang)}
                  </dd>
                </div>
              </dl>

              <div className="mt-6 flex flex-col sm:flex-row gap-3">
                <a
                  href={buildWhatsAppUrl(whatsappConfirmMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 min-h-[48px] rounded-xl bg-[#1DA851] px-5 py-3 text-[14.5px] font-bold text-white hover:bg-[#178F44] transition-colors whitespace-nowrap shadow-[0_8px_20px_rgba(29,168,81,0.28)]"
                >
                  <WhatsAppIcon className="h-4.5 w-4.5 shrink-0" />
                  <span>{copy.booking.waSendBtn}</span>
                </a>

                <button
                  type="button"
                  onClick={handleResetAfterConfirm}
                  className="min-h-[48px] rounded-xl border border-[#D8EAE9] dark:border-[#1E3A3F] bg-white dark:bg-[#142A2E] px-5 py-3 text-[14.5px] font-medium text-[#132629] dark:text-[#EAF4F3] hover:border-[#168A8B] dark:hover:border-[#2FB3B5] transition-colors whitespace-nowrap cursor-pointer"
                >
                  {copy.booking.newBookingBtn}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
