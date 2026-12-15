import React, { useState } from 'react';
import { buildWhatsAppUrl, openWhatsAppChat } from '../utils/whatsapp';
import { BRAND_CONFIG } from '../config/constants';

export default function WhatsAppButton() {
  const [showTooltip, setShowTooltip] = useState(false);

  const handleClick = (e) => {
    e.preventDefault();
    const url = buildWhatsAppUrl();
    openWhatsAppChat(url);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3">
      
      {/* Floating Tooltip Bubble */}
      <div
        className={`hidden sm:flex items-center gap-2 py-2 px-3.5 rounded-full bg-[#172B4D]/95 text-white text-xs font-semibold shadow-2xl backdrop-blur-md border border-[#F28C28]/40 transition-all duration-300 pointer-events-none ${
          showTooltip ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-2'
        }`}
      >
        <span className="flex h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
        <span>Chat with {BRAND_CONFIG.BRAND_NAME} Counselor</span>
      </div>

      {/* Floating Circular WhatsApp Button */}
      <a
        href={buildWhatsAppUrl()}
        onClick={handleClick}
        target="_blank"
        rel="noopener noreferrer"
        onMouseEnter={() => setShowTooltip(true)}
        onMouseLeave={() => setShowTooltip(false)}
        className="w-14 h-14 rounded-full bg-[#25D366] hover:bg-[#20BD5A] text-white flex items-center justify-center shadow-2xl whatsapp-pulse hover:scale-110 active:scale-95 transition-all duration-200 focus:outline-none focus:ring-4 focus:ring-emerald-400/40 cursor-pointer"
        aria-label="Chat with Academic Counselor on WhatsApp"
        title="Chat on WhatsApp"
      >
        <svg className="w-8 h-8 fill-white" viewBox="0 0 24 24">
          <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.711 2.598 2.664-.699c.971.53 1.77.813 2.796.814 3.181 0 5.768-2.587 5.768-5.766 0-3.18-2.587-5.766-5.768-5.766zm9.969 5.766c0 5.514-4.486 10-10 10-1.748 0-3.393-.453-4.834-1.251l-5.166 1.353 1.378-5.035c-.885-1.488-1.378-3.218-1.378-5.067 0-5.514 4.486-10 10-10s10 4.486 10 10z"/>
        </svg>
      </a>

    </div>
  );
}
