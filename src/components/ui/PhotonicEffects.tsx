import React, {useEffect, useRef, useState} from 'react';

interface ScrollRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: 0 | 75 | 150 | 200 | 300;
}

const DELAY_CLASS_MAP: Record<NonNullable<ScrollRevealProps['delay']>, string> = {
  0: 'delay-0',
  75: 'delay-75',
  150: 'delay-150',
  200: 'delay-200',
  300: 'delay-300',
};

export const ScrollReveal: React.FC<ScrollRevealProps> = ({
  children,
  className = '',
  delay = 0,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (
      typeof window === 'undefined' ||
      typeof IntersectionObserver === 'undefined' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        }
      },
      {
        threshold: 0.08,
        rootMargin: '0px 0px -36px 0px',
      }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`scroll-reveal-base ${DELAY_CLASS_MAP[delay]} ${
        visible ? 'scroll-reveal-visible' : 'scroll-reveal-hidden'
      } ${className}`}
    >
      {children}
    </div>
  );
};

export const PhotonicAuroraBackdrop: React.FC = () => {
  const violetOrbRef = useRef<HTMLDivElement>(null);
  const orangeOrbRef = useRef<HTMLDivElement>(null);
  const lavenderBandRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (
      typeof window === 'undefined' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    let frameId = 0;

    const updateParallax = () => {
      const y = window.scrollY;
      if (violetOrbRef.current) {
        violetOrbRef.current.style.transform = `translate3d(0, ${Math.min(y * 0.08, 120)}px, 0)`;
      }
      if (orangeOrbRef.current) {
        orangeOrbRef.current.style.transform = `translate3d(0, ${Math.min(y * -0.06, 0)}px, 0)`;
      }
      if (lavenderBandRef.current) {
        lavenderBandRef.current.style.transform = `translate3d(${Math.min(y * 0.03, 45)}px, ${Math.min(y * 0.05, 80)}px, 0)`;
      }
      frameId = 0;
    };

    const handleScroll = () => {
      if (!frameId) {
        frameId = window.requestAnimationFrame(updateParallax);
      }
    };

    window.addEventListener('scroll', handleScroll, {passive: true});
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (frameId) window.cancelAnimationFrame(frameId);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 overflow-hidden -z-10"
    >
      {/* Top-left Photonic Purple Ambient Glow */}
      <div
        ref={violetOrbRef}
        className="absolute -top-36 -left-24 h-[460px] w-[540px] rounded-full bg-[radial-gradient(circle,rgba(124,58,237,0.09)_0%,rgba(162,148,245,0.04)_48%,transparent_74%)] blur-3xl will-change-transform"
      />
      {/* Top-right Laser Orange Ambient Glow */}
      <div
        ref={orangeOrbRef}
        className="absolute top-12 -right-24 h-[440px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(249,115,22,0.085)_0%,rgba(255,144,124,0.035)_48%,transparent_74%)] blur-3xl will-change-transform"
      />
      {/* Mid-page Soft Lavender Wave Glow */}
      <div
        ref={lavenderBandRef}
        className="absolute top-[42%] left-1/3 h-[360px] w-[560px] rounded-full bg-[radial-gradient(ellipse,rgba(162,148,245,0.065)_0%,rgba(249,115,22,0.03)_52%,transparent_76%)] blur-3xl will-change-transform"
      />
    </div>
  );
};

export const AuroraBlurBridge: React.FC = () => {
  return (
    <div aria-hidden="true" className="relative">
      <div className="divider-spectrum" />
      <div className="aurora-blur-bridge" />
    </div>
  );
};
