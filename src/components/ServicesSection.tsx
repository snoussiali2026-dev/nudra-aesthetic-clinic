import { useState, type ReactNode } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, Clock, Droplets, Smile, Sparkles, Stethoscope, Zap } from 'lucide-react';
import {
  FILTER_TABS,
  SERVICES,
  type ClinicService,
  type FilterTab,
  type ServiceCategory,
} from '../data/clinicData';
import { useLanguage } from '../i18n/LanguageContext';
import {
  getCategoryLabel,
  getFilterTabLabel,
  getLocalizedService,
} from '../i18n/translations';
import { ImageWithFallback } from './ImageWithFallback';
import { Reveal } from './Reveal';

interface ServicesSectionProps {
  onSelectService: (service: ClinicService) => void;
}

const EASE_SETTLE = [0.16, 1, 0.3, 1] as const;

const CATEGORY_STYLE: Record<
  ServiceCategory,
  {
    tileBg: string;
    iconColor: string;
    textAccent: string;
    chipIcon: string;
    chipBorder: string;
    icon: ReactNode;
  }
> = {
  الجلدية: {
    tileBg: 'bg-[#CCF2F0] dark:bg-[#0E4A4D] ring-1 ring-[#14B8A6]/30 dark:ring-[#2DD4BF]/35',
    iconColor: 'text-[#0D9488] dark:text-[#2DD4BF]',
    textAccent: 'text-[#0D9488] dark:text-[#2DD4BF]',
    chipIcon: 'bg-[#0D9488]/30 text-[#2DD4BF] ring-1 ring-[#2DD4BF]/45',
    chipBorder: 'border-[#2DD4BF]/45',
    icon: <Stethoscope className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" />,
  },
  الليزر: {
    tileBg: 'bg-[#ECE5FF] dark:bg-[#2F1F56] ring-1 ring-[#8B5CF6]/30 dark:ring-[#A78BFA]/35',
    iconColor: 'text-[#7C3AED] dark:text-[#C4B5FD]',
    textAccent: 'text-[#7C3AED] dark:text-[#C4B5FD]',
    chipIcon: 'bg-[#7C3AED]/30 text-[#C4B5FD] ring-1 ring-[#A78BFA]/45',
    chipBorder: 'border-[#A78BFA]/45',
    icon: <Zap className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" />,
  },
  'التجميل غير الجراحي': {
    tileBg: 'bg-[#FFEDD5] dark:bg-[#4A2B0D] ring-1 ring-[#F97316]/30 dark:ring-[#FB923C]/35',
    iconColor: 'text-[#EA580C] dark:text-[#FDBA74]',
    textAccent: 'text-[#EA580C] dark:text-[#FDBA74]',
    chipIcon: 'bg-[#EA580C]/30 text-[#FDBA74] ring-1 ring-[#FB923C]/45',
    chipBorder: 'border-[#FB923C]/45',
    icon: <Sparkles className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" />,
  },
  'العناية بالبشرة': {
    tileBg: 'bg-[#DBEAFE] dark:bg-[#17335D] ring-1 ring-[#3B82F6]/30 dark:ring-[#60A5FA]/35',
    iconColor: 'text-[#2563EB] dark:text-[#93C5FD]',
    textAccent: 'text-[#2563EB] dark:text-[#93C5FD]',
    chipIcon: 'bg-[#2563EB]/30 text-[#93C5FD] ring-1 ring-[#60A5FA]/45',
    chipBorder: 'border-[#60A5FA]/45',
    icon: <Droplets className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" />,
  },
  'طب وتجميل الأسنان': {
    tileBg: 'bg-[#CFFAFE] dark:bg-[#0E3F52] ring-1 ring-[#06B6D4]/30 dark:ring-[#22D3EE]/35',
    iconColor: 'text-[#0891B2] dark:text-[#67E8F9]',
    textAccent: 'text-[#0891B2] dark:text-[#67E8F9]',
    chipIcon: 'bg-[#0891B2]/30 text-[#67E8F9] ring-1 ring-[#22D3EE]/45',
    chipBorder: 'border-[#22D3EE]/45',
    icon: <Smile className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" />,
  },
};

