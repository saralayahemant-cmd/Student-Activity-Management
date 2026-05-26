import { useEffect, useState } from "react";
import MainLayout from "../layouts/MainLayout";
import { teamService } from "../services";
import toast from "react-hot-toast";
import { Users, Plus } from "lucide-react";
import AvatarGroup from "../components/ui/AvatarGroup";
import ModalWrapper from "../components/ui/ModalWrapper";
import EmptyState from "../components/ui/EmptyState";
import LoadingSkeleton from "../components/ui/LoadingSkeleton";
import SectionHeader from "../components/ui/SectionHeader";

export default function TeamsPage() {
  const [teams, setTeams] = useState([]);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [formData, setFormData] = useState({ name: "", description: "" });
  const [isLoading, setIsLoading] = useState(true);
  const [pagination, setPagination] = useState({ page: 1 });

  useEffect(() => {
    fetchTeams();
  }, [pagination.page]);

  const fetchTeams = async () => {
    try {
      setIsLoading(true);
      const response = await teamService.getAllTeams({
        page: pagination.page,
        limit: 10,
      });
      setTeams(response.data.teams);
      setPagination(response.data.pagination);
    } catch (error) {
      toast.error("Failed to load teams");
    } finally {
      setIsLoading(false);
    }
  };

  const handleCreateTeam = async (e) => {
    e.preventDefault();

    try {
      await teamService.createTeam(formData);
      toast.success("Team created successfully!");
      setFormData({ name: "", description: "" });
      setShowCreateForm(false);
      fetchTeams();
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to create team");
    }
  };

  const handleJoinTeam = async (teamId) => {
    try {
      await teamService.joinTeam(teamId);
      toast.success("Join request sent!");
      fetchTeams();
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to join team");
    }
  };

  return (
    <MainLayout>
      <section className="rounded-[var(--radius)] border border-[var(--border)] bg-white p-6 shadow-[var(--shadow-sm)]">
        <SectionHeader
          title="Teams & Collaboration"
          subtitle="Join communities, work together, and ship projects faster."
          action={
            <button
              onClick={() => setShowCreateForm(true)}
              className="inline-flex items-center gap-2 rounded-lg bg-[var(--accent)] px-4 py-2.5 text-sm font-medium text-white transition-all duration-200 hover:bg-[var(--accent-hover)] active:scale-95"
            >
              <Plus size={16} /> Create Team
            </button>
          }
        />

        {isLoading ? (
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {[...Array(6)].map((_, i) => (
              <LoadingSkeleton key={i} className="h-52" />
            ))}
          </div>
        ) : teams.length > 0 ? (
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {teams.map((team) => (
              <article
                key={team._id}
                className="card card-default transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
              >
                <div className="mb-4 flex items-center gap-3">
                  <span className="rounded-lg bg-nature-surface-alt p-2 text-nature-primary">
                    <Users size={20} />
                  </span>
                  <div>
                    <p className="font-heading font-800 text-nature-text">
                      {team.name}
                    </p>
                    <p className="text-xs text-nature-text-secondary">
                      {team.members?.length || 0} members
                    </p>
                  </div>
                </div>
                <p className="line-clamp-2 text-sm text-nature-text-secondary">
                  {team.description || "No description provided."}
                </p>
                <div className="mt-4">
                  <AvatarGroup users={team.members || []} />
                </div>
                <button
                  onClick={() => handleJoinTeam(team._id)}
                  className="btn-primary w-full mt-4"
                >
                  Join Team
                </button>
              </article>
            ))}
          </div>
        ) : (
          <EmptyState
            title="No teams yet"
            description="Create the first team and invite collaborators."
          />
        )}
      </section>

      <ModalWrapper
        isOpen={showCreateForm}
        onClose={() => setShowCreateForm(false)}
        title="Create New Team"
      >
        <form onSubmit={handleCreateTeam} className="space-y-4">
          <div>
            <label className="mb-1 block text-sm font-medium text-[var(--text-secondary)]">
              Team Name
            </label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
              placeholder="Enter team name"
              className="w-full rounded-xl border border-[var(--border)] bg-white px-4 py-2.5 text-sm text-[var(--text-primary)] outline-none transition-all duration-200 focus:ring-2 focus:ring-[var(--accent)]"
              required
            />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-[var(--text-secondary)]">
              Description
            </label>
            <textarea
              value={formData.description}
              onChange={(e) =>
                setFormData({ ...formData, description: e.target.value })
              }
              placeholder="What is this team about?"
              className="min-h-[110px] w-full resize-none rounded-xl border border-[var(--border)] bg-white px-4 py-2.5 text-sm text-[var(--text-primary)] outline-none transition-all duration-200 focus:ring-2 focus:ring-[var(--accent)]"
            />
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setShowCreateForm(false)}
              className="flex-1 rounded-lg border border-[var(--border)] bg-white py-2.5 text-sm font-medium text-[var(--text-secondary)] transition-all duration-200 hover:bg-[var(--surface-2)]"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 rounded-lg bg-[var(--accent)] py-2.5 text-sm font-medium text-white transition-all duration-200 hover:bg-[var(--accent-hover)] active:scale-95"
            >
              Create
            </button>
          </div>
        </form>
      </ModalWrapper>
    </MainLayout>
  );
}
