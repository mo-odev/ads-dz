import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Budget } from "@/types/campaign";
import { Wallet, Calendar, Clock } from "lucide-react";

interface BudgetStepProps {
  budget: Budget;
  onBudgetChange: (field: keyof Budget | string, value: any) => void;
}

export const BudgetStep: React.FC<BudgetStepProps> = ({
  budget,
  onBudgetChange
}) => {
  const handleDurationChange = (field: string, value: any) => {
    onBudgetChange('duration', {
      ...budget.duration,
      [field]: value
    });
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-xl flex items-center gap-2">
          <Wallet className="h-5 w-5" />
          الميزانية والمدة الزمنية
        </CardTitle>
        <CardDescription>
          حدد ميزانيتك ومدة عرض الإعلان
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Budget Amount */}
        <div className="space-y-3">
          <Label className="text-base font-medium">المبلغ (دينار جزائري)</Label>
          <div className="relative">
            <Input
              type="number"
              placeholder="0"
              value={budget.amount || ''}
              onChange={(e) => onBudgetChange('amount', parseFloat(e.target.value) || 0)}
              className="text-lg"
            />
            <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground">
              دج
            </span>
          </div>
        </div>

        {/* Budget Type */}
        <div className="space-y-3">
          <Label className="text-base font-medium">نوع الميزانية</Label>
          <RadioGroup 
            value={budget.type} 
            onValueChange={(value) => onBudgetChange('type', value)}
            className="grid grid-cols-2 gap-4"
          >
            <div className="relative">
              <RadioGroupItem value="daily" id="daily" className="peer sr-only" />
              <Label
                htmlFor="daily"
                className="flex flex-col items-center space-y-2 rounded-lg border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary peer-data-[state=checked]:bg-primary/5 cursor-pointer transition-all duration-200"
              >
                <Clock className="h-5 w-5" />
                <span className="font-medium">ميزانية يومية</span>
                <span className="text-sm text-muted-foreground text-center">
                  المبلغ المحدد سيتم إنفاقه يومياً
                </span>
              </Label>
            </div>
            
            <div className="relative">
              <RadioGroupItem value="total" id="total" className="peer sr-only" />
              <Label
                htmlFor="total"
                className="flex flex-col items-center space-y-2 rounded-lg border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary peer-data-[state=checked]:bg-primary/5 cursor-pointer transition-all duration-200"
              >
                <Wallet className="h-5 w-5" />
                <span className="font-medium">الميزانية الإجمالية</span>
                <span className="text-sm text-muted-foreground text-center">
                  المبلغ الإجمالي لكامل فترة الحملة
                </span>
              </Label>
            </div>
          </RadioGroup>
        </div>

        {/* Duration */}
        <div className="space-y-3">
          <Label className="text-base font-medium flex items-center gap-2">
            <Calendar className="h-4 w-4" />
            مدة الحملة
          </Label>
          
          <div className="space-y-4">
            <div>
              <Label htmlFor="duration-days" className="text-sm">عدد الأيام</Label>
              <Select 
                value={budget.duration.days?.toString() || ''}
                onValueChange={(value) => handleDurationChange('days', parseInt(value))}
              >
                <SelectTrigger>
                  <SelectValue placeholder="اختر عدد الأيام" />
                </SelectTrigger>
                <SelectContent>
                  {[1, 3, 7, 14, 30, 60, 90].map(days => (
                    <SelectItem key={days} value={days.toString()}>
                      {days} {days === 1 ? 'يوم' : 'أيام'}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="text-center text-muted-foreground">أو</div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="start-date" className="text-sm">تاريخ البداية</Label>
                <Input
                  type="date"
                  id="start-date"
                  value={budget.duration.startDate ? budget.duration.startDate.toISOString().split('T')[0] : ''}
                  onChange={(e) => handleDurationChange('startDate', e.target.value ? new Date(e.target.value) : undefined)}
                />
              </div>
              <div>
                <Label htmlFor="end-date" className="text-sm">تاريخ النهاية</Label>
                <Input
                  type="date"
                  id="end-date"
                  value={budget.duration.endDate ? budget.duration.endDate.toISOString().split('T')[0] : ''}
                  onChange={(e) => handleDurationChange('endDate', e.target.value ? new Date(e.target.value) : undefined)}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Budget Summary */}
        {budget.amount > 0 && (
          <div className="bg-muted/50 rounded-lg p-4">
            <h4 className="font-medium mb-2">ملخص الميزانية</h4>
            <div className="space-y-1 text-sm text-muted-foreground">
              <p>المبلغ: {budget.amount.toLocaleString()} دج ({budget.type === 'daily' ? 'يومياً' : 'إجمالي'})</p>
              {budget.duration.days && (
                <p>المدة: {budget.duration.days} أيام</p>
              )}
              {budget.type === 'daily' && budget.duration.days && (
                <p className="font-medium text-foreground">
                  التكلفة الإجمالية المتوقعة: {(budget.amount * budget.duration.days).toLocaleString()} دج
                </p>
              )}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
};