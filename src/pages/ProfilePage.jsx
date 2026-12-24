import { useCallback, useRef, useState } from "react";
import { Camera, CalendarDays, Mail, AtSign } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";
import { errorMessage } from "../api/client";
import { authApi, postApi } from "../api/services";
import { usePosts } from "../hooks/usePosts";
import Avatar from "../components/Avatar";
import PostCard from "../components/PostCard";
import { PostSkeleton, Spinner } from "../components/Loader";
export default function ProfilePage() {
  const { user, refresh } = useAuth();
  const toast = useToast();
  const fileRef = useRef(null);
  const [uploading, setUploading] = useState(false);
  const fetchPage = useCallback(
    (page) => postApi.mine(user?._id, page),
    [user?._id],
  );
  const { posts, next, loading, error, reload, loadMore } = usePosts(
    fetchPage,
    user?._id,
  );
  async function upload(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      await authApi.uploadPhoto(file);
      await refresh();
      toast("Profile photo updated");
    } catch (err) {
      toast(errorMessage(err), "error");
    } finally {
      setUploading(false);
      if (fileRef.current) fileRef.current.value = "";
    }
  }
  return (
    <div className="space-y-6">
      <section className="card overflow-hidden">
        <div className="relative h-34 bg-gradient-to-r from-[#cab1ec] via-[#9d73d4] to-[#5d3395] sm:h-46">
          <div
            className="absolute inset-0 opacity-30"
            style={{
              backgroundImage:
                "radial-gradient(circle at 15% 25%, white 0 2px, transparent 3px), radial-gradient(circle at 70% 60%, white 0 3px, transparent 4px)",
              backgroundSize: "100px 90px",
            }}
          />
        </div>
        <div className="px-5 pb-6 sm:px-7">
          <div className="relative -mt-12 mb-4 flex items-end justify-between">
            <Avatar user={user} size="xl" />
            <label className="btn-soft flex cursor-pointer items-center gap-2 text-sm">
              <Camera size={17} />
              {uploading ? <Spinner label="Uploading" /> : "Change photo"}
              <input
                ref={fileRef}
                type="file"
                accept="image/*"
                className="sr-only"
                disabled={uploading}
                onChange={upload}
              />
            </label>
          </div>
          <h1 className="font-display text-3xl font-bold">
            {user?.name || "My profile"}
          </h1>
          <p className="mt-1 text-[#8b7b9b]">@{user?.username || "member"}</p>
          <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm text-[#796d88]">
            <span className="flex items-center gap-2">
              <Mail size={16} />
              {user?.email}
            </span>
            {user?.dateOfBirth && (
              <span className="flex items-center gap-2">
                <CalendarDays size={16} />
                {new Date(user.dateOfBirth).toLocaleDateString()}
              </span>
            )}
            <span className="flex items-center gap-2">
              <AtSign size={16} />
              Social Connect member
            </span>
          </div>
        </div>
      </section>
      <div>
        <h2 className="mb-4 font-display text-xl font-bold">My posts</h2>
        <div className="space-y-5">
          {loading && !posts.length ? (
            <>
              <PostSkeleton />
              <PostSkeleton />
            </>
          ) : error ? (
            <div role="alert" className="card p-5 text-sm text-rose-700">
              {error}
              <button className="ml-3 font-bold underline" onClick={reload}>
                Try again
              </button>
            </div>
          ) : posts.length ? (
            posts.map((post) => (
              <PostCard key={post._id} post={post} onChanged={reload} />
            ))
          ) : (
            <div className="card p-8 text-center text-sm text-[#8c7d9b]">
              Your posts will appear here once you share one.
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
        </div>
      </div>
    </div>
  );
}
