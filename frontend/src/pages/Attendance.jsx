import { useState, useEffect } from 'react';
import { CalendarCheck, Filter } from 'lucide-react';
import {
  getEmployees,
  markAttendance,
  getEmployeeAttendance,
  getAttendanceByDate,
} from '../services/api';
import Card, { CardHeader, CardBody } from '../components/Card';
import LoadingSpinner from '../components/LoadingSpinner';
import EmptyState from '../components/EmptyState';
import ErrorState from '../components/ErrorState';
import { StatusBadge } from '../components/Badge';
import toast from 'react-hot-toast';

export default function Attendance() {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  // Mark Attendance form state
  const [selectedEmployee, setSelectedEmployee] = useState('');
  const [attendanceDate, setAttendanceDate] = useState(
    new Date().toISOString().split('T')[0]
  );
  const [attendanceStatus, setAttendanceStatus] = useState('Present');

  // View records state
  const [viewMode, setViewMode] = useState('employee'); // 'employee' | 'date'
  const [viewEmployee, setViewEmployee] = useState('');
  const [viewDate, setViewDate] = useState(new Date().toISOString().split('T')[0]);
  const [filterDate, setFilterDate] = useState('');
  const [records, setRecords] = useState([]);
  const [recordsLoading, setRecordsLoading] = useState(false);

  useEffect(() => {
    const fetchEmployees = async () => {
      setLoading(true);
      try {
        const res = await getEmployees();
        setEmployees(res.data);
      } catch (err) {
        setError(err.response?.data?.detail || 'Failed to load employees');
      } finally {
        setLoading(false);
      }
    };
    fetchEmployees();
  }, []);

  const handleMarkAttendance = async (e) => {
    e.preventDefault();
    if (!selectedEmployee) {
      toast.error('Please select an employee');
      return;
    }
    setSubmitting(true);
    try {
      await markAttendance({
        employee_id: selectedEmployee,
        date: attendanceDate,
        status: attendanceStatus,
      });
      toast.success('Attendance marked successfully');
      // Refresh records if we're viewing the same employee or date
      if (viewMode === 'employee' && viewEmployee === selectedEmployee) {
        fetchRecords();
      } else if (viewMode === 'date' && viewDate === attendanceDate) {
        fetchRecords();
      }
    } catch (err) {
      toast.error(err.response?.data?.detail || 'Failed to mark attendance');
    } finally {
      setSubmitting(false);
    }
  };

  const fetchRecords = async () => {
    setRecordsLoading(true);
    try {
      if (viewMode === 'employee' && viewEmployee) {
        const res = await getEmployeeAttendance(viewEmployee, filterDate || undefined);
        setRecords(res.data);
      } else if (viewMode === 'date' && viewDate) {
        const res = await getAttendanceByDate(viewDate);
        setRecords(res.data);
      }
    } catch (err) {
      toast.error('Failed to fetch attendance records');
      setRecords([]);
    } finally {
      setRecordsLoading(false);
    }
  };

  useEffect(() => {
    if ((viewMode === 'employee' && viewEmployee) || (viewMode === 'date' && viewDate)) {
      fetchRecords();
    } else {
      setRecords([]);
    }
  }, [viewMode, viewEmployee, viewDate, filterDate]);

  if (loading) return <LoadingSpinner message="Loading..." />;
  if (error) return <ErrorState message={error} />;

  if (employees.length === 0) {
    return (
      <div>
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Attendance</h1>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">Track daily attendance for your team</p>
        </div>
        <Card>
          <EmptyState
            icon={CalendarCheck}
            title="No employees to track"
            description="Add employees first before marking attendance."
          />
        </Card>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Attendance</h1>
        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">Track daily attendance for your team</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Mark Attendance Form */}
        <div className="lg:col-span-1">
          <Card>
            <CardHeader>
              <h2 className="text-base font-semibold text-gray-900 dark:text-white">Mark Attendance</h2>
            </CardHeader>
            <CardBody>
              <form onSubmit={handleMarkAttendance} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Employee <span className="text-red-500 dark:text-red-400">*</span>
                  </label>
                  <select
                    value={selectedEmployee}
                    onChange={(e) => setSelectedEmployee(e.target.value)}
                    className="w-full rounded-lg border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-colors"
                  >
                    <option value="">Select employee...</option>
                    {employees.map((emp) => (
                      <option key={emp.employee_id} value={emp.employee_id}>
                        {emp.full_name} ({emp.employee_id})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Date <span className="text-red-500 dark:text-red-400">*</span>
                  </label>
                  <input
                    type="date"
                    value={attendanceDate}
                    onChange={(e) => setAttendanceDate(e.target.value)}
                    className="w-full rounded-lg border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Status <span className="text-red-500">*</span>
                  </label>
                  <div className="flex gap-3">
                    <label
                      className={`flex-1 flex items-center justify-center gap-2 rounded-lg border px-3 py-2.5 text-sm font-medium cursor-pointer transition-colors ${
                        attendanceStatus === 'Present'
                          ? 'border-green-500 bg-green-50 dark:bg-green-900/30 text-green-700 dark:text-green-400'
                          : 'border-gray-200 dark:border-gray-600 text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700'
                      }`}
                    >
                      <input
                        type="radio"
                        name="status"
                        value="Present"
                        checked={attendanceStatus === 'Present'}
                        onChange={(e) => setAttendanceStatus(e.target.value)}
                        className="sr-only"
                      />
                      Present
                    </label>
                    <label
                      className={`flex-1 flex items-center justify-center gap-2 rounded-lg border px-3 py-2.5 text-sm font-medium cursor-pointer transition-colors ${
                        attendanceStatus === 'Absent'
                          ? 'border-red-500 bg-red-50 dark:bg-red-900/30 text-red-700 dark:text-red-400'
                          : 'border-gray-200 dark:border-gray-600 text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700'
                      }`}
                    >
                      <input
                        type="radio"
                        name="status"
                        value="Absent"
                        checked={attendanceStatus === 'Absent'}
                        onChange={(e) => setAttendanceStatus(e.target.value)}
                        className="sr-only"
                      />
                      Absent
                    </label>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full rounded-lg bg-primary-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-primary-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  {submitting ? 'Saving...' : 'Mark Attendance'}
                </button>
              </form>
            </CardBody>
          </Card>
        </div>

        {/* View Attendance Records */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader className="flex flex-col sm:flex-row sm:items-center gap-3">
              <h2 className="text-base font-semibold text-gray-900 dark:text-white">Attendance Records</h2>
              <div className="flex gap-2 sm:ml-auto">
                <button
                  onClick={() => setViewMode('employee')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                    viewMode === 'employee'
                      ? 'bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-400'
                      : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                  }`}
                >
                  By Employee
                </button>
                <button
                  onClick={() => setViewMode('date')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                    viewMode === 'date'
                      ? 'bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-400'
                      : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                  }`}
                >
                  By Date
                </button>
              </div>
            </CardHeader>

            <CardBody>
              {/* Filters */}
              <div className="flex flex-col sm:flex-row gap-3 mb-4">
                {viewMode === 'employee' ? (
                  <>
                    <select
                      value={viewEmployee}
                      onChange={(e) => setViewEmployee(e.target.value)}
                      className="flex-1 rounded-lg border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-colors"
                    >
                      <option value="">Select employee...</option>
                      {employees.map((emp) => (
                        <option key={emp.employee_id} value={emp.employee_id}>
                          {emp.full_name} ({emp.employee_id})
                        </option>
                      ))}
                    </select>
                    <div className="relative">
                      <Filter className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-gray-400 dark:text-gray-500" />
                      <input
                        type="date"
                        value={filterDate}
                        onChange={(e) => setFilterDate(e.target.value)}
                        placeholder="Filter by date"
                        className="pl-9 pr-3 py-2 rounded-lg border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-colors"
                      />
                    </div>
                    {filterDate && (
                      <button
                        onClick={() => setFilterDate('')}
                        className="px-3 py-2 text-xs font-medium text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
                      >
                        Clear filter
                      </button>
                    )}
                  </>
                ) : (
                  <input
                    type="date"
                    value={viewDate}
                    onChange={(e) => setViewDate(e.target.value)}
                    className="rounded-lg border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-colors"
                  />
                )}
              </div>

              {/* Records Table */}
              {recordsLoading ? (
                <LoadingSpinner message="Loading records..." />
              ) : records.length === 0 ? (
                <EmptyState
                  icon={CalendarCheck}
                  title="No attendance records"
                  description={
                    viewMode === 'employee' && !viewEmployee
                      ? 'Select an employee to view their attendance records.'
                      : 'No attendance records found for the selected criteria.'
                  }
                />
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead className="bg-gray-50 dark:bg-gray-700/50">
                      <tr>
                        {viewMode === 'date' && (
                          <th className="px-4 py-3 text-left font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider text-xs">
                            Employee
                          </th>
                        )}
                        <th className="px-4 py-3 text-left font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider text-xs">
                          Date
                        </th>
                        <th className="px-4 py-3 text-left font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider text-xs">
                          Status
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
                      {records.map((record) => (
                        <tr key={record.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
                          {viewMode === 'date' && (
                            <td className="px-4 py-3">
                              <div className="font-medium text-gray-900 dark:text-white">
                                {record.employee_name}
                              </div>
                              <div className="text-xs text-gray-500 dark:text-gray-400">{record.employee_id}</div>
                            </td>
                          )}
                          <td className="px-4 py-3 text-gray-600 dark:text-gray-300">
                            {new Date(record.date + 'T00:00:00').toLocaleDateString('en-US', {
                              weekday: 'short',
                              year: 'numeric',
                              month: 'short',
                              day: 'numeric',
                            })}
                          </td>
                          <td className="px-4 py-3">
                            <StatusBadge status={record.status} />
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </CardBody>
          </Card>
        </div>
      </div>
    </div>
  );
}
