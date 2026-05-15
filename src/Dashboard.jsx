import React, { useState } from 'react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

// Dữ liệu giả lập (Mock Data) chuyên nghiệp hơn cho Biểu đồ Doanh thu (Line Chart)
const revenueData = [
  { name: 'Th1', DoanhThu: 300, HieuSuat: 100 },
  { name: 'Th2', DoanhThu: 320, HieuSuat: 110 },
  { name: 'Th3', DoanhThu: 340, HieuSuat: 120 },
  { name: 'Th4', DoanhThu: 380, HieuSuat: 130 },
  { name: 'Th5', DoanhThu: 420, HieuSuat: 140 },
  { name: 'Th6', DoanhThu: 450, HieuSuat: 150 },
  { name: 'Th7', DoanhThu: 480, HieuSuat: 160 },
];

// Dữ liệu giả lập (Mock Data) chuyên nghiệp hơn cho Biểu đồ Nhân sự (Bar Chart)
const hrData = [
  { name: 'IT', NhanSu: 50 },
  { name: 'Sale', NhanSu: 70 },
  { name: 'HR', NhanSu: 30 },
  { name: 'Mkt', NhanSu: 60 },
  { name: 'KT', NhanSu: 40 },
];

const MOCK_USER = {
  name: "Nguyễn Văn A",
  role: "Admin",
};

const MOCK_ALERTS = [
  { id: 1, type: "critical", message: "Kỷ niệm 3 năm làm việc của nhân viên EMP001", date: "2026-05-13" },
  { id: 2, type: "warning", message: "Nhân viên EMP045 đã nghỉ quá số ngày phép quy định", date: "2026-05-12" },
  { id: 3, type: "critical", message: "Chênh lệch lương bất thường (25%) ở phòng IT", date: "2026-05-10" }
];

const MENU_ITEMS = [
  { title: "Tổng quan", path: "/dashboard", roles: ["Admin", "HR Manager", "Payroll Manager", "Employee"], icon: "📊" },
  { title: "Quản lý Nhân sự", path: "/hr/employees", roles: ["Admin", "HR Manager"], icon: "👥" },
  { title: "Quản lý Phòng ban", path: "/hr/departments", roles: ["Admin", "HR Manager"], icon: "🏢" },
  { title: "Bảng lương", path: "/payroll/salaries", roles: ["Admin", "Payroll Manager"], icon: "💰" },
  { title: "Chấm công", path: "/payroll/attendance", roles: ["Admin", "Payroll Manager"], icon: "📅" },
  { title: "Lịch sử lương của tôi", path: "/my-salary", roles: ["Employee"], icon: "📈" },
  { title: "Báo cáo", path: "/reports", roles: ["Admin", "HR Manager", "Payroll Manager"], icon: "🗒️" },
];

