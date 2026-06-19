'use client';

import { useState } from 'react';
import { Phone, PhoneCall } from 'lucide-react';
import { SITE } from '@/lib/siteConfig';
import CallbackPopup from './CallbackPopup';

function track(event: string, params?: Record<string, unknown>) {
  if (typeof window !== 'undefined' && (window as unknown as { gtag?: (...args: unknown[]) => void }).gtag) {
    (window as unknown as { gtag: (...args: unknown[]) => void }).gtag('event', event, params || {});
  }
  if (typeof window !== 'undefined' && (window as unknown as { fbq?: (...args: unknown[]) => void }).fbq) {
    (window as unknown as { fbq: (...args: unknown[]) => void }).fbq('trackCustom', event, params || {});
  }
}

export default function FloatingButtons() {
  const [callbackOpen, setCallbackOpen] = useState(false);
  const waUrl = `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(SITE.whatsappPrefill)}`;

  return (
    <>
      <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-3 items-end">
        <button
          onClick={() => { setCallbackOpen(true); track('callback_button_click'); }}
          className="group flex items-center gap-2 rounded-full bg-brand-600 text-white pl-3 pr-4 py-2.5 shadow-card hover:bg-brand-700 transition"
        >
          <PhoneCall size={16} />
          <span className="text-sm font-medium hidden sm:inline">Request Callback</span>
        </button>

        <a
          href={`tel:${SITE.phone}`}
          onClick={() => track('call_button_click')}
          aria-label="Call Now"
          className="grid h-12 w-12 place-items-center rounded-full bg-white text-brand-700 shadow-card border border-slate-100 hover:bg-brand-50 transition"
        >
          <Phone size={20} />
        </a>

        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => track('whatsapp_click', { source: 'floating_button' })}
          aria-label="Chat on WhatsApp"
          className="relative grid h-14 w-14 place-items-center rounded-full text-white shadow-card transition hover:scale-105"
          style={{ backgroundColor: '#25D366' }}
        >
          <span className="absolute inset-0 rounded-full animate-pulse-ring" style={{ backgroundColor: '#25D366', opacity: 0.6 }} />
          <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor" className="relative">
            <path d="M20.5 3.5A11 11 0 003.7 17.4L2 22l4.7-1.6A11 11 0 1020.5 3.5zM12 20a8 8 0 01-4-1l-3 1 1-2.9A8 8 0 1112 20zm4.4-5.6c-.2-.1-1.4-.7-1.6-.8-.2-.1-.4-.1-.5.1l-.7.9c-.1.1-.2.2-.4 0-1.3-.6-2.2-1.1-3-2.5-.2-.4.2-.4.6-1.2.1-.1 0-.3 0-.4-.1-.1-.5-1.3-.7-1.7-.2-.4-.4-.4-.5-.4h-.4c-.2 0-.5.1-.7.4-.3.3-1 1-1 2.4s1 2.8 1.2 3c.1.1 2.1 3.2 5 4.4 1.5.6 2 .6 2.8.5.4 0 1.4-.6 1.6-1.2.2-.5.2-1 .1-1.1-.1-.1-.2-.2-.4-.3z" />
          </svg>
        </a>
      </div>

      <CallbackPopup open={callbackOpen} onClose={() => setCallbackOpen(false)} />
    </>
  );
}
