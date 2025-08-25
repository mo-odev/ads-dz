export interface Campaign {
  id?: string;
  objective: string;
  audience: Audience;
  budget: Budget;
  ads: Ad[];
  advertiserInfo: AdvertiserInfo;
  status?: 'draft' | 'submitted' | 'approved' | 'pending' | 'rejected';
  createdAt?: Date;
  isActive?: boolean;
  resultsLink?: string;
  rejectionReason?: string;
}

export interface Audience {
  ageRange: {
    min: number;
    max: number;
  };
  gender: 'men' | 'women' | 'all';
  locations: string[];
  interests: string[];
  language: 'arabic' | 'french' | 'english' | 'all';
}

export interface Budget {
  amount: number;
  type: 'daily' | 'total';
  duration: {
    days?: number;
    startDate?: Date;
    endDate?: Date;
  };
}

export interface Ad {
  id: string;
  title: string;
  description: string;
  link?: string;
  media: MediaFile[];
  isExisting?: boolean;
  existingLink?: string;
}

export interface MediaFile {
  id: string;
  type: 'image' | 'video';
  url: string;
  file?: File;
}

export interface AdvertiserInfo {
  fullName: string;
  email: string;
  phone: string;
  facebookPage?: string;
  instagramPage?: string;
}

export const ALGERIAN_STATES = [
  "أدرار", "الشلف", "الأغواط", "أم البواقي", "باتنة", "بجاية", "بسكرة", "بشار",
  "البليدة", "البويرة", "تمنراست", "تبسة", "تلمسان", "تيارت", "تيزي وزو", "الجزائر",
  "الجلفة", "جيجل", "سطيف", "سعيدة", "سكيكدة", "سيدي بلعباس", "عنابة", "قالمة",
  "قسنطينة", "المدية", "مستغانم", "المسيلة", "معسكر", "ورقلة", "وهران", "البيض",
  "إليزي", "برج بوعريريج", "بومرداس", "الطارف", "تندوف", "تيسمسيلت", "الوادي",
  "خنشلة", "سوق أهراس", "تيبازة", "ميلة", "عين الدفلى", "النعامة", "عين تموشنت",
  "غرداية", "غليزان", "تيميمون", "برج باجي مختار", "أولاد جلال", "بني عباس",
  "إن صالح", "إن قزام", "توقرت", "جانت", "المقرة", "المنيعة"
];

export const CAMPAIGN_OBJECTIVES = [
  { value: 'awareness', label: 'زيادة الوعي', description: 'زيادة الوعي بعلامتك التجارية' },
  { value: 'engagement', label: 'التفاعل', description: 'زيادة الإعجابات والتعليقات والمشاركات' },
  { value: 'traffic', label: 'زيارات للموقع', description: 'جذب الزوار إلى موقعك الإلكتروني' },
  { value: 'messages', label: 'الرسائل', description: 'الحصول على رسائل مباشرة' },
  { value: 'conversions', label: 'المبيعات', description: 'زيادة المبيعات والتحويلات' },
  { value: 'other', label: 'أخرى', description: 'هدف مخصص' }
];

export const INTERESTS = [
  "التكنولوجيا", "الموضة", "الطبخ", "السفر", "الرياضة", "الموسيقى", "الأفلام",
  "التعليم", "الصحة واللياقة", "الجمال", "السيارات", "العقارات", "التجارة الإلكترونية",
  "الألعاب", "الكتب", "الفن", "التصوير", "البستنة", "الحيوانات الأليفة", "الأطفال"
];