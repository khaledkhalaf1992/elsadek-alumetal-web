export type MaterialId =
  | 'aluminum-sheet'
  | 'cladding-flex'
  | 'cladding-std'
  | 'fiber';

export interface KitchenMaterial {
  id: MaterialId;
  name: string;
  short: string;
  description: string;
  /** نطاق سعر المتر الطولي (جنيه مصري) */
  min: number;
  max: number;
  tier: 'premium' | 'high' | 'mid' | 'economy';
  tierLabel: string;
  finish: string;
  bestFor: string;
  /** معامل إضافي لسعر الدهان/التشطيب في الحاسبة */
  factor: number;
}

export const KITCHEN_MATERIALS: KitchenMaterial[] = [
  {
    id: 'aluminum-sheet',
    name: 'شيت ألومنيوم كامل',
    short: 'شيت ألومنيوم',
    description:
      'لوح ألومنيوم خالص بدون حشو بلاستيكي، لا يتأثر بالحرارة المباشرة أو المياه، وأعلى متانة وصلابة في القائمة.',
    min: 5200,
    max: 6800,
    tier: 'premium',
    tierLabel: 'الأعلى خامة',
    finish: 'مط أو لامع — سطح معدني متصل',
    bestFor: 'المطابخ المفتوحة والاستخدام المكثف',
    factor: 1.18,
  },
  {
    id: 'cladding-flex',
    name: 'كلادينج طري ضد الكسر',
    short: 'كلادينج طري',
    description:
      'طبقتان ألومنيوم مع حشو مرن بسماكة عالية، يمتص الصدمات دون كسر أو تشقق ويأتي بألوان مودرن أملس.',
    min: 4500,
    max: 5800,
    tier: 'high',
    tierLabel: 'الأكثر طلباً',
    finish: 'مط ناعم أو لامع خفيف',
    bestFor: 'المطابخ العائلية والمساحات المتوسطة',
    factor: 1.08,
  },
  {
    id: 'cladding-std',
    name: 'كلادينج قياسي',
    short: 'كلادينج قياسي',
    description:
      'سماكات متعددة للدواخل أو للمطبخ بالكامل، شكل عصري أنيق وسهل التنظيف ومقاوم للرطوبة.',
    min: 3800,
    max: 4900,
    tier: 'mid',
    tierLabel: 'خيار متوازن',
    finish: 'مط أو لامع حسب اللوح',
    bestFor: 'التقفيل الداخلي والميزانيات المتوسطة',
    factor: 1.0,
  },
  {
    id: 'fiber',
    name: 'دبل فايبر',
    short: 'دبل فايبر',
    description:
      'ألواح فايبر/PVC مزدوجة الوجه، خفيفة الوزن على المفصلات ومقاومة للماء 100%، خيار اقتصادي عملي.',
    min: 3200,
    max: 4200,
    tier: 'economy',
    tierLabel: 'اقتصادي',
    finish: 'مط موحد',
    bestFor: 'المطابخ الاقتصادية والشقق المفروشة',
    factor: 0.92,
  },
];

export function getMaterial(id: string): KitchenMaterial {
  return KITCHEN_MATERIALS.find((m) => m.id === id) ?? KITCHEN_MATERIALS[1];
}
