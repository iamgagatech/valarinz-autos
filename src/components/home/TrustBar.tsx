import { FiShield, FiMapPin } from 'react-icons/fi';
import { HiStar } from 'react-icons/hi';
import { BUSINESS } from '@/data/business';

const TrustItem = ({ children }: { children: React.ReactNode }) => (
  <div className="flex shrink-0 items-center gap-8 px-4 md:gap-0 md:px-0">
    {children}
  </div>
);

const RatingItem = () => (
  <div className="flex flex-col items-center gap-1">
    <div className="flex items-center gap-2">
      <span className="font-clash text-2xl font-bold text-dark">{BUSINESS.rating.score}</span>
      <div className="flex items-center gap-0.5">
        {Array.from({ length: 5 }).map((_, i) => (
          <HiStar key={i} className="h-4 w-4 text-accent" />
        ))}
      </div>
    </div>
    <span className="font-inter text-xs text-neutral">{BUSINESS.rating.count} Google Reviews</span>
  </div>
);

const YearsItem = () => (
  <div className="flex flex-col items-center gap-1">
    <span className="font-clash text-2xl font-bold text-dark">{BUSINESS.yearsInBusiness}+</span>
    <span className="font-inter text-xs text-neutral">Years Serving Lagos</span>
  </div>
);

const SupportItem = () => (
  <div className="flex flex-col items-center gap-1">
    <FiShield className="h-6 w-6 text-accent" />
    <span className="font-inter text-sm font-medium text-dark">Lifetime Support</span>
  </div>
);

const LocationItem = () => (
  <div className="flex flex-col items-center gap-1">
    <FiMapPin className="h-6 w-6 text-accent" />
    <span className="font-inter text-sm font-medium text-dark">Ojodu, Ikeja</span>
  </div>
);

const Separator = () => (
  <div className="hidden h-10 border-r border-neutral/20 md:block" />
);

const MarqueeRow = () => (
  <>
    <TrustItem><RatingItem /></TrustItem>
    <TrustItem><YearsItem /></TrustItem>
    <TrustItem><SupportItem /></TrustItem>
    <TrustItem><LocationItem /></TrustItem>
  </>
);

export const TrustBar = () => {
  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  return (
    <section className="border-b border-neutral/10 bg-light py-8 overflow-hidden">
      {/* Desktop: static centered row */}
      <div className="hidden md:block">
        <div className="mx-auto max-w-7xl px-12">
          <div className="flex items-center justify-center gap-16">
            <RatingItem />
            <Separator />
            <YearsItem />
            <Separator />
            <SupportItem />
            <Separator />
            <LocationItem />
          </div>
        </div>
      </div>

      {/* Mobile: infinite marquee carousel */}
      <div className="md:hidden">
        <div
          className="flex w-max items-center gap-0"
          style={{
            animation: prefersReducedMotion ? 'none' : 'marquee 20s linear infinite',
          }}
        >
          {/* Two copies for seamless loop */}
          <MarqueeRow />
          <MarqueeRow />
        </div>

        {/* Inline keyframes */}
        <style>{`
          @keyframes marquee {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
        `}</style>
      </div>
    </section>
  );
};
