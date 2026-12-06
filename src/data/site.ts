export const SITE = {
  name: 'الصادق للألوميتال',
  legalName: 'الصادق للألوميتال',
  tagline: 'تصميم وتنفيذ مطابخ الألوميتال والشبابيك والـ UPVC بأعلى معايير الدقة في المنصورة والدقهلية',
  description:
    'تصميم وتنفيذ مطابخ ألوميتال وشبابيك UPVC وصيانة مطابخ في المنصورة والدقهلية، بمعاينة هندسية وتصميم 3D قبل التنفيذ.',
  domain: 'https://elsadek-alumetal-web.pages.dev',
  locale: 'ar_EG',
  lang: 'ar',
  location: 'المنصورة، الدقهلية، مصر',
  address: {
    locality: 'المنصورة',
    region: 'الدقهلية',
    country: 'EG',
  },
  // إحداثيات مدينة المنصورة — تُستخدم في السكيما الجغرافية
  geo: { lat: 31.0409, lng: 31.3785 },
  priceRange: '3,200–6,800 ج.م / متر طولي',
  // ساعات العمل: لم تُضف للسكيما حتى يتم تأكيدها من صاحب النشاط
  hours: null as null | { days: string[]; opens: string; closes: string },
  serviceAreas: [
    'المنصورة',
    'طلخا',
    'حي الجامعة',
    'توريل',
    'المشاية السفلية والعلوية',
    'ميت غمر',
    'السنبلاوين',
    'دكرنس',
    'بلقاس',
    'شربين',
    'أجا',
  ],
  phones: {
    primary: '01002012422',
    secondary: '01032540808',
    primaryIntl: '201002012422',
    secondaryIntl: '201032540808',
  },
  links: {
    googleMaps: 'https://share.google/L92Qo3xPEHVbdcvR9',
    facebook: 'https://www.facebook.com/profile.php?id=100067680054923',
    studioPortal: 'https://elsadek-alumetal-studio.pages.dev/',
    sample3D: 'https://elsadek-alumetal-studio.pages.dev/?share=064b3020ff',
  },
  developer: {
    name: 'Khaled Khalaf',
    nameAr: 'خالد خلاف',
    url: 'https://khaledkhalaf.dev/',
  },
};

export function whatsappUrl(message: string, useSecondary = false): string {
  const phone = useSecondary ? SITE.phones.secondaryIntl : SITE.phones.primaryIntl;
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}

export const DEFAULT_WA_MESSAGE =
  'السلام عليكم، محتاج أستفسر عن معاينة وتصميم 3D لمطبخ/ألوميتال';

export const NAV_LINKS = [
  { label: 'الرئيسية', href: '/' },
  { label: 'مطابخ ألوميتال', href: '/kitchens' },
  { label: 'الأسعار', href: '/prices' },
  { label: 'شبابيك و UPVC', href: '/windows-doors' },
  { label: 'مخطط المطبخ', href: '/kitchen-planner' },
  { label: 'صيانة مطابخ المنصورة', href: '/maintenance-mansoura' },
  { label: 'صيدليات وعيادات', href: '/commercial-fitout' },
  { label: 'معرض الأعمال', href: '/portfolio' },
  { label: 'مناطق الخدمة', href: '/areas' },
  { label: 'تواصل معنا', href: '/contact' },
  { label: 'عن الورشة', href: '/about' },
  { label: 'أدلة المقارنة', href: '/guides' },
];
