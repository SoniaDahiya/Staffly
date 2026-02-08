import { useState, useEffect } from 'react';
import { Users, CalendarCheck, Building2, UserX } from 'lucide-react';
import { getDashboard, getEmployees } from '../services/api';
import Card, { CardBody } from '../components/Card';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorState from '../components/ErrorState';

export default function Dashboard() {
  const [dashboard, setDashboard] = useState(null);
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchData = async () => {
    setLoading(true);
    setError(null);
    try {
      const [dashRes, empRes] = await Promise.all([getDashboard(), getEmployees()]);
      setDashboard(dashRes.data);
      setEmployees(empRes.data);
    } catch (err) {
      setError(err.response?.data?.detail || 'Failed to load dashboard');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  if (loading) return <LoadingSpinner message="Loading dashboard..." />;
  if (error) return <ErrorState message={error} onRetry={fetchData} />;

  const stats = [
    {
      label: 'Total Employees',
      value: dashboard.total_employees,
      icon: Users,
      color: 'bg-primary-50 text-primary-600',
    },
    {
      label: 'Present Today',
      value: dashboard.total_present_today,
      icon: CalendarCheck,
      color: 'bg-green-50 text-green-600',
    },
    {
      label: 'Absent Today',
      value: dashboard.total_absent_today,
      icon: UserX,
      color: 'bg-red-50 text-red-600',
    },
    {
      label: 'Departments',
      value: dashboard.department_count,
      icon: Building2,
      color: 'bg-amber-50 text-amber-600',
    },
  ];

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Dashboard</h1>
        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
          Staffly — your people management at a glance
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map((stat) => (
          <Card key={stat.label}>
            <CardBody>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-500 dark:text-gray-400">{stat.label}</p>
                  <p className="mt-1 text-3xl font-bold text-gray-900 dark:text-white">{stat.value}</p>
                </div>
                <div className={`rounded-xl p-3 ${stat.color}`}>
                  <stat.icon className="h-6 w-6" />
                </div>
              </div>
            </CardBody>
          </Card>
        ))}
      </div>

      {/* Employee Summary Table */}
      <Card>
        <div className="px-6 py-4 border-b border-gray-100 dark:border-gray-700">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Employee Attendance Summary</h2>
        </div>
        <div className="overflow-x-auto">
          {employees.length === 0 ? (
            <div className="px-6 py-8 text-center text-sm text-gray-500 dark:text-gray-400">
              No employees added yet. Go to the Employees page to add your first employee.
            </div>
          ) : (
            <table className="w-full text-sm">
              <thead className="bg-gray-50 dark:bg-gray-700/50">
                <tr>
                  <th className="px-6 py-3 text-left font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider text-xs">
                    Employee
                  </th>
                  <th className="px-6 py-3 text-left font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider text-xs">
                    Department
                  </th>
                  <th className="px-6 py-3 text-center font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider text-xs">
                    Present Days
                  </th>
                  <th className="px-6 py-3 text-center font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider text-xs">
                    Absent Days
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
                {employees.map((emp) => (
                  <tr key={emp.employee_id} className="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
                    <td className="px-6 py-4">
                      <div>
                        <div className="font-medium text-gray-900 dark:text-white">{emp.full_name}</div>
                        <div className="text-gray-500 dark:text-gray-400 text-xs">{emp.employee_id}</div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-gray-600 dark:text-gray-300">{emp.department}</td>
                    <td className="px-6 py-4 text-center">
                      <span className="inline-flex items-center rounded-full bg-green-50 dark:bg-green-900/30 px-2.5 py-0.5 text-xs font-medium text-green-700 dark:text-green-400">
                        {emp.total_present}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <span className="inline-flex items-center rounded-full bg-red-50 dark:bg-red-900/30 px-2.5 py-0.5 text-xs font-medium text-red-700 dark:text-red-400">
                        {emp.total_absent}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </Card>
    </div>
  );
}
