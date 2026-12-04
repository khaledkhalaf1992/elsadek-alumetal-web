export interface ProjectItem {
  id: string;
  title: string;
  category: 'kitchens' | 'small-spaces' | 'windows' | 'maintenance' | 'commercial';
  categoryLabel: string;
  material: string;
  location: string;
  size?: string;
  description: string;
  image: string;
  alt: string;
  share3dUrl?: string;
  hasVideo?: boolean;
  highlights: string[];
}

export const PORTFOLIO_ITEMS: ProjectItem[] = [
  {
    id: 'modern-l-vitrine',
    title: 'مطبخ ألوميتال أبيض مع ضلف زجاجية وإضاءة LED دافئة',
    category: 'kitchens',
    categoryLabel: 'مطابخ ألوميتال',
    material: 'كلادينج أبيض × زجاج بإضاءة LED',
    location: 'المنصورة، الدقهلية',
    size: 'تنفيذ حقيقي على الطبيعة',
    description:
      'تصميم مطبخ مودرن مع وحدة نيش زجاجية مضاءة بـ LED دافئ، مصمم 3D أولاً ثم منفذ بدقة تامة.',
    image: '/images/kitchens/kitchen-white-led-vitrine.jpg',
    alt: 'مطبخ ألوميتال أبيض مع ضلف زجاجية بإضاءة LED دافئة من تنفيذ الصادق للألوميتال',
    share3dUrl: 'https://8cb15537.elsadek-alumetal-studio.pages.dev/?share=064b3020ff',
    hasVideo: true,
    highlights: ['إضاءة LED مخفية', 'مفصلات سوفت كلوز', 'مقاوم للرطوبة'],
  },
  {
    id: 'kitchen-l-beige-glossy',
    title: 'مطبخ كلادينج حرف L بلون بيج/جراي لامع مع رخامة جرانيت',
    category: 'kitchens',
    categoryLabel: 'مطابخ ألوميتال',
    material: 'كلادينج بيج جراي لامع',
    location: 'المنصورة، الدقهلية',
    description:
      'استغلال مثالي لزاوية المطبخ بحرف L مع تقسيم وحدات علوية وسفلية متناسقة مع الرخام.',
    image: '/images/kitchens/kitchen-l-beige-glossy.jpg',
    alt: 'مطبخ ألوميتال كلادينج حرف L بيج لامع مع رخامة جرانيت',
    share3dUrl: 'https://8cb15537.elsadek-alumetal-studio.pages.dev/?share=064b3020ff',
    highlights: ['كلادينج أصلي', 'تقسيم حرف L', 'سهل التنظيف'],
  },
  {
    id: 'kitchen-u-wood-black',
    title: 'مطبخ حرف U بلون خشابي مع رخام أسود',
    category: 'kitchens',
    categoryLabel: 'مطابخ ألوميتال',
    material: 'كلادينج خشابي × رخام أسود',
    location: 'الدقهلية',
    description:
      'فخامة اللون الخشابي الدافئ مع متانة الألوميتال الكلادينج المقاوم للمياه والحشرات.',
    image: '/images/kitchens/kitchen-u-wood-black-marble.jpg',
    alt: 'مطبخ ألوميتال حرف U بلون خشابي مع رخام أسود',
    highlights: ['مظهر خشبي فاخر', 'مقاوم للماء 100%', 'سعة تخزين كبيرة'],
  },
  {
    id: 'small-space-compact-bw',
    title: 'مطبخ ألوميتال مدمج أبيض وأسود للمساحات الصغيرة',
    category: 'small-spaces',
    categoryLabel: 'مطابخ المساحات الصغيرة',
    material: 'ألوميتال كلادينج أبيض × أسود',
    location: 'المنصورة، الدقهلية',
    description:
      'تصميم ذكي للمساحات المحدودة مع تخصيص أماكن الأجهزة الكهربائية واستغلال الارتفاع بالكامل.',
    image: '/images/kitchens/kitchen-compact-black-white.jpg',
    alt: 'مطبخ ألوميتال مدمج أبيض وأسود للمساحات الصغيرة',
    share3dUrl: 'https://8cb15537.elsadek-alumetal-studio.pages.dev/?share=064b3020ff',
    highlights: ['تخصيص أماكن الأجهزة', 'لون فاتح يوسع المساحة', 'تشطيب مودرن'],
  },
  {
    id: 'small-space-spice-trolley',
    title: 'وحدة ترولي توابل سحاب لاستغلال الفراغات الضيقة',
    category: 'small-spaces',
    categoryLabel: 'مطابخ المساحات الصغيرة',
    material: 'كلادينج رمادي لامع × مجاري ثقيلة',
    location: 'المنصورة',
    description:
      'استغلال المساحات الرفيعة بجانب البوتاجاز بوحدة ترولي سحاب تتحمل الأوزان بسلاسة.',
    image: '/images/kitchens/kitchen-spice-trolley-gray.jpg',
    alt: 'وحدة ترولي توابل سحاب داخل مطبخ ألوميتال رمادي لامع',
    highlights: ['مجاري سحاب ثقيلة', 'استغلال كل سنتيمتر', 'تنظيم عملي'],
  },
  {
    id: 'kitchen-deep-drawers',
    title: 'أدراج مطبخ عميقة بسحاب سلس لحفظ الحلل والأواني',
    category: 'small-spaces',
    categoryLabel: 'مطابخ المساحات الصغيرة',
    material: 'ألوميتال رمادي × إكسسوارات أصلية',
    location: 'المنصورة',
    description:
      'أدراج عميقة ومقسمة تسهل الوصول لكل أدوات المطبخ دون عناء.',
    image: '/images/kitchens/kitchen-deep-drawers.jpg',
    alt: 'أدراج مطبخ ألوميتال عميقة بسحاب سلس',
    highlights: ['أدراج عميقة', 'تتحمل الأوزان', 'سلاسة في الفتح والغلق'],
  },
  {
    id: 'door-sliding-reflective',
    title: 'باب بلكونة/غرفة جرار ألوميتال بضلفة زجاج عاكس',
    category: 'windows',
    categoryLabel: 'شبابيك وأبواب',
    material: 'ألوميتال ثقيل × زجاج عاكس مزخرف',
    location: 'المنصورة، الدقهلية',
    description:
      'باب جرار ألوميتال عملي يوفر المساحة مع زجاج عاكس يحقق الخصوصية ويعزل الحرارة.',
    image: '/images/windows-doors/door-sliding-reflective-glass.jpg',
    alt: 'باب بلكونة جرار ألوميتال بضلفة زجاج عاكس وإطار مزخرف',
    highlights: ['زجاج عاكس', 'حركة جرار سلسة', 'عزل أتربة'],
  },
  {
    id: 'window-upvc-georgian',
    title: 'شباك UPVC / ألوميتال أبيض جرار بمربعات جورجيا',
    category: 'windows',
    categoryLabel: 'شبابيك وأبواب',
    material: 'UPVC أبيض × زجاج بمربعات ديكورية',
    location: 'المنصورة، الدقهلية',
    description:
      'شباك أبيض أنيق بمربعات جورجيا الديكورية يوفر عزل صوتي وحراري ممتاز للغرف.',
    image: '/images/windows-doors/window-upvc-georgian-grid.jpg',
    alt: 'شباك UPVC أبيض جرار بمربعات جورجيا ديكورية',
    highlights: ['عزل صوت وحرارة', 'إغلاق محكم', 'شكل ديكوري مميز'],
  },
  {
    id: 'door-white-modern-lines',
    title: 'باب حمام / غرفة ألوميتال أبيض بخطوط أفقية مودرن',
    category: 'windows',
    categoryLabel: 'شبابيك وأبواب',
    material: 'ألوميتال أبيض × كلادينج مقاوم للماء',
    location: 'المنصورة',
    description:
      'أبواب حمامات وغرف مقاومة تماماً للمياه والرطوبة بتصميم خطوط عصرية.',
    image: '/images/windows-doors/door-white-modern-lines.jpg',
    alt: 'باب حمام ألوميتال أبيض بخطوط أفقية حديثة',
    highlights: ['مقاوم للمياه 100%', 'تصميم خطوط مودرن', 'مفصلات قوية'],
  },
  {
    id: 'window-sliding-frosted',
    title: 'شباك ألوميتال جرار بزجاج مصنفر للخصوصية',
    category: 'windows',
    categoryLabel: 'شبابيك وأبواب',
    material: 'ألوميتال أبيض × زجاج مصنفر',
    location: 'المنصورة',
    description:
      'شباك جرار مثالي للمطابخ والحمامات والمناور مع زجاج مصنفر يمرر الإضاءة ويحفظ الخصوصية.',
    image: '/images/windows-doors/window-sliding-frosted.jpg',
    alt: 'شباك ألوميتال جرار بزجاج مصنفر',
    highlights: ['خصوصية تامة', 'مرور الإضاءة', 'سلك مانع للحشرات'],
  },
  {
    id: 'bathroom-vanity-dark-wood',
    title: 'وحدة حوض حمام (فانيتي) ألوميتال خشابي داكن',
    category: 'maintenance',
    categoryLabel: 'وحدات مخصصة وصيانة',
    material: 'ألوميتال/فايبر خشابي داكن مقاوم للماء',
    location: 'المنصورة، الدقهلية',
    description:
      'وحدة تخزين أسفل حوض الحمام مقاومة تماماً للرطوبة والمياه، تفصيل مخصص حسب المقاس.',
    image: '/images/custom-units/bathroom-vanity-dark-wood.jpg',
    alt: 'وحدة حوض حمام ألوميتال خشابي داكن مقاومة للماء',
    highlights: ['مضادة للمياه', 'تفصيل بالمقاس', 'تشطيب خشابي أنيق'],
  },
  {
    id: 'window-exhaust-cutout',
    title: 'شباك ألوميتال مدمج مع فتحة شفاط تهوية',
    category: 'commercial',
    categoryLabel: 'وحدات طبية وتجارية ومخصصة',
    material: 'ألوميتال أبيض × فتحة شفاط قياسية',
    location: 'المنصورة',
    description:
      'تنفيذ دقيق لفتحة الشفاط داخل الشباك الألوميتال للمطابخ والحمامات والعيادات بدون تسريب هواء.',
    image: '/images/custom-units/window-exhaust-fan-cutout.jpg',
    alt: 'شباك ألوميتال مدمج مع فتحة شفاط تهوية',
    highlights: ['تقفيل محكم', 'مناسب للعيادات والمطابخ', 'متانة عالية'],
  },
];
