import { Clock, Mail, MapPin, Phone } from 'lucide-react';
import { BRANCHES, CLINIC_INFO, buildWhatsAppUrl } from '../data/clinicData';
import { useLanguage } from '../i18n/LanguageContext';
import { getBranchInfo } from '../i18n/translations';
import { BrandLogo } from './BrandLogo';
import { WhatsAppIcon } from './WhatsAppIcon';

export function Footer() {
  const { copy, lang } = useLanguage();
  const floatingWaUrl = buildWhatsAppUrl(copy.footer.waMessage);

  const quickLinks = [
    { label: copy.footer.linkServices, href: '#services' },
    { label: copy.footer.linkDoctors, href: '#doctors' },
    { label: copy.footer.linkExperience, href: '#experience' },
    { label: copy.footer.linkBooking, href: '#booking' },
    { label: copy.footer.linkFaq, href: '#faq' },
    { label: copy.footer.linkTestimonials, href: '#testimonials' },
  ];

  return (
    <>
      <footer className="relative overflow-hidden bg-[#0E4D51] dark:bg-[#061012] text-[#EAF8F7] pt-14 pb-24 lg:pb-10 border-t border-transparent dark:border-[#1E3A3F]">
        <div
          className="pattern-dots absolute top-8 end-8 w-36 h-28 opacity-35 pointer-events-none hidden md:block"
          aria-hidden="true"
        />

        <div className="relative max-w-[1200px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/15">
            <div className="sm:col-span-2 lg:col-span-4">
              <div className="flex flex-wrap items-center gap-2.5 mb-4">
                <BrandLogo variant="footer" size={30} />
                <span className="text-2xl font-bold text-white">{copy.brandAr}</span>
                <span className="text-[#5CCFD1] font-light" aria-hidden="true">
                  |
                </span>
                <span
                  className={`${lang === 'ar' ? 'font-latin' : ''} text-xl font-medium text-white/80`}
                  dir={lang === 'ar' ? 'ltr' : 'rtl'}
                >
                  {copy.brandEn}
                </span>
              </div>
              <p className="text-[14.5px] leading-[1.8] text-[#D4ECEB] max-w-sm">
                {copy.footer.blurb}
              </p>

              <div className="mt-6 space-y-2.5 text-[14px] text-[#EAF8F7]">
                <p className="inline-flex items-center gap-2.5">
                  <Clock className="h-4 w-4 text-[#5CCFD1] shrink-0" aria-hidden="true" />
                  <span>{copy.booking.workingHours}</span>
                </p>
                <p className="flex items-center gap-2.5 tabular-nums">
                  <Phone className="h-4 w-4 text-[#5CCFD1] shrink-0" aria-hidden="true" />
                  <span dir="ltr">{CLINIC_INFO.displayPhone}</span>
                </p>
                <p className="flex items-center gap-2.5">
                  <Mail className="h-4 w-4 text-[#5CCFD1] shrink-0" aria-hidden="true" />
                  <span dir="ltr">{CLINIC_INFO.email}</span>
                </p>
              </div>
            </div>

            <div className="lg:col-span-4">
              <h3 className="text-sm font-bold text-[#6CE0E2] mb-4">
                {copy.footer.branchesHeading}
              </h3>
              <ul className="space-y-4">
                {BRANCHES.map((branch) => {
                  const loc = getBranchInfo(branch, lang);
                  return (
                    <li key={branch.name} className="flex items-start gap-2.5 text-[14px]">
                      <MapPin
                        className="h-4 w-4 text-[#5CCFD1] mt-1 shrink-0"
                        aria-hidden="true"
                      />
                      <div>
                        <p className="font-semibold text-white">
                          {lang === 'ar' ? `حي ${loc.name}` : loc.name}
                        </p>
                        <p className="text-[#C8E4E3] mt-0.5">{loc.address}</p>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="lg:col-span-4">
              <h3 className="text-sm font-bold text-[#6CE0E2] mb-4">
                {copy.footer.linksHeading}
              </h3>
              <ul className="grid grid-cols-2 gap-y-3 gap-x-4 text-[14.5px]">
                {quickLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="text-[#D4ECEB] hover:text-white transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>

              <div className="mt-7 pt-6 border-t border-white/15">
                <a
                  href={floatingWaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#1DA851] px-5 py-2.5 text-[14px] font-semibold text-white hover:bg-[#178F44] transition-colors shadow-[0_8px_20px_rgba(29,168,81,0.28)]"
                >
                  <WhatsAppIcon className="h-4.5 w-4.5 shrink-0" />
                  <span>{copy.footer.waCta}</span>
                </a>
              </div>
            </div>
          </div>

          <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-start text-[13px] text-[#C8E4E3]/80">
            <p>{copy.footer.copyright}</p>
            <p>{copy.footer.demoNote}</p>
          </div>
        </div>
      </footer>

      <a
        href={floatingWaUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={copy.footer.floatingWaAria}
        title={copy.footer.floatingWaTitle}
        className="fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] end-4 sm:end-5 z-40 w-[50px] h-[50px] sm:w-[56px] sm:h-[56px] rounded-full bg-[#25D366] text-white border-2 border-white dark:border-[#091517] shadow-[0_10px_28px_rgba(37,211,102,0.42)] flex items-center justify-center hover:bg-[#1EBE5B] hover:scale-105 transition-all duration-200"
      >
        <WhatsAppIcon className="h-6 w-6 sm:h-7 sm:w-7" />
      </a>
    </>
  );
}
