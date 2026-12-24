import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Heart,
  MessageCircle,
  MoreHorizontal,
  Pencil,
  Trash2,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";
import { postApi } from "../api/services";
import { errorMessage } from "../api/client";
import Avatar from "./Avatar";
import PostComposer from "./PostComposer";
const count = (value) =>
  typeof value === "number" ? value : Array.isArray(value) ? value.length : 0;
export default function PostCard({ post, onChanged }) {
  const { user } = useAuth();
  const toast = useToast();
  const [editing, setEditing] = useState(false);
  const [menu, setMenu] = useState(false);
  const [busy, setBusy] = useState(false);
  const author = post.user || {};
  const own = Boolean(
    user?._id && author?._id && String(user._id) === String(author._id),
  );
  const liked = Boolean(
    user?._id &&
    (post.likes || []).some((id) => String(id) === String(user._id)),
  );
  async function remove() {
    if (!window.confirm("Delete this post?")) return;
    setBusy(true);
    try {
      await postApi.remove(post._id);
      toast("Post deleted");
      onChanged?.("deleted");
    } catch (e) {
      toast(errorMessage(e), "error");
    } finally {
      setBusy(false);
    }
  }
  async function like() {
    setBusy(true);
    try {
      await postApi.like(post._id);
      onChanged?.();
    } catch (e) {
      toast(errorMessage(e), "error");
    } finally {
      setBusy(false);
    }
  }
  const date = post.createdAt
    ? new Date(post.createdAt).toLocaleDateString(undefined, {
        month: "short",
        day: "numeric",
        year: "numeric",
      })
    : "";
  if (editing)
    return (
      <PostComposer
        post={post}
        onCreated={onChanged}
        onClose={() => setEditing(false)}
      />
    );
  return (
    <article className="card animate-rise overflow-hidden">
      <div className="p-5">
        <div className="flex items-start gap-3">
          <Avatar user={author} />
          <div className="min-w-0 flex-1">
            <p className="truncate font-display font-bold">
              {author.name || "Member"}
            </p>
            <p className="text-xs text-[#978aa5]">
              @{author.username || "member"} · {date}
            </p>
          </div>
          {own && (
            <div className="relative">
              <button
                aria-label="Post options"
                aria-expanded={menu}
                onClick={() => setMenu(!menu)}
                className="rounded-full p-2 text-[#8a7d99] hover:bg-[#f6f1fb]"
              >
                <MoreHorizontal size={20} />
              </button>
              {menu && (
                <div className="absolute right-0 top-10 z-10 w-36 rounded-xl border border-[#eee7f5] bg-white p-1 shadow-lg">
                  <button
                    onClick={() => {
                      setEditing(true);
                      setMenu(false);
                    }}
                    className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm hover:bg-[#f7f2fc]"
                  >
                    <Pencil size={15} />
                    Edit
                  </button>
                  <button
                    disabled={busy}
                    onClick={remove}
                    className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-rose-600 hover:bg-rose-50"
                  >
                    <Trash2 size={15} />
                    Delete
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
        {post.body && (
          <p className="mt-4 whitespace-pre-wrap break-words text-[15px] leading-7 text-[#3c3149]">
            {post.body}
          </p>
        )}
        {post.image && (
          <img
            src={post.image}
            alt="Post attachment"
            className="mt-4 max-h-[500px] w-full rounded-2xl bg-[#f4eff9] object-contain"
          />
        )}
      </div>
      <div className="flex items-center gap-5 border-t border-[#f1edf5] px-5 py-3">
        <button
          disabled={busy}
          onClick={like}
          className="flex items-center gap-2 text-sm font-semibold text-[#786b88] hover:text-rose-600"
        >
          <Heart
            size={19}
            className={liked ? "fill-rose-500 text-rose-500" : ""}
          />
          {count(post.likesCount ?? post.likes)}{" "}
          <span className="hidden sm:inline">Likes</span>
        </button>
        <Link
          to={`/posts/${post._id}`}
          className="flex items-center gap-2 text-sm font-semibold text-[#786b88] hover:text-[#6935ad]"
        >
          <MessageCircle size={19} />
          {count(post.commentsCount ?? post.comments)}{" "}
          <span className="hidden sm:inline">Comments</span>
        </Link>
        <Link
          to={`/posts/${post._id}`}
          className="ml-auto text-sm font-bold text-[#6935ad] hover:underline"
        >
          View discussion →
        </Link>
      </div>
    </article>
  );
}
