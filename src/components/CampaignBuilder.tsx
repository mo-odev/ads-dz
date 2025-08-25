import React, { useState, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { Steps } from "@/components/ui/steps";
import { Campaign, Audience, Budget, AdvertiserInfo, Ad } from "@/types/campaign";
import { ObjectiveStep } from "./campaign/ObjectiveStep";
import { AudienceStep } from "./campaign/AudienceStep";
import { BudgetStep } from "./campaign/BudgetStep";
import { AdCreativeStep } from "./campaign/AdCreativeStep";
import { AdvertiserInfoStep } from "./campaign/AdvertiserInfoStep";
import { ConfirmationStep } from "./campaign/ConfirmationStep";
import { ArrowLeft, ArrowRight, Send, Copy, Plus } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useNavigate, useParams } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const STEPS = [
  { title: 'الهدف', description: 'هدف الحملة' },
  { title: 'الميزانية', description: 'التكلفة والمدة' },
  { title: 'الجمهور', description: 'الاستهداف' },
  { title: 'الإعلانات', description: 'المحتوى' },
  { title: 'المعلن', description: 'بياناتك' },
  { title: 'التأكيد', description: 'المراجعة' }
];

interface CampaignBuilderProps {
  editingCampaign?: Campaign;
  isEditing?: boolean;
  isDuplicating?: boolean;
}

