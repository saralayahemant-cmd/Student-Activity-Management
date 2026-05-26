import { useEffect, useState } from "react";
import { Calendar, Trophy, Zap, Sparkles } from "lucide-react";
import { useAuthStore } from "../context/store";
import { eventService, leaderboardService } from "../services";
import { calculateLevel } from "../utils/helpers";
import MainLayout from "../layouts/MainLayout";
import toast from "react-hot-toast";
import SectionHeader from "../components/ui/SectionHeader";
import StatCard from "../components/ui/StatCard";
import ProgressCard from "../components/ui/ProgressCard";
import EmptyState from "../components/ui/EmptyState";

export default function DashboardPage() {
  const { user } = useAuthStore();
  const [upcomingEvents, setUpcomingEvents] = useState([]);
  const [topBadges, setTopBadges] = useState([]);
  const [leaderboardTop, setLeaderboardTop] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setIsLoading(true);

        // Fetch upcoming events
        const eventsRes = await eventService.getAllEvents({
          page: 1,
          limit: 5,
        });
        setUpcomingEvents(eventsRes.data.events);

        // Fetch leaderboard
        const leaderboardRes =
          await leaderboardService.getLeaderboard("all-time");
        setLeaderboardTop(leaderboardRes.data.leaderboard.slice(0, 3));

        // Fetch badges
        const badgesRes = await leaderboardService.getMyBadges();
        setTopBadges(badgesRes.data.slice(0, 3));
      } catch (error) {
        toast.error("Failed to load dashboard data");
      } finally {
        setIsLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  const level = calculateLevel(user?.totalXP || 0);
  const nextLevelXP = level * 100 - (user?.totalXP || 0);

  return (
    <MainLayout>
      {/* Welcome section with gradient banner */}
      <section
        className="rounded-lg shadow-md border border-nature-border overflow-hidden mb-8 w-full"
        style={{
          background: "linear-gradient(135deg, #15803D 0%, #0D9488 100%)",
        }}
      >
        <div className="px-4 sm:px-8 py-8">
          <p className="text-xs uppercase tracking-widest text-white/80 font-semibold mb-2">
            Welcome back
          </p>
          <h1 className="text-2xl sm:text-3xl font-heading font-800 text-white mb-3 break-words">
            {user?.name || "Student"}, ready for today?
          </h1>
          <p className="w-full sm:max-w-2xl text-sm text-white/90 break-words leading-relaxed">
            Your personalized dashboard includes upcoming opportunities,
            progress insights, and recommendations tailored to your interests.
          </p>
        </div>
      </section>

      {/* KPI/stat tiles */}
      <section className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mb-8">
        <StatCard
          title="Total XP"
          value={user?.totalXP || 0}
          hint={`Level ${level}`}
          icon={Zap}
          tone="warning"
        />
        <StatCard
          title="Upcoming Events"
          value={upcomingEvents.length}
          hint="This week"
          icon={Calendar}
        />
        <StatCard
          title="Badges Earned"
          value={topBadges.length}
          hint="Latest milestones"
          icon={Trophy}
        />
        <StatCard
          title="Leaderboard Rank"
          value={`#${leaderboardTop.findIndex((p) => p._id === user?._id) + 1 || "-"}`}
          hint="All-time standing"
          icon={Sparkles}
          tone="success"
        />
      </section>

      {/* Progress and events */}
      <section className="grid gap-6 lg:grid-cols-3 mb-8">
        <ProgressCard
          title="Progress to Next Level"
          value={(user?.totalXP || 0) % 100}
          max={100}
          helper={`${nextLevelXP} XP remaining`}
        />
        <div className="card card-default lg:col-span-2 w-full overflow-hidden flex flex-col">
          <SectionHeader
            title="Upcoming Events"
            subtitle="Priority events to register for"
          />
          <div className="grid gap-4 sm:grid-cols-2 mt-2">
            {upcomingEvents.length ? (
              upcomingEvents.slice(0, 4).map((event) => (
                <div
                  key={event._id}
                  className="group relative card card-compact flex flex-col transition-all duration-200 hover:shadow-md hover:-translate-y-0.5 border-l-4 border-nature-accent overflow-hidden"
                >
                  {/* Teal accent strip */}
                  <div className="absolute top-0 left-0 right-0 h-0.5 bg-nature-accent"></div>

                  <span className="inline-flex px-2 py-0.5 rounded-full text-xs font-semibold bg-blue-100 text-blue-700 capitalize w-fit mb-2 mt-2">
                    {event.category}
                  </span>
                  <p className="text-sm font-heading font-800 text-nature-text line-clamp-1">
                    {event.title}
                  </p>
                  <p className="text-xs text-nature-text-secondary mb-3 line-clamp-1 mt-1">
                    {event.venue}
                  </p>
                  <div className="flex flex-wrap items-center justify-between mt-auto gap-2">
                    <span className="badge badge-success text-xs">
                      +{event.xpReward} XP
                    </span>
                    <span className="text-xs font-semibold text-nature-text-secondary">
                      {event.registrationCount || 0}/
                      {event.maxRegistrations || 0}
                    </span>
                  </div>
                </div>
              ))
            ) : (
              <EmptyState
                title="No upcoming events"
                description="New events will appear here when published."
              />
            )}
          </div>
        </div>
      </section>

      {/* Leaderboard preview */}
      <section className="card card-default w-full overflow-hidden">
        <SectionHeader
          title="Leaderboard Preview"
          subtitle="Top performers this cycle"
        />
        <div className="space-y-3 mt-4 w-full">
          {leaderboardTop.map((person, index) => (
            <div
              key={person._id}
              className="flex items-center gap-3 rounded-xl border border-[var(--border)] p-3 bg-[var(--surface-2)] overflow-hidden"
            >
              <span className="flex-shrink-0 inline-flex h-8 w-8 items-center justify-center rounded-full bg-[var(--surface)] border border-[var(--border)] text-sm font-semibold text-[var(--text-muted)]">
                #{index + 1}
              </span>
              <img
                src={person.avatar}
                alt={person.name}
                className="flex-shrink-0 h-10 w-10 rounded-full object-cover"
              />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-[var(--text-primary)] truncate">
                  {person.name}
                </p>
                <p className="text-xs text-[var(--text-secondary)] truncate">
                  {person.department}
                </p>
              </div>
              <p className="flex-shrink-0 text-sm font-bold text-[var(--accent)]">
                {person.totalXP} XP
              </p>
            </div>
          ))}
        </div>
      </section>
    </MainLayout>
  );
}
