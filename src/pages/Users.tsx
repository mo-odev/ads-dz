import React, { useState } from "react";

type User = {
  id: number;
  name: string;
  email: string;
  phone: string;
  role: string;
  signupDate: string;
  campaigns: number;
  totalBalance: number;
  remainingBalance: number;
};

const Users: React.FC = () => {
  const [users] = useState<User[]>([
    {
      id: 1,
      name: "أحمد محمد",
      email: "ahmed@example.com",
      phone: "+213555123456",
      role: "معلن",
      signupDate: "2025-01-15",
      campaigns: 5,
      totalBalance: 50000,
      remainingBalance: 25000
    },
    {
      id: 2,
      name: "فاطمة علي",
      email: "fatima@example.com",
      phone: "+213666789012",
      role: "مدير",
      signupDate: "2024-12-20",
      campaigns: 12,
      totalBalance: 120000,
      remainingBalance: 45000
    },
    {
      id: 3,
      name: "محمد حسن",
      email: "mohamed@example.com",
      phone: "+213777345678",
      role: "معلن",
      signupDate: "2025-02-01",
      campaigns: 3,
      totalBalance: 30000,
      remainingBalance: 18000
    }
  ]);

  const getRoleColor = (role: string) => {
    switch (role) {
      case 'مدير':
        return 'bg-red-100 text-red-800';
      case 'معلن':
        return 'bg-blue-100 text-blue-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getRoleIcon = (role: string) => {
    switch (role) {
      case 'مدير':
        return '👑';
      case 'معلن':
        return '📢';
      default:
        return '👤';
    }
  };

  return (
    <div className="container mx-auto px-4" dir="rtl">
      <h2 className="text-3xl font-semibold text-purple-800 mb-6 text-right">المستخدمون</h2>
      
      {/* Desktop Table View */}
      <div className="bg-white rounded-xl shadow-lg p-6 hidden lg:block">
        <div className="overflow-x-auto">
          <table className="min-w-full" dir="rtl">
            <thead>
              <tr className="bg-purple-200 text-purple-700 uppercase text-sm font-medium">
                <th className="py-4 px-6 text-right">الاسم</th>
                <th className="py-4 px-6 text-right">البريد الإلكتروني</th>
                <th className="py-4 px-6 text-right">رقم الهاتف</th>
                <th className="py-4 px-6 text-right">الدور</th>
                <th className="py-4 px-6 text-right">تاريخ التسجيل</th>
                <th className="py-4 px-6 text-right">عدد الحملات</th>
                <th className="py-4 px-6 text-right">الرصيد الإجمالي</th>
                <th className="py-4 px-6 text-right">الرصيد المتبقي</th>
              </tr>
            </thead>
            <tbody className="text-gray-600 text-sm">
              {users.map((user) => (
                <tr key={user.id} className="border-b border-gray-100 hover:bg-purple-50 transition-colors">
                  <td className="py-4 px-6 text-right font-medium text-gray-800">{user.name}</td>
                  <td className="py-4 px-6 text-right">{user.email}</td>
                  <td className="py-4 px-6 text-right">{user.phone}</td>
                  <td className="py-4 px-6 text-right">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${getRoleColor(user.role)}`}>
                      {user.role}
                    </span>
                  </td>
                  <td className="py-4 px-6 text-right">{user.signupDate}</td>
                  <td className="py-4 px-6 text-right">
                    <span className="bg-purple-100 text-purple-800 px-2 py-1 rounded-full text-xs font-bold">
                      {user.campaigns}
                    </span>
                  </td>
                  <td className="py-4 px-6 text-right font-semibold text-green-600">
                    {user.totalBalance.toLocaleString()} دج
                  </td>
                  <td className="py-4 px-6 text-right font-semibold text-blue-600">
                    {user.remainingBalance.toLocaleString()} دج
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Mobile/Tablet Cards View */}
      <div className="lg:hidden space-y-6">
        {users.map((user) => (
          <div key={user.id} className="bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden">
            {/* Header Card */}
            <div className="bg-gradient-to-r from-purple-500 to-purple-600 p-6 text-white">
              <div className="flex justify-between items-start mb-3">
                <div>
                  <h3 className="text-xl font-bold mb-1">{user.name}</h3>
                  <p className="text-purple-100 text-sm">{user.email}</p>
                </div>
                <div className="text-center">
                  <div className="text-2xl mb-1">{getRoleIcon(user.role)}</div>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium bg-white ${
                    user.role === 'مدير' ? 'text-red-600' : 'text-blue-600'
                  }`}>
                    {user.role}
                  </span>
                </div>
              </div>
              
              <div className="flex justify-between items-center">
                <div>
                  <p className="text-purple-100 text-sm">رقم الهاتف</p>
                  <p className="font-semibold">{user.phone}</p>
                </div>
                <div className="text-right">
                  <p className="text-purple-100 text-sm">تاريخ التسجيل</p>
                  <p className="font-semibold">{user.signupDate}</p>
                </div>
              </div>
            </div>

            {/* Details Card */}
            <div className="p-6">
              {/* Campaign Count */}
              <div className="bg-purple-50 rounded-lg p-4 mb-4 text-center">
                <div className="text-3xl text-purple-600 mb-2">📊</div>
                <h4 className="text-lg font-bold text-purple-800 mb-1">عدد الحملات</h4>
                <p className="text-2xl font-bold text-purple-600">{user.campaigns}</p>
              </div>

              {/* Balance Information */}
              <div className="grid grid-cols-2 gap-4">
                {/* Total Balance */}
                <div className="bg-green-50 rounded-lg p-4 text-center">
                  <div className="text-2xl text-green-600 mb-2">💰</div>
                  <h5 className="text-sm font-medium text-green-700 mb-1">الرصيد الإجمالي</h5>
                  <p className="text-lg font-bold text-green-600">
                    {user.totalBalance.toLocaleString()} دج
                  </p>
                </div>

                {/* Remaining Balance */}
                <div className="bg-blue-50 rounded-lg p-4 text-center">
                  <div className="text-2xl text-blue-600 mb-2">🏦</div>
                  <h5 className="text-sm font-medium text-blue-700 mb-1">الرصيد المتبقي</h5>
                  <p className="text-lg font-bold text-blue-600">
                    {user.remainingBalance.toLocaleString()} دج
                  </p>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="mt-4">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm text-gray-600">استهلاك الرصيد</span>
                  <span className="text-sm font-medium text-gray-800">
                    {((user.totalBalance - user.remainingBalance) / user.totalBalance * 100).toFixed(1)}%
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-gradient-to-r from-purple-500 to-purple-600 h-2 rounded-full transition-all duration-300"
                    style={{ 
                      width: `${(user.totalBalance - user.remainingBalance) / user.totalBalance * 100}%` 
                    }}
                  ></div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Empty State */}
      {users.length === 0 && (
        <div className="lg:hidden bg-white rounded-xl shadow-lg p-8 text-center">
          <div className="text-gray-400 text-6xl mb-4">👥</div>
          <h3 className="text-xl font-semibold text-gray-600 mb-2">لا يوجد مستخدمون</h3>
          <p className="text-gray-500">لم يتم العثور على أي مستخدمين مسجلين</p>
        </div>
      )}
    </div>
  );
};

export default Users;