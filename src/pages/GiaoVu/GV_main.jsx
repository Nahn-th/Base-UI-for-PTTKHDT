import React, { useState } from 'react';
import { LayoutGrid, Users, Calendar, UserCheck, FileText, Bell, Search, Menu, X, Clock, TrendingUp, AlertCircle, CheckCircle, BookOpen, Settings } from 'lucide-react';

export default function GV_main() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [notifications, setNotifications] = useState(5);

  const stats = [
    { icon: Users, label: 'Tổng nhóm TH', value: '48', color: 'bg-blue-500', detail: 'Học kỳ 1 2024-2025' },
    { icon: Calendar, label: 'Lịch TH đã xếp', value: '156', color: 'bg-green-500', detail: 'buổi trong kỳ' },
    { icon: UserCheck, label: 'Cán bộ phân công', value: '24', color: 'bg-purple-500', detail: 'giảng viên' },
    { icon: FileText, label: 'Báo cáo chờ duyệt', value: '3', color: 'bg-orange-500', detail: 'báo cáo cuối kỳ' }
  ];

  const quickActions = [
    { id: 1, title: 'Phân nhóm thực hành', icon: Users, color: 'from-blue-500 to-blue-600', link: '/phan-nhom-th', description: 'Chia sinh viên thành các nhóm TH' },
    { id: 2, title: 'Xếp lịch nhóm TH', icon: Calendar, color: 'from-green-500 to-green-600', link: '/xep-lich-th', description: 'Sắp xếp thời gian và phòng máy' },
    { id: 3, title: 'Công bố lịch TH', icon: Bell, color: 'from-purple-500 to-purple-600', link: '/cong-bo-lich', description: 'Thông báo lịch cho SV và GV' },
    { id: 4, title: 'Phân chia cán bộ', icon: UserCheck, color: 'from-orange-500 to-orange-600', link: '/phan-chia-cb', description: 'Phân công giảng viên hướng dẫn' },
    { id: 5, title: 'Báo cáo cuối kỳ', icon: FileText, color: 'from-red-500 to-red-600', link: '/bao-cao-cuoi-ky', description: 'Tổng hợp giờ giảng và công tác' }
  ];

  const recentActivities = [
    { id: 1, action: 'Phân nhóm mới', subject: 'Lập trình Web - 3 nhóm', time: '30 phút trước', user: 'Admin', type: 'group' },
    { id: 2, action: 'Xếp lịch', subject: 'Cơ sở dữ liệu - Tuần 5', time: '2 giờ trước', user: 'Trợ lý GV', type: 'schedule' },
    { id: 3, action: 'Phân công GV', subject: 'TS. Nguyễn Văn A - 4 nhóm', time: '5 giờ trước', user: 'Admin', type: 'assign' },
    { id: 4, action: 'Công bố lịch', subject: 'Lịch tuần 6 - HK1 2024', time: '1 ngày trước', user: 'Admin', type: 'publish' }
  ];

  const pendingTasks = [
    { id: 1, task: 'Phân nhóm môn Mạng máy tính', deadline: '25/12/2024', priority: 'high', status: 'pending' },
    { id: 2, task: 'Xếp lịch tuần 7 cho tất cả môn', deadline: '26/12/2024', priority: 'high', status: 'pending' },
    { id: 3, task: 'Kiểm tra phân công CB phòng B203', deadline: '27/12/2024', priority: 'medium', status: 'in-progress' },
    { id: 4, task: 'Chuẩn bị báo cáo tháng 12', deadline: '30/12/2024', priority: 'medium', status: 'pending' }
  ];

  const upcomingSchedules = [
    { id: 1, subject: 'Lập trình Web', groups: 3, date: '23/12/2024', sessions: 3, status: 'confirmed' },
    { id: 2, subject: 'Cơ sở dữ liệu', groups: 4, date: '24/12/2024', sessions: 4, status: 'confirmed' },
    { id: 3, subject: 'Mạng máy tính', groups: 2, date: '25/12/2024', sessions: 2, status: 'pending' }
  ];

  const getPriorityBadge = (priority) => {
    const config = {
      high: { bg: 'bg-red-100', text: 'text-red-700', label: 'Ưu tiên cao' },
      medium: { bg: 'bg-yellow-100', text: 'text-yellow-700', label: 'Trung bình' },
      low: { bg: 'bg-green-100', text: 'text-green-700', label: 'Thấp' }
    };
    const c = config[priority] || config.medium;
    return <span className={`px-2 py-1 rounded text-xs font-medium ${c.bg} ${c.text}`}>{c.label}</span>;
  };

  const getStatusBadge = (status) => {
    const config = {
      pending: { bg: 'bg-gray-100', text: 'text-gray-700', label: 'Chờ xử lý' },
      'in-progress': { bg: 'bg-blue-100', text: 'text-blue-700', label: 'Đang xử lý' },
      confirmed: { bg: 'bg-green-100', text: 'text-green-700', label: 'Đã xác nhận' }
    };
    const c = config[status] || config.pending;
    return <span className={`px-2 py-1 rounded-full text-xs font-medium ${c.bg} ${c.text}`}>{c.label}</span>;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Header */}
      <header className="bg-white shadow-md sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="lg:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
              >
                {sidebarOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                  <LayoutGrid className="text-white" size={24} />
                </div>
                <div>
                  <h1 className="text-xl font-bold text-gray-800">IT Practice Admin</h1>
                  <p className="text-xs text-gray-500">Giáo vụ Khoa CNTT</p>
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <div className="hidden md:flex items-center bg-gray-100 rounded-lg px-4 py-2 w-64">
                <Search size={18} className="text-gray-400 mr-2" />
                <input
                  type="text"
                  placeholder="Tìm kiếm..."
                  className="bg-transparent outline-none text-sm w-full"
                />
              </div>

              <button className="relative p-2 rounded-lg hover:bg-gray-100 transition-colors">
                <Bell size={22} className="text-gray-600" />
                {notifications > 0 && (
                  <span className="absolute top-1 right-1 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                    {notifications}
                  </span>
                )}
              </button>

              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-br from-green-400 to-blue-500 rounded-full flex items-center justify-center text-white font-semibold">
                  GV
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-800 mb-2">Chào mừng trở lại! 👋</h2>
          <p className="text-gray-600">Hôm nay là thứ Hai, ngày 23 tháng 12 năm 2024 • Vai trò: Trợ lý Giáo vụ</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div
                key={index}
                className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow p-6"
              >
                <div className="flex items-center justify-between mb-3">
                  <div className={`${stat.color} w-12 h-12 rounded-lg flex items-center justify-center`}>
                    <Icon className="text-white" size={24} />
                  </div>
                </div>
                <p className="text-gray-500 text-sm mb-1">{stat.label}</p>
                <p className="text-3xl font-bold text-gray-800 mb-1">{stat.value}</p>
                <p className="text-xs text-gray-500">{stat.detail}</p>
              </div>
            );
          })}
        </div>

        {/* Quick Actions */}
        <div className="mb-8">
          <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
            <LayoutGrid className="text-blue-600" size={24} />
            Chức năng chính
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {quickActions.map((action) => {
              const Icon = action.icon;
              return (
                <a
                  key={action.id}
                  href={action.link}
                  className="bg-white rounded-xl shadow-sm hover:shadow-lg transition-all p-6 group cursor-pointer"
                >
                  <div className={`w-14 h-14 bg-gradient-to-br ${action.color} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                    <Icon className="text-white" size={28} />
                  </div>
                  <h4 className="text-lg font-bold text-gray-800 mb-2 group-hover:text-blue-600 transition-colors">
                    {action.title}
                  </h4>
                  <p className="text-sm text-gray-600">{action.description}</p>
                </a>
              );
            })}
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Pending Tasks */}
          <div className="lg:col-span-2 bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-gray-800 flex items-center">
                <AlertCircle className="mr-2 text-orange-600" size={24} />
                Công việc cần xử lý
              </h3>
              <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
                Xem tất cả →
              </button>
            </div>

            <div className="space-y-3">
              {pendingTasks.map((task) => (
                <div
                  key={task.id}
                  className="border border-gray-200 rounded-lg p-4 hover:border-blue-300 hover:shadow-sm transition-all"
                >
                  <div className="flex items-start justify-between mb-2">
                    <h4 className="font-semibold text-gray-800 flex-1">{task.task}</h4>
                    {getPriorityBadge(task.priority)}
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600 flex items-center gap-1">
                      <Clock size={14} />
                      Hạn: {task.deadline}
                    </span>
                    {getStatusBadge(task.status)}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Activities */}
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h3 className="text-xl font-bold text-gray-800 mb-6 flex items-center">
              <TrendingUp className="mr-2 text-green-600" size={24} />
              Hoạt động gần đây
            </h3>

            <div className="space-y-4">
              {recentActivities.map((activity) => (
                <div key={activity.id} className="flex items-start space-x-3">
                  <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <FileText size={16} className="text-gray-600" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-800 truncate">
                      {activity.action}
                    </p>
                    <p className="text-xs text-gray-500 truncate">{activity.subject}</p>
                    <p className="text-xs text-gray-400 mt-1">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Upcoming Schedules */}
        <div className="mt-6 bg-white rounded-xl shadow-sm p-6">
          <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
            <Calendar className="mr-2 text-purple-600" size={24} />
            Lịch TH tuần này
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {upcomingSchedules.map((schedule) => (
              <div
                key={schedule.id}
                className="border border-gray-200 rounded-lg p-4 hover:border-purple-300 hover:shadow-sm transition-all"
              >
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-1">{schedule.subject}</h4>
                    <p className="text-sm text-gray-600">{schedule.groups} nhóm • {schedule.sessions} buổi</p>
                  </div>
                  {getStatusBadge(schedule.status)}
                </div>
                <div className="flex items-center text-sm text-gray-600">
                  <Calendar size={14} className="mr-1" />
                  {schedule.date}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}