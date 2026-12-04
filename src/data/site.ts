export const SITE = {
  name: 'الصادق للألوميتال',
  tagline: 'تصميم وتنفيذ مطابخ الألوميتال والشبابيك والـ UPVC بأعلى معايير الدقة في المنصورة والدقهلية',
  domain: 'https://elsadek-alumetal.com',
  location: 'المنصورة، الدقهلية، مصر',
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
    studioPortal: 'https://8cb15537.elsadek-alumetal-studio.pages.dev/',
    sample3D: 'https://8cb15537.elsadek-alumetal-studio.pages.dev/?share=064b3020ff',
  },
  developer: {
    name: 'Khaled Khalaf',
    nameAr: 'خالد خلف',
    url: 'https://khaledkhalaf.dev/',
  },
};

export function whatsappUrl(message: string, useSecondary = false): string {
  const phone = useSecondary ? SITE.phones.secondaryIntl : SITE.phones.primaryIntl;
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}

export const NAV_LINKS = [
  { label: 'الرئيسية', href: '/' },
  { label: 'مطابخ ألوميتال', href: '/kitchens' },
  { label: 'شبابيك و UPVC', href: '/windows-doors' },
  { label: 'صيانة مطابخ المنصورة', href: '/maintenance-mansoura' },
  { label: 'صيدليات وعيادات', href: '/commercial-fitout' },
  { label: 'معرض الأعمال', href: '/portfolio' },
  { label: 'أدلة المقارنة', href: '/guides' },
];
