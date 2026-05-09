import React, { useState, useEffect } from 'react';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { Calendar, Users, Clock, CheckCircle, AlertCircle, Download } from 'lucide-react';

const Dashboard = () => {
  const [dateRange, setDateRange] = useState({
    startDate: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    endDate: new Date().toISOString().split('T')[0],
  });

  const [stats, setStats] = useState({
    totalEmployees: 145,
    presentToday: 138,
    absentToday: 7,
    lateToday: 12,
    averageWorkHours: 8.2,
  });

  const [dailyData, setDailyData] = useState([
    { date: '2026-05-03', present: 140, absent: 5, late: 8 },
    { date: '2026-05-04', present: 142, absent: 3, late: 6 },
    { date: '2026-05-05', present: 138, absent: 7, late: 12 },
    { date: '2026-05-06', present: 141, absent: 4, late: 9 },
    { date: '2026-05-07', present: 143, absent: 2, late: 5 },
    { date: '2026-05-08', present: 139, absent: 6, late: 11 },
    { date: '2026-05-09', present: 138, absent: 7, late: 12 },
  ]);

  const [attendanceStatus, setAttendanceStatus] = useState([
    { name: 'Hadir', value: 95, color: '#10b981' },
    { name: 'Absen', value: 5, color: '#ef4444' },
  ]);

  const [topLocations, setTopLocations] = useState([
    { name: 'Kantor Pusat', checkIn: 95, checkOut: 92 },
    { name: 'Cabang Jakarta', checkIn: 28, checkOut: 26 },
    { name: 'Cabang Surabaya', checkIn: 15, checkOut: 14 },
    { name: 'Work from Home', checkIn: 7, checkOut: 6 },
  ]);

  const handleExportReport = () => {
    alert('Export report dimulai...');
    // Logic untuk export PDF/Excel
  };

  const handleDateChange = (e) => {
    const { name, value } = e.target;
    setDateRange(prev => ({
      ...prev,
      [name]: value
    }));
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Dashboard Absensi</h1>
              <p className="text-gray-500 mt-1">Pantau data kehadiran karyawan secara real-time</p>
            </div>
            <button
              onClick={handleExportReport}
              className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
            >
              <Download size={20} />
              Export Laporan
            </button>
          </div>
        </div>
      </div>

      {/* Filter Date Range */}
      <div className="bg-white border-b p-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex gap-4 items-end">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Tanggal Mulai</label>
              <input
                type="date"
                name="startDate"
                value={dateRange.startDate}
                onChange={handleDateChange}
                className="border border-gray-300 rounded-lg px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Tanggal Akhir</label>
              <input
                type="date"
                name="endDate"
                value={dateRange.endDate}
                onChange={handleDateChange}
                className="border border-gray-300 rounded-lg px-3 py-2 text-sm"
              />
            </div>
            <button className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition">
              Filter
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mb-8">
          {/* Total Karyawan */}
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm">Total Karyawan</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">{stats.totalEmployees}</p>
              </div>
              <div className="bg-blue-100 p-3 rounded-lg">
                <Users className="text-blue-600" size={24} />
              </div>
            </div>
          </div>

          {/* Hadir Hari Ini */}
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm">Hadir Hari Ini</p>
                <p className="text-3xl font-bold text-green-600 mt-2">{stats.presentToday}</p>
                <p className="text-xs text-gray-500 mt-1">{((stats.presentToday/stats.totalEmployees)*100).toFixed(1)}%</p>
              </div>
              <div className="bg-green-100 p-3 rounded-lg">
                <CheckCircle className="text-green-600" size={24} />
              </div>
            </div>
          </div>

          {/* Absen Hari Ini */}
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm">Absen Hari Ini</p>
                <p className="text-3xl font-bold text-red-600 mt-2">{stats.absentToday}</p>
                <p className="text-xs text-gray-500 mt-1">{((stats.absentToday/stats.totalEmployees)*100).toFixed(1)}%</p>
              </div>
              <div className="bg-red-100 p-3 rounded-lg">
                <AlertCircle className="text-red-600" size={24} />
              </div>
            </div>
          </div>

          {/* Terlambat Hari Ini */}
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm">Terlambat Hari Ini</p>
                <p className="text-3xl font-bold text-yellow-600 mt-2">{stats.lateToday}</p>
                <p className="text-xs text-gray-500 mt-1">{((stats.lateToday/stats.totalEmployees)*100).toFixed(1)}%</p>
              </div>
              <div className="bg-yellow-100 p-3 rounded-lg">
                <Clock className="text-yellow-600" size={24} />
              </div>
            </div>
          </div>

          {/* Rata-rata Jam Kerja */}
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm">Rata-rata Jam Kerja</p>
                <p className="text-3xl font-bold text-purple-600 mt-2">{stats.averageWorkHours}</p>
                <p className="text-xs text-gray-500 mt-1">jam/hari</p>
              </div>
              <div className="bg-purple-100 p-3 rounded-lg">
                <Calendar className="text-purple-600" size={24} />
              </div>
            </div>
          </div>
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          {/* Daily Attendance Trend */}
          <div className="lg:col-span-2 bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-6">Tren Kehadiran 7 Hari Terakhir</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={dailyData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="present" fill="#10b981" name="Hadir" />
                <Bar dataKey="absent" fill="#ef4444" name="Absen" />
                <Bar dataKey="late" fill="#f59e0b" name="Terlambat" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Attendance Status Pie Chart */}
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-6">Status Kehadiran Hari Ini</h3>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={attendanceStatus}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${name} ${value}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {attendanceStatus.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Attendance by Location */}
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-6">Kehadiran per Lokasi</h3>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Lokasi Kantor
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Check-In
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Check-Out
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Persentase
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {topLocations.map((location, index) => (
                  <tr key={index} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      {location.name}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                      {location.checkIn} karyawan
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                      {location.checkOut} karyawan
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm">
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-green-600 h-2 rounded-full"
                          style={{ width: `${(location.checkOut / location.checkIn) * 100}%` }}
                        ></div>
                      </div>
                      <span className="text-xs text-gray-600">
                        {((location.checkOut / location.checkIn) * 100).toFixed(1)}%
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
