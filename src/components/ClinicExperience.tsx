import { EXPERIENCE_PILLARS } from '../data/clinicData';
import { useLanguage } from '../i18n/LanguageContext';
import { getLocalizedPillar } from '../i18n/translations';
import { ExperienceCarousel } from './ExperienceCarousel';
import { Reveal } from './Reveal';

export function ClinicExperience() {
  const { copy, lang } = useLanguage();

  return (
    <section
      id="experience"
      className="py-16 sm:py-24 bg-white dark:bg-[#091517] border-y border-[#D8EAE9] dark:border-[#1E3A3F] relative overflow-hidden scroll-mt-16"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          <Reveal className="lg:col-span-5 flex flex-col justify-between gap-6">
            <div>
              <p className="text-sm font-semibold text-[#168A8B] dark:text-[#2FB3B5] mb-2.5">
                {copy.experience.eyebrow}
              </p>
              <h2 className="text-[clamp(1.75rem,3vw,2.35rem)] font-bold text-[#132629] dark:text-[#EAF4F3] leading-[1.3] mb-4">
                {copy.experience.title}
              </h2>
              <p className="text-[15.5px] leading-[1.82] text-[#586E71] dark:text-[#8FB0B2]">
                {copy.experience.subtitle}
              </p>
            </div>

            <div className="relative w-full max-w-xl mx-auto lg:max-w-none lg:mx-0">
              <div
                className="pattern-dots absolute -bottom-3 -start-3 w-24 h-20 rounded-lg pointer-events-none hidden sm:block"
                aria-hidden="true"
              />
              <ExperienceCarousel />
            </div>
          </Reveal>

          <div className="lg:col-span-7 flex flex-col justify-center">
            <div className="divide-y divide-[#D8EAE9] dark:divide-[#1E3A3F] border-y border-[#D8EAE9] dark:border-[#1E3A3F]">
              {EXPERIENCE_PILLARS.map((pillar, index) => {
                const loc = getLocalizedPillar(pillar, lang);
                return (
                  <Reveal
                    key={pillar.number}
                    delay={index * 0.06}
                    className="py-6 sm:py-7 flex items-start gap-5 sm:gap-6"
                  >
                    <span className="w-11 h-11 rounded-2xl bg-[#E6F6F5] dark:bg-[#143235] text-[#168A8B] dark:text-[#2FB3B5] font-bold text-sm tabular-nums flex items-center justify-center shrink-0 mt-0.5">
                      {pillar.number}
                    </span>
                    <div>
                      <h3 className="text-lg font-bold text-[#132629] dark:text-[#EAF4F3] mb-2 leading-snug">
                        {loc.title}
                      </h3>
                      <p className="text-[15px] leading-[1.78] text-[#586E71] dark:text-[#8FB0B2] max-w-xl">
                        {loc.description}
                      </p>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
