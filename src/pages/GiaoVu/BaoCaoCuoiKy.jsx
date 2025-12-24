import React, { useState } from 'react';
import { FileText, Download, TrendingUp, Users, Calendar, Award, ChevronRight, BookOpen, Filter, Eye, CheckCircle, Clock, BarChart3, PieChart } from 'lucide-react';

export default function BaoCaoCuoiKy() {
  const [selectedSemester, setSelectedSemester] = useState('HK1-2024');
  const [selectedReportType, setSelectedReportType] = useState('overview');

  const semesters = [
    { id: 'HK1-2024', name: 'Học kỳ 1 2024-2025', status: 'current' },
    { id: 'HK3-2023', name: 'Học kỳ 3 2023-2024', status: 'completed' },
    { id: 'HK2-2023', name: 'Học kỳ 2 2023-2024', status: 'completed' }
  ];

  const overviewStats = {
    totalSubjects: 12,
    totalGroups: 48,
    totalSessions: 576,
    completedSessions: 545,
    totalStudents: 1240,
    totalInstructors: 24,
    totalHours: 1152,
    attendanceRate: 92.5
  };

  const instructorReports = [
    {
      id: 1,
      name: 'TS. Nguyễn Văn A',
      code: 'CB001',
      subjects: ['IT001', 'IT005'],
      groups: 4,
      sessions: 48,
      completed: 48,
      totalHours: 96,
      students: 152,
      avgAttendance: 94.2
    },
    {
      id: 2,
      name: 'ThS. Trần Thị B',
      code: 'CB002',
      subjects: ['IT002'],
      groups: 3,
      sessions: 36,
      completed: 36,
      totalHours: 72,
      students: 115,
      avgAttendance: 91.8
    },
    {
      id: 3,
      name: 'TS. Phạm Văn D',
      code: 'CB003',
      subjects: ['IT004'],
      groups: 2,
      sessions: 24,
      completed: 24,
      totalHours: 48,
      students: 86,
      avgAttendance: 89.5
    },
    {
      id: 4,
      name: 'ThS. Hoàng Thị E',
      code: 'CB004',
      subjects: ['IT005'],
      groups: 2,
      sessions: 24,
      completed: 24,
      totalHours: 48,
      students: 70,
      avgAttendance: 95.1
    }
  ];

  const subjectReports = [
    {
      id: 'IT001',
      code: 'IT001',
      name: 'Lập trình hướng đối tượng',
      groups: 3,
      students: 108,
      sessions: 36,
      completed: 36,
      instructors: ['TS. Nguyễn Văn A'],
      avgAttendance: 93.5,
      totalHours: 72
    },
    {
      id: 'IT002',
      code: 'IT002',
      name: 'Cơ sở dữ liệu',
      groups: 3,
      students: 115,
      sessions: 36,
      completed: 36,
      instructors: ['ThS. Trần Thị B'],
      avgAttendance: 91.8,
      totalHours: 72
    },
    {
      id: 'IT004',
      code: 'IT004',
      name: 'Mạng máy tính',
      groups: 2,
      students: 86,
      sessions: 24,
      completed: 24,
      instructors: ['TS. Phạm Văn D'],
      avgAttendance: 89.5,
      totalHours: 48
    },
    {
      id: 'IT005',
      code: 'IT005',
      name: 'Lập trình Web',
      groups: 4,
      students: 140,
      sessions: 48,
      completed: 48,
      instructors: ['TS. Nguyễn Văn A', 'ThS. Hoàng Thị E'],
      avgAttendance: 94.7,
      totalHours: 96
    }
  ];

  const labUsageReport = [
    { lab: 'Phòng A101', sessions: 96, hours: 192, utilization: 85 },
    { lab: 'Phòng A102', sessions: 84, hours: 168, utilization: 75 },
    { lab: 'Phòng B203', sessions: 108, hours: 216, utilization: 95 },
    { lab: 'Phòng C305', sessions: 72, hours: 144, utilization: 65 },
    { lab: 'Phòng C306', sessions: 60, hours: 120, utilization: 55 }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-3">
            <a href="/admin" className="text-gray-500 hover:text-gray-700">
              <BookOpen size={20} />
            </a>
            <ChevronRight size={20} className="text-gray-400" />
            <span className="text-gray-600">Báo cáo cuối kỳ</span>
          </div>
          <h1 className="text-3xl font-bold text-gray-800 mb-2 flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-br from-red-600 to-pink-600 rounded-xl flex items-center justify-center">
              <FileText className="text-white" size={28} />
            </div>
            Báo cáo công tác giảng dạy cuối kỳ
          </h1>
          <p className="text-gray-600">Tổng hợp và thống kê các hoạt động thực hành trong học kỳ</p>
        </div>

        {/* Controls */}
        <div className="bg-white rounded-lg shadow-sm p-4 mb-6">
          <div className="flex flex-col lg:flex-row gap-4 items-center justify-between">
            <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
              <select
                value={selectedSemester}
                onChange={(e) => setSelectedSemester(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
              >
                {semesters.map(sem => (
                  <option key={sem.id} value={sem.id}>{sem.name}</option>
                ))}
              </select>

              <select
                value={selectedReportType}
                onChange={(e) => setSelectedReportType(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
              >
                <option value="overview">Tổng quan</option>
                <option value="instructor">Theo giảng viên</option>
                <option value="subject">Theo môn học</option>
                <option value="lab">Sử dụng phòng máy</option>
              </select>
            </div>

            <div className="flex gap-3 w-full lg:w-auto">
              <button className="flex-1 lg:flex-none px-6 py-2 bg-gradient-to-r from-green-600 to-teal-600 text-white rounded-lg hover:shadow-lg transition-all flex items-center justify-center gap-2">
                <Download size={18} />
                Xuất Excel
              </button>
              <button className="flex-1 lg:flex-none px-6 py-2 bg-gradient-to-r from-red-600 to-pink-600 text-white rounded-lg hover:shadow-lg transition-all flex items-center justify-center gap-2">
                <Download size={18} />
                Xuất PDF
              </button>
            </div>
          </div>
        </div>

        {/* Overview Stats */}
        {selectedReportType === 'overview' && (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
              <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl shadow-lg p-6 text-white">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-blue-100 text-sm">Tổng môn học</p>
                  <BookOpen size={24} className="text-blue-200" />
                </div>
                <p className="text-4xl font-bold">{overviewStats.totalSubjects}</p>
                <p className="text-blue-100 text-sm mt-1">{overviewStats.totalGroups} nhóm TH</p>
              </div>
              <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl shadow-lg p-6 text-white">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-green-100 text-sm">Buổi TH</p>
                  <Calendar size={24} className="text-green-200" />
                </div>
                <p className="text-4xl font-bold">{overviewStats.completedSessions}</p>
                <p className="text-green-100 text-sm mt-1">/ {overviewStats.totalSessions} buổi</p>
              </div>
              <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl shadow-lg p-6 text-white">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-purple-100 text-sm">Sinh viên</p>
                  <Users size={24} className="text-purple-200" />
                </div>
                <p className="text-4xl font-bold">{overviewStats.totalStudents}</p>
                <p className="text-purple-100 text-sm mt-1">tham gia TH</p>
              </div>
              <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl shadow-lg p-6 text-white">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-orange-100 text-sm">Tỷ lệ điểm danh</p>
                  <Award size={24} className="text-orange-200" />
                </div>
                <p className="text-4xl font-bold">{overviewStats.attendanceRate}%</p>
                <p className="text-orange-100 text-sm mt-1">trung bình</p>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
              <div className="bg-white rounded-xl shadow-sm p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                  <BarChart3 className="text-blue-600" size={24} />
                  Thống kê giảng viên
                </h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Tổng số giảng viên:</span>
                    <span className="font-bold text-gray-800">{overviewStats.totalInstructors}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Tổng giờ giảng:</span>
                    <span className="font-bold text-gray-800">{overviewStats.totalHours}h</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Trung bình/GV:</span>
                    <span className="font-bold text-gray-800">{(overviewStats.totalHours / overviewStats.totalInstructors).toFixed(1)}h</span>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-sm p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                  <PieChart className="text-green-600" size={24} />
                  Thống kê sinh viên
                </h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Tổng sinh viên:</span>
                    <span className="font-bold text-gray-800">{overviewStats.totalStudents}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Trung bình/nhóm:</span>
                    <span className="font-bold text-gray-800">{(overviewStats.totalStudents / overviewStats.totalGroups).toFixed(0)} SV</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Tỷ lệ đạt điểm danh:</span>
                    <span className="font-bold text-green-600">{overviewStats.attendanceRate}%</span>
                  </div>
                </div>
              </div>
            </div>
          </>
        )}

        {/* Instructor Report */}
        {selectedReportType === 'instructor' && (
          <div className="bg-white rounded-xl shadow-sm overflow-hidden">
            <div className="p-6 border-b border-gray-200">
              <h3 className="text-xl font-bold text-gray-800">Báo cáo theo giảng viên</h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Giảng viên</th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Môn học</th>
                    <th className="px-6 py-4 text-center text-xs font-semibold text-gray-600 uppercase">Số nhóm</th>
                    <th className="px-6 py-4 text-center text-xs font-semibold text-gray-600 uppercase">Buổi TH</th>
                    <th className="px-6 py-4 text-center text-xs font-semibold text-gray-600 uppercase">Giờ giảng</th>
                    <th className="px-6 py-4 text-center text-xs font-semibold text-gray-600 uppercase">Sinh viên</th>
                    <th className="px-6 py-4 text-center text-xs font-semibold text-gray-600 uppercase">Điểm danh TB</th>
                    <th className="px-6 py-4 text-center text-xs font-semibold text-gray-600 uppercase">Chi tiết</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {instructorReports.map(instructor => (
                    <tr key={instructor.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4">
                        <div>
                          <p className="font-semibold text-gray-800">{instructor.name}</p>
                          <p className="text-xs text-gray-500">{instructor.code}</p>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex flex-wrap gap-1">
                          {instructor.subjects.map((subject, idx) => (
                            <span key={idx} className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs font-medium">
                              {subject}
                            </span>
                          ))}
                        </div>
                      </td>
                      <td className="px-6 py-4 text-center font-semibold text-gray-800">{instructor.groups}</td>
                      <td className="px-6 py-4 text-center">
                        <div className="flex items-center justify-center gap-1">
                          <span className="font-semibold text-green-600">{instructor.completed}</span>
                          <span className="text-gray-400">/</span>
                          <span className="text-gray-600">{instructor.sessions}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-center font-semibold text-gray-800">{instructor.totalHours}h</td>
                      <td className="px-6 py-4 text-center font-semibold text-gray-800">{instructor.students}</td>
                      <td className="px-6 py-4 text-center">
                        <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-medium">
                          {instructor.avgAttendance}%
                        </span>
                      </td>
                      <td className="px-6 py-4 text-center">
                        <button className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                          <Eye size={18} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Subject Report */}
        {selectedReportType === 'subject' && (
          <div className="space-y-4">
            {subjectReports.map(subject => (
              <div key={subject.id} className="bg-white rounded-xl shadow-sm p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-lg text-sm font-semibold">
                        {subject.code}
                      </span>
                      <h4 className="text-lg font-bold text-gray-800">{subject.name}</h4>
                    </div>
                    <div className="flex flex-wrap gap-2 text-sm text-gray-600">
                      <span>GV: {subject.instructors.join(', ')}</span>
                    </div>
                  </div>
                  <button className="px-4 py-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition-colors flex items-center gap-2">
                    <Eye size={16} />
                    Chi tiết
                  </button>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                  <div className="bg-gray-50 rounded-lg p-3">
                    <p className="text-xs text-gray-600 mb-1">Số nhóm</p>
                    <p className="text-2xl font-bold text-gray-800">{subject.groups}</p>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-3">
                    <p className="text-xs text-gray-600 mb-1">Sinh viên</p>
                    <p className="text-2xl font-bold text-gray-800">{subject.students}</p>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-3">
                    <p className="text-xs text-gray-600 mb-1">Buổi TH</p>
                    <p className="text-2xl font-bold text-green-600">{subject.completed}/{subject.sessions}</p>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-3">
                    <p className="text-xs text-gray-600 mb-1">Giờ giảng</p>
                    <p className="text-2xl font-bold text-gray-800">{subject.totalHours}h</p>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-3">
                    <p className="text-xs text-gray-600 mb-1">Điểm danh TB</p>
                    <p className="text-2xl font-bold text-green-600">{subject.avgAttendance}%</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Lab Usage Report */}
        {selectedReportType === 'lab' && (
          <div className="bg-white rounded-xl shadow-sm overflow-hidden">
            <div className="p-6 border-b border-gray-200">
              <h3 className="text-xl font-bold text-gray-800">Báo cáo sử dụng phòng máy</h3>
            </div>
            <div className="p-6">
              <div className="space-y-4">
                {labUsageReport.map((lab, idx) => (
                  <div key={idx} className="border border-gray-200 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="font-bold text-gray-800">{lab.lab}</h4>
                      <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                        lab.utilization >= 80 ? 'bg-green-100 text-green-700' :
                        lab.utilization >= 60 ? 'bg-yellow-100 text-yellow-700' :
                        'bg-gray-100 text-gray-700'
                      }`}>
                        {lab.utilization}% sử dụng
                      </span>
                    </div>
                    <div className="grid grid-cols-3 gap-4 mb-3">
                      <div>
                        <p className="text-sm text-gray-600">Số buổi</p>
                        <p className="text-xl font-bold text-gray-800">{lab.sessions}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600">Tổng giờ</p>
                        <p className="text-xl font-bold text-gray-800">{lab.hours}h</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600">TB/tuần</p>
                        <p className="text-xl font-bold text-gray-800">{(lab.sessions / 16).toFixed(1)}</p>
                      </div>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-3">
                      <div
                        className={`h-3 rounded-full ${
                          lab.utilization >= 80 ? 'bg-green-500' :
                          lab.utilization >= 60 ? 'bg-yellow-500' :
                          'bg-gray-400'
                        }`}
                        style={{ width: `${lab.utilization}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Summary Section */}
        <div className="bg-gradient-to-r from-red-600 to-pink-600 rounded-xl shadow-lg p-6 text-white mt-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-xl font-bold mb-2">Báo cáo tổng hợp {semesters.find(s => s.id === selectedSemester)?.name}</h3>
              <p className="text-red-100">
                Đã tổng hợp đầy đủ dữ liệu giảng dạy, điểm danh và sử dụng cơ sở vật chất
              </p>
            </div>
            <div className="flex gap-3">
              <button className="px-6 py-3 bg-white text-red-600 rounded-lg hover:shadow-lg transition-all font-medium flex items-center gap-2">
                <Download size={18} />
                Tải báo cáo
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}