// pages/AdminDashboard.js - Admin Dashboard Layout
import { Routes, Route, Outlet } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import Main from './Main';
import EndedCampaigns from './EndedCampaigns';
import AcceptedCampaigns from './AcceptedCampaigns';
import CanceledCampaigns from './CanceledCampaigns';
import Users from './Users';
import PendingCampaigns from './PendingCampaigns';

function AdminDashboard() {
  return (
    <div className="flex min-h-screen bg-gray-100">
      <Sidebar />
      <div className="flex-1 p-6 ml-0 md:ml-64">
        <Routes>
          <Route index element={<Main />} />
          <Route path="ended" element={<EndedCampaigns />} />
          <Route path="accepted" element={<AcceptedCampaigns />} />
          <Route path="canceled" element={<CanceledCampaigns />} />
          <Route path="pending" element={<PendingCampaigns />} />
          <Route path="users" element={<Users />} />
        </Routes>
      </div>
    </div>
  );
}

export default AdminDashboard;