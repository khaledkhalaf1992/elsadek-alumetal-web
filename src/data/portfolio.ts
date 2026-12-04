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
    id: 'kitchen-wood-white-led-bar',
    title: 'مطبخ خشابي × أوف وايت مع إضاءة LED وبار رخام أسود',
    category: 'kitchens',
    categoryLabel: 'مطابخ ألوميتال',
    material: 'كلادينج خشابي × أوف وايت + LED',
    location: 'المنصورة، الدقهلية',
    size: 'تنفيذ حقيقي على الطبيعة',
    description:
      'تصميم مطبخ مودرن مع أرفف عرض خشبية مضاءة بـ LED دافئ ووحدات زجاجية وبار رخام أسود، مصمم 3D أولاً ثم منفذ بدقة تامة.',
    image: '/images/kitchens/kitchen-wood-white-led-bar.jpg',
    alt: 'مطبخ ألوميتال خشابي وأوف وايت مع إضاءة LED وبار رخام أسود من تنفيذ الصادق للألوميتال',
    share3dUrl: 'https://elsadek-alumetal-studio.pages.dev/?share=064b3020ff',
    hasVideo: true,
    highlights: ['إضاءة LED مخفية', 'بار رخام أسود', 'أرفف ديكورية مضاءة'],
  },
  {
    id: 'kitchen-white-smoked-glass',
    title: 'مطبخ كلادينج أبيض مع ضلف زجاج فاميه ومكان غسالة',
    category: 'kitchens',
    categoryLabel: 'مطابخ ألوميتال',
    material: 'كلادينج أبيض × زجاج أسود فاميه',
    location: 'المنصورة، الدقهلية',
    description:
      'توزيع عملي لوحدات الحوض والغسالة مع ضلف علوية بزجاج فاميه أسود وإطارات متناسقة.',
    image: '/images/kitchens/kitchen-white-smoked-glass-washer.jpg',
    alt: 'مطبخ كلادينج أبيض مع ضلف زجاج فاميه ومكان غسالة',
    share3dUrl: 'https://elsadek-alumetal-studio.pages.dev/?share=064b3020ff',
    highlights: ['زجاج فاميه أسود', 'مكان مخصص للغسالة', 'سهل التنظيف'],
  },
  {
    id: 'kitchen-light-wood-black-tall',
    title: 'مطبخ خشابي فاتح × أسود فاميه للمساحات الصغيرة',
    category: 'small-spaces',
    categoryLabel: 'مطابخ المساحات الصغيرة',
    material: 'كلادينج خشابي فاتح × زجاج فاميه',
    location: 'المنصورة، الدقهلية',
    description:
      'استغلال مثالي للمساحات الصغيرة بوحدة تخزين رأسية طويلة وأدراج سفلية متناسقة.',
    image: '/images/kitchens/kitchen-light-wood-black-tall.jpg',
    alt: 'مطبخ خشابي فاتح وأسود فاميه للمساحات الصغيرة',
    share3dUrl: 'https://elsadek-alumetal-studio.pages.dev/?share=064b3020ff',
    highlights: ['وحدة تخزين رأسية', 'مناسب للمساحات الصغيرة', 'تشطيب مودرن'],
  },
  {
    id: 'kitchen-light-wood-drawers',
    title: 'مطبخ خشابي فاتح مع 3 أدراج عميقة ووحدات علوية',
    category: 'small-spaces',
    categoryLabel: 'مطابخ المساحات الصغيرة',
    material: 'كلادينج خشابي فاتح × مقابض سوداء',
    location: 'المنصورة',
    description:
      'أدراج عميقة بسحاب سلس مع وحدات تخزين علوية مدمجة لاستيعاب كل احتياجات المطبخ.',
    image: '/images/kitchens/kitchen-light-wood-drawers-upper.jpg',
    alt: 'مطبخ خشابي فاتح مع 3 أدراج عميقة ووحدات علوية',
    highlights: ['3 أدراج عميقة', 'مقابض مودرن سوداء', 'متانة عالية'],
  },
  {
    id: 'win-upvc-double-casement',
    title: 'شباك UPVC ضلفتين مفصلي عازل للصوت والأتربة مع سلك',
    category: 'windows',
    categoryLabel: 'شبابيك وأبواب',
    material: 'UPVC أبيض × سلك مدمج',
    location: 'المنصورة، الدقهلية',
    description:
      'شباك مفصلي ضلفتين بإحكام تام ضد الأتربة والضوضاء مع سلك مانع للحشرات.',
    image: '/images/windows-doors/win-upvc-double-casement-open.jpg',
    alt: 'شباك UPVC ضلفتين مفصلي مفتوح مع سلك',
    highlights: ['عزل صوت وأتربة', 'سلك مدمج', 'إكسسوارات أصلية'],
  },
  {
    id: 'win-alumetal-sliding-georgian',
    title: 'شباك ألوميتال جرار بمربعات جورجيا الديكورية',
    category: 'windows',
    categoryLabel: 'شبابيك وأبواب',
    material: 'ألوميتال أوف وايت × مربعات جورجيا',
    location: 'المنصورة، الدقهلية',
    description:
      'شباك جرار أنيق بمربعات جورجيا الديكورية يوفر حركة سلسة وشكلاً راقياً للغرف.',
    image: '/images/windows-doors/win-alumetal-sliding-georgian-1.jpg',
    alt: 'شباك ألوميتال جرار بمربعات جورجيا الديكورية',
    highlights: ['مربعات جورجيا', 'حركة جرار سلسة', 'عزل أتربة'],
  },
  {
    id: 'door-bathroom-white-lines',
    title: 'باب حمام ألوميتال أبيض بخطوط أفقية مودرن',
    category: 'windows',
    categoryLabel: 'شبابيك وأبواب',
    material: 'ألوميتال أبيض الوفاء × كلادينج مقاوم للماء',
    location: 'المنصورة',
    description:
      'باب حمام مقاوم تماماً للمياه والرطوبة بتصميم خطوط عصرية ومفصلات متينة.',
    image: '/images/windows-doors/door-bathroom-white-lines-wafaa.jpg',
    alt: 'باب حمام ألوميتال أبيض بخطوط أفقية حديثة',
    highlights: ['مقاوم للمياه 100%', 'تصميم خطوط مودرن', 'مفصلات قوية'],
  },
  {
    id: 'door-balcony-tall-frosted',
    title: 'باب بلكونة / غرفة ألوميتال طويل بزجاج مصنفر',
    category: 'windows',
    categoryLabel: 'شبابيك وأبواب',
    material: 'ألوميتال يونيون × زجاج مصنفر',
    location: 'المنصورة',
    description:
      'باب مفصلي طويل بزجاج مصنفر يمرر الإضاءة الطبيعية ويحفظ الخصوصية.',
    image: '/images/windows-doors/door-balcony-tall-frosted-union.jpg',
    alt: 'باب بلكونة ألوميتال طويل بزجاج مصنفر',
    highlights: ['خصوصية تامة', 'زجاج مصنفر', 'تقفيل محكم'],
  },
  {
    id: 'win-alumetal-sliding-dark-glass',
    title: 'شباك ألوميتال جرار بيج بزجاج غامق عاكس',
    category: 'windows',
    categoryLabel: 'شبابيك وأبواب',
    material: 'ألوميتال بيج × زجاج عاكس',
    location: 'الدقهلية',
    description:
      'شباك جرار بيج كلاسيك بزجاج غامق يقلل حرارة الشمس ويحفظ خصوصية الغرفة.',
    image: '/images/windows-doors/win-alumetal-sliding-dark-glass.jpg',
    alt: 'شباك ألوميتال جرار بيج بزجاج غامق',
    highlights: ['عازل للشمس', 'مقابض أصلية', 'عمر افتراضي طويل'],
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
    id: 'pharmacy-fitout-real',
    title: 'تجهيز صيدلية كاملة بفاترينات زجاجية وأدراج أدوية ألوميتال',
    category: 'commercial',
    categoryLabel: 'صيدليات وعيادات',
    material: 'ألوميتال رمادي × فضي + زجاج سيكوريت',
    location: 'المنصورة، الدقهلية',
    description:
      'وحدات عرض زجاجية طويلة وأدراج أدوية مقسمة بمجاري ثقيلة تتحمل الاستخدام اليومي والتعقيم.',
    image: '/images/gallery/138_115902190196682.jpg',
    alt: 'تجهيز صيدلية كاملة بوحدات ألوميتال وأدراج أدوية وفاترينات زجاجية',
    highlights: ['أدراج أدوية مقسمة', 'فاترينات زجاجية', 'مقاومة للتعقيم'],
  },
  {
    id: 'kitchen-cashmere-l-shape',
    title: 'مطبخ كلادينج حرف L كشمير بيج بزجاج فاميه',
    category: 'kitchens',
    categoryLabel: 'مطابخ ألوميتال',
    material: 'كلادينج كشمير بيج × زجاج فاميه',
    location: 'المنصورة، الدقهلية',
    description:
      'مطبخ كامل بوحدات علوية مزدوجة حتى السقف ورخامة رمادي وحوض مدمج.',
    image: '/images/gallery/011_1441034158162572.jpg',
    alt: 'مطبخ كلادينج حرف L كشمير بيج بزجاج فاميه',
    share3dUrl: 'https://elsadek-alumetal-studio.pages.dev/?share=064b3020ff',
    highlights: ['وحدات للسقف', 'زجاج فاميه', 'حوض مدمج'],
  },
  {
    id: 'kitchen-u-wood-led-ceiling',
    title: 'مطبخ حرف U خشابي × فاميه × رخام أسود جلاكسي',
    category: 'kitchens',
    categoryLabel: 'مطابخ ألوميتال',
    material: 'كلادينج خشابي × فاميه أسود',
    location: 'المنصورة، الدقهلية',
    description:
      'تصميم حرف U فاخر بإضاءة سقف خطية وبار رخام أسود جلاكسي وتوزيع متكامل للأجهزة.',
    image: '/images/gallery/015_1401340088798646.jpg',
    alt: 'مطبخ حرف U خشابي وفاميه أسود مع رخام أسود',
    share3dUrl: 'https://elsadek-alumetal-studio.pages.dev/?share=064b3020ff',
    highlights: ['حرف U فاخر', 'رخام أسود جلاكسي', 'إضاءة خطية'],
  },
  {
    id: 'kitchen-spice-trolley-real',
    title: 'وحدة تروللي توابل وزجاجات سحاب أسفل الرخامة',
    category: 'small-spaces',
    categoryLabel: 'مطابخ المساحات الصغيرة',
    material: 'كلادينج كشمير × مجاري ثقيلة',
    location: 'المنصورة',
    description:
      'استغلال مثالي للفراغات الضيقة بجانب الحوض بوحدة سحب مخصصة للزجاجات والتوابل.',
    image: '/images/gallery/009_1441034234829231.jpg',
    alt: 'وحدة تروللي توابل وزجاجات سحاب أسفل الرخامة',
    highlights: ['تروللي سحاب', 'استغلال المساحات', 'مجاري أصلية'],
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
