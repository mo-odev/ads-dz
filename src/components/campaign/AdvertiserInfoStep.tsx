import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { AdvertiserInfo } from "@/types/campaign";
import { User, Mail, Phone, Facebook, Instagram } from "lucide-react";

interface AdvertiserInfoStepProps {
  advertiserInfo: AdvertiserInfo;
  onAdvertiserInfoChange: (field: keyof AdvertiserInfo, value: string) => void;
}

export const AdvertiserInfoStep: React.FC<AdvertiserInfoStepProps> = ({
  advertiserInfo,
  onAdvertiserInfoChange
}) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-xl flex items-center gap-2">
          <User className="h-5 w-5" />
          معلومات المعلن
        </CardTitle>
        <CardDescription>
          أدخل معلوماتك للتواصل معك بخصوص الحملة الإعلانية
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Full Name */}
          <div className="space-y-2">
            <Label htmlFor="fullName" className="flex items-center gap-2">
              <User className="h-4 w-4" />
              الاسم الكامل *
            </Label>
            <Input
              id="fullName"
              placeholder="محمد أحمد"
              value={advertiserInfo.fullName}
              onChange={(e) => onAdvertiserInfoChange('fullName', e.target.value)}
              required
            />
          </div>

          {/* Email */}
          <div className="space-y-2">
            <Label htmlFor="email" className="flex items-center gap-2">
              <Mail className="h-4 w-4" />
              البريد الإلكتروني *
            </Label>
            <Input
              id="email"
              type="email"
              placeholder="mohamed@example.com"
              value={advertiserInfo.email}
              onChange={(e) => onAdvertiserInfoChange('email', e.target.value)}
              required
            />
          </div>

          {/* Phone */}
          <div className="space-y-2">
            <Label htmlFor="phone" className="flex items-center gap-2">
              <Phone className="h-4 w-4" />
              رقم الهاتف *
            </Label>
            <Input
              id="phone"
              type="tel"
              placeholder="+213 555 123 456"
              value={advertiserInfo.phone}
              onChange={(e) => onAdvertiserInfoChange('phone', e.target.value)}
              required
            />
          </div>

          {/* Facebook Page */}
          <div className="space-y-2">
            <Label htmlFor="facebookPage" className="flex items-center gap-2">
              <Facebook className="h-4 w-4" />
              صفحة فيسبوك (اختياري)
            </Label>
            <Input
              id="facebookPage"
              placeholder="https://facebook.com/yourpage"
              value={advertiserInfo.facebookPage || ''}
              onChange={(e) => onAdvertiserInfoChange('facebookPage', e.target.value)}
            />
          </div>

          {/* Instagram Page */}
          <div className="space-y-2 md:col-span-2">
            <Label htmlFor="instagramPage" className="flex items-center gap-2">
              <Instagram className="h-4 w-4" />
              صفحة إنستغرام (اختياري)
            </Label>
            <Input
              id="instagramPage"
              placeholder="https://instagram.com/yourpage"
              value={advertiserInfo.instagramPage || ''}
              onChange={(e) => onAdvertiserInfoChange('instagramPage', e.target.value)}
            />
          </div>
        </div>

        {/* Contact Preferences */}
        <div className="bg-muted/50 rounded-lg p-4">
          <h4 className="font-medium mb-2">كيف سنتواصل معك؟</h4>
          <div className="space-y-1 text-sm text-muted-foreground">
            <p>• سنرسل لك تأكيد استلام طلبك عبر البريد الإلكتروني</p>
            <p>• سنتواصل معك عبر الهاتف لمناقشة تفاصيل الحملة</p>
            <p>• سنبدأ العمل على حملتك بعد الموافقة النهائية</p>
          </div>
        </div>

        {/* Privacy Notice */}
        <div className="text-xs text-muted-foreground bg-accent/10 rounded-lg p-3">
          <p className="font-medium mb-1">حماية البيانات</p>
          <p>
            نحن ملتزمون بحماية خصوصيتك. معلوماتك الشخصية ستستخدم فقط لإدارة حملتك الإعلانية 
            ولن يتم مشاركتها مع أطراف ثالثة دون موافقتك.
          </p>
        </div>
      </CardContent>
    </Card>
  );
};