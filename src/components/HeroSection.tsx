import React from 'react';
import { ArrowUpRight, Star } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/menu';
import { PhoBowl3D } from './PhoBowl3D';

interface HeroSectionProps {
  onExploreMenu?: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onExploreMenu }) => {
  const handleExploreClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (onExploreMenu) {
      e.preventDefault();
      onExploreMenu();
    }
  };

  return (
    <section
      id="accueil"
      className="relative isolate flex min-h-[min(100svh,880px)] flex-col justify-center overflow-hidden bg-[#080606] pt-20 pb-8 sm:pt-32 sm:pb-20"
    >
      {/* Textured Studio Backdrop & Diffused Crimson Studio Halos */}
      <div className="studio-grain pointer-events-none absolute inset-0 -z-20" aria-hidden="true" />
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            'radial-gradient(ellipse 68% 58% at 50% 48%, rgba(92, 12, 16, 0.54) 0%, rgba(32, 7, 9, 0.42) 45%, rgba(8, 6, 6, 0.96) 82%)',
        }}
        aria-hidden="true"
      />
      {/* Intense Center Crimson Studio Spotlight directly behind the photorealistic 3D bowl */}
      <div
        className="pointer-events-none absolute left-1/2 top-[48%] -z-10 h-[340px] w-[340px] -translate-x-1/2 -translate-y-1/2 rounded-full sm:top-[52%] sm:h-[540px] sm:w-[620px]"
        style={{
          background:
            'radial-gradient(circle, rgba(184, 29, 36, 0.5) 0%, rgba(158, 27, 32, 0.24) 44%, rgba(8, 6, 6, 0) 74%)',
          filter: 'blur(44px)',
        }}
        aria-hidden="true"
      />

      {/* Clean, Sober Editorial Hero Stage (No bottom cards) */}
      <div className="mx-auto flex w-full max-w-7xl flex-col items-center justify-center px-4 sm:px-8">
        <div className="relative mx-auto flex w-full flex-col items-center">
          {/* Display Title behind the photorealistic 3D Bowl */}
          <div className="relative flex w-full flex-col items-center">
            <h1 className="pointer-events-none select-none text-center font-serif text-[clamp(2.15rem,8.6vw,7.6rem)] font-bold leading-[0.94] tracking-[0.04em] text-[#F4ECE1] drop-shadow-[0_18px_40px_rgba(0,0,0,0.72)] [word-spacing:0.22em] sm:[word-spacing:0.28em]">
              PHÓ PASTEUR
            </h1>

            {/* Mid-height Grid: Left CTA | Center Photorealistic 3D Bowl | Right Balance Spacer */}
            <div className="relative z-20 -mt-1.5 grid w-full grid-cols-1 items-center gap-4 sm:-mt-8 sm:gap-6 lg:-mt-12 lg:grid-cols-12 lg:gap-4">
              {/* Left Flanking CTA — slightly elevated to balance beside the 3D bowl */}
              <div className="order-2 flex flex-col items-center lg:order-1 lg:col-span-3 lg:items-start lg:self-end lg:pb-[116px]">
                <a
                  href="#la-carte"
                  onClick={handleExploreClick}
                  className="group inline-flex min-h-[48px] items-center gap-3.5 rounded-full border border-[#F4ECE1]/18 bg-[#9E1B20] py-1.5 pl-6 pr-2 text-sm font-semibold text-[#F4ECE1] shadow-[0_18px_42px_-10px_rgba(184,29,36,0.78)] transition-all duration-200 hover:bg-[#B81D24] hover:shadow-[0_22px_48px_-10px_rgba(184,29,36,0.92)] sm:py-2"
                >
                  <span>Explorer la carte</span>
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#080606] text-[#F4ECE1] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </a>
              </div>

              {/* Center Interactive 3D Photorealistic Phở Bowl */}
              <div className="order-1 flex flex-col items-center justify-center lg:order-2 lg:col-span-6">
                <PhoBowl3D className="py-1.5 sm:py-4" />
              </div>

              {/* Right Symmetry Spacer keeping the 3D bowl strictly centered on desktop */}
              <div className="hidden lg:order-3 lg:col-span-3 lg:block" aria-hidden="true" />
            </div>

            {/* Bottom Hero Baseline: Nous contacter (left) aligned horizontally with Google Rating Badge (right) */}
            <div className="relative z-20 mt-5 flex w-full flex-col items-center justify-between gap-3.5 sm:mt-7 sm:flex-row sm:gap-4 lg:-mt-10">
              <a
                href="#infos"
                className="inline-flex min-h-[44px] items-center gap-2 px-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#CFC6BC] underline decoration-[#9E1B20]/70 underline-offset-8 transition-colors hover:text-[#F4ECE1] hover:decoration-[#C89B4B]"
              >
                Nous contacter
              </a>

              <a
                href="#avis"
                className="inline-flex min-h-[40px] items-center gap-2 rounded-full border border-[#C89B4B]/35 bg-[#140B0B]/92 px-4 py-2 text-xs font-semibold text-[#F4ECE1] transition-colors hover:border-[#C89B4B]/70"
              >
                <Star className="h-3.5 w-3.5 shrink-0 fill-[#C89B4B] text-[#C89B4B]" aria-hidden="true" />
                <span className="whitespace-nowrap">
                  <strong className="text-[#E3BA6A]">{RESTAURANT_INFO.googleRating}</strong> sur
                  Google ({RESTAURANT_INFO.googleReviewsCount} avis)
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
