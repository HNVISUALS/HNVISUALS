import React from 'react';
import { ArrowUpRight, Mail, MapPin, MessageCircle } from 'lucide-react';
import { CONTACT_INFO } from '../data/portfolio';
import { useLanguage } from '../i18n/LanguageContext';
import { MagneticButton } from './MagneticButton';

export const ContactFooter: React.FC = () => {
  const { t } = useLanguage();

  return (
    <footer
      id="contact"
      className="border-t border-[#684638]/50 bg-[#0C0D0E] pt-20 pb-12 sm:pt-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="leather-stitched bg-[#141617] p-8 sm:p-14">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-10">
            <div className="space-y-4 max-w-2xl">
              <div className="flex items-center gap-2 font-mono-tech text-xs tracking-[0.2em] text-[#176B70]">
                <span className="h-2 w-2 rounded-full bg-[#B9474B] blinking-dot" />
                <span>{t.contact.eyebrow}</span>
              </div>
              <h2 className="font-display text-4xl sm:text-6xl font-extrabold leading-[0.96] text-[#E8E5DC]">
                {t.contact.titleStart}{' '}
                <span className="italic text-[#B9474B]">{t.contact.titleAccent}</span>
              </h2>
              <p className="text-sm sm:text-base text-[#CFC5B4]">{t.contact.subtitle}</p>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <MagneticButton
                href={CONTACT_INFO.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2.5 bg-[#B9474B] px-7 py-4 font-mono-tech text-xs font-semibold uppercase tracking-[0.16em] text-[#E8E5DC] hover:bg-[#873C40] transition-colors border border-[#E8E5DC]/15"
              >
                <MessageCircle className="h-4 w-4" />
                <span>{t.contact.whatsappBtn}</span>
                <ArrowUpRight className="h-4 w-4" />
              </MagneticButton>

              <MagneticButton
                href={CONTACT_INFO.emailUrl}
                className="inline-flex items-center gap-2.5 border border-[#684638] bg-[#252A2B]/80 px-6 py-4 font-mono-tech text-xs font-semibold uppercase tracking-[0.16em] text-[#E8E5DC] hover:border-[#176B70] hover:bg-[#176B70]/25 transition-colors"
              >
                <Mail className="h-4 w-4" />
                <span>{t.contact.emailBtn}</span>
              </MagneticButton>
            </div>
          </div>

          {/* Centered Artisanal Leather Border Signature */}
          <div className="mt-10 flex justify-center opacity-75">
            <img
              src="/assets/hn-visuals/cultural/leather-trim-horizontal.png"
              alt=""
              aria-hidden="true"
              loading="lazy"
              className="h-7 sm:h-9 w-auto object-contain select-none pointer-events-none"
            />
          </div>
        </div>

        <div className="mt-12 flex flex-col md:flex-row items-center justify-between gap-6 border-t border-dashed border-[#684638]/50 pt-8 font-mono-tech text-[11px] text-[#CFC5B4]/65">
          <div className="flex items-center gap-4">
            <img
              src="/images/brand/hn-visuals-logo.png"
              alt="H.N Visual — Edição e Motion"
              className="h-10 w-auto object-contain"
            />
            <span className="flex items-center gap-1.5 text-[#CFC5B4]">
              <MapPin className="h-3.5 w-3.5 text-[#176B70]" />
              {t.contact.location}
            </span>
          </div>
          <span>{t.contact.copyright}</span>
          <span>{t.contact.tagline}</span>
        </div>
      </div>
    </footer>
  );
};
