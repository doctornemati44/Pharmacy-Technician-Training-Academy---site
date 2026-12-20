export const DEFAULT_ADMIN_PHONE = '09397809837';
export const DEFAULT_TELEGRAM_BOT = 'Packigmedicalbot';

const PERSIAN_DIGITS = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];
const ARABIC_DIGITS = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];

export function toLatinDigits(input: string): string {
  let out = input;
  for (let i = 0; i < 10; i++) {
    out = out.replaceAll(PERSIAN_DIGITS[i], String(i)).replaceAll(ARABIC_DIGITS[i], String(i));
  }
  return out;
}

export function normalizePhoneDigits(raw: string): string {
  return toLatinDigits(raw).replace(/\D+/g, '');
}

export function toIranInternationalDigits(raw: string): string {
  const digits = normalizePhoneDigits(raw || DEFAULT_ADMIN_PHONE);
  if (!digits) return '989397809837';
  if (digits.startsWith('00')) return digits.slice(2);
  if (digits.startsWith('98')) return digits;
  if (digits.startsWith('0')) return `98${digits.slice(1)}`;
  if (digits.length === 10 && digits.startsWith('9')) return `98${digits}`;
  return digits;
}

export interface AcademyContactLinks {
  phoneDisplay: string;
  telUrl: string;
  whatsappDisplay: string;
  whatsappUrl: string;
  telegramPhoneDisplay: string;
  telegramPhoneUrl: string;
  botUsername: string;
  telegramBotUrl: string;
  supportEmail: string;
}

export function buildContactLinks(settings: Record<string, string> = {}): AcademyContactLinks {
  const phoneDisplay = settings['support_phone']?.trim() || DEFAULT_ADMIN_PHONE;
  const whatsappDisplay = settings['whatsapp_phone']?.trim() || phoneDisplay;
  const telegramPhoneDisplay = settings['admin_telegram_phone']?.trim() || phoneDisplay;
  const botUsername = (settings['telegram_bot_username']?.trim() || DEFAULT_TELEGRAM_BOT).replace(
    /^@/,
    '',
  );
  const supportEmail = settings['support_email']?.trim() || 'info@pharmacy-academy.ir';

  const phoneIntl = toIranInternationalDigits(phoneDisplay);
  const whatsappIntl = toIranInternationalDigits(whatsappDisplay);
  const telegramIntl = toIranInternationalDigits(telegramPhoneDisplay);

  return {
    phoneDisplay,
    telUrl: `tel:+${phoneIntl}`,
    whatsappDisplay,
    whatsappUrl: `https://wa.me/${whatsappIntl}`,
    telegramPhoneDisplay,
    telegramPhoneUrl: `https://t.me/+${telegramIntl}`,
    botUsername,
    telegramBotUrl: `https://t.me/${botUsername}`,
    supportEmail,
  };
}
