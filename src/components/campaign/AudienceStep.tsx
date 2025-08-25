import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Audience, ALGERIAN_STATES, INTERESTS } from "@/types/campaign";
import { Users, MapPin, Heart, Globe } from "lucide-react";

interface AudienceStepProps {
  audience: Audience;
  onAudienceChange: (field: keyof Audience, value: any) => void;
}

export const AudienceStep: React.FC<AudienceStepProps> = ({
  audience,
  onAudienceChange
}) => {
  const handleLocationChange = (location: string, checked: boolean) => {
    const newLocations = checked
      ? [...audience.locations, location]
      : audience.locations.filter(l => l !== location);
    onAudienceChange('locations', newLocations);
  };

  const handleInterestChange = (interest: string, checked: boolean) => {
    const newInterests = checked
      ? [...audience.interests, interest]
      : audience.interests.filter(i => i !== interest);
    onAudienceChange('interests', newInterests);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-xl flex items-center gap-2">
          <Users className="h-5 w-5" />
          تحديد الجمهور المستهدف
        </CardTitle>
        <CardDescription>
          حدد خصائص الجمهور الذي تريد وصول إعلانك إليه
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Age Range */}
        <div className="space-y-3">
          <Label className="text-base font-medium">العمر</Label>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="min-age" className="text-sm">من</Label>
              <Select 
                value={audience.ageRange.min.toString()}
                onValueChange={(value) => onAudienceChange('ageRange', { ...audience.ageRange, min: parseInt(value) })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {Array.from({ length: 48 }, (_, i) => i + 18).map(age => (
                    <SelectItem key={age} value={age.toString()}>{age}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="max-age" className="text-sm">إلى</Label>
              <Select 
                value={audience.ageRange.max.toString()}
                onValueChange={(value) => onAudienceChange('ageRange', { ...audience.ageRange, max: parseInt(value) })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {Array.from({ length: 48 }, (_, i) => i + 18).map(age => (
                    <SelectItem key={age} value={age.toString()}>{age === 65 ? '65+' : age.toString()}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>

        {/* Gender */}
        <div className="space-y-3">
          <Label className="text-base font-medium">الجنس</Label>
          <Select value={audience.gender} onValueChange={(value) => onAudienceChange('gender', value)}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">الكل</SelectItem>
              <SelectItem value="men">رجال</SelectItem>
              <SelectItem value="women">نساء</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Location */}
        <div className="space-y-3">
          <Label className="text-base font-medium flex items-center gap-2">
            <MapPin className="h-4 w-4" />
            الموقع الجغرافي
          </Label>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-2 max-h-48 overflow-y-auto p-2 border rounded-md">
            {ALGERIAN_STATES.map((state) => (
              <div key={state} className="flex items-center space-x-2 rtl:space-x-reverse">
                <Checkbox
                  id={state}
                  checked={audience.locations.includes(state)}
                  onCheckedChange={(checked) => handleLocationChange(state, checked as boolean)}
                />
                <Label htmlFor={state} className="text-sm cursor-pointer">
                  {state}
                </Label>
              </div>
            ))}
          </div>
          <p className="text-sm text-muted-foreground">
            تم اختيار {audience.locations.length} ولاية
          </p>
        </div>

        {/* Interests */}
        <div className="space-y-3">
          <Label className="text-base font-medium flex items-center gap-2">
            <Heart className="h-4 w-4" />
            الاهتمامات
          </Label>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
            {INTERESTS.map((interest) => (
              <div key={interest} className="flex items-center space-x-2 rtl:space-x-reverse">
                <Checkbox
                  id={interest}
                  checked={audience.interests.includes(interest)}
                  onCheckedChange={(checked) => handleInterestChange(interest, checked as boolean)}
                />
                <Label htmlFor={interest} className="text-sm cursor-pointer">
                  {interest}
                </Label>
              </div>
            ))}
          </div>
          <div className="mt-2">
            <Label htmlFor="custom-interest" className="text-sm">اهتمامات أخرى</Label>
            <Input
              id="custom-interest"
              placeholder="اكتب اهتماماً آخر واضغط Enter"
              onKeyPress={(e) => {
                if (e.key === 'Enter' && e.currentTarget.value.trim()) {
                  handleInterestChange(e.currentTarget.value.trim(), true);
                  e.currentTarget.value = '';
                }
              }}
              className="mt-1"
            />
          </div>
        </div>

        {/* Language */}
        <div className="space-y-3">
          <Label className="text-base font-medium flex items-center gap-2">
            <Globe className="h-4 w-4" />
            اللغة
          </Label>
          <Select value={audience.language} onValueChange={(value) => onAudienceChange('language', value)}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">جميع اللغات</SelectItem>
              <SelectItem value="arabic">العربية</SelectItem>
              <SelectItem value="french">الفرنسية</SelectItem>
              <SelectItem value="english">الإنجليزية</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </CardContent>
    </Card>
  );
};