import { useCallback, useEffect, useRef, useState, type KeyboardEvent, type TouchEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { ImageWithFallback } from './ImageWithFallback';

interface SlideItem {
  id: number;
  src: string;
  altAr: string;
  altEn: string;
}

const EXPERIENCE_SLIDES: SlideItem[] = [
  {
    id: 1,
    src: '/assets/aistudio/1_a24fa477.jpeg',
    altAr: 'جناح علاج خاص هادئ بإطلالة طبيعية في عيادة نُضرة',
    altEn: 'Calm private treatment suite with natural daylight at Nudra Clinic',
  },
  {
    id: 2,
    src: '/assets/aistudio/2_1418a4f2.jpeg',
    altAr: 'فحص دقيق للبشرة تحت إضاءة طبية مكبرة بإشراف أخصائية جلدية',
    altEn: 'Detailed skin examination under magnifying medical light by a dermatologist',
  },
  {
    id: 3,
    src: '/assets/aistudio/3_f852f6e0.jpeg',
    altAr: 'استشارة طبية مخصصة باستخدام التحليل الرقمي للوجه',
    altEn: 'Personalized consultation with digital facial analysis tablet',
  },
  {
    id: 4,
    src: '/assets/aistudio/4_eed509d4.jpeg',
    altAr: 'جلسة علاج وتجديد البشرة بتقنيات دقيقة ومعقمة',
    altEn: 'Precision sterile skin rejuvenation and renewal session',
  },
  {
    id: 5,
    src: '/assets/aistudio/5_12aac341.jpeg',
    altAr: 'تطبيق سيروم طبي نقي لتغذية البشرة وترطيبها بعمق',
    altEn: 'Pure clinical serum dropper applied for deep nourishment',
  },
  {
    id: 6,
    src: '/assets/aistudio/6_05961bae.jpeg',
    altAr: 'جلسة ليزر بارد مريحة للبشرة داخل جناح خاص',
    altEn: 'Comfortable cool laser skincare session inside a private suite',
  },
  {
    id: 7,
    src: '/assets/aistudio/7_08e30020.jpeg',
    altAr: 'جلسة عناية مهدئة ونضارة للبشرة بأسلوب لطيف وآمن',
    altEn: 'Soothing facial radiance treatment in a calm clinical setting',
  },
  {
    id: 8,
    src: '/assets/aistudio/8_6db472e7.jpeg',
    altAr: 'عيادة نُضرة للأسنان بإطلالة بانورامية على الرياض',
    altEn: 'Nudra Dental Clinic suite overlooking the Riyadh skyline',
  },
  {
    id: 9,
    src: '/assets/aistudio/9_f9f61454.jpeg',
    altAr: 'خريطة العناية الطبيعية وتجديد إشراقة البشرة',
    altEn: 'Natural skin renewal and rejuvenation mapping guide',
  },
  {
    id: 10,
    src: '/assets/aistudio/10_fb38cdec.jpg',
    altAr: 'نتيجة قبل وبعد لتحسن صفاء البشرة ونضارتها',
    altEn: 'Before and after comparison showing improved skin clarity',
  },
];

const AUTOPLAY_INTERVAL_MS = 4200;
const EASE_SMOOTH = [0.22, 1, 0.36, 1] as const;

export function ExperienceCarousel() {
  const { lang, isRtl } = useLanguage();
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const total = EXPERIENCE_SLIDES.length;

  const goTo = useCallback(
    (nextIndex: number, dir: 1 | -1) => {
      const wrapped = ((nextIndex % total) + total) % total;
      setDirection(dir);
      setIndex(wrapped);
    },
    [total]
  );

  const goNext = useCallback(() => {
    goTo(index + 1, 1);
  }, [goTo, index]);

  const goPrev = useCallback(() => {
    goTo(index - 1, -1);
  }, [goTo, index]);

  // Automatic progression (resets cleanly after every slide change or manual step)
  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(() => {
      setDirection(1);
      setIndex((prev) => (prev + 1) % total);
    }, AUTOPLAY_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [isPaused, index, total]);

  const handleTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
    setIsPaused(true);
  };

  const handleTouchEnd = (e: TouchEvent<HTMLDivElement>) => {
    const startX = touchStartX.current;
    const endX = e.changedTouches[0]?.clientX ?? null;
    touchStartX.current = null;
    setIsPaused(false);
    if (startX === null || endX === null) return;
    const delta = endX - startX;
    if (Math.abs(delta) < 40) return;
    // In RTL swipe right -> next, swipe left -> prev; in LTR swipe left -> next, swipe right -> prev
    if (isRtl) {
      if (delta > 0) goNext();
      else goPrev();
    } else {
      if (delta < 0) goNext();
      else goPrev();
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      if (isRtl) goPrev();
      else goNext();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      if (isRtl) goNext();
      else goPrev();
    }
  };

  const activeSlide = EXPERIENCE_SLIDES[index];
  const slideOffset = isRtl ? -40 : 40;

  return (
    <div
      className="card-elevated relative z-10 w-full aspect-[4/3] rounded-[24px] overflow-hidden border border-[#D8EAE9] dark:border-[#1E3A3F] bg-[#E3F3F2] dark:bg-[#0F2023] group touch-pan-y focus-visible:outline-2 focus-visible:outline-[#168A8B]"
      role="region"
      aria-roledescription="carousel"
      aria-label={
        lang === 'ar'
          ? 'معرض صور تجربة عيادة نُضرة'
          : 'Nudra Clinic experience gallery'
      }
      tabIndex={0}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      onKeyDown={handleKeyDown}
    >
      {/* Active Slide */}
      <AnimatePresence mode="wait" initial={false} custom={direction}>
        <motion.div
          key={activeSlide.id}
          custom={direction}
          initial={{ opacity: 0.25, x: direction * slideOffset }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0.2, x: -direction * slideOffset }}
          transition={{ duration: 0.45, ease: EASE_SMOOTH }}
          className="absolute inset-0"
        >
          <ImageWithFallback
            src={activeSlide.src}
            alt={lang === 'ar' ? activeSlide.altAr : activeSlide.altEn}
            className="w-full h-full object-cover object-center select-none"
            fallbackTitle={lang === 'ar' ? activeSlide.altAr : activeSlide.altEn}
            loading="eager"
          />
        </motion.div>
      </AnimatePresence>

      {/* Subtle bottom gradient for dot & counter legibility */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#071D20]/65 via-[#071D20]/20 to-transparent"
        aria-hidden="true"
      />

      {/* Previous button (positioned at inline-start) */}
      <button
        type="button"
        onClick={goPrev}
        aria-label={lang === 'ar' ? 'الصورة السابقة' : 'Previous photo'}
        title={lang === 'ar' ? 'السابقة' : 'Previous'}
        className="absolute start-2.5 sm:start-3 top-1/2 -translate-y-1/2 z-20 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#071D20]/55 hover:bg-[#168A8B] dark:hover:bg-[#2FB3B5] text-white dark:hover:text-[#072022] backdrop-blur-md border border-white/25 flex items-center justify-center transition-all duration-200 cursor-pointer shadow-md"
      >
        {isRtl ? (
          <ChevronRight className="h-4.5 w-4.5 sm:h-5 sm:w-5" strokeWidth={2.2} aria-hidden="true" />
        ) : (
          <ChevronLeft className="h-4.5 w-4.5 sm:h-5 sm:w-5" strokeWidth={2.2} aria-hidden="true" />
        )}
      </button>

      {/* Next button (positioned at inline-end) */}
      <button
        type="button"
        onClick={goNext}
        aria-label={lang === 'ar' ? 'الصورة التالية' : 'Next photo'}
        title={lang === 'ar' ? 'التالية' : 'Next'}
        className="absolute end-2.5 sm:end-3 top-1/2 -translate-y-1/2 z-20 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#071D20]/55 hover:bg-[#168A8B] dark:hover:bg-[#2FB3B5] text-white dark:hover:text-[#072022] backdrop-blur-md border border-white/25 flex items-center justify-center transition-all duration-200 cursor-pointer shadow-md"
      >
        {isRtl ? (
          <ChevronLeft className="h-4.5 w-4.5 sm:h-5 sm:w-5" strokeWidth={2.2} aria-hidden="true" />
        ) : (
          <ChevronRight className="h-4.5 w-4.5 sm:h-5 sm:w-5" strokeWidth={2.2} aria-hidden="true" />
        )}
      </button>

      {/* Top-end sleek numeric counter (01 / 10) */}
      <div
        dir="ltr"
        className="absolute top-3.5 end-3.5 z-20 rounded-full bg-[#071D20]/55 backdrop-blur-md border border-white/20 px-3 py-1 text-[12px] font-bold text-white tabular-nums tracking-wide"
        aria-live="polite"
      >
        {String(activeSlide.id).padStart(2, '0')} / {String(total).padStart(2, '0')}
      </div>

      {/* Bottom clickable indicator dots */}
      <div
        className="absolute bottom-3.5 inset-x-0 z-20 flex items-center justify-center gap-1.5 px-4"
        role="tablist"
        aria-label={lang === 'ar' ? 'اختيار صورة من المعرض' : 'Choose a slide'}
      >
        {EXPERIENCE_SLIDES.map((slide, idx) => {
          const isActive = idx === index;
          return (
            <button
              key={slide.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-label={
                lang === 'ar'
                  ? `عرض الصورة ${slide.id} من ${total}`
                  : `View photo ${slide.id} of ${total}`
              }
              onClick={() => goTo(idx, idx > index ? 1 : -1)}
              className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                isActive
                  ? 'w-6 bg-[#7CE5E6]'
                  : 'w-2 bg-white/55 hover:bg-white/90'
              }`}
            />
          );
        })}
      </div>
    </div>
  );
}
