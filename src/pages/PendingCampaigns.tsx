import React, { useState } from "react";

type Campaign = {
  id: number;
  name: string;
  budget: number;
  spend: number;
  status: string;
  creationDate: string;
  trackingUrl: string;
};

const PendingCampaigns: React.FC = () => {
  const [selectedUrl, setSelectedUrl] = useState<string>("");
  const [showUrlInput, setShowUrlInput] = useState<boolean>(false);

  // هنا نحط الداتا مباشرة
  const campaigns: Campaign[] = [
    {
      id: 1,
      name: "Campaign 1",
      budget: 1000,
      spend: 200,
      status: "pending",
      creationDate: "2025-08-01",
      trackingUrl: "https://example.com/campaign/1",
    },
    {
      id: 2,
      name: "Campaign 2",
      budget: 1500,
      spend: 500,
      status: "approved",
      creationDate: "2025-08-10",
      trackingUrl: "https://example.com/campaign/2",
    },
    {
      id: 3,
      name: "Campaign 3",
      budget: 2000,
      spend: 300,
      status: "pending",
      creationDate: "2025-08-20",
      trackingUrl: "https://example.com/campaign/3",
    },
  ];

  // جوة نفس الـ component
  const approveCampaign = (id: number) => {
    console.log("تم قبول الحملة:", id);
  };

  const rejectCampaign = (id: number) => {
    console.log("تم رفض الحملة:", id);
  };

  // وظيفة لعرض نافذة إدخال رابط التتبع
  const showTrackingUrl = (url: string) => {
    setSelectedUrl(url); // يمكن أن يكون الرابط الحالي أو فارغ
    setShowUrlInput(true);
  };

  // وظيفة لحفظ الرابط
  const saveTrackingUrl = () => {
    console.log("تم حفظ الرابط:", selectedUrl);
    alert("تم حفظ الرابط بنجاح!");
    setShowUrlInput(false);
    setSelectedUrl("");
  };

  // وظيفة لإغلاق النافذة
  const closeUrlInput = () => {
    setShowUrlInput(false);
    setSelectedUrl("");
  };

  // نخلي بس المعلقة
  const pendingCampaigns = campaigns.filter(c => c.status === "pending");

  return (
    <div className="container mx-auto px-4" dir="rtl">
      <h2 className="text-3xl font-semibold text-purple-800 mb-6 text-right">الحملات المعلقة</h2>
      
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
                <th className="py-4 px-6 text-right">الإجراءات</th>
              </tr>
            </thead>
            <tbody className="text-gray-600 text-sm">
              {pendingCampaigns.map((c) => (
                <tr key={c.id} className="border-b border-gray-100 hover:bg-purple-50 transition-colors">
                  <td className="py-4 px-6 text-right">{c.id}</td>
                  <td className="py-4 px-6 text-right font-medium">{c.name}</td>
                  <td className="py-4 px-6 text-right">{c.budget}</td>
                  <td className="py-4 px-6 text-right">{c.spend}</td>
                  <td className="py-4 px-6 text-right">
                    <span className="bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-xs font-medium">
                      {c.status}
                    </span>
                  </td>
                  <td className="py-4 px-6 text-right">{c.creationDate}</td>
                  <td className="py-4 px-6 text-right">
                    <button
                      onClick={() => showTrackingUrl(c.trackingUrl)}
                      className="text-blue-600 underline hover:text-blue-800 cursor-pointer transition-colors text-xs"
                    >
                      تحرير الرابط
                    </button>
                  </td>
                  <td className="py-4 px-6 text-right space-x-2">
                    <button
                      onClick={() => approveCampaign(c.id)}
                      className="bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded text-xs font-medium transition-colors"
                    >
                      قبول
                    </button>
                    <button
                      onClick={() => rejectCampaign(c.id)}
                      className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded text-xs font-medium transition-colors"
                    >
                      رفض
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
        {pendingCampaigns.map((c) => (
          <div key={c.id} className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
            {/* Header */}
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="text-lg font-bold text-gray-800">{c.name}</h3>
                <p className="text-gray-500 text-sm">#{c.id}</p>
              </div>
              <span className="bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-xs font-medium">
                {c.status}
              </span>
            </div>

            {/* Campaign Details */}
            <div className="space-y-3 mb-4">
              <div className="flex justify-between items-center py-2 border-b border-gray-100">
                <span className="text-gray-600 font-medium">الميزانية</span>
                <span className="text-gray-800 font-semibold">${c.budget}</span>
              </div>
              
              <div className="flex justify-between items-center py-2 border-b border-gray-100">
                <span className="text-gray-600 font-medium">المصروف</span>
                <span className="text-gray-800 font-semibold">${c.spend}</span>
              </div>
              
              <div className="flex justify-between items-center py-2 border-b border-gray-100">
                <span className="text-gray-600 font-medium">المتبقي</span>
                <span className="text-green-600 font-semibold">${c.budget - c.spend}</span>
              </div>
              
              <div className="flex justify-between items-center py-2 border-b border-gray-100">
                <span className="text-gray-600 font-medium">تاريخ الإنشاء</span>
                <span className="text-gray-800">{c.creationDate}</span>
              </div>
            </div>

            {/* Tracking URL Button */}
            <div className="mb-4">
              <button
                onClick={() => showTrackingUrl(c.trackingUrl)}
                className="w-full bg-blue-50 text-blue-600 py-3 px-4 rounded-lg hover:bg-blue-100 transition-colors font-medium"
              >
                🔗 تحرير رابط التتبع
              </button>
            </div>

            {/* Action Buttons */}
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => approveCampaign(c.id)}
                className="bg-gradient-to-r from-green-500 to-green-600 text-white py-3 px-6 rounded-lg font-medium transition-all transform hover:scale-105 shadow-lg hover:from-green-600 hover:to-green-700"
              >
                ✅ قبول
              </button>
              <button
                onClick={() => rejectCampaign(c.id)}
                className="bg-gradient-to-r from-red-500 to-red-600 text-white py-3 px-6 rounded-lg font-medium transition-all transform hover:scale-105 shadow-lg hover:from-red-600 hover:to-red-700"
              >
                ❌ رفض
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Empty State for Mobile */}
      {pendingCampaigns.length === 0 && (
        <div className="md:hidden bg-white rounded-xl shadow-lg p-8 text-center">
          <div className="text-gray-400 text-5xl mb-4">⏳</div>
          <h3 className="text-lg font-semibold text-gray-600 mb-2">لا توجد حملات معلقة</h3>
          <p className="text-gray-500 text-sm">جميع الحملات تمت مراجعتها</p>
        </div>
      )}

      {/* نافذة عرض رابط التتبع */}
      {showUrlInput && (
        <div className="fixed inset-0 bg-gradient-to-br from-purple-900/60 via-blue-900/50 to-indigo-900/60 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg shadow-lg max-w-md w-full mx-4">
            <h3 className="text-lg font-bold mb-4 text-center text-gray-800">تحرير رابط التتبع</h3>
            
            <div className="mb-4">
              <input
                type="text"
                value={selectedUrl}
                onChange={(e) => setSelectedUrl(e.target.value)}
                placeholder="أدخل رابط التتبع هنا..."
                className="w-full p-3 border border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none text-sm"
                dir="ltr"
              />
            </div>
            
            <div className="flex gap-2 justify-center">
              <button
                onClick={saveTrackingUrl}
                className="bg-purple-500 text-white px-4 py-2 rounded-lg hover:bg-purple-600 transition-colors"
              >
                حفظ
              </button>
              
              <button
                onClick={closeUrlInput}
                className="bg-gray-500 text-white px-4 py-2 rounded-lg hover:bg-gray-600 transition-colors"
              >
                إغلاق
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PendingCampaigns;