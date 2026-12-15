import React from 'react';
import { ArrowDownRight, MessageCircle } from 'lucide-react';
import { CONTACT_INFO, type PortfolioCategory } from '../data/portfolio';
import { useLanguage } from '../i18n/LanguageContext';
import { InkStampBadge } from './EditorialMotifs';
import { MagneticButton } from './MagneticButton';

interface ServicesSectionProps {
  onFilterPortfolio: (category: PortfolioCategory) => void;
}

/**
 * 02 // SERVIÇOS (Darkroom Charcoal surface for crisp contrast between 01 Reels and 03 IA)
 */
export const ServicesSection: React.FC<ServicesSectionProps> = ({ onFilterPortfolio }) => {
  const { t } = useLanguage();

  return (
    <section
      id="services"
      className="relative bg-[#101112] text-[#f2e8d8] editorial-grid-bg py-18 sm:py-24 overflow-hidden"
    >
      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end border-b border-dashed border-[#684638]/70 pb-8">
          <div className="lg:col-span-7 space-y-3">
            <InkStampBadge variant="red">{t.services.eyebrow}</InkStampBadge>
            <h2 className="font-display text-4xl sm:text-5xl xl:text-6xl font-black leading-[0.94] tracking-tight text-[#f2e8d8]">
              {t.services.titleStart}{' '}
              <span className="italic text-[#e50920]">{t.services.titleAccent}</span>
            </h2>
          </div>
          <p className="lg:col-span-5 text-sm sm:text-base text-[#dfd2be] leading-relaxed">
            {t.services.subtitle}
          </p>
        </div>

        {/* 6 Concise Service Cards (Balanced 3x2 grid) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {t.services.items.map((item, idx) => (
            <article
              key={item.id}
              className={`flex flex-col justify-between border bg-[#171A1B] p-6 transition-colors ${
                idx === 0
                  ? 'border-[#e50920] shadow-[5px_5px_0px_#e50920]'
                  : 'border-[#f2e8d8]/15 hover:border-[#e50920]'
              }`}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2 font-mono-tech text-[11px] font-bold uppercase tracking-[0.14em]">
                  <span className="text-[#e50920]">0{idx + 1} //</span>
                  <span className="bg-[#101112] border border-[#f2e8d8]/15 px-2 py-0.5 text-[10px] text-[#f2e8d8]">
                    {item.badge}
                  </span>
                </div>

                <h3 className="font-display text-2xl font-extrabold text-[#f2e8d8] leading-tight">
                  {item.title}
                </h3>

                <p className="text-sm text-[#dfd2be] leading-relaxed">{item.desc}</p>

                {item.placeholderNote && !item.placeholderNote.trim().startsWith('[INSERIR') && (
                  <div className="font-mono-tech text-[11px] text-[#f2e8d8] border-l-2 border-[#e50920] pl-2.5 py-0.5">
                    {item.placeholderNote}
                  </div>
                )}
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-dashed border-[#684638]/60 pt-4">
                {item.portfolioCategory ? (
                  <button
                    type="button"
                    onClick={() => onFilterPortfolio(item.portfolioCategory!)}
                    className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] font-bold uppercase tracking-[0.14em] text-[#f2e8d8] hover:text-[#e50920] transition-colors cursor-pointer"
                  >
                    <span>{t.services.viewExamples}</span>
                    <ArrowDownRight className="h-3.5 w-3.5" />
                  </button>
                ) : (
                  <a
                    href="#about"
                    className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] font-bold uppercase tracking-[0.14em] text-[#f2e8d8] hover:text-[#e50920] transition-colors"
                  >
                    <span>{t.services.viewManagement}</span>
                    <ArrowDownRight className="h-3.5 w-3.5" />
                  </a>
                )}

                <a
                  href={idx === 0 ? CONTACT_INFO.whatsappReelsUrl : CONTACT_INFO.whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 bg-[#e50920] px-3.5 py-2 font-mono-tech text-[10px] font-semibold uppercase tracking-[0.14em] text-[#f2e8d8] hover:bg-[#b8071a] transition-colors"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  <span>{t.services.cardCta}</span>
                </a>
              </div>
            </article>
          ))}
        </div>

        {/* Bottom CTA Strip */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5 bg-[#181B1C] text-[#f2e8d8] p-6 sm:p-8 border border-[#e50920]/50">
          <div className="space-y-1">
            <div className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#e50920] font-semibold">
              {t.services.retainerEyebrow}
            </div>
            <p className="font-display text-2xl sm:text-3xl font-bold text-[#f2e8d8]">
              {t.services.retainerTitle}
            </p>
          </div>
          <MagneticButton
            href={CONTACT_INFO.whatsappReelsUrl}
            target="_blank"
            rel="noreferrer"
            className="shrink-0 inline-flex items-center gap-2.5 bg-[#e50920] px-6 py-3.5 font-mono-tech text-xs font-semibold uppercase tracking-[0.15em] text-[#f2e8d8] hover:bg-[#b8071a] transition-colors"
          >
            <MessageCircle className="h-4 w-4" />
            <span>{t.services.retainerCta}</span>
          </MagneticButton>
        </div>
      </div>
    </section>
  );
};
