import { useEffect, useState } from "react";
import { Link } from "react-router";
import {
  FiUsers,
  FiBriefcase,
  FiFileText,
  FiDollarSign,
  FiTrendingUp,
  FiAlertCircle,
  FiActivity,
  FiCheckCircle,
} from "react-icons/fi";
import apiClient from "@/services/apiClient";

const Dashboard = () => {
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalCandidates: 0,
    totalRecruiters: 0,
    totalJobs: 0,
    activeJobs: 0,
    totalApplications: 0,
    pendingReports: 0,
    totalRevenue: 0,
    monthlyRevenue: 0,
    activeSubscriptions: 0,
  });
  const [recentActivities, setRecentActivities] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      const [statsRes, activitiesRes] = await Promise.all([
        apiClient.get("/admin/dashboard/stats"),
        apiClient.get("/admin/dashboard/recent-activities?limit=10"),
      ]);

      setStats(statsRes.data);
      setRecentActivities(activitiesRes.data.activities || []);
    } catch (error) {
      console.error("Error fetching dashboard data:", error);
    } finally {
      setLoading(false);
    }
  };

  const statCards = [
    {
      title: "Total Users",
      value: stats.totalUsers,
      subtitle: `${stats.totalCandidates} candidates, ${stats.totalRecruiters} recruiters`,
      icon: FiUsers,
      color: "bg-blue-500",
      link: "/admin/users",
    },
    {
      title: "Total Jobs",
      value: stats.totalJobs,
      subtitle: `${stats.activeJobs} active jobs`,
      icon: FiBriefcase,
      color: "bg-green-500",
      link: "/admin/jobs",
    },
    {
      title: "Applications",
      value: stats.totalApplications,
      subtitle: "Total applications",
      icon: FiFileText,
      color: "bg-purple-500",
      link: "/admin/reports",
    },
    {
      title: "Monthly Revenue",
      value: `$${stats.monthlyRevenue.toLocaleString()}`,
      subtitle: `Total: $${stats.totalRevenue.toLocaleString()}`,
      icon: FiDollarSign,
      color: "bg-yellow-500",
      link: "/admin/payments",
    },
    {
      title: "Active Subscriptions",
      value: stats.activeSubscriptions,
      subtitle: "Current active",
      icon: FiActivity,
      color: "bg-indigo-500",
      link: "/admin/subscriptions",
    },
    {
      title: "Pending Reports",
      value: stats.pendingReports,
      subtitle: "Needs review",
      icon: FiAlertCircle,
      color: "bg-red-500",
      link: "/admin/reports",
    },
  ];

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
        <p className="text-gray-600 mt-2">
          Comprehensive overview of platform activities and metrics
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        {statCards.map((stat, index) => (
          <Link
            key={index}
            to={stat.link}
            className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow"
          >
            <div className="flex items-center justify-between mb-4">
              <div className={`${stat.color} p-3 rounded-lg`}>
                <stat.icon className="text-white text-2xl" />
              </div>
              <div className="text-right">
                <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
              </div>
            </div>
            <div>
              <p className="text-gray-900 font-medium">{stat.title}</p>
              <p className="text-gray-500 text-sm mt-1">{stat.subtitle}</p>
            </div>
          </Link>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* Revenue Chart Placeholder */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">
            Revenue Overview
          </h2>
          <div className="h-64 flex items-center justify-center border-2 border-dashed border-gray-300 rounded">
            <div className="text-center">
              <FiTrendingUp className="text-gray-400 text-4xl mx-auto mb-2" />
              <p className="text-gray-500">Chart will be displayed here</p>
            </div>
          </div>
        </div>

        {/* User Growth Chart Placeholder */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">
            User Growth
          </h2>
          <div className="h-64 flex items-center justify-center border-2 border-dashed border-gray-300 rounded">
            <div className="text-center">
              <FiActivity className="text-gray-400 text-4xl mx-auto mb-2" />
              <p className="text-gray-500">Chart will be displayed here</p>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Activities */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold text-gray-900">
            Recent Activities
          </h2>
          <Link
            to="/admin/analytics"
            className="text-blue-600 hover:text-blue-700 text-sm"
          >
            View All
          </Link>
        </div>
        {recentActivities.length > 0 ? (
          <div className="space-y-4">
            {recentActivities.map((activity, index) => (
              <div
                key={index}
                className="flex items-start space-x-4 border-b border-gray-200 pb-4 last:border-0"
              >
                <div className="flex-shrink-0">
                  <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
                    <FiCheckCircle className="text-blue-600" />
                  </div>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-gray-900">
                    <span className="font-medium">{activity.userName}</span>{" "}
                    {activity.action}
                  </p>
                  <p className="text-xs text-gray-500 mt-1">
                    {new Date(activity.timestamp).toLocaleString()}
                  </p>
                </div>
                <div className="flex-shrink-0">
                  <span
                    className={`px-2 py-1 text-xs rounded-full ${
                      activity.type === "user"
                        ? "bg-blue-100 text-blue-800"
                        : activity.type === "job"
                        ? "bg-green-100 text-green-800"
                        : activity.type === "payment"
                        ? "bg-yellow-100 text-yellow-800"
                        : "bg-gray-100 text-gray-800"
                    }`}
                  >
                    {activity.type}
                  </span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-500 text-center py-8">No recent activities</p>
        )}
      </div>

      {/* Quick Actions */}
      <div className="mt-8 bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">
          Quick Actions
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Link
            to="/admin/users"
            className="flex items-center justify-center p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-colors"
          >
            <FiUsers className="mr-2" />
            <span>Manage Users</span>
          </Link>
          <Link
            to="/admin/jobs"
            className="flex items-center justify-center p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-colors"
          >
            <FiBriefcase className="mr-2" />
            <span>Manage Jobs</span>
          </Link>
          <Link
            to="/admin/reports"
            className="flex items-center justify-center p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-colors"
          >
            <FiAlertCircle className="mr-2" />
            <span>Review Reports</span>
          </Link>
          <Link
            to="/admin/analytics"
            className="flex items-center justify-center p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-colors"
          >
            <FiTrendingUp className="mr-2" />
            <span>View Analytics</span>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
