import { useEffect, useState } from "react";
import MainLayout from "../layouts/MainLayout";
import { moodService } from "../services";
import { getMoodEmoji } from "../utils/helpers";
import toast from "react-hot-toast";
import SectionHeader from "../components/ui/SectionHeader";
import EmptyState from "../components/ui/EmptyState";

export default function MoodPage() {
  const [mood, setMood] = useState("");
  const [note, setNote] = useState("");
  const [moods, setMoods] = useState([]);
  const [timeline, setTimeline] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [hasCheckedInToday, setHasCheckedInToday] = useState(false);

  const moodOptions = ["awful", "bad", "neutral", "good", "great"];

  useEffect(() => {
    fetchMoodData();
  }, []);

  const fetchMoodData = async () => {
    try {
      setIsLoading(true);
      const mooodsRes = await moodService.getMyMoods();
      setMoods(mooodsRes.data);

      const timelineRes = await moodService.getMoodTimeline(30);
      setTimeline(timelineRes.data);

      // Check if already checked in today
      const today = new Date().toISOString().split("T")[0];
      const todayMood = mooodsRes.data.find(
        (m) => new Date(m.date).toISOString().split("T")[0] === today,
      );
      setHasCheckedInToday(!!todayMood);
    } catch (error) {
      toast.error("Failed to load mood data");
    } finally {
      setIsLoading(false);
    }
  };

  const handleCheckIn = async (e) => {
    e.preventDefault();

    if (!mood) {
      toast.error("Please select a mood");
      return;
    }

    try {
      setIsLoading(true);
      await moodService.checkIn({ mood, note });
      toast.success("Mood checked in! +5 XP 🎉");
      setMood("");
      setNote("");
      fetchMoodData();
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to check in mood");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <MainLayout>
      <section className="rounded-lg border border-nature-border bg-gradient-to-br from-nature-surface-alt via-white to-blue-50 p-6 shadow-md">
        <SectionHeader
          title="Mood & Wellness"
          subtitle="Track emotional health with calm interactions and daily reflection."
        />

        <div className="rounded-md border border-nature-border bg-white p-6 shadow-md">
          <h2 className="mb-6 text-xl font-heading font-800 text-nature-text">
            {hasCheckedInToday
              ? "You've already checked in today ✅"
              : "How are you feeling today?"}
          </h2>

          {!hasCheckedInToday && (
            <form onSubmit={handleCheckIn} className="space-y-6">
              {/* Mood Selection */}
              <div>
                <label className="mb-4 block text-sm font-semibold text-[var(--text-secondary)]">
                  Select your mood
                </label>
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
                  {moodOptions.map((m) => (
                    <button
                      key={m}
                      type="button"
                      onClick={() => setMood(m)}
                      className={`flex flex-col items-center gap-2 rounded-xl border p-4 transition-all duration-200 ${
                        mood === m
                          ? "border-[var(--accent)] bg-[var(--accent)] text-white scale-[1.02]"
                          : "border-[var(--border)] bg-white text-[var(--text-secondary)] hover:bg-[var(--surface-2)]"
                      }`}
                    >
                      <span className="text-4xl">{getMoodEmoji(m)}</span>
                      <span className="text-sm font-semibold capitalize">
                        {m}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Optional Note */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-[var(--text-secondary)]">
                  Journal note (optional)
                </label>
                <textarea
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="How's your day going?"
                  className="min-h-[120px] w-full resize-none rounded-xl border border-[var(--border)] bg-white px-4 py-2.5 text-sm text-[var(--text-primary)] outline-none transition-all duration-200 focus:ring-2 focus:ring-[var(--accent)]"
                  rows={4}
                />
              </div>

              <button
                type="submit"
                disabled={isLoading || !mood}
                className="w-full rounded-lg bg-[var(--accent)] py-2.5 text-sm font-medium text-white transition-all duration-200 hover:bg-[var(--accent-hover)] active:scale-95 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isLoading ? "Saving..." : "Check In & Earn 5 XP"}
              </button>
            </form>
          )}
        </div>

        {/* Mood History */}
        <div className="mt-6 rounded-[var(--radius)] border border-[var(--border)] bg-white p-6 shadow-[var(--shadow-sm)]">
          <h2 className="mb-6 text-xl font-bold text-[var(--text-primary)]">
            Recent Check-ins
          </h2>
          <div className="space-y-3">
            {moods.length > 0 ? (
              moods.slice(0, 10).map((m, index) => (
                <div
                  key={index}
                  className="rounded-xl border border-[var(--border)] p-4"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <span className="text-3xl">{getMoodEmoji(m.mood)}</span>
                      <div>
                        <p className="font-semibold capitalize text-[var(--text-primary)]">
                          {m.mood}
                        </p>
                        <p className="text-xs text-[var(--text-secondary)]">
                          {new Date(m.date).toLocaleDateString()} at{" "}
                          {new Date(m.date).toLocaleTimeString()}
                        </p>
                      </div>
                    </div>
                  </div>
                  {m.note && (
                    <p className="mt-3 text-sm italic text-[var(--text-secondary)]">
                      "{m.note}"
                    </p>
                  )}
                </div>
              ))
            ) : (
              <EmptyState
                title="No check-ins yet"
                description="Start your first mood check-in to build a wellness timeline."
              />
            )}
          </div>
        </div>

        {/* Stats */}
        <div className="mt-6 rounded-[var(--radius)] border border-[var(--border)] bg-white p-6 shadow-[var(--shadow-sm)]">
          <h2 className="mb-6 text-xl font-bold text-[var(--text-primary)]">
            Your Mood Stats
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {moodOptions.map((m) => {
              const count = moods.filter((mood) => mood.mood === m).length;
              return (
                <div
                  key={m}
                  className="rounded-xl border border-[var(--border)] bg-[var(--surface-2)] p-4 text-center"
                >
                  <p className="text-2xl mb-2">{getMoodEmoji(m)}</p>
                  <p className="text-2xl font-bold text-[var(--accent)]">
                    {count}
                  </p>
                  <p className="mt-1 text-xs capitalize text-[var(--text-secondary)]">
                    {m}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </MainLayout>
  );
}
