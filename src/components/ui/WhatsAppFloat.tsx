import { FaWhatsapp } from 'react-icons/fa';
import { BUSINESS } from '@/data/business';
import { getWhatsAppUrl } from '@/utils/formatPhone';

export const WhatsAppFloat = () => {
  return (
    <a
      href={getWhatsAppUrl(BUSINESS.phone, BUSINESS.whatsappMessage)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full border-2 border-white/20 bg-[#25D366] shadow-lg transition-all duration-300 hover:scale-110 hover:shadow-xl animate-pulse"
      style={{ animationDuration: '2s' }}
    >
      <FaWhatsapp className="h-7 w-7 text-white" />
    </a>
  );
};
