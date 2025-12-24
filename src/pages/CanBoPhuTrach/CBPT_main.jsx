import React, { useState } from 'react';
import { Monitor, Users, CheckCircle, AlertTriangle, Bell, Search, Menu, X, Clock, TrendingUp, MapPin, Calendar, Grid } from 'lucide-react';

export default function CBPT_main() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [notifications, setNotifications] = useState(3);

  const stats = [
    { icon: Calendar, label: 'Buổi TH hôm nay', value: '4', color: 'bg-blue-500', detail: 'buổi' },
    { icon: Users, label: 'Sinh viên', value: '152', color: 'bg-green-500', detail: 'tổng số SV' },
    { icon: CheckCircle, label: 'Đã phân vị trí', value: '3', color: 'bg-purple-500', detail: '/ 4 buổi' },
    { icon: AlertTriangle, label: 'Cấm thi', value: '5', color: 'bg-orange-500', detail: 'sinh viên' }
  ];

  const todaySessions = [
    {
      id: 1,
      subject: 'Lập trình hướng đối tượng',
      subjectCode: 'IT001',
      group: 'Nhóm 1',
      time: '14:00 - 16:00',
      room: 'A101',
      instructor: 'TS. Nguyễn Văn A',
      students: 38,
      status: 'upcoming',
      seatsAssigned: true,
      attendanceDone: false
    },
    {
      id: 2,
      subject: 'Lập trình Web',
      subjectCode: 'IT005',
      group: 'Nhóm 2',
      time: '08:00 - 10:00',
      room: 'A101',
      instructor: 'ThS. Hoàng Thị E',
      students: 35,
      status: 'completed',
      seatsAssigned: true,
      attendanceDone: true
    },
    {
      id: 3,
      subject: 'Cơ sở dữ liệu',
      subjectCode: 'IT002',
      group: 'Nhóm 2',
      time: '15:00 - 17:00',
      room: 'A101',
      instructor: 'ThS. Trần Thị B',
      students: 40,
      status: 'upcoming',
      seatsAssigned: true,
      attendanceDone: false
    },
    {
      id: 4,
      subject: 'Mạng máy tính',
      subjectCode: 'IT004',
      group: 'Nhóm 1',
      time: '08:00 - 10:00',
      room: 'A101',
      instructor: 'TS. Phạm Văn D',
      students: 30,
      status: 'upcoming',
      seatsAssigned: false,
      attendanceDone: false
    }
  ];

  const recentActivities = [
    { id: 1, action: 'Bố trí vị trí ngồi', subject: 'IT001 - Nhóm 1', time: '1 giờ trước', type: 'seats' },
    { id: 2, action: 'Điểm danh hoàn tất', subject: 'IT005 - Nhóm 2', time: '2 giờ trước', type: 'attendance' },
    { id: 3, action: 'Cập nhật cấm thi', subject: 'SV: 21520045', time: '5 giờ trước', type: 'ban' },
    { id: 4, action: 'Bố trí vị trí ngồi', subject: 'IT002 - Nhóm 2', time: '1 ngày trước', type: 'seats' }
  ];

  const bannedStudents = [
    { id: 1, code: '21520045', name: 'Nguyễn Văn X', reason: 'Vắng > 20%', sessions: '12/15', percentage: 80, subject: 'IT001' },
    { id: 2, code: '21520078', name: 'Trần Thị Y', reason: 'Vắng > 20%', sessions: '11/15', percentage: 73.3, subject: 'IT002' },
    { id: 3, code: '21520092', name: 'Lê Văn Z', reason: 'Vắng > 20%', sessions: '10/15', percentage: 66.7, subject: 'IT005' }
  ];

  const getStatusBadge = (status) => {
    const config = {
      upcoming: { bg: 'bg-blue-100', text: 'text-blue-700', label: 'Sắp diễn ra' },
      ongoing: { bg: 'bg-green-100', text: 'text-green-700', label: 'Đang diễn ra' },
      completed: { bg: 'bg-gray-100', text: 'text-gray-700', label: 'Hoàn thành' }
    };
    const c = config[status];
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
                  <Monitor className="text-white" size={24} />
                </div>
                <div>
                  <h1 className="text-xl font-bold text-gray-800">IT Practice</h1>
                  <p className="text-xs text-gray-500">Cán bộ phòng TH</p>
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
                  CB
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-800 mb-2">Xin chào, Lê Văn C 👋</h2>
          <p className="text-gray-600">Hôm nay là thứ Hai, ngày 23 tháng 12 năm 2024 • Phòng phụ trách: A101</p>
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
              href="/lab-assistant/schedule"
              className="bg-white rounded-xl shadow-sm hover:shadow-md transition-all p-6 text-center group"
            >
              <Calendar className="mx-auto mb-3 text-blue-600 group-hover:scale-110 transition-transform" size={32} />
              <p className="font-medium text-gray-800">Xem lịch TH</p>
            </a>
            <a
              href="/lab-assistant/assign-seats"
              className="bg-white rounded-xl shadow-sm hover:shadow-md transition-all p-6 text-center group"
            >
              <Grid className="mx-auto mb-3 text-green-600 group-hover:scale-110 transition-transform" size={32} />
              <p className="font-medium text-gray-800">Bố trí vị trí</p>
            </a>
            <a
              href="/lab-assistant/attendance"
              className="bg-white rounded-xl shadow-sm hover:shadow-md transition-all p-6 text-center group"
            >
              <CheckCircle className="mx-auto mb-3 text-purple-600 group-hover:scale-110 transition-transform" size={32} />
              <p className="font-medium text-gray-800">Điểm danh</p>
            </a>
            <a
              href="/lab-assistant/exam-ban"
              className="bg-white rounded-xl shadow-sm hover:shadow-md transition-all p-6 text-center group"
            >
              <AlertTriangle className="mx-auto mb-3 text-orange-600 group-hover:scale-110 transition-transform" size={32} />
              <p className="font-medium text-gray-800">Cấm thi</p>
            </a>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Today's Sessions */}
          <div className="lg:col-span-2 bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-gray-800 flex items-center">
                <Clock className="mr-2 text-blue-600" size={24} />
                Lịch thực hành hôm nay
              </h3>
            </div>

            <div className="space-y-4">
              {todaySessions.map((session) => (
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
                        {getStatusBadge(session.status)}
                      </div>
                      <h4 className="font-semibold text-gray-800 mb-1">{session.subject}</h4>
                      <div className="flex flex-wrap gap-3 text-sm text-gray-600">
                        <span className="flex items-center gap-1">
                          <Clock size={14} />
                          {session.time}
                        </span>
                        <span className="flex items-center gap-1">
                          <MapPin size={14} />
                          {session.room}
                        </span>
                        <span className="flex items-center gap-1">
                          <Users size={14} />
                          {session.students} SV
                        </span>
                      </div>
                      <div className="mt-2 flex items-center gap-3 text-sm">
                        {session.seatsAssigned ? (
                          <span className="text-green-600 flex items-center gap-1">
                            <CheckCircle size={14} />
                            Đã bố trí vị trí
                          </span>
                        ) : (
                          <span className="text-red-600 flex items-center gap-1">
                            <AlertTriangle size={14} />
                            Chưa bố trí vị trí
                          </span>
                        )}
                        {session.attendanceDone && (
                          <span className="text-green-600 flex items-center gap-1">
                            <CheckCircle size={14} />
                            Đã điểm danh
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    {!session.seatsAssigned ? (
                      <a
                        href="/lab-assistant/assign-seats"
                        className="flex-1 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-center font-medium"
                      >
                        Bố trí vị trí
                      </a>
                    ) : !session.attendanceDone && session.status !== 'completed' ? (
                      <a
                        href="/lab-assistant/attendance"
                        className="flex-1 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors text-center font-medium"
                      >
                        Điểm danh
                      </a>
                    ) : null}
                    <button className="flex-1 px-4 py-2 bg-gray-50 text-gray-600 rounded-lg hover:bg-gray-100 transition-colors text-center font-medium">
                      Chi tiết
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Activities & Banned Students */}
          <div className="space-y-6">
            {/* Recent Activities */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
                <TrendingUp className="mr-2 text-purple-600" size={24} />
                Hoạt động gần đây
              </h3>

              <div className="space-y-3">
                {recentActivities.map((activity) => (
                  <div key={activity.id} className="flex items-start space-x-3">
                    <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <Clock size={16} className="text-gray-600" />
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

            {/* Banned Students */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
                <AlertTriangle className="mr-2 text-orange-600" size={24} />
                SV cấm thi
              </h3>

              <div className="space-y-3">
                {bannedStudents.slice(0, 3).map((student) => (
                  <div key={student.id} className="border border-red-200 bg-red-50 rounded-lg p-3">
                    <div className="flex items-start justify-between mb-1">
                      <div>
                        <p className="text-sm font-semibold text-gray-800">{student.name}</p>
                        <p className="text-xs text-gray-600">{student.code}</p>
                      </div>
                      <span className="px-2 py-1 bg-red-600 text-white rounded text-xs font-medium">
                        Cấm thi
                      </span>
                    </div>
                    <p className="text-xs text-red-700 mt-2">
                      {student.subject}: {student.sessions} ({student.percentage.toFixed(1)}%)
                    </p>
                  </div>
                ))}
              </div>

              <a
                href="/lab-assistant/exam-ban"
                className="block mt-4 text-center px-4 py-2 bg-orange-50 text-orange-600 rounded-lg hover:bg-orange-100 transition-colors font-medium text-sm"
              >
                Xem tất cả ({bannedStudents.length})
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}