const QUICK_CATEGORIES: ServiceCategory[] = [
  'الجلدية',
  'الليزر',
  'التجميل غير الجراحي',
  'العناية بالبشرة',
  'طب وتجميل الأسنان',
];

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  const { copy, lang } = useLanguage();
  const [activeTab, setActiveTab] = useState<FilterTab>('الكل');

  const filteredServices =
    activeTab === 'الكل'
      ? SERVICES
      : SERVICES.filter((service) => service.category === activeTab);

  return (
    <section
      id="services"
      className="py-16 sm:py-24 bg-[#F7FCFC] dark:bg-[#0B191C] border-t border-[#D8EAE9] dark:border-[#1E3A3F] scroll-mt-16"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <Reveal className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10">
          <div className="max-w-xl">
            <p className="text-sm font-semibold text-[#168A8B] dark:text-[#2FB3B5] mb-2.5">
              {copy.services.eyebrow}
            </p>
            <h2 className="text-[clamp(1.75rem,3vw,2.4rem)] font-bold text-[#132629] dark:text-[#EAF4F3] leading-[1.3]">
              {copy.services.title}
            </h2>
          </div>
          <p className="text-[15px] leading-[1.7] text-[#586E71] dark:text-[#8FB0B2] max-w-md">
            {copy.services.subtitle}
          </p>
        </Reveal>

        {/* Quick category tiles: 2+2+1 on mobile, balanced 3+2 on tablet, 5 across on desktop */}
        <div className="grid grid-cols-2 sm:grid-cols-6 lg:grid-cols-5 gap-3 sm:gap-4 mb-8">
          {QUICK_CATEGORIES.map((category, idx) => {
            const meta = CATEGORY_STYLE[category];
            const isSelected = activeTab === category;
            const spanClass =
              idx < 3
                ? 'sm:col-span-2 lg:col-span-1'
                : idx === 3
                  ? 'sm:col-span-3 lg:col-span-1'
                  : 'col-span-2 sm:col-span-3 lg:col-span-1';
            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveTab((prev) => (prev === category ? 'الكل' : category))}
                className={`card-elevated card-elevated-hover group flex flex-col items-center justify-center gap-2.5 sm:gap-3 rounded-2xl p-3.5 sm:p-5 border cursor-pointer ${spanClass} ${
                  isSelected
                    ? 'bg-white dark:bg-[#142A2E] border-[#168A8B] dark:border-[#2FB3B5]'
                    : 'bg-white dark:bg-[#0F2023] border-[#D8EAE9] dark:border-[#1E3A3F] hover:border-[#168A8B]/60 dark:hover:border-[#2FB3B5]/60'
                }`}
              >
                <span
                  className={`w-14 h-14 sm:w-16 sm:h-16 rounded-2xl flex items-center justify-center transition-transform duration-200 group-hover:scale-105 [&_svg]:h-7 [&_svg]:w-7 sm:[&_svg]:h-8 sm:[&_svg]:w-8 [&_svg]:stroke-[2.5] ${meta.tileBg} ${meta.iconColor}`}
                >
                  {meta.icon}
                </span>
                <span className="text-[13.5px] sm:text-[15px] font-semibold text-[#132629] dark:text-[#EAF4F3] text-center leading-snug">
                  {getCategoryLabel(category, lang)}
                </span>
              </button>
            );
          })}
        </div>

        {/* Clean underline tabs */}
        <div
          className="flex items-center gap-5 sm:gap-6 overflow-x-auto border-b border-[#D8EAE9] dark:border-[#1E3A3F] mb-9 -mx-5 px-5 sm:mx-0 sm:px-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          role="tablist"
          aria-label={copy.services.tablistAria}
        >
          {FILTER_TABS.map((tab) => {
            const isActive = activeTab === tab;
            return (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTab(tab)}
                className={`relative pb-3.5 text-[14.5px] font-semibold whitespace-nowrap shrink-0 transition-colors duration-200 cursor-pointer ${
                  isActive
                    ? 'text-[#168A8B] dark:text-[#2FB3B5]'
                    : 'text-[#586E71] dark:text-[#8FB0B2] hover:text-[#132629] dark:hover:text-[#EAF4F3]'
                }`}
              >
                <span>{getFilterTabLabel(tab, lang)}</span>
                {isActive && (
                  <motion.span
                    layoutId="serviceTabUnderline"
                    transition={{ duration: 0.25, ease: EASE_SETTLE }}
                    className="absolute bottom-0 inset-x-0 h-[2.5px] rounded-full bg-[#168A8B] dark:bg-[#2FB3B5]"
                    aria-hidden="true"
                  />
                )}
              </button>
            );
          })}
        </div>

        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredServices.map((service, index) => {
              const catMeta = CATEGORY_STYLE[service.category];
              const loc = getLocalizedService(service, lang);
              return (
                <motion.article
                  key={service.id}
                  layout
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{
                    duration: 0.35,
                    delay: Math.min(index * 0.03, 0.18),
                    ease: EASE_SETTLE,
                  }}
                  className="card-elevated card-elevated-hover group relative min-h-[295px] sm:min-h-[315px] border border-[#C8E1E0] dark:border-[#1E3A3F] hover:border-[#168A8B] dark:hover:border-[#2FB3B5] rounded-2xl overflow-hidden flex flex-col justify-between bg-[#0e3538]"
                >
                  {/* Full-bleed background photo with subtle hover zoom */}
                  <div className="absolute inset-0 z-0 overflow-hidden" aria-hidden="true">
                    <ImageWithFallback
                      src={service.image}
                      alt={loc.imageAlt}
                      className={`w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.06] ${
                        service.imageClassName ?? 'object-center'
                      }`}
                      fallbackTitle={loc.name}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#071D20]/82 via-[#0B2D31]/38 via-45% to-transparent dark:from-[#040C0E]/86 dark:via-[#071a1d]/44 dark:via-45% to-transparent transition-all duration-300 group-hover:from-[#071D20]/74 group-hover:via-[#0B2D31]/26 dark:group-hover:from-[#040C0E]/78 dark:group-hover:via-[#071a1d]/32" />
                  </div>

                  {/* Top subtle category indicator matching vivid category tile colors */}
                  <div className="relative z-10 p-5 sm:p-6 pb-0 flex items-center justify-between gap-3">
                    <span
                      className={`inline-flex items-center gap-2 rounded-xl bg-[#071D20]/60 backdrop-blur-md border px-2.5 py-1 text-[12.5px] font-semibold text-white ${catMeta.chipBorder}`}
                    >
                      <span
                        className={`w-6 h-6 rounded-lg inline-flex items-center justify-center [&_svg]:h-3.5 [&_svg]:w-3.5 [&_svg]:stroke-[2.3] ${catMeta.chipIcon}`}
                      >
                        {catMeta.icon}
                      </span>
                      <span>{getCategoryLabel(service.category, lang)}</span>
                    </span>
                  </div>

                  {/* Foreground content anchored over lighter bottom gradient */}
                  <div className="relative z-10 p-5 sm:p-6 pt-16 flex flex-col justify-end">
                    <h3 className="text-[18.5px] font-bold text-white leading-snug mb-2 drop-shadow-[0_1px_3px_rgba(0,0,0,0.5)] group-hover:text-[#9EF0F0] transition-colors">
                      {loc.name}
                    </h3>

                    <p className="text-[14px] font-bold leading-[1.7] text-white/95 drop-shadow-[0_1px_3px_rgba(0,0,0,0.55)]">
                      {loc.benefit}
                    </p>

                    {loc.note && (
                      <p className="mt-2.5 text-[12.5px] font-medium text-[#8CECEC] drop-shadow-[0_1px_2px_rgba(0,0,0,0.45)]">
                        {loc.note}
                      </p>
                    )}

                    <div className="mt-5 pt-4 border-t border-white/20 flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
                      <span className="inline-flex items-center gap-1.5 text-[13px] text-white/85 tabular-nums whitespace-nowrap">
                        <Clock
                          className="h-3.5 w-3.5 text-[#7CE5E6]"
                          strokeWidth={1.8}
                          aria-hidden="true"
                        />
                        <span>{loc.duration}</span>
                      </span>

                      <button
                        type="button"
                        onClick={() => onSelectService(service)}
                        className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#8EECEC] hover:text-white transition-colors duration-200 whitespace-nowrap cursor-pointer"
                      >
                        <span>{copy.services.bookService}</span>
                        <ArrowLeft
                          className="h-3.5 w-3.5 transition-transform duration-200 ltr:rotate-180 rtl:group-hover:-translate-x-1 ltr:group-hover:translate-x-1"
                          aria-hidden="true"
                        />
                      </button>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
