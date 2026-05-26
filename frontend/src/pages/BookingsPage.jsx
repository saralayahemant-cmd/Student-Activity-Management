import { useEffect, useState } from "react";
import MainLayout from "../layouts/MainLayout";
import { bookingService } from "../services";
import toast from "react-hot-toast";
import { Calendar, MapPin, Clock, Trash2 } from "lucide-react";
import ModalWrapper from "../components/ui/ModalWrapper";
import EmptyState from "../components/ui/EmptyState";
import SectionHeader from "../components/ui/SectionHeader";

export default function BookingsPage() {
  const [tab, setTab] = useState("rooms");
  const [resources, setResources] = useState([]);
  const [myBookings, setMyBookings] = useState([]);
  const [showBookingForm, setShowBookingForm] = useState(false);
  const [selectedResource, setSelectedResource] = useState(null);
  const [formData, setFormData] = useState({
    resourceId: "",
    startTime: "",
    endTime: "",
    purpose: "",
  });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (tab === "rooms" || tab === "equipment") {
      fetchResources();
    } else {
      fetchMyBookings();
    }
  }, [tab]);

  const fetchResources = async () => {
    try {
      setIsLoading(true);
      const response = await bookingService.getAllResources(tab);
      setResources(response.data);
    } catch (error) {
      toast.error("Failed to load resources");
    } finally {
      setIsLoading(false);
    }
  };

  const fetchMyBookings = async () => {
    try {
      setIsLoading(true);
      const response = await bookingService.getMyBookings();
      setMyBookings(response.data);
    } catch (error) {
      toast.error("Failed to load bookings");
    } finally {
      setIsLoading(false);
    }
  };

  const handleBooking = async (e) => {
    e.preventDefault();

    try {
      await bookingService.createBooking({
        resourceId: selectedResource._id,
        startTime: formData.startTime,
        endTime: formData.endTime,
        purpose: formData.purpose,
      });
      toast.success("Booking created!");
      setShowBookingForm(false);
      setFormData({ resourceId: "", startTime: "", endTime: "", purpose: "" });
      setSelectedResource(null);
      fetchMyBookings();
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to create booking");
    }
  };

  const handleCancelBooking = async (bookingId) => {
    try {
      await bookingService.cancelBooking(bookingId);
      toast.success("Booking cancelled");
      fetchMyBookings();
    } catch (error) {
      toast.error("Failed to cancel booking");
    }
  };

  return (
    <MainLayout>
      <section className="rounded-[var(--radius)] border border-[var(--border)] bg-white p-6 shadow-[var(--shadow-sm)]">
        <SectionHeader title="Resource Booking" subtitle="Reserve rooms and equipment with calendar-style scheduling." />

        <div className="mb-6 flex flex-wrap gap-2">
          {["rooms", "equipment", "my-bookings"].map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`rounded-full border px-3 py-1.5 text-sm font-medium capitalize transition-all duration-200 ${
                tab === t
                  ? "border-[var(--accent)] bg-[var(--accent)] text-white"
                  : "border-[var(--border)] bg-white text-[var(--text-secondary)] hover:bg-[var(--surface-2)]"
              }`}
            >
              {t.replace("-", " ")}
            </button>
          ))}
        </div>

        {/* Content */}
        {isLoading ? (
          <div className="py-12 text-center text-sm text-[var(--text-muted)]">Loading resources...</div>
        ) : tab === "my-bookings" ? (
          <div className="space-y-4">
            {myBookings.length > 0 ? (
              myBookings.map((booking) => (
                <div key={booking._id} className="rounded-[var(--radius)] border border-[var(--border)] bg-white p-5 shadow-[var(--shadow-sm)]">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-lg font-semibold text-[var(--text-primary)]">
                        {booking.resource?.name}
                      </h3>
                      <p className="text-sm text-[var(--text-secondary)]">
                        {booking.resource?.type}
                      </p>
                    </div>
                    <span
                      className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
                        booking.status === "approved"
                          ? "bg-success/10 text-success"
                          : booking.status === "pending"
                            ? "bg-warning/10 text-warning"
                            : "bg-danger/10 text-danger"
                      }`}
                    >
                      {booking.status}
                    </span>
                  </div>

                  <div className="space-y-2 mb-4">
                    <div className="flex items-center gap-2 text-[var(--text-secondary)]">
                      <Calendar size={16} />
                      <span>
                        {new Date(booking.startTime).toLocaleDateString()}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-[var(--text-secondary)]">
                      <Clock size={16} />
                      <span>
                        {new Date(booking.startTime).toLocaleTimeString()} -{" "}
                        {new Date(booking.endTime).toLocaleTimeString()}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-[var(--text-secondary)]">
                      <MapPin size={16} />
                      <span>{booking.resource?.location}</span>
                    </div>
                  </div>

                  <button onClick={() => handleCancelBooking(booking._id)} className="inline-flex items-center gap-2 rounded-lg border border-red-200 px-4 py-2 text-sm font-medium text-red-600 transition-all duration-200 hover:bg-red-50">
                    <Trash2 size={16} />
                    Cancel
                  </button>
                </div>
              ))
            ) : (
              <EmptyState title="No bookings yet" description="Your upcoming and past reservations appear here." />
            )}
          </div>
        ) : (
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {resources.map((resource) => (
              <div key={resource._id} className="rounded-[var(--radius)] border border-[var(--border)] bg-white p-5 shadow-[var(--shadow-sm)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[var(--shadow-md)]">
                <h3 className="mb-2 text-lg font-semibold text-[var(--text-primary)]">
                  {resource.name}
                </h3>
                <p className="mb-3 text-sm text-[var(--text-secondary)]">{resource.type}</p>

                <div className="space-y-2 mb-4">
                  <div className="flex items-center gap-2 text-[var(--text-secondary)]">
                    <MapPin size={16} />
                    <span className="text-sm">{resource.location}</span>
                  </div>
                  {resource.capacity && (
                    <div className="text-sm text-[var(--text-secondary)]">
                      Capacity: {resource.capacity}
                    </div>
                  )}
                </div>

                <button onClick={() => { setSelectedResource(resource); setShowBookingForm(true); }} className="w-full rounded-lg bg-[var(--accent)] py-2.5 text-sm font-medium text-white transition-all duration-200 hover:bg-[var(--accent-hover)] active:scale-95">
                  Book Now
                </button>
              </div>
            ))}
          </div>
        )}
      </section>

      <ModalWrapper isOpen={showBookingForm && !!selectedResource} onClose={() => setShowBookingForm(false)} title={`Book ${selectedResource?.name || "Resource"}`}>
        <form onSubmit={handleBooking} className="space-y-4">
                <div>
                  <label className="mb-1 block text-sm font-medium text-[var(--text-secondary)]">
                    Start Time
                  </label>
                  <input
                    type="datetime-local"
                    value={formData.startTime}
                    onChange={(e) =>
                      setFormData({ ...formData, startTime: e.target.value })
                    }
                    className="w-full rounded-xl border border-[var(--border)] bg-white px-4 py-2.5 text-sm text-[var(--text-primary)] outline-none transition-all duration-200 focus:ring-2 focus:ring-[var(--accent)]"
                    required
                  />
                </div>

                <div>
                  <label className="mb-1 block text-sm font-medium text-[var(--text-secondary)]">
                    End Time
                  </label>
                  <input
                    type="datetime-local"
                    value={formData.endTime}
                    onChange={(e) =>
                      setFormData({ ...formData, endTime: e.target.value })
                    }
                    className="w-full rounded-xl border border-[var(--border)] bg-white px-4 py-2.5 text-sm text-[var(--text-primary)] outline-none transition-all duration-200 focus:ring-2 focus:ring-[var(--accent)]"
                    required
                  />
                </div>

                <div>
                  <label className="mb-1 block text-sm font-medium text-[var(--text-secondary)]">
                    Purpose
                  </label>
                  <textarea
                    value={formData.purpose}
                    onChange={(e) =>
                      setFormData({ ...formData, purpose: e.target.value })
                    }
                    placeholder="What will you use this for?"
                    className="min-h-[100px] w-full resize-none rounded-xl border border-[var(--border)] bg-white px-4 py-2.5 text-sm text-[var(--text-primary)] outline-none transition-all duration-200 focus:ring-2 focus:ring-[var(--accent)]"
                    rows={3}
                  />
                </div>

                <div className="flex gap-2">
                  <button type="button" onClick={() => setShowBookingForm(false)} className="flex-1 rounded-lg border border-[var(--border)] bg-white py-2.5 text-sm font-medium text-[var(--text-secondary)] transition-all duration-200 hover:bg-[var(--surface-2)]">
                    Cancel
                  </button>
                  <button type="submit" className="flex-1 rounded-lg bg-[var(--accent)] py-2.5 text-sm font-medium text-white transition-all duration-200 hover:bg-[var(--accent-hover)] active:scale-95">Book</button>
                </div>
              </form>
      </ModalWrapper>
    </MainLayout>
  );
}
