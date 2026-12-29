import { BadgeCheck, Quote, Star } from 'lucide-react';
import { TESTIMONIALS } from '../data/clinicData';
import { useLanguage } from '../i18n/LanguageContext';
import { getLocalizedTestimonial } from '../i18n/translations';
import { Reveal } from './Reveal';

const STARS = [0, 1, 2, 3, 4] as const;

export function TestimonialsSection() {
  const { copy, lang } = useLanguage();

  return (
    <section
      id="testimonials"
      className="relative overflow-hidden bg-white dark:bg-[#0B191C] border-t border-[#D8EAE9]/70 dark:border-[#1E3A3F]/60 py-16 sm:py-24 scroll-mt-16"
    >
      <div
        className="pattern-dots absolute top-10 start-6 w-32 h-24 opacity-45 pointer-events-none hidden lg:block"
        aria-hidden="true"
      />
      <div
        className="pattern-dots absolute bottom-10 end-6 w-28 h-24 opacity-35 pointer-events-none hidden lg:block"
        aria-hidden="true"
      />

      <div className="relative max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <Reveal className="max-w-xl">
            <p className="text-sm font-semibold text-[#168A8B] dark:text-[#2FB3B5] mb-2.5">
              {copy.testimonials.eyebrow}
            </p>
            <h2 className="text-[clamp(1.75rem,3vw,2.35rem)] font-bold text-[#132629] dark:text-[#EAF4F3] leading-[1.3]">
              {copy.testimonials.title}
            </h2>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="card-elevated inline-flex items-center gap-3.5 sm:gap-4 rounded-2xl bg-[#F5FBFB] dark:bg-[#0F2023] border border-[#D8EAE9] dark:border-[#1E3A3F] px-4 py-3 sm:px-5 sm:py-3.5">
              <span className="text-3xl font-bold text-[#0E4D51] dark:text-[#EAF4F3] tabular-nums leading-none">
                5.0
              </span>
              <div className="h-9 w-px bg-[#D8EAE9] dark:bg-[#1E3A3F]" aria-hidden="true" />
              <div className="flex flex-col gap-1">
                <div
                  className="flex items-center gap-1"
                  aria-label={copy.testimonials.avgAria}
                >
                  {STARS.map((index) => (
                    <Star
                      key={index}
                      className="h-4 w-4 text-[#F59E0B] fill-[#F59E0B]"
                      strokeWidth={1.6}
                      aria-hidden="true"
                    />
                  ))}
                </div>
                <p className="text-[12.5px] font-medium text-[#586E71] dark:text-[#8FB0B2]">
                  {copy.testimonials.ratingCaption}
                </p>
              </div>
            </div>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {TESTIMONIALS.map((item, idx) => {
            const loc = getLocalizedTestimonial(item, lang);
            return (
              <Reveal
                key={item.id}
                delay={idx * 0.05}
                className="h-full md:last:col-span-2 lg:last:col-span-1"
              >
                <article className="card-elevated card-elevated-hover h-full flex flex-col justify-between bg-[#F9FDFD] dark:bg-[#0F2023] border border-[#D8EAE9] dark:border-[#1E3A3F] rounded-[24px] p-5 sm:p-7">
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-5">
                      <div
                        className="flex items-center gap-1"
                        aria-label={copy.testimonials.ratingAria(item.rating)}
                      >
                        {STARS.map((starIdx) => (
                          <Star
                            key={starIdx}
                            className="h-4.5 w-4.5 text-[#F59E0B] fill-[#F59E0B]"
                            strokeWidth={1.5}
                            aria-hidden="true"
                          />
                        ))}
                      </div>
                      <Quote
                        className="h-6 w-6 text-[#168A8B]/25 dark:text-[#2FB3B5]/30 shrink-0"
                        strokeWidth={1.6}
                        aria-hidden="true"
                      />
                    </div>

                    <p className="text-[15px] leading-[1.9] text-[#284246] dark:text-[#DCEAE9]">
                      {copy.testimonials.quoteOpen}
                      {loc.comment}
                      {copy.testimonials.quoteClose}
                    </p>
                  </div>

                  <footer className="mt-6 pt-5 border-t border-[#D8EAE9]/80 dark:border-[#1E3A3F] flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
                    <div className="flex items-center gap-2.5 sm:gap-3 min-w-0 flex-1">
                      <div
                        className="w-10 h-10 sm:w-11 sm:h-11 rounded-2xl bg-[#E3F3F2] dark:bg-[#143034] border border-[#CBE4E3] dark:border-[#21464B] flex items-center justify-center shrink-0 text-[14px] sm:text-[15px] font-bold text-[#0E4D51] dark:text-[#7CE5E6]"
                        aria-hidden="true"
                      >
                        {loc.initials}
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5">
                          <h3 className="text-[14.5px] sm:text-[15px] font-bold text-[#132629] dark:text-[#EAF4F3] truncate">
                            {loc.name}
                          </h3>
                          <BadgeCheck
                            className="h-4 w-4 text-[#168A8B] dark:text-[#2FB3B5] shrink-0"
                            strokeWidth={2}
                            aria-label={copy.testimonials.verifiedAria}
                          />
                        </div>
                        <p className="text-[12px] sm:text-[12.5px] text-[#586E71] dark:text-[#8FB0B2] truncate mt-0.5">
                          {lang === 'ar'
                            ? `${loc.service} · فرع ${loc.branch}`
                            : `${loc.service} · ${loc.branch}`}
                        </p>
                      </div>
                    </div>
                    <span className="text-[11.5px] sm:text-[12px] text-[#6B8487] dark:text-[#7E9FA1] whitespace-nowrap shrink-0">
                      {loc.dateLabel}
                    </span>
                  </footer>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
