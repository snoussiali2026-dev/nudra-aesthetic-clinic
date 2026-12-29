import { ArrowLeft, BadgeCheck } from 'lucide-react';
import { DOCTORS, type DoctorProfile } from '../data/clinicData';
import { useLanguage } from '../i18n/LanguageContext';
import { getLocalizedDoctor } from '../i18n/translations';
import { ImageWithFallback } from './ImageWithFallback';
import { Reveal } from './Reveal';

interface DoctorsSectionProps {
  onConsultDoctor: (doctor: DoctorProfile) => void;
}

export function DoctorsSection({ onConsultDoctor }: DoctorsSectionProps) {
  const { copy, lang } = useLanguage();

  return (
    <section
      id="doctors"
      className="surface-wave-bg py-16 sm:py-24 scroll-mt-16"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <Reveal className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
          <div className="max-w-xl">
            <p className="text-sm font-semibold text-[#168A8B] dark:text-[#2FB3B5] mb-2.5">
              {copy.doctors.eyebrow}
            </p>
            <h2 className="text-[clamp(1.75rem,3vw,2.4rem)] font-bold text-[#132629] dark:text-[#EAF4F3] leading-[1.3]">
              {copy.doctors.title}
            </h2>
          </div>
          <p className="text-[15px] leading-[1.7] text-[#586E71] dark:text-[#8FB0B2] max-w-md">
            {copy.doctors.subtitle}
          </p>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
          {DOCTORS.map((doctor, index) => {
            const loc = getLocalizedDoctor(doctor, lang);
            return (
              <Reveal key={doctor.id} delay={index * 0.08}>
                <article className="card-elevated card-elevated-hover group h-full bg-white dark:bg-[#0F2023] border border-[#D8EAE9] dark:border-[#1E3A3F] hover:border-[#168A8B] dark:hover:border-[#2FB3B5] rounded-[24px] overflow-hidden flex flex-col">
                  <div className="relative aspect-[5/6] sm:aspect-[3/4] w-full overflow-hidden bg-[#E3F3F2] dark:bg-[#142A2E]">
                    <ImageWithFallback
                      src={doctor.image}
                      alt={loc.imageAlt}
                      className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                      fallbackTitle={loc.name}
                    />
                  </div>

                  <div className="p-5 flex flex-col flex-1 justify-between">
                    <div>
                      <div className="flex items-center gap-1.5 text-[11.5px] text-[#586E71] dark:text-[#8FB0B2] mb-2 flex-wrap">
                        <span className="text-[#168A8B] dark:text-[#2FB3B5] font-semibold">
                          {loc.branch}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">{loc.experience}</span>
                      </div>

                      <div className="flex items-center gap-1.5">
                        <h3 className="text-[18px] font-bold text-[#132629] dark:text-[#EAF4F3] leading-snug">
                          {loc.name}
                        </h3>
                        <BadgeCheck
                          className="h-5 w-5 text-[#168A8B] dark:text-[#2FB3B5] shrink-0"
                          strokeWidth={2}
                          aria-label={copy.doctors.licensedAria}
                        />
                      </div>

                      <p className="text-[14px] font-medium text-[#168A8B] dark:text-[#2FB3B5] mt-1">
                        {loc.title}
                      </p>
                      <p className="text-[13.5px] leading-[1.7] text-[#586E71] dark:text-[#8FB0B2] mt-3">
                        {loc.credentials}
                      </p>
                    </div>

                    <div className="mt-6 pt-4 border-t border-[#D8EAE9]/80 dark:border-[#1E3A3F]">
                      <button
                        type="button"
                        onClick={() => onConsultDoctor(doctor)}
                        className="w-full inline-flex items-center justify-center gap-2 min-h-[44px] rounded-xl bg-[#E6F6F5] dark:bg-[#143235] text-[13.5px] font-semibold text-[#0E4D51] dark:text-[#2FB3B5] hover:bg-[#168A8B] hover:text-white dark:hover:bg-[#2FB3B5] dark:hover:text-[#072022] transition-colors duration-200 cursor-pointer"
                      >
                        <span>{copy.doctors.consultBtn}</span>
                        <ArrowLeft
                          className="h-3.5 w-3.5 transition-transform duration-200 ltr:rotate-180 rtl:group-hover:-translate-x-1 ltr:group-hover:translate-x-1"
                          aria-hidden="true"
                        />
                      </button>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
