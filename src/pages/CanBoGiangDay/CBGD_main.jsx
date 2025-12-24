import React, { useState } from 'react';
import { Calendar, Users, CheckCircle, FileText, Bell, Search, Menu, X, Clock, BookOpen, Award, TrendingUp } from 'lucide-react';
import '../../index.css';

export default function CBGD_main() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [notifications, setNotifications] = useState(3);

  const stats = [
    { icon: Calendar, label: 'Lịch TH tuần này', value: '6', color: 'bg-blue-500', detail: 'buổi' },
    { icon: Users, label: 'Tổng sinh viên', value: '152', color: 'bg-green-500', detail: '4 nhóm' },
    { icon: CheckCircle, label: 'Đã điểm danh', value: '94.5%', color: 'bg-purple-500', detail: 'tỷ lệ trung bình' },
    { icon: FileText, label: 'Giờ giảng', value: '24', color: 'bg-orange-500', detail: '/ 40 giờ trong kỳ' }
  ];

  const upcomingSessions = [
    {
      id: 1,
      subject: 'Lập trình hướng đối tượng',
      subjectCode: 'IT001',
      group: 'Nhóm 1',
      date: '23/12/2024',
      dayOfWeek: 'Thứ 2',
      time: '14:00 - 16:00',
      room: 'A101',
      session: 'Buổi 6',
      topic: 'Kế thừa và Đa hình trong Java',
      students: 38,
      status: 'upcoming'
    },
    {
      id: 2,
      subject: 'Lập trình Web',
      subjectCode: 'IT005',
      group: 'Nhóm 2',
      date: '24/12/2024',
      dayOfWeek: 'Thứ 3',
      time: '08:00 - 10:00',
      room: 'B203',
      session: 'Buổi 7',
      topic: 'React Hooks và State Management',
      students: 35,
      status: 'upcoming'
    },
    {
      id: 3,
      subject: 'Lập trình hướng đối tượng',
      subjectCode: 'IT001',
      group: 'Nhóm 2',
      date: '25/12/2024',
      dayOfWeek: 'Thứ 4',
      time: '15:00 - 17:00',
      room: 'C305',
      session: 'Buổi 6',
      topic: 'Kế thừa và Đa hình trong Java',
      students: 36,
      status: 'upcoming'
    }
  ];

  const recentActivities = [
    { id: 1, action: 'Điểm danh hoàn tất', subject: 'IT001 - Nhóm 1', time: '2 giờ trước', type: 'attendance' },
    { id: 2, action: 'Cập nhật ghi chú', subject: 'IT005 - Nhóm 2', time: '1 ngày trước', type: 'note' },
    { id: 3, action: 'Điểm danh hoàn tất', subject: 'IT001 - Nhóm 2', time: '2 ngày trước', type: 'attendance' },
    { id: 4, action: 'Lịch TH mới', subject: 'IT005 - Nhóm 1', time: '3 ngày trước', type: 'schedule' }
  ];

  const myGroups = [
    { id: 1, subject: 'IT001 - Lập trình OOP', group: 'Nhóm 1', students: 38, sessions: 12, completed: 5, attendance: 95.2 },
    { id: 2, subject: 'IT001 - Lập trình OOP', group: 'Nhóm 2', students: 36, sessions: 12, completed: 5, attendance: 93.1 },
    { id: 3, subject: 'IT005 - Lập trình Web', group: 'Nhóm 1', students: 35, sessions: 12, completed: 6, attendance: 96.8 },
    { id: 4, subject: 'IT005 - Lập trình Web', group: 'Nhóm 2', students: 43, sessions: 12, completed: 6, attendance: 92.5 }
  ];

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
                  <BookOpen className="text-white" size={24} />
                </div>
                <div>
                  <h1 className="text-xl font-bold text-gray-800">IT Practice</h1>
                  <p className="text-xs text-gray-500">Giảng viên</p>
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
          <h2 className="text-3xl font-bold text-gray-800 mb-2">Xin chào, TS. Nguyễn Văn A 👋</h2>
          <p className="text-gray-600">Hôm nay là thứ Hai, ngày 23 tháng 12 năm 2024 • Vai trò: Giảng viên</p>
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
          <h3 className="text-xl font-bold text-gray-800 mb-4">Thao tác nhanh</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <a
              href="/instructor/schedule"
              className="bg-white rounded-xl shadow-sm hover:shadow-md transition-all p-6 text-center group"
            >
              <Calendar className="mx-auto mb-3 text-blue-600 group-hover:scale-110 transition-transform" size={32} />
              <p className="font-medium text-gray-800">Xem lịch TH</p>
            </a>
            <a
              href="/instructor/attendance"
              className="bg-white rounded-xl shadow-sm hover:shadow-md transition-all p-6 text-center group"
            >
              <CheckCircle className="mx-auto mb-3 text-green-600 group-hover:scale-110 transition-transform" size={32} />
              <p className="font-medium text-gray-800">Điểm danh</p>
            </a>
            <a
              href="/instructor/groups"
              className="bg-white rounded-xl shadow-sm hover:shadow-md transition-all p-6 text-center group"
            >
              <Users className="mx-auto mb-3 text-purple-600 group-hover:scale-110 transition-transform" size={32} />
              <p className="font-medium text-gray-800">Nhóm của tôi</p>
            </a>
            <a
              href="/instructor/report"
              className="bg-white rounded-xl shadow-sm hover:shadow-md transition-all p-6 text-center group"
            >
              <FileText className="mx-auto mb-3 text-orange-600 group-hover:scale-110 transition-transform" size={32} />
              <p className="font-medium text-gray-800">Báo cáo</p>
            </a>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Upcoming Sessions */}
          <div className="lg:col-span-2 bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-gray-800 flex items-center">
                <Calendar className="mr-2 text-blue-600" size={24} />
                Lịch TH sắp tới
              </h3>
              <a href="/instructor/schedule" className="text-blue-600 hover:text-blue-700 text-sm font-medium">
                Xem tất cả →
              </a>
            </div>

            <div className="space-y-4">
              {upcomingSessions.map((session) => (
                <div
                  key={session.id}
                  className="border border-gray-200 rounded-lg p-4 hover:border-blue-300 hover:shadow-sm transition-all"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-lg text-sm font-semibold">
                          {session.subjectCode}
                        </span>
                        <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-lg text-sm font-medium">
                          {session.group}
                        </span>
                      </div>
                      <h4 className="font-semibold text-gray-800 mb-1">{session.subject} - {session.session}</h4>
                      <p className="text-sm text-gray-600 mb-2">{session.topic}</p>
                      <div className="flex flex-wrap gap-3 text-sm text-gray-600">
                        <span className="flex items-center gap-1">
                          <Calendar size={14} />
                          {session.dayOfWeek}, {session.date}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock size={14} />
                          {session.time}
                        </span>
                        <span className="flex items-center gap-1">
                          <Users size={14} />
                          Phòng {session.room}
                        </span>
                        <span className="text-gray-700">
                          {session.students} sinh viên
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <a
                      href="/instructor/attendance"
                      className="flex-1 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-center font-medium"
                    >
                      Điểm danh
                    </a>
                    <a
                      href="/instructor/schedule"
                      className="flex-1 px-4 py-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition-colors text-center font-medium"
                    >
                      Xem chi tiết
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Activities */}
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h3 className="text-xl font-bold text-gray-800 mb-6 flex items-center">
              <TrendingUp className="mr-2 text-purple-600" size={24} />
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

        {/* My Groups Overview */}
        <div className="mt-6 bg-white rounded-xl shadow-sm p-6">
          <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
            <Users className="mr-2 text-green-600" size={24} />
            Nhóm thực hành của tôi
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {myGroups.map((group) => (
              <div
                key={group.id}
                className="border border-gray-200 rounded-lg p-4 hover:border-green-300 hover:shadow-sm transition-all"
              >
                <h4 className="font-semibold text-gray-800 mb-1">{group.subject}</h4>
                <p className="text-sm text-gray-600 mb-3">{group.group}</p>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Sĩ số:</span>
                    <span className="font-medium text-gray-800">{group.students} SV</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Tiến độ:</span>
                    <span className="font-medium text-gray-800">{group.completed}/{group.sessions} buổi</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Điểm danh:</span>
                    <span className="font-medium text-green-600">{group.attendance}%</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}