export default function DashboardV2() {
  const [user] = useState(MOCK_USER);

  const authorizedMenus = MENU_ITEMS.filter(item => item.roles.includes(user.role));

  return (
    <div className="flex h-screen bg-gray-50 font-sans text-slate-700">
      
      {/* SIDEBAR - Cải tiến: Màu chuyên nghiệp hơn */}
      <aside className="w-64 bg-slate-900 text-white flex flex-col">
        <div className="p-4 bg-slate-950 text-center font-bold text-xl border-b border-slate-700">
          Company X
        </div>
        <nav className="flex-1 p-4 space-y-2">
          {authorizedMenus.map((menu, index) => (
            <a key={index} href={menu.path} className={`flex items-center gap-3 px-4 py-2 rounded-md transition duration-150 ${index === 0 ? 'bg-blue-600 text-white font-semibold' : 'hover:bg-slate-700 text-slate-200'}`}>
              <span className="text-xl">{menu.icon}</span>
              {menu.title}
            </a>
          ))}
        </nav>
        <div className="p-4 border-t border-slate-700 text-sm">
          <p>Phiên bản: 2.0</p>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* TOP HEADER - Cải tiến: Thêm Search, Notification, Profile */}
        <header className="bg-white shadow-sm px-6 py-3 flex justify-between items-center border-b border-slate-200">
          <h1 className="text-2xl font-semibold text-slate-800">Tổng quan hệ thống</h1>
          
          <div className="flex items-center gap-4">
              <input type="text" placeholder="Tìm kiếm nhanh..." className="px-4 py-2 rounded-md border border-slate-300 focus:outline-none focus:ring-1 focus:ring-blue-400"/>
              <div className="flex items-center gap-2">
                <span className="text-2xl">🔔</span>
                <span className="text-2xl">A👤</span>
                <div>
                  <p className="font-semibold text-slate-900">{user.name}</p>
                  <p className="text-sm text-slate-500">Role: {user.role}</p>
                </div>
              </div>
            <button className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-md transition duration-150">
              Đăng xuất
            </button>
          </div>
        </header>

        {/* DASHBOARD WIDGETS */}
        <div className="p-6 flex-1 overflow-y-auto space-y-8">
          
          {/* Section 1: Thống kê nhanh (Cải tiến Metric Cards) */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 flex gap-4 items-center">
              <span className="text-3xl bg-blue-50 p-3 rounded-full text-blue-600">👥</span>
              <div>
                <h3 className="text-slate-500 text-sm font-medium uppercase">Tổng nhân sự</h3>
                <p className="text-3xl font-bold text-slate-900 mt-1">1,245</p>
                <p className="text-xs text-green-600 font-medium">↑ 5% last mth</p>
              </div>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 flex gap-4 items-center">
              <span className="text-3xl bg-green-50 p-3 rounded-full text-green-600">💰</span>
              <div>
                <h3 className="text-slate-500 text-sm font-medium uppercase">Quỹ lương tháng</h3>
                <p className="text-3xl font-bold text-slate-900 mt-1">$450,000</p>
                <p className="text-xs text-green-600 font-medium">↑ 2% last mth</p>
              </div>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 flex gap-4 items-center">
              <span className="text-3xl bg-yellow-50 p-3 rounded-full text-yellow-600">📅</span>
              <div>
                <h3 className="text-slate-500 text-sm font-medium uppercase">Tỉ lệ vắng mặt</h3>
                <p className="text-3xl font-bold text-slate-900 mt-1">2.4%</p>
                <p className="text-xs text-green-600 font-medium">↓ -0.5% last mth</p>
              </div>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 flex gap-4 items-center">
              <span className="text-3xl bg-red-50 p-3 rounded-full text-red-600">🔔</span>
              <div>
                <h3 className="text-slate-500 text-sm font-medium uppercase">Cảnh báo</h3>
                <p className="text-3xl font-bold text-slate-900 mt-1">3</p>
                <p className="text-xs text-red-600 font-medium">↓ -2 alerts</p>
              </div>
            </div>
          </div>

          {/* Section 2: Biểu đồ (Cải tiến - Tích hợp Recharts) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Biểu đồ Doanh thu (Mô phỏng) */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
                <h2 className="text-xl font-semibold text-slate-900 mb-6">Biểu đồ Doanh thu (Mô phỏng)</h2>
                <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={revenueData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0"/>
                        <XAxis dataKey="name" stroke="#64748b"/>
                        <YAxis stroke="#64748b"/>
                        <Tooltip />
                        <Legend />
                        <Line type="monotone" dataKey="DoanhThu" stroke="#2563eb" strokeWidth={2} />
                        <Line type="monotone" dataKey="HieuSuat" stroke="#34d399" strokeWidth={2} />
                    </LineChart>
                </ResponsiveContainer>
            </div>

             {/* Biểu đồ Phân bố Nhân sự (Mô phỏng) */}
             <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
                <h2 className="text-xl font-semibold text-slate-900 mb-6">Phân bố Nhân sự (Mô phỏng)</h2>
                <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={hrData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0"/>
                        <XAxis dataKey="name" stroke="#64748b"/>
                        <YAxis stroke="#64748b"/>
                        <Tooltip />
                        <Legend />
                        <Bar dataKey="NhanSu" fill="#3b82f6" radius={[5, 5, 0, 0]}/>
                    </BarChart>
                </ResponsiveContainer>
            </div>

          </div>

          {/* Section 3: Trung tâm cảnh báo (Smart Alerts Panel) */}
          <div className="bg-white rounded-xl shadow-sm border border-slate-100">
            <div className="p-5 border-b border-slate-200">
              <h2 className="text-xl font-semibold text-slate-900">Cảnh báo gần đây</h2>
            </div>
            <div className="p-5">
                <ul className="space-y-4">
                  {MOCK_ALERTS.map(alert => (
                    <li key={alert.id} className={`p-4 rounded-lg flex justify-between items-center border
                      ${alert.type === 'critical' ? 'bg-red-50 border-red-200 text-red-900' : 
                        alert.type === 'warning' ? 'bg-yellow-50 border-yellow-200 text-yellow-900' : 
                        'bg-blue-50 border-blue-200 text-blue-900'}`}>
                      <div>
                        <span className={`font-semibold uppercase text-xs mr-2 px-3 py-1 rounded-full shadow-inner
                            ${alert.type === 'critical' ? 'bg-red-100 text-red-800' : 
                                alert.type === 'warning' ? 'bg-yellow-100 text-yellow-800' : 
                                'bg-blue-100 text-blue-800'}`}>
                          {alert.type}
                        </span>
                        {alert.message}
                      </div>
                      <span className="text-sm font-medium text-slate-500">{alert.date}</span>
                    </li>
                  ))}
                </ul>
            </div>
          </div>

        </div>
      </main>
    </div>
  );
}