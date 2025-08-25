import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Campaign } from "@/types/campaign";
import { CheckCircle, User, Target, Users, Wallet, Image, Mail, Phone } from "lucide-react";

interface ConfirmationStepProps {
  campaign: Campaign;
}

export const ConfirmationStep: React.FC<ConfirmationStepProps> = ({ campaign }) => {
  const getObjectiveLabel = (objective: string) => {
    const objectives = {
      'awareness': 'زيادة الوعي',
      'engagement': 'التفاعل',
      'traffic': 'زيارات للموقع',
      'messages': 'الرسائل',
      'conversions': 'المبيعات',
      'other': 'أخرى'
    };
    return objectives[objective as keyof typeof objectives] || objective;
  };

  const getGenderLabel = (gender: string) => {
    const genders = {
      'all': 'الكل',
      'men': 'رجال',
      'women': 'نساء'
    };
    return genders[gender as keyof typeof genders] || gender;
  };

  const getLanguageLabel = (language: string) => {
    const languages = {
      'all': 'جميع اللغات',
      'arabic': 'العربية',
      'french': 'الفرنسية',
      'english': 'الإنجليزية'
    };
    return languages[language as keyof typeof languages] || language;
  };

  return (
    <div className="space-y-6">
      {/* Success Message */}
      <Card className="border-accent bg-accent/5">
        <CardHeader className="text-center">
          <div className="mx-auto w-16 h-16 bg-accent rounded-full flex items-center justify-center mb-4">
            <CheckCircle className="h-8 w-8 text-accent-foreground" />
          </div>
          <CardTitle className="text-2xl text-accent">تم إرسال طلبك بنجاح!</CardTitle>
          <CardDescription className="text-lg">
            شكراً لك! تم استلام تفاصيل حملتك الإعلانية. سنتواصل معك خلال 24 ساعة لمراجعة التفاصيل والبدء في العمل.
          </CardDescription>
        </CardHeader>
      </Card>

      {/* Campaign Summary */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Target className="h-5 w-5" />
            ملخص الحملة
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Objective */}
          <div className="flex items-center justify-between">
            <span className="font-medium">هدف الحملة:</span>
            <Badge variant="secondary">{getObjectiveLabel(campaign.objective)}</Badge>
          </div>

          {/* Audience */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Users className="h-4 w-4" />
              <span className="font-medium">الجمهور المستهدف</span>
            </div>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-muted-foreground">العمر:</span>
                <span className="ml-2">{campaign.audience.ageRange.min} - {campaign.audience.ageRange.max}</span>
              </div>
              <div>
                <span className="text-muted-foreground">الجنس:</span>
                <span className="ml-2">{getGenderLabel(campaign.audience.gender)}</span>
              </div>
              <div>
                <span className="text-muted-foreground">الولايات:</span>
                <span className="ml-2">{campaign.audience.locations.length} ولاية</span>
              </div>
              <div>
                <span className="text-muted-foreground">اللغة:</span>
                <span className="ml-2">{getLanguageLabel(campaign.audience.language)}</span>
              </div>
            </div>
            {campaign.audience.interests.length > 0 && (
              <div className="mt-2">
                <span className="text-muted-foreground text-sm">الاهتمامات:</span>
                <div className="flex flex-wrap gap-1 mt-1">
                  {campaign.audience.interests.slice(0, 5).map(interest => (
                    <Badge key={interest} variant="outline" className="text-xs">
                      {interest}
                    </Badge>
                  ))}
                  {campaign.audience.interests.length > 5 && (
                    <Badge variant="outline" className="text-xs">
                      +{campaign.audience.interests.length - 5} أخرى
                    </Badge>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Budget */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Wallet className="h-4 w-4" />
              <span className="font-medium">الميزانية</span>
            </div>
            <div className="text-sm space-y-1">
              <p>
                <span className="text-muted-foreground">المبلغ:</span>
                <span className="ml-2 font-medium">
                  {campaign.budget.amount.toLocaleString()} دج 
                  {campaign.budget.type === 'daily' ? ' (يومياً)' : ' (إجمالي)'}
                </span>
              </p>
              {campaign.budget.duration.days && (
                <p>
                  <span className="text-muted-foreground">المدة:</span>
                  <span className="ml-2">{campaign.budget.duration.days} أيام</span>
                </p>
              )}
              {campaign.budget.type === 'daily' && campaign.budget.duration.days && (
                <p>
                  <span className="text-muted-foreground">التكلفة الإجمالية:</span>
                  <span className="ml-2 font-medium">
                    {(campaign.budget.amount * campaign.budget.duration.days).toLocaleString()} دج
                  </span>
                </p>
              )}
            </div>
          </div>

          {/* Ads */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Image className="h-4 w-4" />
              <span className="font-medium">الإعلانات ({campaign.ads.length})</span>
            </div>
            <div className="space-y-2">
              {campaign.ads.map((ad, index) => (
                <div key={ad.id} className="bg-muted/50 rounded-lg p-3">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-medium text-sm">إعلان {index + 1}</span>
                    {ad.isExisting && (
                      <Badge variant="outline" className="text-xs">إعلان موجود</Badge>
                    )}
                  </div>
                  <p className="text-sm font-medium">{ad.title}</p>
                  <p className="text-xs text-muted-foreground line-clamp-2 mt-1">
                    {ad.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Contact Info */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <User className="h-5 w-5" />
            معلومات التواصل
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div className="flex items-center gap-2">
              <User className="h-4 w-4 text-muted-foreground" />
              <span>{campaign.advertiserInfo.fullName}</span>
            </div>
            <div className="flex items-center gap-2">
              <Mail className="h-4 w-4 text-muted-foreground" />
              <span>{campaign.advertiserInfo.email}</span>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="h-4 w-4 text-muted-foreground" />
              <span>{campaign.advertiserInfo.phone}</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Next Steps */}
      <Card className="bg-gradient-to-r from-primary/5 to-accent/5">
        <CardHeader>
          <CardTitle>الخطوات التالية</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3 text-sm">
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-xs font-medium mt-0.5">
                1
              </div>
              <div>
                <p className="font-medium">مراجعة الطلب</p>
                <p className="text-muted-foreground">سنقوم بمراجعة تفاصيل حملتك والتأكد من جميع المعلومات</p>
              </div>
            </div>
            
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-xs font-medium mt-0.5">
                2
              </div>
              <div>
                <p className="font-medium">التواصل معك</p>
                <p className="text-muted-foreground">سنتصل بك خلال 24 ساعة لمناقشة التفاصيل والإجابة على أي استفسارات</p>
              </div>
            </div>
            
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 bg-accent text-accent-foreground rounded-full flex items-center justify-center text-xs font-medium mt-0.5">
                3
              </div>
              <div>
                <p className="font-medium">بدء الحملة</p>
                <p className="text-muted-foreground">بعد الموافقة النهائية، سنبدأ في إعداد وتشغيل حملتك الإعلانية</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};