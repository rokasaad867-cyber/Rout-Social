import { useCallback, useEffect, useState } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { postApi } from "../api/services";
import { errorMessage } from "../api/client";
import PostCard from "../components/PostCard";
import CommentSection from "../components/CommentSection";
import { PostSkeleton } from "../components/Loader";
export default function PostDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const data = await postApi.one(id);
      setPost(data.post);
    } catch (e) {
      setError(errorMessage(e));
    } finally {
      setLoading(false);
    }
  }, [id]);
  useEffect(() => {
    load();
  }, [load]);
  return (
    <div className="space-y-5">
      <Link
        to="/"
        className="inline-flex items-center gap-2 text-sm font-bold text-[#744aa7] hover:underline"
      >
        <ArrowLeft size={17} /> Back to feed
      </Link>
      <div>
        <h1 className="font-display text-3xl font-bold">Post details</h1>
        <p className="mt-1 text-sm text-[#8d7e9b]">
          The story and the conversation around it.
        </p>
      </div>
      {loading ? (
        <PostSkeleton />
      ) : error ? (
        <div role="alert" className="card p-6 text-rose-700">
          {error}
          <button onClick={load} className="ml-3 font-bold underline">
            Try again
          </button>
        </div>
      ) : post ? (
        <>
          <PostCard
            post={post}
            onChanged={(action) =>
              action === "deleted" ? navigate("/") : load()
            }
          />
          <CommentSection postId={id} />
        </>
      ) : (
        <div className="card p-6">Post not found.</div>
      )}
    </div>
  );
}
