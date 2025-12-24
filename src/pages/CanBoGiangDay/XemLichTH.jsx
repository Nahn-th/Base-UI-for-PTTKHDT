import React, { useState } from 'react';
import { Calendar, Clock, MapPin, Users, BookOpen, ChevronRight, ChevronLeft, Filter, Download, Eye, CheckCircle, AlertCircle, FileText } from 'lucide-react';

export default function XemLichTH() {
  const [currentWeek, setCurrentWeek] = useState(5);
  const [viewMode, setViewMode] = useState('week');
  const [filterSubject, setFilterSubject] = useState('all');

  const subjects = [
    { id: 'IT001', name: 'Lập trình OOP', color: 'blue' },
    { id: 'IT005', name: 'Lập trình Web', color: 'purple' }
  ];

  const scheduleData = [
    {
      id: 1,
      subject: 'Lập trình hướng đối tượng',
      subjectCode: 'IT001',
      color: 'blue',
      group: 'Nhóm 1',
      date: '2024-12-23',
      dayOfWeek: 'Thứ 2',
      time: '14:00 - 16:00',
      room: 'A101',
      session: 'Buổi 6',
      topic: 'Kế thừa và Đa hình trong Java',
      status: 'upcoming',
      students: 38,
      labAssistant: 'Lê Văn C'
    },
    {
      id: 2,
      subject: 'Lập trình Web',
      subjectCode: 'IT005',
      color: 'purple',
      group: 'Nhóm 2',
      date: '2024-12-24',
      dayOfWeek: 'Thứ 3',
      time: '08:00 - 10:00',
      room: 'B203',
      session: 'Buổi 7',
      topic: 'React Hooks và State Management',
      status: 'upcoming',
      students: 35,
      labAssistant: 'Phạm Thị D'
    },
    {
      id: 3,
      subject: 'Lập trình hướng đối tượng',
      subjectCode: 'IT001',
      color: 'blue',
      group: 'Nhóm 2',
      date: '2024-12-25',
      dayOfWeek: 'Thứ 4',
      time: '15:00 - 17:00',
      room: 'C305',
      session: 'Buổi 6',
      topic: 'Kế thừa và Đa hình trong Java',
      status: 'upcoming',
      students: 36,
      labAssistant: 'Lê Văn C'
    },
    {
      id: 4,
      subject: 'Lập trình Web',
      subjectCode: 'IT005',
      color: 'purple',
      group: 'Nhóm 1',
      date: '2024-12-26',
      dayOfWeek: 'Thứ 5',
      time: '08:00 - 10:00',
      room: 'B203',
      session: 'Buổi 7',
      topic: 'React Hooks và State Management',
      status: 'upcoming',
      students: 43,
      labAssistant: 'Phạm Thị D'
    },
    {
      id: 5,
      subject: 'Lập trình hướng đối tượng',
      subjectCode: 'IT001',
      color: 'blue',
      group: 'Nhóm 1',
      date: '2024-12-20',
      dayOfWeek: 'Thứ 6',
      time: '14:00 - 16:00',
      room: 'A101',
      session: 'Buổi 5',
      topic: 'Abstract Class và Interface',
      status: 'completed',
      students: 38,
      labAssistant: 'Lê Văn C',
      attendanceRate: 94.7,
      attended: 36,
      absent: 2
    },
    {
      id: 6,
      subject: 'Lập trình Web',
      subjectCode: 'IT005',
      color: 'purple',
      group: 'Nhóm 2',
      date: '2024-12-19',
      dayOfWeek: 'Thứ 5',
      time: '08:00 - 10:00',
      room: 'B203',
      session: 'Buổi 6',
      topic: 'Component và Props trong React',
      status: 'completed',
      students: 35,
      labAssistant: 'Phạm Thị D',
      attendanceRate: 97.1,
      attended: 34,
      absent: 1
    }
  ];

  const getColorClasses = (color) => {
    const colors = {
      blue: { bg: 'bg-blue-100', text: 'text-blue-700', border: 'border-blue-300', gradient: 'from-blue-500 to-blue-600' },
      purple: { bg: 'bg-purple-100', text: 'text-purple-700', border: 'border-purple-300', gradient: 'from-purple-500 to-purple-600' }
    };
    return colors[color] || colors.blue;
  };

  const getStatusBadge = (status, attendanceRate) => {
    if (status === 'completed') {
      if (attendanceRate >= 90) {
        return (
          <span className="px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-700 flex items-center gap-1">
            <CheckCircle size={14} />
            Hoàn thành ({attendanceRate}%)
          </span>
        );
      } else {
        return (
          <span className="px-3 py-1 rounded-full text-xs font-medium bg-yellow-100 text-yellow-700 flex items-center gap-1">
            <AlertCircle size={14} />
            Hoàn thành ({attendanceRate}%)
          </span>
        );
      }
    }
    return (
      <span className="px-3 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-700 flex items-center gap-1">
        <Clock size={14} />
        Sắp diễn ra
      </span>
    );
  };

  const filteredSchedule = filterSubject === 'all' 
    ? scheduleData 
    : scheduleData.filter(item => item.subjectCode === filterSubject);

  const upcomingSessions = filteredSchedule.filter(s => s.status === 'upcoming').length;
  const completedSessions = filteredSchedule.filter(s => s.status === 'completed').length;
  const totalStudents = subjects.length === 1 ? 
    filteredSchedule.reduce((sum, s) => sum + (s.students || 0), 0) / filteredSchedule.length : 152;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-3">
            <a href="/instructor" className="text-gray-500 hover:text-gray-700">
              <BookOpen size={20} />
            </a>
            <ChevronRight size={20} className="text-gray-400" />
            <span className="text-gray-600">Lịch thực hành</span>
          </div>
          <h1 className="text-3xl font-bold text-gray-800 mb-2 flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl flex items-center justify-center">
              <Calendar className="text-white" size={28} />
            </div>
            Lịch thực hành của tôi
          </h1>
          <p className="text-gray-600">Xem lịch giảng dạy, phòng máy và cán bộ phụ trách</p>
        </div>

        {/* Summary Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
          <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl shadow-lg p-6 text-white">
            <div className="flex items-center justify-between mb-2">
              <p className="text-blue-100 text-sm">Buổi sắp tới</p>
              <Clock size={24} className="text-blue-200" />
            </div>
            <p className="text-4xl font-bold">{upcomingSessions}</p>
            <p className="text-blue-100 text-sm mt-2">buổi trong tuần này</p>
          </div>
          <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl shadow-lg p-6 text-white">
            <div className="flex items-center justify-between mb-2">
              <p className="text-green-100 text-sm">Đã hoàn thành</p>
              <CheckCircle size={24} className="text-green-200" />
            </div>
            <p className="text-4xl font-bold">{completedSessions}</p>
            <p className="text-green-100 text-sm mt-2">buổi trong kỳ</p>
          </div>
          <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl shadow-lg p-6 text-white">
            <div className="flex items-center justify-between mb-2">
              <p className="text-purple-100 text-sm">Tổng sinh viên</p>
              <Users size={24} className="text-purple-200" />
            </div>
            <p className="text-4xl font-bold">{Math.round(totalStudents)}</p>
            <p className="text-purple-100 text-sm mt-2">4 nhóm</p>
          </div>
          <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl shadow-lg p-6 text-white">
            <div className="flex items-center justify-between mb-2">
              <p className="text-orange-100 text-sm">Môn giảng dạy</p>
              <BookOpen size={24} className="text-orange-200" />
            </div>
            <p className="text-4xl font-bold">{subjects.length}</p>
            <p className="text-orange-100 text-sm mt-2">môn thực hành</p>
          </div>
        </div>

        {/* Filters & Controls */}
        <div className="bg-white rounded-lg shadow-sm p-4 mb-6">
          <div className="flex flex-col lg:flex-row gap-4 items-center justify-between">
            <div className="flex items-center gap-3 w-full lg:w-auto">
              <select
                value={filterSubject}
                onChange={(e) => setFilterSubject(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="all">Tất cả môn học</option>
                {subjects.map(subject => (
                  <option key={subject.id} value={subject.id}>
                    {subject.id} - {subject.name}
                  </option>
                ))}
              </select>

              <div className="flex gap-2">
                <button
                  onClick={() => setViewMode('week')}
                  className={`px-4 py-2 rounded-lg font-medium transition-all ${
                    viewMode === 'week'
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  Tuần
                </button>
                <button
                  onClick={() => setViewMode('month')}
                  className={`px-4 py-2 rounded-lg font-medium transition-all ${
                    viewMode === 'month'
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  Tháng
                </button>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                <ChevronLeft size={20} />
              </button>
              <span className="font-medium text-gray-700 min-w-[200px] text-center">
                Tuần 16/12 - 22/12/2024
              </span>
              <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                <ChevronRight size={20} />
              </button>
            </div>

            <button className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors flex items-center gap-2">
              <Download size={18} />
              Xuất lịch
            </button>
          </div>
        </div>

        {/* Schedule List */}
        <div className="space-y-4">
          {/* Upcoming Sessions */}
          {filteredSchedule.some(s => s.status === 'upcoming') && (
            <div>
              <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                <Clock className="text-blue-600" size={24} />
                Buổi sắp tới
              </h2>
              <div className="space-y-4">
                {filteredSchedule
                  .filter(session => session.status === 'upcoming')
                  .map(session => {
                    const colorClasses = getColorClasses(session.color);
                    return (
                      <div
                        key={session.id}
                        className={`bg-white border-l-4 ${colorClasses.border} rounded-lg shadow-sm hover:shadow-md transition-all p-6`}
                      >
                        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
                          <div className="flex-1">
                            <div className="flex flex-wrap items-center gap-3 mb-3">
                              <span className={`px-3 py-1 ${colorClasses.bg} ${colorClasses.text} rounded-lg text-sm font-semibold`}>
                                {session.subjectCode}
                              </span>
                              <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-lg text-sm font-medium">
                                {session.group}
                              </span>
                              {getStatusBadge(session.status)}
                            </div>

                            <h3 className="text-lg font-bold text-gray-800 mb-2">
                              {session.subject} - {session.session}
                            </h3>
                            <p className="text-gray-600 mb-3">{session.topic}</p>

                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 text-sm">
                              <div className="flex items-center gap-2 text-gray-600">
                                <Calendar size={16} className="text-gray-400" />
                                <span>{session.dayOfWeek}, {session.date}</span>
                              </div>
                              <div className="flex items-center gap-2 text-gray-600">
                                <Clock size={16} className="text-gray-400" />
                                <span>{session.time}</span>
                              </div>
                              <div className="flex items-center gap-2 text-gray-600">
                                <MapPin size={16} className="text-gray-400" />
                                <span>Phòng {session.room}</span>
                              </div>
                              <div className="flex items-center gap-2 text-gray-600">
                                <Users size={16} className="text-gray-400" />
                                <span>{session.students} sinh viên</span>
                              </div>
                            </div>

                            <div className="mt-3 pt-3 border-t border-gray-100">
                              <p className="text-sm text-gray-600">
                                <span className="font-medium">Cán bộ phụ trách phòng:</span> {session.labAssistant}
                              </p>
                            </div>
                          </div>

                          <div className="flex flex-col gap-2 lg:w-48">
                            <a
                              href="/instructor/attendance"
                              className="px-4 py-2 bg-gradient-to-r from-green-600 to-teal-600 text-white rounded-lg hover:shadow-lg transition-all font-medium text-center"
                            >
                              Điểm danh
                            </a>
                            <button className="px-4 py-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition-colors font-medium flex items-center justify-center gap-2">
                              <Eye size={16} />
                              Chi tiết
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
              </div>
            </div>
          )}

          {/* Completed Sessions */}
          {filteredSchedule.some(s => s.status === 'completed') && (
            <div className="mt-8">
              <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                <CheckCircle className="text-green-600" size={24} />
                Buổi đã hoàn thành
              </h2>
              <div className="space-y-4">
                {filteredSchedule
                  .filter(session => session.status === 'completed')
                  .map(session => {
                    const colorClasses = getColorClasses(session.color);
                    return (
                      <div
                        key={session.id}
                        className="bg-white border-l-4 border-gray-300 rounded-lg shadow-sm p-6"
                      >
                        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
                          <div className="flex-1">
                            <div className="flex flex-wrap items-center gap-3 mb-3">
                              <span className={`px-3 py-1 ${colorClasses.bg} ${colorClasses.text} rounded-lg text-sm font-semibold`}>
                                {session.subjectCode}
                              </span>
                              <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-lg text-sm font-medium">
                                {session.group}
                              </span>
                              {getStatusBadge(session.status, session.attendanceRate)}
                            </div>

                            <h3 className="text-lg font-bold text-gray-800 mb-2">
                              {session.subject} - {session.session}
                            </h3>
                            <p className="text-gray-600 mb-3">{session.topic}</p>

                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 text-sm">
                              <div className="flex items-center gap-2 text-gray-600">
                                <Calendar size={16} className="text-gray-400" />
                                <span>{session.dayOfWeek}, {session.date}</span>
                              </div>
                              <div className="flex items-center gap-2 text-gray-600">
                                <Clock size={16} className="text-gray-400" />
                                <span>{session.time}</span>
                              </div>
                              <div className="flex items-center gap-2 text-gray-600">
                                <MapPin size={16} className="text-gray-400" />
                                <span>Phòng {session.room}</span>
                              </div>
                              <div className="flex items-center gap-2 text-gray-600">
                                <CheckCircle size={16} className="text-green-500" />
                                <span>{session.attended}/{session.students} có mặt</span>
                              </div>
                            </div>

                            <div className="mt-3 pt-3 border-t border-gray-100">
                              <p className="text-sm text-gray-600">
                                <span className="font-medium">Cán bộ phụ trách phòng:</span> {session.labAssistant}
                              </p>
                            </div>
                          </div>

                          <button className="lg:self-start px-6 py-2 bg-gray-50 text-gray-600 rounded-lg hover:bg-gray-100 transition-colors font-medium whitespace-nowrap flex items-center gap-2">
                            <FileText size={16} />
                            Xem báo cáo
                          </button>
                        </div>
                      </div>
                    );
                  })}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}