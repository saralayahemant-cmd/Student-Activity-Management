import { useEffect, useState } from "react";
import { Search } from "lucide-react";
import MainLayout from "../layouts/MainLayout";
import { eventService } from "../services";
import toast from "react-hot-toast";
import { useDebounce } from "../hooks/useDebounce";
import EventCard from "../components/ui/EventCard";
import LoadingSkeleton from "../components/ui/LoadingSkeleton";
import EmptyState from "../components/ui/EmptyState";
import SectionHeader from "../components/ui/SectionHeader";

export default function EventsPage() {
  const [events, setEvents] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 10,
    total: 0,
  });
  const [registeredEvents, setRegisteredEvents] = useState(new Set());

  const categories = [
    "workshop",
    "seminar",
    "hackathon",
    "sports",
    "cultural",
    "academic",
  ];

  const fetchEvents = async (page = 1, search = "", category = "") => {
    try {
      setIsLoading(true);
      const response = await eventService.getAllEvents({
        page,
        limit: 10,
        category: category || undefined,
      });

      let filteredEvents = response.data.events;
      if (search) {
        filteredEvents = filteredEvents.filter((event) =>
          event.title.toLowerCase().includes(search.toLowerCase()),
        );
      }

      setEvents(filteredEvents);
      setPagination(response.data.pagination);
    } catch (error) {
      toast.error("Failed to load events");
    } finally {
      setIsLoading(false);
    }
  };

  const debouncedSearch = useDebounce((search) => {
    fetchEvents(1, search, selectedCategory);
  }, 500);

  const handleSearch = (value) => {
    setSearchTerm(value);
    debouncedSearch(value);
  };

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
    fetchEvents(1, searchTerm, category);
  };

  const handleRegister = async (eventId) => {
    try {
      await eventService.registerForEvent(eventId);
      toast.success("Registration successful! +10 XP");
      setRegisteredEvents((prev) => new Set([...prev, eventId]));
      fetchEvents(pagination.page, searchTerm, selectedCategory);
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to register");
    }
  };

  const handleCancel = async (eventId) => {
    try {
      await eventService.cancelRegistration(eventId);
      toast.success("Registration cancelled");
      setRegisteredEvents((prev) => {
        const next = new Set(prev);
        next.delete(eventId);
        return next;
      });
      fetchEvents(pagination.page, searchTerm, selectedCategory);
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to cancel");
    }
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  return (
    <MainLayout>
      <div className="mb-6">
        <div className="text-xs text-nature-text-secondary font-semibold uppercase tracking-widest mb-2">
          Home &gt; Events
        </div>
        <h1 className="text-3xl font-heading font-800 text-nature-text mb-2">
          Events
        </h1>
        <p className="text-nature-text-secondary">
          Discover, filter, and join campus activities.
        </p>
      </div>

      <div className="space-y-4 mb-8 w-full max-w-full overflow-hidden">
        <div className="relative w-full">
          <Search
            className="absolute left-4 top-1/2 -translate-y-1/2 text-nature-text-secondary"
            size={20}
          />
          <input
            type="text"
            placeholder="Search events..."
            value={searchTerm}
            onChange={(e) => handleSearch(e.target.value)}
            className="input pl-12"
          />
        </div>

        {/* Category filter pills */}
        <div className="flex gap-2 w-full overflow-x-auto py-2 scroll-smooth scrollbar-none snap-x">
          <button
            onClick={() => handleCategoryChange("")}
            className={`flex-shrink-0 snap-start whitespace-nowrap px-4 py-1.5 rounded-full text-sm font-semibold transition-all duration-200 ${
              selectedCategory === "" ? "btn-primary" : "btn-ghost"
            }`}
          >
            All
          </button>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => handleCategoryChange(cat)}
              className={`flex-shrink-0 snap-start whitespace-nowrap px-4 py-1.5 rounded-full text-sm font-semibold capitalize transition-all duration-200 ${
                selectedCategory === cat ? "btn-primary" : "btn-ghost"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6">
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <LoadingSkeleton key={i} className="h-[360px]" />
            ))}
          </div>
        ) : events.length > 0 ? (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {events.map((event) => (
                <EventCard
                  key={event._id}
                  event={event}
                  isRegistered={registeredEvents.has(event._id)}
                  onAction={() =>
                    registeredEvents.has(event._id)
                      ? handleCancel(event._id)
                      : handleRegister(event._id)
                  }
                  actionDisabled={
                    !registeredEvents.has(event._id) &&
                    event.registeredCount >= event.maxCapacity
                  }
                />
              ))}
            </div>

            {/* Pagination */}
            <div className="flex flex-wrap items-center justify-center gap-2 mt-8">
              <button
                onClick={() =>
                  fetchEvents(pagination.page - 1, searchTerm, selectedCategory)
                }
                disabled={pagination.page === 1}
                className="px-4 py-2 rounded-lg border border-[var(--border)] bg-white text-[var(--text-secondary)] font-medium transition-all duration-200 hover:bg-[#F8FAFC] disabled:opacity-50"
              >
                Previous
              </button>
              <span className="rounded-xl border border-[var(--border)] px-4 py-2 text-sm text-[var(--text-muted)] bg-[var(--surface-2)]">
                Page {pagination.page} of {pagination.pages}
              </span>
              <button
                onClick={() =>
                  fetchEvents(pagination.page + 1, searchTerm, selectedCategory)
                }
                disabled={pagination.page === pagination.pages}
                className="px-4 py-2 rounded-lg border border-[var(--border)] bg-white text-[var(--text-secondary)] font-medium transition-all duration-200 hover:bg-[#F8FAFC] disabled:opacity-50"
              >
                Next
              </button>
            </div>
          </>
        ) : (
          <EmptyState
            title="No events found"
            description="Try adjusting your filters or search."
          />
        )}
      </div>
    </MainLayout>
  );
}
