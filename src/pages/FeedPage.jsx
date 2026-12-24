import { useCallback } from "react";
import { Sparkles, RefreshCw } from "lucide-react";
import { postApi } from "../api/services";
import { usePosts } from "../hooks/usePosts";
import PostComposer from "../components/PostComposer";
import PostCard from "../components/PostCard";
import { PostSkeleton, Spinner } from "../components/Loader";
export default function FeedPage() {
  const fetchPage = useCallback((page) => postApi.feed(page), []);
  const { posts, next, loading, error, reload, loadMore } = usePosts(
    fetchPage,
    "feed",
  );
  return (
    <div className="space-y-5">
      <div className="flex items-end justify-between">
        <div>
          <p className="mb-1 flex items-center gap-2 text-xs font-bold uppercase tracking-[.17em] text-[#9368c4]">
            <Sparkles size={14} /> Your community
          </p>
          <h1 className="font-display text-3xl font-bold">Home feed</h1>
          <p className="mt-1 text-sm text-[#8d7e9b]">
            Fresh thoughts from around the community.
          </p>
        </div>
        <button
          aria-label="Refresh feed"
          onClick={reload}
          className="rounded-xl bg-white p-2.5 text-[#7548ab] shadow-sm hover:bg-[#f0e8fa]"
        >
          <RefreshCw size={18} />
        </button>
      </div>
      <PostComposer onCreated={reload} />
      <div className="flex items-center gap-3 pt-2">
        <h2 className="font-display text-lg font-bold">Latest posts</h2>
        <span className="h-px flex-1 bg-[#e8e0f0]" />
      </div>
      {loading && !posts.length ? (
        <>
          <PostSkeleton />
          <PostSkeleton />
        </>
      ) : error ? (
        <div role="alert" className="card p-6 text-sm text-rose-700">
          {error}
          <button onClick={reload} className="ml-3 font-bold underline">
            Try again
          </button>
        </div>
      ) : posts.length ? (
        posts.map((post) => (
          <PostCard key={post._id} post={post} onChanged={reload} />
        ))
      ) : (
        <div className="card p-9 text-center">
          <Sparkles className="mx-auto mb-3 text-[#a987d2]" />
          <h3 className="font-display text-xl font-bold">A fresh beginning</h3>
          <p className="mt-2 text-sm text-[#8d8199]">
            No posts yet. Share the first thought with your community.
          </p>
        </div>
      )}
      {next && (
        <button
          disabled={loading}
          onClick={loadMore}
          className="btn-soft mx-auto block"
        >
          {loading ? <Spinner label="Loading" /> : "Load more posts"}
        </button>
      )}
      <p className="pt-3 text-center text-xs text-[#aaa0b4]">
        Made with care for your community
      </p>
    </div>
  );
}
