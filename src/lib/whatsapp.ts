/** Build a wa.me chat link. Accepts numbers typed any way ("+91 98765-43210"). */
export function whatsappLink(number: string, message: string): string {
  const digits = number.replace(/\D/g, '');
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}
