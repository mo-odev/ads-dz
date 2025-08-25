import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { CAMPAIGN_OBJECTIVES } from "@/types/campaign";
import { Target, MessageCircle, TrendingUp, Users, ShoppingCart, Plus } from "lucide-react";

interface ObjectiveStepProps {
  objective: string;
  customObjective: string;
  onObjectiveChange: (value: string) => void;
  onCustomObjectiveChange: (value: string) => void;
}

const getIcon = (value: string) => {
  switch (value) {
    case 'awareness': return <Users className="h-5 w-5" />;
    case 'engagement': return <TrendingUp className="h-5 w-5" />;
    case 'traffic': return <Target className="h-5 w-5" />;
    case 'messages': return <MessageCircle className="h-5 w-5" />;
    case 'conversions': return <ShoppingCart className="h-5 w-5" />;
    case 'other': return <Plus className="h-5 w-5" />;
    default: return null;
  }
};

export const ObjectiveStep: React.FC<ObjectiveStepProps> = ({
  objective,
  customObjective,
  onObjectiveChange,
  onCustomObjectiveChange
}) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-xl">ما هو هدف حملتك الإعلانية؟</CardTitle>
        <CardDescription>
          اختر الهدف الرئيسي الذي تريد تحقيقه من خلال هذه الحملة
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <RadioGroup value={objective} onValueChange={onObjectiveChange}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {CAMPAIGN_OBJECTIVES.map((obj) => (
              <div key={obj.value} className="relative">
                <RadioGroupItem 
                  value={obj.value} 
                  id={obj.value}
                  className="peer sr-only"
                />
                <Label
                  htmlFor={obj.value}
                  className="flex flex-col items-start space-y-2 rounded-lg border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary peer-data-[state=checked]:bg-primary/5 cursor-pointer transition-all duration-200"
                >
                  <div className="flex items-center space-x-3 rtl:space-x-reverse">
                    {getIcon(obj.value)}
                    <span className="font-medium">{obj.label}</span>
                  </div>
                  <span className="text-sm text-muted-foreground text-right">
                    {obj.description}
                  </span>
                </Label>
              </div>
            ))}
          </div>
        </RadioGroup>
        
        {objective === 'other' && (
          <div className="mt-4">
            <Label htmlFor="custom-objective">اكتب هدفك المخصص</Label>
            <Input
              id="custom-objective"
              placeholder="مثال: زيادة عدد المشتركين في النشرة البريدية"
              value={customObjective}
              onChange={(e) => onCustomObjectiveChange(e.target.value)}
              className="mt-2"
            />
          </div>
        )}
      </CardContent>
    </Card>
  );
};