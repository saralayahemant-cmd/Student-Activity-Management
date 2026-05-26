import { useEffect, useState, useRef } from "react";
import MainLayout from "../layouts/MainLayout";
import { feedService } from "../services";
import { formatDate } from "../utils/helpers";
import toast from "react-hot-toast";
import { Heart, Share2 } from "lucide-react";
import EmptyState from "../components/ui/EmptyState";
import SectionHeader from "../components/ui/SectionHeader";

export default function FeedPage() {
  const [feed, setFeed] = useState([]);
  const [page, setPage] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const observerTarget = useRef(null);

  useEffect(() => {
    fetchFeed(1);
  }, []);

  const fetchFeed = async (pageNum) => {
    try {
      setIsLoading(true);
      const response = await feedService.getFeed({ page: pageNum, limit: 10 });

      if (pageNum === 1) {
        setFeed(response.data.feed);
      } else {
        setFeed((prev) => [...prev, ...response.data.feed]);
      }

      setHasMore(pageNum < response.data.pagination.pages);
    } catch (error) {
      toast.error("Failed to load feed");
    } finally {
      setIsLoading(false);
    }
  };

  const handleLike = async (eventId, index) => {
    try {
      await feedService.likeFeedEvent(eventId);
      const newFeed = [...feed];
      newFeed[index].liked = !newFeed[index].liked;
      setFeed(newFeed);
    } catch (error) {
      toast.error("Failed to like");
    }
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && hasMore && !isLoading) {
          const nextPage = page + 1;
          setPage(nextPage);
          fetchFeed(nextPage);
        }
      },
      { threshold: 0.1 },
    );

    if (observerTarget.current) {
      observer.observe(observerTarget.current);
    }

    return () => {
      if (observerTarget.current) {
        observer.unobserve(observerTarget.current);
      }
    };
  }, [page, hasMore, isLoading]);

  return (
    <MainLayout>
      <section className="grid gap-4 xl:grid-cols-[1fr_280px]">
        <div className="space-y-4">
          <div className="rounded-[var(--radius)] border border-[var(--border)] bg-white p-6 shadow-[var(--shadow-sm)]">
            <SectionHeader title="Campus Activity Feed" subtitle="Social stream of achievements, posts, and collaborations." />
          </div>

          {feed.length > 0 ? (
            feed.map((item, index) => (
              <div
                key={item._id}
                className="rounded-[var(--radius)] border border-[var(--border)] bg-white p-5 shadow-[var(--shadow-sm)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[var(--shadow-md)]"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <img
                      src={item.student?.avatar}
                      alt={item.student?.name}
                      className="w-12 h-12 rounded-full"
                    />
                    <div>
                      <p className="font-semibold text-[var(--text-primary)]">
                        {item.student?.name}
                      </p>
                      <p className="text-xs text-[var(--text-secondary)]">
                        {formatDate(item.createdAt)}
                      </p>
                    </div>
                  </div>
                  <span className="rounded-full border border-[var(--border)] px-2.5 py-1 text-xs font-medium capitalize text-[var(--text-secondary)]">
                    {item.type.replace("_", " ")}
                  </span>
                </div>

                <p className="mb-4 text-[var(--text-primary)]">{item.content}</p>

                {item.image && (
                  <img
                    src={item.image}
                    alt="Feed content"
                    className="w-full h-48 object-cover rounded-lg mb-4"
                  />
                )}

                <div className="flex items-center justify-between border-t border-[var(--border)] pt-4">
                  <button
                    onClick={() => handleLike(item._id, index)}
                    className="flex items-center gap-2 text-[var(--text-secondary)] transition-all duration-200 hover:text-red-600"
                  >
                    <Heart
                      size={20}
                      className={
                        item.likes?.includes(item._id)
                          ? "fill-red-600 text-red-600"
                          : ""
                      }
                    />
                    <span className="text-sm">{item.likes?.length || 0}</span>
                  </button>
                  <button className="flex items-center gap-2 text-[var(--text-secondary)] transition-all duration-200 hover:text-[var(--accent)]">
                    <Share2 size={20} />
                    <span className="text-sm">Share</span>
                  </button>
                </div>
              </div>
            ))
          ) : (
            <EmptyState title="No feed items yet" description="Posts from your peers will appear as activity picks up." />
          )}

          {/* Infinite scroll target */}
          <div ref={observerTarget} className="py-8 text-center">
            {isLoading && <p className="text-[var(--text-secondary)]">Loading more...</p>}
            {!hasMore && feed.length > 0 && (
              <p className="text-[var(--text-secondary)]">No more items</p>
            )}
          </div>
        </div>

        <aside className="hidden h-fit rounded-[var(--radius)] border border-[var(--border)] bg-white p-5 shadow-[var(--shadow-sm)] xl:block">
          <h3 className="text-sm font-semibold text-[var(--text-primary)]">Suggestions</h3>
          <p className="mt-2 text-sm text-[var(--text-secondary)]">Join teams, follow active students, and engage with posts to improve visibility.</p>
        </aside>
      </section>
    </MainLayout>
  );
}
