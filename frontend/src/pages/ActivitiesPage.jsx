import MainLayout from "../layouts/MainLayout";
import SectionHeader from "../components/ui/SectionHeader";

export default function ActivitiesPage() {
  return (
    <MainLayout>
      <section className="rounded-[var(--radius)] border border-[var(--border)] bg-white p-6 shadow-[var(--shadow-sm)]">
        <SectionHeader title="My Activities" subtitle="Track participation history, completions, and earned progress." />
        <div className="rounded-xl border border-[var(--border)] bg-[var(--surface-2)] p-5 text-sm text-[var(--text-secondary)]">
          Activity timeline and detailed participation analytics are being rolled out next.
        </div>
      </section>
    </MainLayout>
  );
}
