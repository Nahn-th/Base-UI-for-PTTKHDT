import React, { useState } from 'react';
import { UserCheck, Search, Plus, Edit2, Trash2, ChevronRight, BookOpen, Users, Calendar, Award, CheckCircle, AlertCircle, X, Download, Upload } from 'lucide-react';

export default function PhanChiaCanBo() {
  const [selectedSubject, setSelectedSubject] = useState('all');
  const [showAssignModal, setShowAssignModal] = useState(false);
  const [selectedInstructor, setSelectedInstructor] = useState(null);

  const instructors = [
    {
      id: 1,
      code: 'CB001',
      name: 'TS. Nguyễn Văn A',
      email: 'nva@uit.edu.vn',
      phone: '0901234567',
      specialization: 'Lập trình Web, OOP',
      assignedGroups: 4,
      totalHours: 32,
      maxHours: 40,
      subjects: [
        { code: 'IT001', name: 'Lập trình OOP', groups: 2, hours: 16 },
        { code: 'IT005', name: 'Lập trình Web', groups: 2, hours: 16 }
      ]
    },
    {
      id: 2,
      code: 'CB002',
      name: 'ThS. Trần Thị B',
      email: 'ttb@uit.edu.vn',
      phone: '0901234568',
      specialization: 'Cơ sở dữ liệu',
      assignedGroups: 3,
      totalHours: 24,
      maxHours: 40,
      subjects: [
        { code: 'IT002', name: 'Cơ sở dữ liệu', groups: 3, hours: 24 }
      ]
    },
    {
      id: 3,
      code: 'CB003',
      name: 'TS. Phạm Văn D',
      email: 'pvd@uit.edu.vn',
      phone: '0901234570',
      specialization: 'Mạng máy tính',
      assignedGroups: 2,
      totalHours: 16,
      maxHours: 40,
      subjects: [
        { code: 'IT004', name: 'Mạng máy tính', groups: 2, hours: 16 }
      ]
    },
    {
      id: 4,
      code: 'CB004',
      name: 'ThS. Hoàng Thị E',
      email: 'hte@uit.edu.vn',
      phone: '0901234571',
      specialization: 'Lập trình Web',
      assignedGroups: 2,
      totalHours: 16,
      maxHours: 40,
      subjects: [
        { code: 'IT005', name: 'Lập trình Web', groups: 2, hours: 16 }
      ]
    },
    {
      id: 5,
      code: 'CB005',
      name: 'TS. Lê Văn C',
      email: 'lvc@uit.edu.vn',
      phone: '0901234569',
      specialization: 'Trí tuệ nhân tạo',
      assignedGroups: 0,
      totalHours: 0,
      maxHours: 40,
      subjects: []
    }
  ];

  const subjectGroups = [
    {
      id: 'IT002',
      code: 'IT002',
      name: 'Cơ sở dữ liệu',
      groups: [
        { id: 1, name: 'Nhóm 1', students: 38, instructor: 'ThS. Trần Thị B', assigned: true },
        { id: 2, name: 'Nhóm 2', students: 40, instructor: 'ThS. Trần Thị B', assigned: true },
        { id: 3, name: 'Nhóm 3', students: 37, instructor: 'ThS. Trần Thị B', assigned: true }
      ]
    },
    {
      id: 'IT005',
      code: 'IT005',
      name: 'Lập trình Web',
      groups: [
        { id: 4, name: 'Nhóm 1', students: 35, instructor: 'ThS. Hoàng Thị E', assigned: true },
        { id: 5, name: 'Nhóm 2', students: 35, instructor: 'TS. Nguyễn Văn A', assigned: true }
      ]
    },
    {
      id: 'IT001',
      code: 'IT001',
      name: 'Lập trình OOP',
      groups: [
        { id: 6, name: 'Nhóm 1', students: 36, instructor: 'TS. Nguyễn Văn A', assigned: true },
        { id: 7, name: 'Nhóm 2', students: 36, instructor: 'TS. Nguyễn Văn A', assigned: true },
        { id: 8, name: 'Nhóm 3', students: 36, instructor: null, assigned: false }
      ]
    },
    {
      id: 'IT004',
      code: 'IT004',
      name: 'Mạng máy tính',
      groups: [
        { id: 9, name: 'Nhóm 1', students: 43, instructor: 'TS. Phạm Văn D', assigned: true },
        { id: 10, name: 'Nhóm 2', students: 43, instructor: 'TS. Phạm Văn D', assigned: true }
      ]
    }
  ];

  const filteredSubjects = selectedSubject === 'all' 
    ? subjectGroups 
    : subjectGroups.filter(s => s.id === selectedSubject);

  const totalInstructors = instructors.length;
  const assignedInstructors = instructors.filter(i => i.assignedGroups > 0).length;
  const totalGroups = subjectGroups.reduce((sum, s) => sum + s.groups.length, 0);
  const assignedGroups = subjectGroups.reduce((sum, s) => sum + s.groups.filter(g => g.assigned).length, 0);

  const getWorkloadColor = (totalHours, maxHours) => {
    const percentage = (totalHours / maxHours) * 100;
    if (percentage >= 80) return 'bg-red-500';
    if (percentage >= 60) return 'bg-yellow-500';
    return 'bg-green-500';
  };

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
            <span className="text-gray-600">Phân chia cán bộ giảng dạy</span>
          </div>
          <h1 className="text-3xl font-bold text-gray-800 mb-2 flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-br from-orange-600 to-red-600 rounded-xl flex items-center justify-center">
              <UserCheck className="text-white" size={28} />
            </div>
            Phân chia cán bộ giảng dạy
          </h1>
          <p className="text-gray-600">Phân công giảng viên hướng dẫn cho các nhóm thực hành</p>
        </div>

        {/* Summary Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
          <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl shadow-lg p-6 text-white">
            <p className="text-blue-100 text-sm mb-2">Tổng giảng viên</p>
            <p className="text-4xl font-bold">{totalInstructors}</p>
            <p className="text-blue-100 text-sm mt-1">{assignedInstructors} đã phân công</p>
          </div>
          <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl shadow-lg p-6 text-white">
            <p className="text-green-100 text-sm mb-2">Nhóm đã phân</p>
            <p className="text-4xl font-bold">{assignedGroups}</p>
            <p className="text-green-100 text-sm mt-1">/ {totalGroups} nhóm</p>
          </div>
          <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl shadow-lg p-6 text-white">
            <p className="text-orange-100 text-sm mb-2">Nhóm chưa phân</p>
            <p className="text-4xl font-bold">{totalGroups - assignedGroups}</p>
            <p className="text-orange-100 text-sm mt-1">nhóm</p>
          </div>
          <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl shadow-lg p-6 text-white">
            <p className="text-purple-100 text-sm mb-2">Tổng giờ giảng</p>
            <p className="text-4xl font-bold">{instructors.reduce((sum, i) => sum + i.totalHours, 0)}</p>
            <p className="text-purple-100 text-sm mt-1">giờ trong kỳ</p>
          </div>
        </div>

        {/* Controls */}
        <div className="bg-white rounded-lg shadow-sm p-4 mb-6">
          <div className="flex flex-col lg:flex-row gap-4 items-center justify-between">
            <div className="flex items-center gap-3 w-full lg:w-auto">
              <label className="text-sm font-medium text-gray-700 whitespace-nowrap">Lọc theo môn:</label>
              <select
                value={selectedSubject}
                onChange={(e) => setSelectedSubject(e.target.value)}
                className="flex-1 lg:w-80 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              >
                <option value="all">Tất cả môn học</option>
                {subjectGroups.map(subject => (
                  <option key={subject.id} value={subject.id}>
                    {subject.code} - {subject.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex gap-3 w-full lg:w-auto">
              <button className="flex-1 lg:flex-none px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors flex items-center justify-center gap-2">
                <Download size={18} />
                Xuất Excel
              </button>
              <button className="flex-1 lg:flex-none px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors flex items-center justify-center gap-2">
                <Upload size={18} />
                Nhập Excel
              </button>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Instructors List */}
          <div className="lg:col-span-1 space-y-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold text-gray-800">Danh sách giảng viên</h3>
            </div>

            <div className="relative mb-4">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
              <input
                type="text"
                placeholder="Tìm giảng viên..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              />
            </div>

            <div className="space-y-3 max-h-[600px] overflow-y-auto">
              {instructors.map(instructor => (
                <div
                  key={instructor.id}
                  className="bg-white rounded-xl shadow-sm p-4 hover:shadow-md transition-all cursor-pointer"
                  onClick={() => setSelectedInstructor(instructor)}
                >
                  <div className="flex items-start gap-3 mb-3">
                    <div className="w-12 h-12 bg-gradient-to-br from-orange-400 to-red-500 rounded-full flex items-center justify-center text-white text-lg font-bold flex-shrink-0">
                      {instructor.name.split(' ').pop().charAt(0)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-bold text-gray-800 truncate">{instructor.name}</h4>
                      <p className="text-xs text-gray-500">{instructor.code}</p>
                      <p className="text-xs text-gray-600 mt-1">{instructor.specialization}</p>
                    </div>
                  </div>

                  <div className="space-y-2 mb-3">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Số nhóm:</span>
                      <span className="font-semibold text-gray-800">{instructor.assignedGroups} nhóm</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Giờ giảng:</span>
                      <span className="font-semibold text-gray-800">{instructor.totalHours}/{instructor.maxHours}h</span>
                    </div>
                  </div>

                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className={`h-2 rounded-full ${getWorkloadColor(instructor.totalHours, instructor.maxHours)}`}
                      style={{ width: `${(instructor.totalHours / instructor.maxHours) * 100}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Groups Assignment */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-xl font-bold text-gray-800 mb-4">Phân công theo môn học</h3>

            {filteredSubjects.map(subject => (
              <div key={subject.id} className="bg-white rounded-xl shadow-sm p-6">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <div className="flex items-center gap-3 mb-1">
                      <span className="px-3 py-1 bg-orange-100 text-orange-700 rounded-lg text-sm font-semibold">
                        {subject.code}
                      </span>
                      <h4 className="font-bold text-gray-800">{subject.name}</h4>
                    </div>
                    <p className="text-sm text-gray-600">
                      {subject.groups.filter(g => g.assigned).length}/{subject.groups.length} nhóm đã phân công
                    </p>
                  </div>
                </div>

                <div className="space-y-3">
                  {subject.groups.map(group => (
                    <div
                      key={group.id}
                      className={`border rounded-lg p-4 transition-all ${
                        group.assigned
                          ? 'border-green-300 bg-green-50'
                          : 'border-gray-200 hover:border-orange-300 hover:shadow-sm'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <h5 className="font-semibold text-gray-800">{group.name}</h5>
                            <span className="text-sm text-gray-600">{group.students} sinh viên</span>
                            {group.assigned ? (
                              <span className="px-2 py-1 bg-green-100 text-green-700 rounded text-xs font-medium flex items-center gap-1">
                                <CheckCircle size={12} />
                                Đã phân
                              </span>
                            ) : (
                              <span className="px-2 py-1 bg-yellow-100 text-yellow-700 rounded text-xs font-medium flex items-center gap-1">
                                <AlertCircle size={12} />
                                Chưa phân
                              </span>
                            )}
                          </div>
                          {group.instructor && (
                            <p className="text-sm text-gray-700">
                              <span className="font-medium">Giảng viên:</span> {group.instructor}
                            </p>
                          )}
                        </div>
                        <div className="flex gap-2">
                          {group.assigned ? (
                            <>
                              <button className="p-2 bg-white text-orange-600 rounded-lg hover:bg-orange-50 transition-colors">
                                <Edit2 size={16} />
                              </button>
                              <button className="p-2 bg-white text-red-600 rounded-lg hover:bg-red-50 transition-colors">
                                <X size={16} />
                              </button>
                            </>
                          ) : (
                            <button
                              onClick={() => setShowAssignModal(true)}
                              className="px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors flex items-center gap-2"
                            >
                              <Plus size={16} />
                              Phân công
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Instructor Detail Modal */}
        {selectedInstructor && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full p-6">
              <div className="flex items-start justify-between mb-6">
                <div className="flex items-start gap-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-orange-400 to-red-500 rounded-full flex items-center justify-center text-white text-2xl font-bold">
                    {selectedInstructor.name.split(' ').pop().charAt(0)}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-800">{selectedInstructor.name}</h3>
                    <p className="text-sm text-gray-600">{selectedInstructor.code}</p>
                    <p className="text-sm text-gray-600 mt-1">{selectedInstructor.specialization}</p>
                  </div>
                </div>
                <button
                  onClick={() => setSelectedInstructor(null)}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="bg-gray-50 rounded-lg p-4">
                  <p className="text-sm text-gray-600 mb-1">Số nhóm phân công</p>
                  <p className="text-2xl font-bold text-gray-800">{selectedInstructor.assignedGroups}</p>
                </div>
                <div className="bg-gray-50 rounded-lg p-4">
                  <p className="text-sm text-gray-600 mb-1">Tổng giờ giảng</p>
                  <p className="text-2xl font-bold text-gray-800">{selectedInstructor.totalHours}h</p>
                </div>
              </div>

              <div className="mb-6">
                <h4 className="font-semibold text-gray-800 mb-3">Môn học đang giảng dạy:</h4>
                <div className="space-y-2">
                  {selectedInstructor.subjects.map((subject, idx) => (
                    <div key={idx} className="bg-orange-50 border border-orange-200 rounded-lg p-3">
                      <div className="flex justify-between items-center">
                        <div>
                          <p className="font-medium text-gray-800">{subject.code} - {subject.name}</p>
                          <p className="text-sm text-gray-600">{subject.groups} nhóm • {subject.hours} giờ</p>
                        </div>
                      </div>
                    </div>
                  ))}
                  {selectedInstructor.subjects.length === 0 && (
                    <p className="text-gray-500 text-center py-4">Chưa có phân công</p>
                  )}
                </div>
              </div>

              <button
                onClick={() => setSelectedInstructor(null)}
                className="w-full px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors font-medium"
              >
                Đóng
              </button>
            </div>
          </div>
        )}

        {/* Assign Modal */}
        {showAssignModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-xl shadow-2xl max-w-md w-full p-6">
              <h3 className="text-xl font-bold text-gray-800 mb-4">Phân công giảng viên</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Chọn giảng viên</label>
                  <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent">
                    <option>Chọn giảng viên</option>
                    {instructors.map(instructor => (
                      <option key={instructor.id} value={instructor.id}>
                        {instructor.name} - {instructor.totalHours}/{instructor.maxHours}h
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="flex gap-3 mt-6">
                <button
                  onClick={() => setShowAssignModal(false)}
                  className="flex-1 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors font-medium"
                >
                  Hủy
                </button>
                <button
                  onClick={() => setShowAssignModal(false)}
                  className="flex-1 px-4 py-2 bg-gradient-to-r from-orange-600 to-red-600 text-white rounded-lg hover:shadow-lg transition-all font-medium"
                >
                  Xác nhận
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}