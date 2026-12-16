export const siteUrl = 'https://www.surnovatech.com';

export function enterpriseWhatsApp(message: string) {
  return `https://wa.me/50489783555?text=${encodeURIComponent(message)}`;
}
