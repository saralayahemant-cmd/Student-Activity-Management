import { useEffect, useState } from "react";
import MainLayout from "../layouts/MainLayout";
import { leaderboardService } from "../services";
import toast from "react-hot-toast";
import SectionHeader from "../components/ui/SectionHeader";

export default function LeaderboardPage() {
  const [leaderboard, setLeaderboard] = useState([]);
  const [userRank, setUserRank] = useState(0);
  const [userXP, setUserXP] = useState(0);
  const [period, setPeriod] = useState("all-time");
  const [badges, setBadges] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setIsLoading(true);
        const leaderboardRes = await leaderboardService.getLeaderboard(period);
        setLeaderboard(leaderboardRes.data.leaderboard);
        setUserRank(leaderboardRes.data.userRank);
        setUserXP(leaderboardRes.data.userXP);

        const badgesRes = await leaderboardService.getMyBadges();
        setBadges(badgesRes.data);
      } catch (error) {
        toast.error("Failed to load leaderboard");
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, [period]);

  const getPodiumStyle = (rank) => {
    const styles = {
      0: "h-40",
      1: "h-32",
      2: "h-24",
    };
    return styles[rank] || "";
  };

  return (
    <MainLayout>
      <section className="space-y-4">
        <div className="rounded-[var(--radius)] border border-[var(--border)] bg-white p-6 shadow-[var(--shadow-sm)]">
          <SectionHeader
            title="Leaderboard"
            subtitle="Track top contributors and benchmark your performance."
          />
        </div>

        {/* Period Selector */}
        <div className="flex flex-wrap gap-2">
          {["weekly", "monthly", "all-time"].map((p) => (
            <button
              key={p}
              onClick={() => setPeriod(p)}
              className={`rounded-full border px-3 py-1.5 text-sm font-medium capitalize transition-all duration-200 ${
                period === p
                  ? "border-[var(--accent)] bg-[var(--accent)] text-white"
                  : "border-[var(--border)] bg-white text-[var(--text-secondary)] hover:bg-[var(--surface-2)]"
              }`}
            >
              {p}
            </button>
          ))}
        </div>

        {isLoading ? (
          <div className="py-12 text-center text-sm text-[var(--text-muted)]">
            Loading leaderboard...
          </div>
        ) : (
          <>
            {/* Top 3 Podium */}
            {leaderboard.length >= 3 && (
              <div className="rounded-[var(--radius)] border border-[var(--border)] bg-white p-8 shadow-[var(--shadow-sm)]">
                <h2 className="mb-8 text-2xl font-bold text-[var(--text-primary)]">
                  🏆 Top 3
                </h2>
                <div className="flex items-end justify-center gap-4 mb-6">
                  {/* 2nd Place */}
                  {leaderboard[1] && (
                    <div className="text-center flex-1">
                      <div
                        className={`bg-gradient-to-b from-gray-400 to-gray-500 rounded-t-lg mx-auto ${getPodiumStyle(1)} flex items-end justify-center`}
                      >
                        <div className="text-white text-center pb-4">
                          <p className="text-2xl font-bold">2</p>
                        </div>
                      </div>
                      <img
                        src={leaderboard[1].avatar}
                        alt={leaderboard[1].name}
                        className="w-16 h-16 rounded-full mx-auto my-4 border-4 border-nature-border"
                      />
                      <p className="font-heading font-800 text-nature-text">
                        {leaderboard[1].name}
                      </p>
                      <p className="text-lg font-bold text-nature-text-secondary">
                        {leaderboard[1].totalXP} XP
                      </p>
                    </div>
                  )}

                  {/* 1st Place */}
                  {leaderboard[0] && (
                    <div className="text-center flex-1">
                      <div
                        className={`bg-gradient-to-b from-yellow-400 to-yellow-600 rounded-t-lg mx-auto ${getPodiumStyle(0)} flex items-end justify-center`}
                      >
                        <div className="text-white text-center pb-4">
                          <p className="text-3xl font-bold">👑</p>
                        </div>
                      </div>
                      <img
                        src={leaderboard[0].avatar}
                        alt={leaderboard[0].name}
                        className="w-16 h-16 rounded-full mx-auto my-4 border-4 border-yellow-400"
                      />
                      <p className="font-bold text-[var(--text-primary)]">
                        {leaderboard[0].name}
                      </p>
                      <p className="text-lg font-bold text-yellow-600">
                        {leaderboard[0].totalXP} XP
                      </p>
                    </div>
                  )}

                  {/* 3rd Place */}
                  {leaderboard[2] && (
                    <div className="text-center flex-1">
                      <div
                        className={`bg-gradient-to-b from-orange-400 to-orange-600 rounded-t-lg mx-auto ${getPodiumStyle(2)} flex items-end justify-center`}
                      >
                        <div className="text-white text-center pb-4">
                          <p className="text-2xl font-bold">3</p>
                        </div>
                      </div>
                      <img
                        src={leaderboard[2].avatar}
                        alt={leaderboard[2].name}
                        className="w-16 h-16 rounded-full mx-auto my-4 border-4 border-orange-400"
                      />
                      <p className="font-bold text-[var(--text-primary)]">
                        {leaderboard[2].name}
                      </p>
                      <p className="text-lg font-bold text-orange-600">
                        {leaderboard[2].totalXP} XP
                      </p>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Ranked Table */}
            <div className="rounded-[var(--radius)] border border-[var(--border)] bg-white p-6 shadow-[var(--shadow-sm)]">
              <h2 className="mb-6 text-2xl font-bold text-[var(--text-primary)]">
                Rankings
              </h2>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="border-b border-[var(--border)]">
                    <tr className="font-bold text-[var(--text-muted)]">
                      <th className="text-left py-3">Rank</th>
                      <th className="text-left py-3">Student</th>
                      <th className="text-left py-3">Department</th>
                      <th className="text-right py-3">XP</th>
                    </tr>
                  </thead>
                  <tbody>
                    {leaderboard.map((student, index) => (
                      <tr
                        key={student._id}
                        className={`border-b border-[var(--border)] transition-all duration-200 hover:bg-[var(--surface-2)] ${
                          student._id === leaderboard[0]?._id
                            ? "bg-amber-50"
                            : ""
                        }`}
                      >
                        <td className="py-4 font-bold text-[var(--text-primary)]">
                          #{index + 1}
                        </td>
                        <td className="py-4">
                          <div className="flex items-center gap-3">
                            <img
                              src={student.avatar}
                              alt={student.name}
                              className="w-10 h-10 rounded-full"
                            />
                            <p className="font-semibold text-[var(--text-primary)]">
                              {student.name}
                            </p>
                          </div>
                        </td>
                        <td className="py-4 text-[var(--text-secondary)]">
                          {student.department}
                        </td>
                        <td className="py-4 text-right font-bold text-[var(--accent)]">
                          {student.totalXP}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Your Rank */}
            <div className="rounded-[var(--radius)] border border-[var(--border)] bg-gradient-to-r from-indigo-50 to-sky-50 p-6 shadow-[var(--shadow-sm)]">
              <p className="mb-2 text-[var(--text-secondary)]">Your Ranking</p>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-4xl font-bold text-[var(--accent)]">
                    # {userRank || "-"}
                  </p>
                </div>
                <div>
                  <p className="text-[var(--text-secondary)]">Your XP</p>
                  <p className="text-3xl font-bold text-[var(--accent)]">
                    {userXP}
                  </p>
                </div>
              </div>
            </div>

            {/* Badges Section */}
            {badges.length > 0 ? (
              <div className="rounded-[var(--radius)] border border-[var(--border)] bg-white p-6 shadow-[var(--shadow-sm)]">
                <h2 className="mb-6 text-2xl font-bold text-[var(--text-primary)]">
                  Your Badges
                </h2>
                <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
                  {badges.map((badge, index) => (
                    <div
                      key={index}
                      className="rounded-xl border border-[var(--border)] p-4 text-center"
                    >
                      <p className="text-4xl mb-2">{badge.badge.icon}</p>
                      <p className="font-semibold text-[var(--text-primary)]">
                        {badge.badge.name}
                      </p>
                      <p className="mt-1 text-xs text-[var(--text-secondary)]">
                        {badge.badge.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            ) : null}
          </>
        )}
      </section>
    </MainLayout>
  );
}
