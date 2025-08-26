import { useState } from 'react';

function CanceledCampaigns() {
  const [campaigns, setCampaigns] = useState([
    {
      id: 1,
      name: 'حملة ملغية 1',
      budget: 200,
      spend: 100,
      status: 'ملغاة',
      creationDate: '2025-07-01',
    },
    {
      id: 2,
      name: 'حملة ملغية 2',
      budget: 250,
      spend: 150,
      status: 'ملغاة',
      creationDate: '2025-07-10',
    },
  ]);

  const toggleCampaignStatus = (id: number) => {
    setCampaigns((prevCampaigns) =>
      prevCampaigns.map((campaign) =>
        campaign.id === id
          ? { ...campaign, status: campaign.status === 'نشطة' ? 'ملغاة' : 'نشطة' }
          : campaign
      )
    );
  };

  return (
    <div className="container mx-auto px-4" dir="rtl">
      <h2 className="text-3xl font-semibold text-purple-800 mb-6 text-right">الحملات الملغية</h2>
      
      {/* Desktop Table View */}
      <div className="bg-white rounded-xl shadow-lg p-6 hidden md:block">
        <div className="overflow-x-auto">
          <table className="min-w-full">
            <thead>
              <tr className="bg-purple-200 text-purple-700 uppercase text-sm font-medium">
                <th className="py-4 px-6 text-right">اسم الحملة</th>
                <th className="py-4 px-6 text-right">الميزانية ($)</th>
                <th className="py-4 px-6 text-right">الحالة</th>
                <th className="py-4 px-6 text-right">تاريخ الإنشاء</th>
                <th className="py-4 px-6 text-right">الميزانية المتبقية ($)</th>
                <th className="py-4 px-6 text-right">إلغاء/تنشيط</th>
              </tr>
            </thead>
            <tbody className="text-gray-600 text-sm">
              {campaigns.map((campaign) => (
                <tr key={campaign.id} className="border-b border-gray-100 hover:bg-purple-50 transition-colors">
                  <td className="py-4 px-6 text-right">{campaign.name}</td>
                  <td className="py-4 px-6 text-right">{campaign.budget}</td>
                  <td className="py-4 px-6 text-right">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      campaign.status === 'نشطة' 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-yellow-100 text-yellow-800'
                    }`}>
                      {campaign.status}
                    </span>
                  </td>
                  <td className="py-4 px-6 text-right">{campaign.creationDate}</td>
                  <td className="py-4 px-6 text-right">{campaign.budget - campaign.spend}</td>
                  <td className="py-4 px-6 text-right">
                    <button
                      onClick={() => toggleCampaignStatus(campaign.id)}
                      className={`py-2 px-4 rounded-lg text-white transition-colors text-xs font-medium ${
                        campaign.status === 'نشطة'
                          ? 'bg-red-500 hover:bg-red-600'
                          : 'bg-purple-600 hover:bg-purple-700'
                      }`}
                    >
                      {campaign.status === 'نشطة' ? 'إلغاء' : 'تنشيط'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Mobile Cards View */}
      <div className="md:hidden space-y-4">
        {campaigns.map((campaign) => (
          <div key={campaign.id} className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
            {/* Header */}
            <div className="flex justify-between items-start mb-4">
              <h3 className="text-lg font-bold text-gray-800">{campaign.name}</h3>
              <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                campaign.status === 'نشطة' 
                  ? 'bg-green-100 text-green-800' 
                  : 'bg-yellow-100 text-yellow-800'
              }`}>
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
                <span className="text-green-600 font-semibold">${campaign.budget - campaign.spend}</span>
              </div>
              
              <div className="flex justify-between items-center py-2 border-b border-gray-100">
                <span className="text-gray-600 font-medium">تاريخ الإنشاء</span>
                <span className="text-gray-800">{campaign.creationDate}</span>
              </div>
            </div>

            {/* Action Button */}
            <div className="flex justify-center">
              <button
                onClick={() => toggleCampaignStatus(campaign.id)}
                className={`w-full py-3 px-6 rounded-lg text-white font-medium transition-all transform hover:scale-105 ${
                  campaign.status === 'نشطة'
                    ? 'bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 shadow-red-200'
                    : 'bg-gradient-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700 shadow-purple-200'
                } shadow-lg`}
              >
                {campaign.status === 'نشطة' ? '🚫 إلغاء الحملة' : '✅ تنشيط الحملة'}
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Empty State for Mobile */}
      {campaigns.length === 0 && (
        <div className="md:hidden bg-white rounded-xl shadow-lg p-8 text-center">
          <div className="text-gray-400 text-5xl mb-4">📊</div>
          <h3 className="text-lg font-semibold text-gray-600 mb-2">لا توجد حملات</h3>
          <p className="text-gray-500 text-sm">لم يتم العثور على أي حملات ملغية</p>
        </div>
      )}
    </div>
  );
}

export default CanceledCampaigns;