import React from "react";

type Campaign = {
  id: number;
  name: string;
  budget: number;
  spend: number;
  status: string;
  creationDate: string;
  trackingUrl: string;
};

const endedCampaigns: Campaign[] = [
  {
    id: 1,
    name: "حملة الصيف",
    budget: 8000,
    spend: 7500,
    status: "منتهية",
    creationDate: "2025-02-01",
    trackingUrl: "https://track.me/summer",
  },
  {
    id: 2,
    name: "حملة الشتاء",
    budget: 6000,
    spend: 6000,
    status: "منتهية",
    creationDate: "2025-01-10",
    trackingUrl: "https://track.me/winter",
  },
];

const CampaignTables: React.FC = () => {
  return (
    <div className="container mx-auto px-4" dir="rtl">
      <h2 className="text-3xl font-semibold text-purple-800 mb-6 text-right">الحملات المنتهية</h2>

      {/* Desktop Table View */}
      <div className="bg-white rounded-xl shadow-lg p-6 hidden md:block">
        <div className="overflow-x-auto">
          <table className="min-w-full">
            <thead>
              <tr className="bg-purple-200 text-purple-700 uppercase text-sm font-medium">
                <th className="py-4 px-6 text-right">#</th>
                <th className="py-4 px-6 text-right">اسم الحملة</th>
                <th className="py-4 px-6 text-right">الميزانية ($)</th>
                <th className="py-4 px-6 text-right">المصروف ($)</th>
                <th className="py-4 px-6 text-right">الحالة</th>
                <th className="py-4 px-6 text-right">تاريخ الإنشاء</th>
                <th className="py-4 px-6 text-right">رابط التتبع</th>
                <th className="py-4 px-6 text-right">الميزانية المتبقية ($)</th>
              </tr>
            </thead>
            <tbody className="text-gray-600 text-sm">
              {endedCampaigns.map((campaign) => (
                <tr
                  key={campaign.id}
                  className="border-b border-gray-100 hover:bg-purple-50 transition-colors"
                >
                  <td className="py-4 px-6 text-right">{campaign.id}</td>
                  <td className="py-4 px-6 text-right">{campaign.name}</td>
                  <td className="py-4 px-6 text-right">{campaign.budget}</td>
                  <td className="py-4 px-6 text-right">{campaign.spend}</td>
                  <td className="py-4 px-6 text-right">
                    <span
                      className="px-3 py-1 rounded-full text-xs font-medium bg-red-100 text-red-800"
                    >
                      {campaign.status}
                    </span>
                  </td>
                  <td className="py-4 px-6 text-right">{campaign.creationDate}</td>
                  <td className="py-4 px-6 text-right">
                    <a
                      href={campaign.trackingUrl}
                      className="text-blue-600 underline hover:text-blue-800 transition-colors"
                    >
                      تتبع
                    </a>
                  </td>
                  <td className="py-4 px-6 text-right">{campaign.budget - campaign.spend}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Mobile Cards View */}
      <div className="md:hidden space-y-4">
        {endedCampaigns.map((campaign) => (
          <div
            key={campaign.id}
            className="bg-white rounded-xl shadow-lg p-6 border border-gray-100"
          >
            {/* Header */}
            <div className="flex justify-between items-start mb-4">
              <h3 className="text-lg font-bold text-gray-800">{campaign.name}</h3>
              <span
                className="px-3 py-1 rounded-full text-xs font-medium bg-red-100 text-red-800"
              >
                {campaign.status}
              </span>
            </div>

            {/* Campaign Details */}
            <div className="space-y-3 mb-4">
              <div className="flex justify-between items-center py-2 border-b border-gray-100">
                <span className="text-gray-600 font-medium">الميزانية</span>
                <span className="text-gray-800 font-semibold">${campaign.budget}</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-gray-100">
                <span className="text-gray-600 font-medium">المصروف</span>
                <span className="text-gray-800 font-semibold">${campaign.spend}</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-gray-100">
                <span className="text-gray-600 font-medium">المتبقي</span>
                <span className="text-green-600 font-semibold">
                  ${campaign.budget - campaign.spend}
                </span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-gray-100">
                <span className="text-gray-600 font-medium">تاريخ الإنشاء</span>
                <span className="text-gray-800">{campaign.creationDate}</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-gray-100">
                <span className="text-gray-600 font-medium">رابط التتبع</span>
                <a
                  href={campaign.trackingUrl}
                  className="text-blue-600 underline hover:text-blue-800"
                >
                  تتبع
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Empty State for Mobile */}
      {endedCampaigns.length === 0 && (
        <div className="md:hidden bg-white rounded-xl shadow-lg p-8 text-center">
          <div className="text-gray-400 text-5xl mb-4">📊</div>
          <h3 className="text-lg font-semibold text-gray-600 mb-2">لا توجد حملات</h3>
          <p className="text-gray-500 text-sm">لم يتم العثور على أي حملات منتهية</p>
        </div>
      )}
    </div>
  );
};

export default CampaignTables;