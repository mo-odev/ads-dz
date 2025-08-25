import { Campaign } from "@/types/campaign";

export const mockCampaigns: Campaign[] = [
  {
    id: "1",
    objective: "awareness",
    audience: {
      ageRange: { min: 25, max: 45 },
      gender: "all",
      locations: ["الجزائر", "وهران", "قسنطينة"],
      interests: ["التكنولوجيا", "الموضة"],
      language: "arabic"
    },
    budget: {
      amount: 50000,
      type: "daily",
      duration: { days: 7 }
    },
    ads: [
      {
        id: "ad1",
        title: "أحدث منتجاتنا التقنية",
        description: "اكتشف مجموعتنا الجديدة من الأجهزة الذكية بأفضل الأسعار",
        link: "https://example.com",
        media: [
          {
            id: "media1",
            type: "image",
            url: "/placeholder.svg"
          }
        ]
      }
    ],
    advertiserInfo: {
      fullName: "أحمد بن محمد",
      email: "ahmed@example.com",
      phone: "0555123456",
      facebookPage: "@techstore",
      instagramPage: "@techstore_dz"
    },
    status: "pending",
    createdAt: new Date("2024-01-20T10:30:00"),
    isActive: false
  },
  {
    id: "2",
    objective: "conversions",
    audience: {
      ageRange: { min: 20, max: 35 },
      gender: "women",
      locations: ["الجزائر", "تيزي وزو", "بجاية"],
      interests: ["الموضة", "الجمال"],
      language: "all"
    },
    budget: {
      amount: 200000,
      type: "total",
      duration: { days: 14 }
    },
    ads: [
      {
        id: "ad2",
        title: "تشكيلة العيد الجديدة",
        description: "أزياء عصرية للمرأة العربية بخصومات تصل إلى 50%",
        link: "https://fashion-store.com",
        media: [
          {
            id: "media2",
            type: "image",
            url: "/placeholder.svg"
          }
        ]
      }
    ],
    advertiserInfo: {
      fullName: "فاطمة زهراء",
      email: "fatima@fashion.com",
      phone: "0666789012",
      facebookPage: "@fashionista_dz"
    },
    status: "approved",
    createdAt: new Date("2024-01-19T14:15:00"),
    isActive: true,
    resultsLink: "https://business.facebook.com/campaign/123"
  },
  {
    id: "3",
    objective: "traffic",
    audience: {
      ageRange: { min: 18, max: 65 },
      gender: "men",
      locations: ["وهران", "تلمسان", "سيدي بلعباس"],
      interests: ["السيارات", "الرياضة"],
      language: "arabic"
    },
    budget: {
      amount: 30000,
      type: "daily",
      duration: { days: 10 }
    },
    ads: [
      {
        id: "ad3",
        title: "قطع غيار السيارات الأصلية",
        description: "جودة عالية وأسعار منافسة - خدمة توصيل سريعة",
        link: "https://autoparts.dz",
        media: [
          {
            id: "media3",
            type: "image",
            url: "/placeholder.svg"
          }
        ]
      }
    ],
    advertiserInfo: {
      fullName: "محمد الطاهر",
      email: "mohamed@autoparts.dz",
      phone: "0777456789"
    },
    status: "rejected",
    createdAt: new Date("2024-01-18T09:45:00"),
    rejectionReason: "المحتوى يحتاج لمراجعة وتحسين",
    isActive: false
  }
];