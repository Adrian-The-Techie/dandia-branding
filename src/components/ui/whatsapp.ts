export function whatsappHref(number: string, text?: string) {
  const base = `https://wa.me/${number.replace(/[^\d]/g, '')}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}
