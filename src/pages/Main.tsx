
import React from 'react';
import { NavLink } from 'react-router-dom';
import { Clock, Flag, CheckCircle, XCircle, Users } from 'lucide-react';

const Main: React.FC = () => {
  const dashboardItems = [
    {
      title: 'الحملات المعلقة',
      count: 5, 
      route: '/pending',
      icon: <Clock className="w-8 h-8" />,
    },
    {
      title: 'الحملات المنتهية',
      count: 2,
      route: '/ended',
      icon: <Flag className="w-8 h-8" />,
    },
    {
      title: 'الحملات المقبولة',
      count: 3,
      route: '/accepted',
      icon: <CheckCircle className="w-8 h-8" />,
    },
    {
      title: 'الحملات الملغية',
      count: 4,
      route: '/canceled',
      icon: <XCircle className="w-8 h-8" />,
    },
    {
      title: 'المستخدمون',
      count: 10,
      route: '/users',
      icon: <Users className="w-8 h-8" />,
    },
  ];

  return (
    <div className="container mx-auto px-4 py-8" dir="rtl">
      <h1 className="text-4xl font-bold text-purple-800 mb-8 text-right">
        لوحة التحكم
      </h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {dashboardItems.map((item) => (
          <NavLink
            key={item.route}
            to={item.route}
            className={({ isActive }) =>
              `block bg-white rounded-xl shadow-lg p-6 border border-gray-100 transition-all transform hover:scale-105 hover:shadow-xl ${
                isActive
                  ? 'bg-purple-400 text-white'
                  : 'text-gray-800 hover:bg-purple-50'
              }`
            }
          >
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center">
                <span className="text-purple-600 mr-3">{item.icon}</span>
                <h2 className="text-xl font-semibold">{item.title}</h2>
              </div>
              <span className="text-2xl font-bold text-purple-800">
                {item.count}
              </span>
            </div>
            <p className="text-sm text-gray-600">
              {item.title === 'الحملات المعلقة' && 'الحملات التي تنتظر الموافقة'}
              {item.title === 'الحملات المنتهية' && 'الحملات التي تم إنهاؤها'}
              {item.title === 'الحملات المقبولة' && 'الحملات النشطة والمقبولة'}
              {item.title === 'الحملات الملغية' && 'الحملات التي تم إلغاؤها'}
              {item.title === 'المستخدمون' && 'إدارة حسابات المستخدمين'}
            </p>
          </NavLink>
        ))}
      </div>
    </div>
  );
};

export default Main;
