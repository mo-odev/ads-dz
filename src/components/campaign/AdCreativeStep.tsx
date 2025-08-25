import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Ad } from "@/types/campaign";
import { Plus, Copy, Edit, Trash2, Image, Video, Eye, Link as LinkIcon } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Checkbox } from "@/components/ui/checkbox";

interface AdCreativeStepProps {
  ads: Ad[];
  onAdsChange: (ads: Ad[]) => void;
}

interface AdFormData {
  title: string;
  description: string;
  link: string;
  isExisting: boolean;
  existingLink: string;
}

export const AdCreativeStep: React.FC<AdCreativeStepProps> = ({
  ads,
  onAdsChange
}) => {
  const [editingAd, setEditingAd] = useState<string | null>(null);
  const [formData, setFormData] = useState<AdFormData>({
    title: '',
    description: '',
    link: '',
    isExisting: false,
    existingLink: ''
  });
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const resetForm = () => {
    setFormData({
      title: '',
      description: '',
      link: '',
      isExisting: false,
      existingLink: ''
    });
    setEditingAd(null);
  };

  const handleAddAd = () => {
    resetForm();
    setIsDialogOpen(true);
  };

  const handleEditAd = (ad: Ad) => {
    setFormData({
      title: ad.title,
      description: ad.description,
      link: ad.link || '',
      isExisting: ad.isExisting || false,
      existingLink: ad.existingLink || ''
    });
    setEditingAd(ad.id);
    setIsDialogOpen(true);
  };

  const handleDuplicateAd = (ad: Ad) => {
    const newAd: Ad = {
      ...ad,
      id: Date.now().toString(),
      title: `${ad.title} (نسخة)`
    };
    onAdsChange([...ads, newAd]);
  };

  const handleDeleteAd = (adId: string) => {
    onAdsChange(ads.filter(ad => ad.id !== adId));
  };

  const handleSaveAd = () => {
    if (!formData.title.trim() || !formData.description.trim()) return;

    const newAd: Ad = {
      id: editingAd || Date.now().toString(),
      title: formData.title,
      description: formData.description,
      link: formData.link,
      media: [],
      isExisting: formData.isExisting,
      existingLink: formData.isExisting ? formData.existingLink : undefined
    };

    if (editingAd) {
      onAdsChange(ads.map(ad => ad.id === editingAd ? newAd : ad));
    } else {
      onAdsChange([...ads, newAd]);
    }

    setIsDialogOpen(false);
    resetForm();
  };

  const AdPreview: React.FC<{ ad: Ad }> = ({ ad }) => (
    <div className="bg-white border rounded-lg p-4 max-w-sm">
      <div className="space-y-3">
        {ad.media.length > 0 ? (
          <div className="bg-muted rounded-md h-32 flex items-center justify-center">
            <Image className="h-8 w-8 text-muted-foreground" />
          </div>
        ) : (
          <div className="bg-gradient-to-br from-primary/10 to-accent/10 rounded-md h-32 flex items-center justify-center">
            <div className="text-center text-muted-foreground">
              <Image className="h-8 w-8 mx-auto mb-2" />
              <p className="text-sm">معاينة الصورة</p>
            </div>
          </div>
        )}
        
        <div className="space-y-2">
          <h4 className="font-medium text-sm leading-tight">{ad.title}</h4>
          <p className="text-xs text-muted-foreground line-clamp-2">{ad.description}</p>
          
          {ad.link && (
            <div className="text-xs text-primary truncate">{ad.link}</div>
          )}
          
          <Button size="sm" className="w-full" variant="accent">
            اعرف المزيد
          </Button>
        </div>
      </div>
    </div>
  );

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-xl">إنشاء الإعلانات</CardTitle>
        <CardDescription>
          أضف إعلاناتك وقم بتخصيصها. يمكنك إضافة عدة إعلانات لاختبار أيها أفضل.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Add New Ad Button */}
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button onClick={handleAddAd} className="w-full" variant="outline">
              <Plus className="h-4 w-4 mr-2" />
              إضافة إعلان جديد
            </Button>
          </DialogTrigger>
          
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>
                {editingAd ? 'تعديل الإعلان' : 'إضافة إعلان جديد'}
              </DialogTitle>
              <DialogDescription>
                املأ تفاصيل الإعلان وشاهد المعاينة
              </DialogDescription>
            </DialogHeader>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="space-y-4">
                {/* Existing Ad Checkbox */}
                <div className="flex items-center space-x-2 rtl:space-x-reverse">
                  <Checkbox
                    id="existing-ad"
                    checked={formData.isExisting}
                    onCheckedChange={(checked) => 
                      setFormData({ ...formData, isExisting: checked as boolean })
                    }
                  />
                  <Label htmlFor="existing-ad" className="text-sm">
                    هذا إعلان موجود بالفعل
                  </Label>
                </div>

                {formData.isExisting && (
                  <div>
                    <Label htmlFor="existing-link">رابط الإعلان الموجود</Label>
                    <Input
                      id="existing-link"
                      placeholder="https://facebook.com/ads/..."
                      value={formData.existingLink}
                      onChange={(e) => setFormData({ ...formData, existingLink: e.target.value })}
                    />
                  </div>
                )}

                <div>
                  <Label htmlFor="ad-title">عنوان الإعلان *</Label>
                  <Input
                    id="ad-title"
                    placeholder="عنوان جذاب للإعلان"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    maxLength={40}
                  />
                  <p className="text-xs text-muted-foreground mt-1">
                    {formData.title.length}/40 حرف
                  </p>
                </div>

                <div>
                  <Label htmlFor="ad-description">وصف الإعلان *</Label>
                  <Textarea
                    id="ad-description"
                    placeholder="اكتب وصفاً مفصلاً وجذاباً للإعلان..."
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    rows={4}
                    maxLength={250}
                  />
                  <p className="text-xs text-muted-foreground mt-1">
                    {formData.description.length}/250 حرف
                  </p>
                </div>

                <div>
                  <Label htmlFor="ad-link">الرابط (اختياري)</Label>
                  <Input
                    id="ad-link"
                    placeholder="https://example.com"
                    value={formData.link}
                    onChange={(e) => setFormData({ ...formData, link: e.target.value })}
                  />
                </div>

                <div>
                  <Label>الصور والفيديوهات</Label>
                  <div className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-6 text-center">
                    <div className="space-y-2">
                      <div className="flex justify-center space-x-2">
                        <Image className="h-8 w-8 text-muted-foreground" />
                        <Video className="h-8 w-8 text-muted-foreground" />
                      </div>
                      <p className="text-sm text-muted-foreground">
                        اسحب الملفات هنا أو اضغط للتحديد
                      </p>
                      <Button variant="outline" size="sm">
                        اختيار الملفات
                      </Button>
                    </div>
                  </div>
                </div>

                <div className="flex space-x-2 rtl:space-x-reverse">
                  <Button onClick={handleSaveAd} className="flex-1">
                    {editingAd ? 'حفظ التعديلات' : 'إضافة الإعلان'}
                  </Button>
                  <Button 
                    variant="outline" 
                    onClick={() => setIsDialogOpen(false)}
                  >
                    إلغاء
                  </Button>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center space-x-2 rtl:space-x-reverse">
                  <Eye className="h-4 w-4" />
                  <span className="font-medium">معاينة الإعلان</span>
                </div>
                
                <AdPreview 
                  ad={{
                    id: 'preview',
                    title: formData.title || 'عنوان الإعلان',
                    description: formData.description || 'وصف الإعلان سيظهر هنا...',
                    link: formData.link,
                    media: []
                  }}
                />
              </div>
            </div>
          </DialogContent>
        </Dialog>

        {/* Existing Ads */}
        {ads.length > 0 && (
          <div className="space-y-4">
            <h3 className="font-medium">الإعلانات المضافة ({ads.length})</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {ads.map((ad, index) => (
                <Card key={ad.id} className="relative">
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <Badge variant="secondary">إعلان {index + 1}</Badge>
                      <div className="flex space-x-1 rtl:space-x-reverse">
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => handleEditAd(ad)}
                        >
                          <Edit className="h-3 w-3" />
                        </Button>
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => handleDuplicateAd(ad)}
                        >
                          <Copy className="h-3 w-3" />
                        </Button>
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => handleDeleteAd(ad.id)}
                        >
                          <Trash2 className="h-3 w-3" />
                        </Button>
                      </div>
                    </div>
                  </CardHeader>
                  
                  <CardContent>
                    <div className="space-y-2">
                      <h4 className="font-medium text-sm truncate">{ad.title}</h4>
                      <p className="text-xs text-muted-foreground line-clamp-2">
                        {ad.description}
                      </p>
                      
                      {ad.isExisting && (
                        <Badge variant="outline" className="text-xs">
                          <LinkIcon className="h-3 w-3 mr-1" />
                          إعلان موجود
                        </Badge>
                      )}
                      
                      {ad.link && (
                        <p className="text-xs text-primary truncate">{ad.link}</p>
                      )}
                    </div>
                    
                    <div className="mt-3">
                      <AdPreview ad={ad} />
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}
        
        {ads.length === 0 && (
          <div className="text-center py-8 text-muted-foreground">
            <Image className="h-12 w-12 mx-auto mb-4 opacity-50" />
            <p>لم تتم إضافة أي إعلانات بعد</p>
            <p className="text-sm">ابدأ بإضافة إعلانك الأول</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
};
