// WhatsApp number with country code, digits only (e.g. "919876543210").
// Empty until the owner provides it: links then open WhatsApp without a preset contact.
export const WHATSAPP_NUMBER = "";

export const BRAND = "ABI BAKES";
export const TAGLINE = "A Little Sweetness, A Lot of Happiness!";
export const TAGLINE_SECONDARY = "Every Bite is a Little Celebration!";

export function whatsappUrl(text: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}
