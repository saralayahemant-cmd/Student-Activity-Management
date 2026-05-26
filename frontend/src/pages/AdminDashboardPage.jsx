import { useEffect, useState } from "react";
import {
  Users,
  Calendar,
  BookOpen,
  AlertCircle,
  CheckCircle,
  Clock,
  XCircle,
} from "lucide-react";
import { useAuthStore } from "../context/store";
import { adminService } from "../services";
import MainLayout from "../layouts/MainLayout";
import toast from "react-hot-toast";
import SectionHeader from "../components/ui/SectionHeader";
import StatCard from "../components/ui/StatCard";
import LoadingSkeleton from "../components/ui/LoadingSkeleton";
import EmptyState from "../components/ui/EmptyState";

export default function AdminDashboardPage() {
  const { user } = useAuthStore();
  const [summary, setSummary] = useState(null);
  const [registrations, setRegistrations] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [registrationStats, setRegistrationStats] = useState(null);
  const [bookingStats, setBookingStats] = useState(null);
  const [activeTab, setActiveTab] = useState("overview");
  const [isLoading, setIsLoading] = useState(true);
  const [bookingFilter, setBookingFilter] = useState("pending");

  useEffect(() => {
    if (!user || !["admin", "organizer"].includes(user.role)) {
      toast.error("Access denied");
      return;
    }

    fetchAdminData();
  }, [user, bookingFilter]);

  const fetchAdminData = async () => {
    try {
      setIsLoading(true);

      // Fetch summary
      const summaryRes = await adminService.getUserRequestsSummary();
      setSummary(summaryRes.data);

      // Fetch registrations
      const regsRes = await adminService.getAllRegistrations({
        page: 1,
        limit: 10,
      });
      setRegistrations(regsRes.data.registrations);

      // Fetch registration stats
      const regStatsRes = await adminService.getRegistrationStats();
      setRegistrationStats(regStatsRes.data);

      // Fetch bookings
      const bookingsRes = await adminService.getAllBookings({
        page: 1,
        limit: 10,
        status: bookingFilter,
      });
      setBookings(bookingsRes.data.bookings);

      // Fetch booking stats
      const bookStatsRes = await adminService.getBookingStats();
      setBookingStats(bookStatsRes.data);
    } catch (error) {
      toast.error("Failed to load admin data");
    } finally {
      setIsLoading(false);
    }
  };

  const handleUpdateBookingStatus = async (bookingId, newStatus) => {
    try {
      await adminService.updateBookingStatus(bookingId, newStatus);
      toast.success("Booking status updated");
      fetchAdminData();
    } catch (error) {
      toast.error("Failed to update booking status");
    }
  };

  const getStatusBadge = (status) => {
    const statusColors = {
      pending: "bg-yellow-100 text-yellow-800",
      approved: "bg-green-100 text-green-800",
      rejected: "bg-red-100 text-red-800",
      completed: "bg-blue-100 text-blue-800",
      cancelled: "bg-gray-100 text-gray-800",
      registered: "bg-blue-100 text-blue-800",
      attended: "bg-green-100 text-green-800",
    };
    return statusColors[status] || "bg-gray-100 text-gray-800";
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case "pending":
        return <Clock className="w-4 h-4" />;
      case "approved":
        return <CheckCircle className="w-4 h-4" />;
      case "rejected":
        return <XCircle className="w-4 h-4" />;
      case "completed":
        return <CheckCircle className="w-4 h-4" />;
      default:
        return <AlertCircle className="w-4 h-4" />;
    }
  };

  if (isLoading) {
    return (
      <MainLayout>
        <div className="space-y-4">
          <LoadingSkeleton />
          <LoadingSkeleton />
          <LoadingSkeleton />
        </div>
      </MainLayout>
    );
  }

  if (!summary) {
    return (
      <MainLayout>
        <EmptyState
          title="No data available"
          description="Unable to load admin data"
        />
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      <div className="space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
          <p className="text-gray-600 mt-2">
            Manage registrations, bookings, and user requests
          </p>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard
            title="Total Users"
            value={summary.users.total}
            icon={Users}
          />
          <StatCard
            title="Organizers"
            value={summary.users.organizers}
            icon={Calendar}
          />
          <StatCard
            title="Pending Bookings"
            value={summary.requests.pendingBookings}
            icon={Clock}
          />
          <StatCard
            title="Total Registrations"
            value={summary.requests.totalRegistrations}
            icon={BookOpen}
          />
        </div>

        {/* Stats Cards */}
        {registrationStats && (
          <div>
            <SectionHeader title="Registration Statistics" />
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="bg-white p-6 rounded-lg border">
                <p className="text-sm text-gray-600">Total Registrations</p>
                <p className="text-2xl font-bold text-gray-900">
                  {registrationStats.totalStats.total}
                </p>
              </div>
              <div className="bg-white p-6 rounded-lg border">
                <p className="text-sm text-gray-600">Registered</p>
                <p className="text-2xl font-bold text-blue-600">
                  {registrationStats.totalStats.registered}
                </p>
              </div>
              <div className="bg-white p-6 rounded-lg border">
                <p className="text-sm text-gray-600">Attended</p>
                <p className="text-2xl font-bold text-green-600">
                  {registrationStats.totalStats.attended}
                </p>
              </div>
              <div className="bg-white p-6 rounded-lg border">
                <p className="text-sm text-gray-600">Cancelled</p>
                <p className="text-2xl font-bold text-red-600">
                  {registrationStats.totalStats.cancelled}
                </p>
              </div>
            </div>
          </div>
        )}

        {bookingStats && (
          <div>
            <SectionHeader title="Booking Statistics" />
            <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
              <div className="bg-white p-6 rounded-lg border">
                <p className="text-sm text-gray-600">Total</p>
                <p className="text-2xl font-bold text-gray-900">
                  {bookingStats.total}
                </p>
              </div>
              <div className="bg-white p-6 rounded-lg border">
                <p className="text-sm text-gray-600">Pending</p>
                <p className="text-2xl font-bold text-yellow-600">
                  {bookingStats.pending}
                </p>
              </div>
              <div className="bg-white p-6 rounded-lg border">
                <p className="text-sm text-gray-600">Approved</p>
                <p className="text-2xl font-bold text-green-600">
                  {bookingStats.approved}
                </p>
              </div>
              <div className="bg-white p-6 rounded-lg border">
                <p className="text-sm text-gray-600">Rejected</p>
                <p className="text-2xl font-bold text-red-600">
                  {bookingStats.rejected}
                </p>
              </div>
              <div className="bg-white p-6 rounded-lg border">
                <p className="text-sm text-gray-600">Completed</p>
                <p className="text-2xl font-bold text-blue-600">
                  {bookingStats.completed}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Tabs */}
        <div className="border-b border-gray-200">
          <nav className="flex space-x-8" aria-label="Tabs">
            {["overview", "registrations", "bookings"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`py-4 px-1 border-b-2 font-medium text-sm ${
                  activeTab === tab
                    ? "border-blue-500 text-blue-600"
                    : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                }`}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </nav>
        </div>

        {/* Registrations Tab */}
        {activeTab === "registrations" && (
          <div>
            <SectionHeader title="Recent Registrations" />
            <div className="bg-white rounded-lg border overflow-hidden">
              {registrations.length === 0 ? (
                <EmptyState
                  title="No registrations"
                  description="No event registrations found"
                />
              ) : (
                <table className="w-full">
                  <thead className="bg-gray-50 border-b">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                        Student
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                        Event
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                        Status
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                        Date
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y">
                    {registrations.map((reg) => (
                      <tr key={reg._id} className="hover:bg-gray-50">
                        <td className="px-6 py-4">
                          <div>
                            <p className="font-medium text-gray-900">
                              {reg.student.name}
                            </p>
                            <p className="text-sm text-gray-600">
                              {reg.student.email}
                            </p>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <p className="text-gray-900">{reg.event.title}</p>
                        </td>
                        <td className="px-6 py-4">
                          <span
                            className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm font-medium ${getStatusBadge(
                              reg.status,
                            )}`}
                          >
                            {getStatusIcon(reg.status)}
                            {reg.status.charAt(0).toUpperCase() +
                              reg.status.slice(1)}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-600">
                          {new Date(reg.createdAt).toLocaleDateString()}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </div>
        )}

        {/* Bookings Tab */}
        {activeTab === "bookings" && (
          <div>
            <div className="mb-4 flex gap-2">
              {["pending", "approved", "rejected", "completed"].map(
                (status) => (
                  <button
                    key={status}
                    onClick={() => setBookingFilter(status)}
                    className={`px-4 py-2 rounded-lg font-medium text-sm ${
                      bookingFilter === status
                        ? "bg-blue-600 text-white"
                        : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                    }`}
                  >
                    {status.charAt(0).toUpperCase() + status.slice(1)}
                  </button>
                ),
              )}
            </div>

            <SectionHeader
              title={`${bookingFilter.charAt(0).toUpperCase() + bookingFilter.slice(1)} Bookings`}
            />
            <div className="bg-white rounded-lg border overflow-hidden">
              {bookings.length === 0 ? (
                <EmptyState
                  title="No bookings"
                  description={`No ${bookingFilter} bookings found`}
                />
              ) : (
                <table className="w-full">
                  <thead className="bg-gray-50 border-b">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                        Student
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                        Resource
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                        Time Slot
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                        Status
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y">
                    {bookings.map((booking) => (
                      <tr key={booking._id} className="hover:bg-gray-50">
                        <td className="px-6 py-4">
                          <div>
                            <p className="font-medium text-gray-900">
                              {booking.student.name}
                            </p>
                            <p className="text-sm text-gray-600">
                              {booking.student.email}
                            </p>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <p className="text-gray-900">
                            {booking.resource.name}
                          </p>
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-600">
                          <p>{new Date(booking.startTime).toLocaleString()}</p>
                          <p>{new Date(booking.endTime).toLocaleString()}</p>
                        </td>
                        <td className="px-6 py-4">
                          <span
                            className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm font-medium ${getStatusBadge(
                              booking.status,
                            )}`}
                          >
                            {getStatusIcon(booking.status)}
                            {booking.status.charAt(0).toUpperCase() +
                              booking.status.slice(1)}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          {booking.status === "pending" && (
                            <div className="flex gap-2">
                              <button
                                onClick={() =>
                                  handleUpdateBookingStatus(
                                    booking._id,
                                    "approved",
                                  )
                                }
                                className="px-3 py-1 text-sm bg-green-100 text-green-700 rounded hover:bg-green-200"
                              >
                                Approve
                              </button>
                              <button
                                onClick={() =>
                                  handleUpdateBookingStatus(
                                    booking._id,
                                    "rejected",
                                  )
                                }
                                className="px-3 py-1 text-sm bg-red-100 text-red-700 rounded hover:bg-red-200"
                              >
                                Reject
                              </button>
                            </div>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </div>
        )}
      </div>
    </MainLayout>
  );
}
