import { motion } from 'framer-motion';
import {
  Activity,
  ArrowLeft,
  Clock,
  MapPin,
  Users,
} from 'lucide-react';
import {
  CLINIC_INFO,
  METRICS,
  buildWhatsAppUrl,
  type MetricIconKey,
} from '../data/clinicData';
import { useLanguage } from '../i18n/LanguageContext';
import { getLocalizedMetric } from '../i18n/translations';
import { CountUpMetric } from './CountUpMetric';
import { WhatsAppIcon } from './WhatsAppIcon';

interface HeroProps {
  onBookClick: () => void;
}

const EASE_SETTLE = [0.16, 1, 0.3, 1] as const;

function MetricIcon({ icon }: { icon: MetricIconKey }) {
  switch (icon) {
    case 'sessions':
      return <Users className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" />;
    case 'experience':
      return <Clock className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" />;
    case 'devices':
      return <Activity className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" />;
    case 'branches':
      return <MapPin className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" />;
  }
}

export function Hero({ onBookClick }: HeroProps) {
  const { copy, lang } = useLanguage();
  const whatsappUrl = buildWhatsAppUrl(copy.hero.waMessage);

  return (
    <section
      id="top"
      className="surface-wave-bg relative overflow-hidden pt-6 pb-12 sm:pt-9 sm:pb-16 lg:pt-12 lg:pb-20"
    >
      {/* Decorative sweeping organic wave matching reference background motif */}
      <svg
        viewBox="0 0 1440 320"
        fill="none"
        preserveAspectRatio="none"
        className="pointer-events-none absolute bottom-0 inset-x-0 w-full h-44 sm:h-56 opacity-60 dark:opacity-35"
        aria-hidden="true"
      >
        <path
          d="M0,192 C280,280 560,90 880,180 C1140,254 1320,145 1440,120 L1440,320 L0,320 Z"
          className="fill-[#DDF2F1] dark:fill-[#112A2E]"
        />
      </svg>

      <div className="relative max-w-[1200px] mx-auto px-5 sm:px-8">
        {/* Stacked (video above text) on mobile/tablet, side-by-side split on laptop/desktop */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-10 items-center">
          {/* TEXT COLUMN */}
          <div className="order-2 lg:order-1 lg:col-span-5 flex flex-col justify-center text-center lg:text-start">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: EASE_SETTLE }}
              className="text-sm font-semibold text-[#168A8B] dark:text-[#2FB3B5] mb-3 lg:mb-4"
            >
              {copy.hero.location}
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.06, ease: EASE_SETTLE }}
              className="text-[clamp(1.75rem,3.9vw,3.4rem)] font-bold leading-[1.24] tracking-[-0.01em] text-[#132629] dark:text-[#EAF4F3] mb-5 lg:mb-6"
            >
              {copy.hero.titleStart}{' '}
              <span className="text-[#168A8B] dark:text-[#2FB3B5]">
                {copy.hero.titleHighlight}
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.12, ease: EASE_SETTLE }}
              className="text-base sm:text-[17px] leading-[1.82] text-[#586E71] dark:text-[#8FB0B2] max-w-xl mx-auto lg:mx-0 mb-7 lg:mb-8"
            >
              {copy.hero.description}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.18, ease: EASE_SETTLE }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-start gap-3.5"
            >
              <button
                type="button"
                onClick={onBookClick}
                className="inline-flex items-center justify-center gap-2.5 min-h-[52px] rounded-xl bg-[#168A8B] dark:bg-[#2FB3B5] px-7 py-3 text-[15px] font-semibold text-white dark:text-[#072022] hover:bg-[#117172] dark:hover:bg-[#3FC3C5] transition-colors duration-200 whitespace-nowrap cursor-pointer shadow-[0_10px_24px_rgba(22,138,139,0.22)] dark:shadow-none"
              >
                <span>{copy.hero.bookBtn}</span>
                <ArrowLeft className="h-4 w-4 shrink-0 ltr:rotate-180 transition-transform" aria-hidden="true" />
              </button>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 min-h-[52px] rounded-xl border border-[#C6E1E0] dark:border-[#244A50] bg-white dark:bg-[#0F2023] px-6 py-3 text-[15px] font-medium text-[#0E4D51] dark:text-[#EAF4F3] hover:border-[#25D366] dark:hover:border-[#25D366] hover:bg-[#25D366]/8 dark:hover:bg-[#25D366]/10 transition-colors duration-200 whitespace-nowrap"
              >
                <span className="w-6 h-6 rounded-full bg-[#25D366] text-white flex items-center justify-center shrink-0">
                  <WhatsAppIcon className="h-3.5 w-3.5" />
                </span>
                <span>{copy.hero.waBtn}</span>
              </a>
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.55, delay: 0.28, ease: EASE_SETTLE }}
              className="mt-7 lg:mt-8 pt-5 lg:pt-6 border-t border-[#D8EAE9] dark:border-[#1E3A3F] text-[13px] text-[#586E71] dark:text-[#8FB0B2] flex flex-wrap items-center justify-center lg:justify-start gap-x-3 gap-y-1.5"
            >
              <span>{copy.hero.trust1}</span>
              <span className="text-[#168A8B] dark:text-[#2FB3B5]" aria-hidden="true">·</span>
              <span>{copy.hero.trust2}</span>
              <span className="text-[#168A8B] dark:text-[#2FB3B5]" aria-hidden="true">·</span>
              <span>{copy.hero.trust3}</span>
            </motion.p>
          </div>

          {/* PROMOTIONAL VIDEO STAGE */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.08, ease: EASE_SETTLE }}
            className="order-1 lg:order-2 lg:col-span-7 relative w-full max-w-2xl mx-auto lg:max-w-none"
          >
            <div
              className="pointer-events-none absolute -inset-3 sm:-inset-5"
              aria-hidden="true"
            >
              <div className="pattern-dots absolute top-0 end-2 sm:end-0 w-24 h-20 opacity-70" />
              <div className="pattern-dots absolute bottom-8 start-0 w-20 h-20 opacity-60 hidden sm:block" />
              <div className="absolute inset-x-10 bottom-4 top-8 rounded-full bg-[#168A8B]/14 dark:bg-[#2FB3B5]/16 blur-3xl" />
            </div>

            <div className="card-elevated relative z-10 aspect-video w-full rounded-[24px] overflow-hidden border border-[#C6E1E0] dark:border-[#1E3A3F] bg-[#E3F3F2] dark:bg-[#0F2023]">
              <video
                src={CLINIC_INFO.heroVideo}
                autoPlay
                loop
                muted
                playsInline
                preload="auto"
                aria-label={copy.hero.videoAria}
                className="w-full h-full object-cover pointer-events-none select-none"
              />
            </div>
          </motion.div>
        </div>

        {/* 4-column metric strip */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.3, ease: EASE_SETTLE }}
          className="relative z-10 mt-10 lg:mt-14 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5"
          aria-label={copy.hero.metricsAria}
        >
          {METRICS.map((item) => {
            const loc = getLocalizedMetric(item, lang);
            return (
              <div
                key={item.icon}
                className="card-elevated card-elevated-hover bg-white dark:bg-[#0F2023] border border-[#D8EAE9] dark:border-[#1E3A3F] hover:border-[#168A8B]/60 dark:hover:border-[#2FB3B5]/60 rounded-2xl px-3.5 py-4 sm:px-6 sm:py-6 flex flex-col items-center lg:items-start text-center lg:text-start"
              >
                <div className="w-10 h-10 rounded-xl bg-[#E6F6F5] dark:bg-[#163438] text-[#168A8B] dark:text-[#2FB3B5] flex items-center justify-center mb-3 sm:mb-3.5">
                  <MetricIcon icon={item.icon} />
                </div>
                <p className="text-xl sm:text-[25px] font-bold text-[#132629] dark:text-[#EAF4F3] tabular-nums leading-tight">
                  <CountUpMetric key={`${item.icon}-${lang}`} value={loc.value} />
                </p>
                <p className="text-[12.5px] sm:text-sm leading-snug text-[#586E71] dark:text-[#8FB0B2] mt-1">{loc.label}</p>
              </div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
