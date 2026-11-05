/** Build a wa.me chat link. Accepts numbers typed any way ("+91 98765-43210"). */
export function whatsappLink(number: string, message: string): string {
  const digits = number.replace(/\D/g, '');
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

/** tel: link for a phone number typed any way; null when there is no number. */
export function telHref(phone: string | null | undefined): string | null {
  const clean = (phone ?? '').replace(/[^\d+]/g, '');
  return clean ? `tel:${clean}` : null;
}
