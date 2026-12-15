import React from 'react';
import {
  ArrowUpRight,
  FileDown,
  Globe,
  Mail,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { CONTACT_INFO } from '../data/portfolio';
import { useLanguage } from '../i18n/LanguageContext';
import { MagneticButton } from './MagneticButton';

const LinkedInIcon: React.FC<{ className?: string }> = ({ className = 'h-4 w-4' }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
  </svg>
);

export const ContactFooter: React.FC = () => {
  const { t } = useLanguage();

  return (
    <footer
      id="contact"
      className="border-t border-[#684638]/60 bg-[#0C0D0E] pt-20 pb-12 sm:pt-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="leather-stitched bg-[#141617] p-6 sm:p-12 space-y-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div className="space-y-4 max-w-2xl">
              <div className="flex items-center gap-2 font-mono-tech text-xs font-semibold tracking-[0.2em] text-[#e50920]">
                <span className="h-2 w-2 rounded-full bg-[#e50920] blinking-dot" />
                <span>{t.contact.eyebrow}</span>
              </div>
              <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-[0.96] text-[#f2e8d8]">
                {t.contact.titleStart}{' '}
                <span className="italic text-[#e50920]">{t.contact.titleAccent}</span>
              </h2>
              <p className="text-sm sm:text-base text-[#dfd2be] leading-relaxed">
                {t.contact.subtitle}
              </p>

              {/* Discrete Availability Line (No location) */}
              <div className="inline-flex items-center gap-2 border border-[#f2e8d8]/20 bg-[#101112] px-3.5 py-1.5 font-mono-tech text-xs text-[#f2e8d8]">
                <Globe className="h-3.5 w-3.5 text-[#e50920]" />
                <span>{t.contact.availability}</span>
              </div>
            </div>

            {/* Primary Action Buttons: WhatsApp, LinkedIn, Email, Resume PDF */}
            <div className="flex flex-wrap items-center gap-3">
              <MagneticButton
                href={CONTACT_INFO.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2.5 bg-[#e50920] px-6 py-3.5 font-mono-tech text-xs font-semibold uppercase tracking-[0.15em] text-[#f2e8d8] hover:bg-[#b8071a] transition-colors"
              >
                <MessageCircle className="h-4 w-4" />
                <span>{t.contact.whatsappBtn}</span>
                <ArrowUpRight className="h-4 w-4" />
              </MagneticButton>

              <MagneticButton
                href={CONTACT_INFO.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 border border-[#f2e8d8]/30 bg-[#1d2021] px-5 py-3.5 font-mono-tech text-xs font-semibold uppercase tracking-[0.14em] text-[#f2e8d8] hover:border-[#e50920] hover:bg-[#e50920]/20 transition-colors"
              >
                <LinkedInIcon className="h-4 w-4 text-[#e50920]" />
                <span>LinkedIn</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </MagneticButton>

              <MagneticButton
                href={CONTACT_INFO.resumePdfUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 border border-[#684638] bg-[#101112] px-5 py-3.5 font-mono-tech text-xs font-semibold uppercase tracking-[0.14em] text-[#f2e8d8] hover:border-[#e50920] transition-colors"
              >
                <FileDown className="h-4 w-4 text-[#e50920]" />
                <span>{t.contact.resumeBtn}</span>
              </MagneticButton>
            </div>
          </div>

          {/* Written Direct Contact Details (Email, Phone/WhatsApp, LinkedIn) */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-dashed border-[#684638]/70 pt-6 font-mono-tech text-xs">
            <a
              href={CONTACT_INFO.emailUrl}
              className="flex items-center gap-3 border border-[#f2e8d8]/12 bg-[#101112] px-4 py-3 text-[#f2e8d8] hover:border-[#e50920] transition-colors"
            >
              <Mail className="h-4 w-4 shrink-0 text-[#e50920]" />
              <div className="min-w-0">
                <div className="text-[10px] uppercase tracking-wider text-[#dfd2be]/75">E-mail</div>
                <div className="truncate font-semibold">{CONTACT_INFO.email}</div>
              </div>
            </a>

            <a
              href={CONTACT_INFO.whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-3 border border-[#f2e8d8]/12 bg-[#101112] px-4 py-3 text-[#f2e8d8] hover:border-[#e50920] transition-colors"
            >
              <Phone className="h-4 w-4 shrink-0 text-[#e50920]" />
              <div className="min-w-0">
                <div className="text-[10px] uppercase tracking-wider text-[#dfd2be]/75">WhatsApp</div>
                <div className="truncate font-semibold">{CONTACT_INFO.phoneDisplay}</div>
              </div>
            </a>

            <a
              href={CONTACT_INFO.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-3 border border-[#f2e8d8]/12 bg-[#101112] px-4 py-3 text-[#f2e8d8] hover:border-[#e50920] transition-colors"
            >
              <LinkedInIcon className="h-4 w-4 shrink-0 text-[#e50920]" />
              <div className="min-w-0">
                <div className="text-[10px] uppercase tracking-wider text-[#dfd2be]/75">LinkedIn</div>
                <div className="truncate font-semibold">/in/henrique-neto-8495b2223</div>
              </div>
            </a>
          </div>

          {/* Centered Artisanal Leather Border Signature */}
          <div className="flex justify-center opacity-75">
            <img
              src="/assets/hn-visuals/cultural/leather-trim-horizontal.png"
              alt=""
              aria-hidden="true"
              loading="lazy"
              className="h-7 sm:h-9 w-auto object-contain select-none pointer-events-none"
            />
          </div>
        </div>

        <div className="mt-10 flex flex-col md:flex-row items-center justify-between gap-4 border-t border-dashed border-[#684638]/50 pt-8 font-mono-tech text-[11px] text-[#dfd2be]/85">
          <div className="flex items-center gap-4">
            <img
              src="/images/brand/hn-visuals-logo.png"
              alt="H.N Visual — Edição e Motion"
              className="h-9 w-auto object-contain"
            />
            <span>{t.contact.availability}</span>
          </div>
          <span>{t.contact.copyright}</span>
        </div>
      </div>
    </footer>
  );
};
