import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Search, Edit, Trash2, ExternalLink, Plus, Eye } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "@/hooks/use-toast";

interface DatabaseCampaign {
  id: string;
  name: string;
  budget: number;
  budget_type: string;
  status: 'draft' | 'pending' | 'approved' | 'rejected';
  is_active: boolean;
  results_link: string | null;
  created_at: string;
  objective: string;
  audience: any;
  ads: any;
  advertiser_info: any;
}

const Dashboard: React.FC = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [campaigns, setCampaigns] = useState<DatabaseCampaign[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCampaigns();
  }, []);

  const fetchCampaigns = async () => {
    try {
      const { data, error } = await supabase
        .from('campaigns')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setCampaigns((data || []) as DatabaseCampaign[]);
    } catch (error) {
      console.error('Error fetching campaigns:', error);
      toast({
        title: "خطأ",
        description: "فشل في تحميل الحملات",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const filteredCampaigns = campaigns.filter(campaign => {
    const matchesSearch = campaign.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === "all" || campaign.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const getStatusBadge = (status: string) => {
    const statusMap = {
      pending: { label: "في انتظار المراجعة", variant: "outline" as const },
      approved: { label: "مقبولة", variant: "default" as const },
      rejected: { label: "مرفوضة", variant: "destructive" as const },
      draft: { label: "مسودة", variant: "secondary" as const }
    };
    const statusInfo = statusMap[status as keyof typeof statusMap] || { label: status, variant: "outline" as const };
    return <Badge variant={statusInfo.variant}>{statusInfo.label}</Badge>;
  };

  const handleToggleActive = async (id: string) => {
    try {
      const campaign = campaigns.find(c => c.id === id);
      if (!campaign) return;

      const { error } = await supabase
        .from('campaigns')
        .update({ is_active: !campaign.is_active })
        .eq('id', id);

      if (error) throw error;

      setCampaigns(prev => prev.map(c => 
        c.id === id ? { ...c, is_active: !c.is_active } : c
      ));

      toast({
        title: "تم التحديث",
        description: `تم ${!campaign.is_active ? 'تنشيط' : 'إلغاء تنشيط'} الحملة بنجاح`,
      });
    } catch (error) {
      console.error('Error toggling campaign status:', error);
      toast({
        title: "خطأ",
        description: "فشل في تحديث حالة الحملة",
        variant: "destructive",
      });
    }
  };

  const handleDeleteCampaign = async (id: string) => {
    try {
      const { error } = await supabase
        .from('campaigns')
        .delete()
        .eq('id', id);

      if (error) throw error;

      setCampaigns(prev => prev.filter(campaign => campaign.id !== id));
      toast({
        title: "تم الحذف",
        description: "تم حذف الحملة بنجاح",
      });
    } catch (error) {
      console.error('Error deleting campaign:', error);
      toast({
        title: "خطأ",
        description: "فشل في حذف الحملة",
        variant: "destructive",
      });
    }
  };

  const handleViewResults = (resultsLink: string | null) => {
    if (resultsLink) {
      window.open(resultsLink, '_blank');
    } else {
      toast({
        title: "تنبيه",
        description: "لا يوجد رابط نتائج لهذه الحملة",
        variant: "destructive",
      });
    }
  };

  const statusCounts = {
    total: campaigns.length,
    pending: campaigns.filter(c => c.status === 'pending').length,
    approved: campaigns.filter(c => c.status === 'approved').length,
    rejected: campaigns.filter(c => c.status === 'rejected').length,
    active: campaigns.filter(c => c.is_active).length
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto p-6 space-y-6">
        {/* Header */}
        <div className="flex flex-col gap-6">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold">لوحة تحكم الحملات الإعلانية</h1>
              <p className="text-muted-foreground">إدارة وتتبع حملاتك الإعلانية</p>
            </div>
            <Button onClick={() => navigate('/create')} size="lg">
              <Plus className="h-4 w-4 ml-2" />
              إنشاء حملة جديدة
            </Button>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">إجمالي الحملات</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{statusCounts.total}</div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">في انتظار المراجعة</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-orange-600">{statusCounts.pending}</div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">مقبولة</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-green-600">{statusCounts.approved}</div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">مرفوضة</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-red-600">{statusCounts.rejected}</div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">نشطة</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-blue-600">{statusCounts.active}</div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
            <Input
              placeholder="البحث في الحملات..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pr-10"
            />
          </div>
          <div className="flex gap-2">
            {[
              { value: "all", label: "الكل" },
              { value: "pending", label: "في انتظار المراجعة" },
              { value: "approved", label: "مقبولة" },
              { value: "rejected", label: "مرفوضة" }
            ].map((filter) => (
              <Button
                key={filter.value}
                variant={statusFilter === filter.value ? "default" : "outline"}
                onClick={() => setStatusFilter(filter.value)}
                size="sm"
              >
                {filter.label}
              </Button>
            ))}
          </div>
        </div>

        {/* Campaigns Table */}
        <Card>
          <CardHeader>
            <CardTitle>الحملات الإعلانية</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>اسم الحملة</TableHead>
                  <TableHead>الميزانية</TableHead>
                  <TableHead>تاريخ الإنشاء</TableHead>
                  <TableHead>الحالة</TableHead>
                  <TableHead>عرض النتائج</TableHead>
                  <TableHead>إلغاء/تنشيط</TableHead>
                  <TableHead>الإجراءات</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {loading ? (
                  <TableRow>
                    <TableCell colSpan={7} className="text-center py-8">
                      جاري التحميل...
                    </TableCell>
                  </TableRow>
                ) : filteredCampaigns.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={7} className="text-center py-8">
                      لا توجد حملات
                    </TableCell>
                  </TableRow>
                ) : (
                  filteredCampaigns.map((campaign) => (
                    <TableRow key={campaign.id}>
                      <TableCell className="font-medium">{campaign.name}</TableCell>
                      <TableCell>
                        {campaign.budget.toLocaleString()} دج / {campaign.budget_type === 'daily' ? 'يومي' : 'إجمالي'}
                      </TableCell>
                      <TableCell className="text-muted-foreground">
                        {new Date(campaign.created_at).toLocaleDateString('ar-SA')}
                      </TableCell>
                      <TableCell>
                        {getStatusBadge(campaign.status)}
                      </TableCell>
                      <TableCell>
                        {campaign.results_link ? (
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleViewResults(campaign.results_link)}
                          >
                            <Eye className="h-4 w-4" />
                          </Button>
                        ) : (
                          <span className="text-muted-foreground">غير متوفر</span>
                        )}
                      </TableCell>
                      <TableCell>
                        <Switch
                          checked={campaign.is_active}
                          onCheckedChange={() => handleToggleActive(campaign.id)}
                          disabled={campaign.status !== 'approved'}
                        />
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => navigate(`/edit/${campaign.id}`)}
                            disabled={campaign.status === 'approved' && campaign.is_active}
                          >
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleDeleteCampaign(campaign.id)}
                            disabled={campaign.status === 'approved' && campaign.is_active}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;