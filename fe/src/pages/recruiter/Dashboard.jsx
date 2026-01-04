import { useEffect, useState } from "react";
import { Link } from "react-router";
import {
  FiBriefcase,
  FiUsers,
  FiFileText,
  FiCalendar,
  FiTrendingUp,
  FiDollarSign,
  FiEye,
  FiClock,
  FiCheckCircle,
  FiXCircle,
  FiAlertCircle,
} from "react-icons/fi";
import apiClient from "@/services/apiClient";

const Dashboard = () => {
  const [stats, setStats] = useState({
    activeJobs: 0,
    totalApplications: 0,
    pendingApplications: 0,
    upcomingInterviews: 0,
    totalViews: 0,
    subscriptionDaysLeft: 0,
  });
  const [recentApplications, setRecentApplications] = useState([]);
  const [recentJobs, setRecentJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      const [statsRes, applicationsRes, jobsRes] = await Promise.all([
        apiClient.get("/recruiter/dashboard/stats"),
        apiClient.get("/recruiter/applications?limit=5"),
        apiClient.get("/recruiter/jobs?limit=5"),
      ]);

      setStats(statsRes.data);
      setRecentApplications(applicationsRes.data.applications || []);
      setRecentJobs(jobsRes.data.jobs || []);
    } catch (error) {
      console.error("Error fetching dashboard data:", error);
    } finally {
      setLoading(false);
    }
  };

  const statCards = [
    {
      title: "Việc làm đang tuyển",
      value: stats.activeJobs,
      icon: FiBriefcase,
      gradient: "from-blue-500 to-blue-600",
      bgGradient: "from-blue-50 to-blue-100",
      iconBg: "bg-blue-500",
      link: "/recruiter/jobs",
    },
    {
      title: "Tổng đơn ứng tuyển",
      value: stats.totalApplications,
      icon: FiFileText,
      gradient: "from-green-500 to-green-600",
      bgGradient: "from-green-50 to-green-100",
      iconBg: "bg-green-500",
      link: "/recruiter/applications",
    },
    {
      title: "Chờ xét duyệt",
      value: stats.pendingApplications,
      icon: FiClock,
      gradient: "from-yellow-500 to-yellow-600",
      bgGradient: "from-yellow-50 to-yellow-100",
      iconBg: "bg-yellow-500",
      link: "/recruiter/applications?status=pending",
    },
    {
      title: "Lịch phỏng vấn",
      value: stats.upcomingInterviews,
      icon: FiCalendar,
      gradient: "from-purple-500 to-purple-600",
      bgGradient: "from-purple-50 to-purple-100",
      iconBg: "bg-purple-500",
      link: "/recruiter/interviews",
    },
    {
      title: "Lượt xem hồ sơ",
      value: stats.totalViews,
      icon: FiEye,
      gradient: "from-indigo-500 to-indigo-600",
      bgGradient: "from-indigo-50 to-indigo-100",
      iconBg: "bg-indigo-500",
      link: "/recruiter/analytics",
    },
    {
      title: "Gói dịch vụ còn",
      value: `${stats.subscriptionDaysLeft} ngày`,
      icon: FiDollarSign,
      gradient: "from-pink-500 to-pink-600",
      bgGradient: "from-pink-50 to-pink-100",
      iconBg: "bg-pink-500",
      link: "/recruiter/subscription",
    },
  ];

  const getStatusColor = (status) => {
    const colors = {
      pending: "bg-yellow-100 text-yellow-800 border-yellow-200",
      reviewed: "bg-blue-100 text-blue-800 border-blue-200",
      shortlisted: "bg-green-100 text-green-800 border-green-200",
      rejected: "bg-red-100 text-red-800 border-red-200",
      active: "bg-green-100 text-green-800 border-green-200",
      draft: "bg-gray-100 text-gray-800 border-gray-200",
      closed: "bg-red-100 text-red-800 border-red-200",
    };
    return colors[status] || "bg-gray-100 text-gray-800 border-gray-200";
  };

  const getStatusIcon = (status) => {
    const icons = {
      pending: FiClock,
      reviewed: FiEye,
      shortlisted: FiCheckCircle,
      rejected: FiXCircle,
      active: FiCheckCircle,
      draft: FiAlertCircle,
      closed: FiXCircle,
    };
    const Icon = icons[status] || FiAlertCircle;
    return <Icon className="w-4 h-4" />;
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-50">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mb-4"></div>
          <p className="text-gray-600">Đang tải dữ liệu...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Dashboard Nhà tuyển dụng
          </h1>
          <p className="text-gray-600">
            Chào mừng trở lại! Đây là tổng quan về hoạt động tuyển dụng của bạn.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {statCards.map((stat, index) => (
            <Link
              key={index}
              to={stat.link}
              className="group relative overflow-hidden bg-white rounded-2xl shadow-md hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1"
            >
              <div
                className={`absolute inset-0 bg-gradient-to-br ${stat.bgGradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
              ></div>
              <div className="relative p-6">
                <div className="flex items-center justify-between mb-4">
                  <div
                    className={`${stat.iconBg} p-3 rounded-xl shadow-lg group-hover:scale-110 transition-transform duration-300`}
                  >
                    <stat.icon className="text-white text-2xl" />
                  </div>
                  <FiTrendingUp className="text-gray-400 group-hover:text-gray-600 transition-colors" />
                </div>
                <div>
                  <p className="text-gray-600 text-sm font-medium mb-1">
                    {stat.title}
                  </p>
                  <p className="text-3xl font-bold text-gray-900 group-hover:text-gray-800">
                    {stat.value}
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Recent Applications */}
          <div className="bg-white rounded-2xl shadow-md p-6 hover:shadow-lg transition-shadow">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center space-x-3">
                <div className="bg-gradient-to-r from-blue-500 to-blue-600 p-2 rounded-lg">
                  <FiFileText className="text-white text-xl" />
                </div>
                <h2 className="text-xl font-semibold text-gray-900">
                  Đơn ứng tuyển mới nhất
                </h2>
              </div>
              <Link
                to="/recruiter/applications"
                className="text-blue-600 hover:text-blue-700 text-sm font-medium flex items-center space-x-1 group"
              >
                <span>Xem tất cả</span>
                <FiTrendingUp className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>

            {recentApplications.length > 0 ? (
              <div className="space-y-4">
                {recentApplications.map((application) => (
                  <div
                    key={application._id}
                    className="border border-gray-200 rounded-xl p-4 hover:border-blue-300 hover:shadow-md transition-all duration-200"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-start space-x-3">
                        <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center text-white font-semibold shadow-md">
                          {application.candidate?.firstName?.charAt(0)}
                          {application.candidate?.lastName?.charAt(0)}
                        </div>
                        <div>
                          <h3 className="font-semibold text-gray-900">
                            {application.candidate?.firstName}{" "}
                            {application.candidate?.lastName}
                          </h3>
                          <p className="text-sm text-gray-600 mt-1">
                            {application.job?.title}
                          </p>
                        </div>
                      </div>
                      <span
                        className={`flex items-center space-x-1 px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(
                          application.status
                        )}`}
                      >
                        {getStatusIcon(application.status)}
                        <span>{application.status}</span>
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-xs text-gray-500">
                      <span className="flex items-center space-x-1">
                        <FiClock className="w-3 h-3" />
                        <span>
                          {new Date(application.createdAt).toLocaleDateString(
                            "vi-VN"
                          )}
                        </span>
                      </span>
                      <Link
                        to={`/recruiter/applications/${application._id}`}
                        className="text-blue-600 hover:text-blue-700 font-medium"
                      >
                        Xem chi tiết →
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <FiFileText className="mx-auto text-gray-300 text-5xl mb-4" />
                <p className="text-gray-500">Chưa có đơn ứng tuyển nào</p>
              </div>
            )}
          </div>

          {/* Recent Jobs */}
          <div className="bg-white rounded-2xl shadow-md p-6 hover:shadow-lg transition-shadow">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center space-x-3">
                <div className="bg-gradient-to-r from-green-500 to-green-600 p-2 rounded-lg">
                  <FiBriefcase className="text-white text-xl" />
                </div>
                <h2 className="text-xl font-semibold text-gray-900">
                  Tin tuyển dụng gần đây
                </h2>
              </div>
              <Link
                to="/recruiter/jobs"
                className="text-green-600 hover:text-green-700 text-sm font-medium flex items-center space-x-1 group"
              >
                <span>Xem tất cả</span>
                <FiTrendingUp className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>

            {recentJobs.length > 0 ? (
              <div className="space-y-4">
                {recentJobs.map((job) => (
                  <div
                    key={job._id}
                    className="border border-gray-200 rounded-xl p-4 hover:border-green-300 hover:shadow-md transition-all duration-200"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h3 className="font-semibold text-gray-900 mb-1">
                          {job.title}
                        </h3>
                        <p className="text-sm text-gray-600 flex items-center space-x-1">
                          <span>📍</span>
                          <span>{job.location}</span>
                        </p>
                      </div>
                      <span
                        className={`flex items-center space-x-1 px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(
                          job.status
                        )}`}
                      >
                        {getStatusIcon(job.status)}
                        <span>{job.status}</span>
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-xs text-gray-500">
                      <span className="flex items-center space-x-3">
                        <span className="flex items-center space-x-1">
                          <FiUsers className="w-3 h-3" />
                          <span>{job.applicationCount || 0} ứng viên</span>
                        </span>
                        <span className="flex items-center space-x-1">
                          <FiEye className="w-3 h-3" />
                          <span>{job.viewCount || 0} lượt xem</span>
                        </span>
                      </span>
                      <Link
                        to={`/recruiter/jobs/${job._id}`}
                        className="text-green-600 hover:text-green-700 font-medium"
                      >
                        Chi tiết →
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <FiBriefcase className="mx-auto text-gray-300 text-5xl mb-4" />
                <p className="text-gray-500 mb-4">Chưa có tin tuyển dụng nào</p>
                <Link
                  to="/recruiter/jobs/create"
                  className="inline-flex items-center space-x-2 bg-gradient-to-r from-green-500 to-green-600 text-white px-6 py-3 rounded-xl hover:from-green-600 hover:to-green-700 transition-all shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
                >
                  <FiBriefcase />
                  <span>Đăng tin tuyển dụng</span>
                </Link>
              </div>
            )}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-2xl shadow-md p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-6 flex items-center space-x-2">
            <div className="w-1 h-6 bg-gradient-to-b from-blue-500 to-purple-500 rounded-full"></div>
            <span>Thao tác nhanh</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Link
              to="/recruiter/jobs/create"
              className="group flex flex-col items-center justify-center p-6 border-2 border-dashed border-gray-300 rounded-xl hover:border-blue-500 hover:bg-blue-50 transition-all duration-200"
            >
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mb-3 group-hover:bg-blue-500 transition-colors">
                <FiBriefcase className="text-blue-600 group-hover:text-white text-xl" />
              </div>
              <span className="text-gray-700 font-medium group-hover:text-blue-600">
                Đăng tin tuyển dụng
              </span>
            </Link>
            <Link
              to="/recruiter/candidates"
              className="group flex flex-col items-center justify-center p-6 border-2 border-dashed border-gray-300 rounded-xl hover:border-green-500 hover:bg-green-50 transition-all duration-200"
            >
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mb-3 group-hover:bg-green-500 transition-colors">
                <FiUsers className="text-green-600 group-hover:text-white text-xl" />
              </div>
              <span className="text-gray-700 font-medium group-hover:text-green-600">
                Tìm ứng viên
              </span>
            </Link>
            <Link
              to="/recruiter/applications"
              className="group flex flex-col items-center justify-center p-6 border-2 border-dashed border-gray-300 rounded-xl hover:border-purple-500 hover:bg-purple-50 transition-all duration-200"
            >
              <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mb-3 group-hover:bg-purple-500 transition-colors">
                <FiFileText className="text-purple-600 group-hover:text-white text-xl" />
              </div>
              <span className="text-gray-700 font-medium group-hover:text-purple-600">
                Xét duyệt hồ sơ
              </span>
            </Link>
            <Link
              to="/recruiter/analytics"
              className="group flex flex-col items-center justify-center p-6 border-2 border-dashed border-gray-300 rounded-xl hover:border-indigo-500 hover:bg-indigo-50 transition-all duration-200"
            >
              <div className="w-12 h-12 bg-indigo-100 rounded-full flex items-center justify-center mb-3 group-hover:bg-indigo-500 transition-colors">
                <FiTrendingUp className="text-indigo-600 group-hover:text-white text-xl" />
              </div>
              <span className="text-gray-700 font-medium group-hover:text-indigo-600">
                Xem thống kê
              </span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