export const CampaignBuilder: React.FC<CampaignBuilderProps> = ({ 
  editingCampaign, 
  isEditing = false, 
  isDuplicating = false 
}) => {
  const { toast } = useToast();
  const navigate = useNavigate();
  const { id: campaignId } = useParams();
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [adSets, setAdSets] = useState<{ 
    id: string; 
    name: string; 
    audience: Audience; 
    ads: Ad[]; 
  }[]>([]);
  const [activeAdSetId, setActiveAdSetId] = useState<string | null>(null);
  
  const [campaign, setCampaign] = useState<Campaign>(() => {
    if (editingCampaign) {
      if (isDuplicating) {
        // عند التكرار، نسخ الجمهور والإعلانات وبيانات المعلن فقط
        return {
          objective: editingCampaign.objective,
          budget: editingCampaign.budget,
          audience: { ...editingCampaign.audience },
          ads: [...editingCampaign.ads],
          advertiserInfo: { ...editingCampaign.advertiserInfo }
        };
      }
      return editingCampaign;
    }
    return {
      objective: '',
      audience: {
        ageRange: { min: 18, max: 65 },
        gender: 'all',
        locations: [],
        interests: [],
        language: 'all'
      },
      budget: {
        amount: 0,
        type: 'daily',
        duration: { days: 7 }
      },
      ads: [],
      advertiserInfo: {
        fullName: '',
        email: '',
        phone: ''
      }
    };
  });

  useEffect(() => {
    if (campaignId && !isDuplicating) {
      loadCampaign(campaignId);
    } else if (campaignId && isDuplicating) {
      loadCampaignForDuplication(campaignId);
    }
  }, [campaignId, isDuplicating]);

  const loadCampaign = async (id: string) => {
    try {
      const { data, error } = await supabase
        .from('campaigns')
        .select('*')
        .eq('id', id)
        .single();

      if (error) throw error;
      
      if (data) {
        setCampaign({
          id: data.id,
          objective: data.objective,
          audience: data.audience as unknown as Audience,
          budget: {
            amount: data.budget,
            type: data.budget_type as 'daily' | 'total',
            duration: { days: 7 }
          },
          ads: data.ads as unknown as Ad[],
          advertiserInfo: data.advertiser_info as unknown as AdvertiserInfo,
          status: data.status as 'draft' | 'submitted' | 'approved' | 'pending' | 'rejected',
          createdAt: new Date(data.created_at),
          isActive: data.is_active,
          resultsLink: data.results_link,
        });
      }
    } catch (error) {
      console.error('Error loading campaign:', error);
      toast({
        title: "خطأ",
        description: "فشل في تحميل بيانات الحملة",
        variant: "destructive",
      });
    }
  };

  const loadCampaignForDuplication = async (id: string) => {
    try {
      const { data, error } = await supabase
        .from('campaigns')
        .select('*')
        .eq('id', id)
        .single();

      if (error) throw error;
      
      if (data) {
        setCampaign({
          objective: data.objective,
          audience: data.audience as unknown as Audience,
          budget: {
            amount: data.budget,
            type: data.budget_type as 'daily' | 'total',
            duration: { days: 7 }
          },
          ads: data.ads as unknown as Ad[],
          advertiserInfo: data.advertiser_info as unknown as AdvertiserInfo,
          status: 'draft',
          isActive: false,
        });
      }
    } catch (error) {
      console.error('Error loading campaign for duplication:', error);
      toast({
        title: "خطأ",
        description: "فشل في تحميل بيانات الحملة للتكرار",
        variant: "destructive",
      });
    }
  };

  // Initialize first ad set when campaign is ready
  useEffect(() => {
    if (adSets.length === 0 && (campaign.audience.locations.length > 0 || campaign.ads.length > 0)) {
      const firstAdSet = {
        id: '1',
        name: 'مجموعة الإعلانات الأولى',
        audience: { ...campaign.audience },
        ads: [...campaign.ads]
      };
      setAdSets([firstAdSet]);
      setActiveAdSetId('1');
    }
  }, [campaign.audience, campaign.ads]);

  const [customObjective, setCustomObjective] = useState(() => {
    if (editingCampaign && editingCampaign.objective === 'other') {
      return editingCampaign.objective;
    }
    return '';
  });

  const updateCampaign = (field: keyof Campaign, value: any) => {
    setCampaign(prev => ({ ...prev, [field]: value }));
  };

  const updateAudience = (field: keyof Audience, value: any) => {
    setCampaign(prev => ({
      ...prev,
      audience: { ...prev.audience, [field]: value }
    }));

    // Update active ad set audience as well
    if (activeAdSetId) {
      setAdSets(prev => prev.map(adSet => 
        adSet.id === activeAdSetId 
          ? { ...adSet, audience: { ...adSet.audience, [field]: value } }
          : adSet
      ));
    }
  };

  const updateBudget = (field: keyof Budget | string, value: any) => {
    if (field === 'duration') {
      setCampaign(prev => ({
        ...prev,
        budget: { ...prev.budget, duration: value }
      }));
    } else {
      setCampaign(prev => ({
        ...prev,
        budget: { ...prev.budget, [field]: value }
      }));
    }
  };

  const updateAdvertiserInfo = (field: keyof AdvertiserInfo, value: string) => {
    setCampaign(prev => ({
      ...prev,
      advertiserInfo: { ...prev.advertiserInfo, [field]: value }
    }));
  };

  const updateAds = (ads: Ad[]) => {
    setCampaign(prev => ({ ...prev, ads }));
    
    // Update active ad set ads as well
    if (activeAdSetId) {
      setAdSets(prev => prev.map(adSet => 
        adSet.id === activeAdSetId 
          ? { ...adSet, ads: [...ads] }
          : adSet
      ));
    }
  };

  const duplicateAdSet = () => {
    const newAdSetId = (adSets.length + 1).toString();
    const newAdSet = {
      id: newAdSetId,
      name: `مجموعة الإعلانات ${adSets.length + 1}`,
      audience: { ...campaign.audience },
      ads: [...campaign.ads]
    };
    
    setAdSets(prev => [...prev, newAdSet]);
    setActiveAdSetId(newAdSetId);
    
    toast({
      title: "تم تكرار مجموعة الإعلانات",
      description: "يمكنك الآن تعديل الجمهور والإعلانات للمجموعة الجديدة",
    });
  };

  const switchAdSet = (adSetId: string) => {
    const adSet = adSets.find(set => set.id === adSetId);
    if (adSet) {
      setActiveAdSetId(adSetId);
      setCampaign(prev => ({
        ...prev,
        audience: { ...adSet.audience },
        ads: [...adSet.ads]
      }));
    }
  };

  const validateStep = (step: number): boolean => {
    switch (step) {
      case 1:
        return campaign.objective !== '' && (campaign.objective !== 'other' || customObjective.trim() !== '');
      case 2:
        return campaign.budget.amount > 0 && (!!campaign.budget.duration.days || 
          (!!(campaign.budget.duration.startDate && campaign.budget.duration.endDate)));
      case 3:
        return campaign.audience.locations.length > 0;
      case 4:
        return campaign.ads.length > 0;
      case 5:
        return campaign.advertiserInfo.fullName.trim() !== '' &&
               campaign.advertiserInfo.email.trim() !== '' &&
               campaign.advertiserInfo.phone.trim() !== '';
      default:
        return true;
    }
  };

  const nextStep = () => {
    if (validateStep(currentStep)) {
      setCurrentStep(prev => Math.min(prev + 1, STEPS.length));
    } else {
      toast({
        title: "معلومات مطلوبة",
        description: "يرجى ملء جميع الحقول المطلوبة للمتابعة",
        variant: "destructive"
      });
    }
  };

  const prevStep = () => {
    setCurrentStep(prev => Math.max(prev - 1, 1));
  };

  const submitCampaign = async () => {
    if (validateStep(5)) {
      try {
        const campaignData = {
          user_id: 'temp-user-id', 
          name: campaign.ads[0]?.title || 'حملة بدون عنوان',
          objective: campaign.objective === 'other' ? customObjective : campaign.objective,
          budget: campaign.budget.amount,
          budget_type: campaign.budget.type,
          audience: campaign.audience as any,
          ads: campaign.ads as any,
          advertiser_info: campaign.advertiserInfo as any,
          status: 'pending',
          is_active: false,
        };

        if (campaignId && !isDuplicating) {
          // Update existing campaign
          const { error } = await supabase
            .from('campaigns')
            .update(campaignData)
            .eq('id', campaignId);

          if (error) throw error;
        } else {
          // Create new campaign
          const { error } = await supabase
            .from('campaigns')
            .insert(campaignData);

          if (error) throw error;
        }

        setIsSubmitted(true);
        setCurrentStep(6);
        
        const toastTitle = (campaignId && !isDuplicating) ? "تم حفظ التعديلات بنجاح!" : "تم إنشاء الحملة بنجاح!";
        const toastDescription = (campaignId && !isDuplicating) ? "تم تحديث بيانات الحملة وسيتم مراجعتها" : "تم إنشاء حملتك وسيتم مراجعتها قريباً";
        
        toast({
          title: toastTitle,
          description: toastDescription,
        });

        
        setTimeout(() => {
          navigate('/');
        }, 2000);

      } catch (error) {
        console.error('Error submitting campaign:', error);
        toast({
          title: "خطأ",
          description: "فشل في حفظ الحملة",
          variant: "destructive",
        });
      }
    }
  };

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <ObjectiveStep
            objective={campaign.objective}
            customObjective={customObjective}
            onObjectiveChange={(value) => updateCampaign('objective', value)}
            onCustomObjectiveChange={setCustomObjective}
          />
        );
      case 2:
        return (
          <BudgetStep
            budget={campaign.budget}
            onBudgetChange={updateBudget}
          />
        );
      case 3:
        return (
          <AudienceStep
            audience={campaign.audience}
            onAudienceChange={updateAudience}
          />
        );
      case 4:
        return (
          <AdCreativeStep
            ads={campaign.ads}
            onAdsChange={updateAds}
          />
        );
      case 5:
        return (
          <AdvertiserInfoStep
            advertiserInfo={campaign.advertiserInfo}
            onAdvertiserInfoChange={updateAdvertiserInfo}
          />
        );
      case 6:
        return <ConfirmationStep campaign={campaign} />;
      default:
        return null;
    }
  };

  if (isSubmitted && currentStep === 6) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background to-muted/30 py-8">
        <div className="container mx-auto px-4 max-w-4xl">
          <ConfirmationStep campaign={campaign} />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-muted/30 py-8">
      <div className="container mx-auto px-4 max-w-4xl">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold mb-2">
            {isEditing ? 'تعديل الحملة الإعلانية' : isDuplicating ? 'تكرار الحملة الإعلانية' : 'إنشاء حملة إعلانية'}
          </h1>
          <p className="text-muted-foreground">
            {isEditing ? 'قم بتعديل بيانات حملتك الإعلانية' : isDuplicating ? 'قم بتعديل البيانات حسب الحاجة' : 'اتبع الخطوات التالية لإنشاء حملتك الإعلانية الاحترافية'}
          </p>
        </div>

        {/* Steps Progress */}
        <Steps steps={STEPS} currentStep={currentStep} className="mb-8" />

        {/* Ad Sets Management - Show from step 3 (Audience) onwards */}
        {currentStep >= 3 && currentStep <= 5 && (
          <Card className="mb-6">
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span>مجموعات الإعلانات</span>
                <Button 
                  onClick={duplicateAdSet}
                  variant="outline" 
                  size="sm"
                  className="flex items-center gap-2"
                >
                  <Copy className="h-4 w-4" />
                  تكرار مجموعة إعلانات
                </Button>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex gap-2 flex-wrap">
                {adSets.map((adSet) => (
                  <Button
                    key={adSet.id}
                    onClick={() => switchAdSet(adSet.id)}
                    variant={activeAdSetId === adSet.id ? "default" : "outline"}
                    size="sm"
                  >
                    {adSet.name}
                  </Button>
                ))}
              </div>
              {activeAdSetId && (
                <p className="text-sm text-muted-foreground mt-2">
                  تعديل: {adSets.find(set => set.id === activeAdSetId)?.name}
                </p>
              )}
            </CardContent>
          </Card>
        )}

        {/* Step Content */}
        <div className="mb-8">
          {renderStep()}
        </div>

        {/* Navigation */}
        <div className="flex justify-between items-center">
          <Button
            variant="outline"
            onClick={prevStep}
            disabled={currentStep === 1}
            className="flex items-center gap-2"
          >
            <ArrowRight className="h-4 w-4" />
            السابق
          </Button>

          <div className="text-sm text-muted-foreground">
            الخطوة {currentStep} من {STEPS.length}
          </div>

          {currentStep < 5 ? (
            <Button
              onClick={nextStep}
              className="flex items-center gap-2"
            >
              التالي
              <ArrowLeft className="h-4 w-4" />
            </Button>
          ) : currentStep === 5 ? (
            <Button
              onClick={submitCampaign}
              variant="gradient"
              className="flex items-center gap-2"
            >
              <Send className="h-4 w-4" />
              {isEditing ? 'حفظ التعديلات' : isDuplicating ? 'إنشاء الحملة' : 'إرسال الطلب'}
            </Button>
          ) : null}
        </div>
      </div>
    </div>
  );
};