export const formatPhone = (phone: string): string =>
  phone.replace(/^\+234/, '0');

export const getWhatsAppUrl = (phone: string, message?: string): string =>
  `https://wa.me/${phone.replace('+', '')}${message ? `?text=${encodeURIComponent(message)}` : ''}`;
