import { useCallback, useEffect, useState } from "react";
import { Pencil, Send, Trash2 } from "lucide-react";
import { commentApi } from "../api/services";
import { errorMessage } from "../api/client";
import { useToast } from "../context/ToastContext";
import { useAuth } from "../context/AuthContext";
import Avatar from "./Avatar";
import { Spinner } from "./Loader";
export default function CommentSection({ postId }) {
  const { user } = useAuth();
  const toast = useToast();
  const [comments, setComments] = useState([]);
  const [page, setPage] = useState(1);
  const [more, setMore] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const [editId, setEditId] = useState(null);
  const [editText, setEditText] = useState("");
  const load = useCallback(
    async (number = 1) => {
      setLoading(true);
      setError("");
      try {
        const result = await commentApi.list(postId, number);
        setComments((previous) =>
          number === 1
            ? result.data?.comments || []
            : [...previous, ...(result.data?.comments || [])],
        );
        setPage(number);
        setMore(Boolean(result.meta?.pagination?.nextPage));
      } catch (e) {
        setError(errorMessage(e));
      } finally {
        setLoading(false);
      }
    },
    [postId],
  );
  useEffect(() => {
    load(1);
  }, [load]);
  async function create(e) {
    e.preventDefault();
    if (!text.trim()) return;
    setBusy(true);
    try {
      await commentApi.create(postId, text.trim());
      setText("");
      toast("Comment added");
      await load(1);
    } catch (e) {
      toast(errorMessage(e), "error");
    } finally {
      setBusy(false);
    }
  }
  async function update(e) {
    e.preventDefault();
    if (!editText.trim()) return;
    setBusy(true);
    try {
      await commentApi.update(postId, editId, editText.trim());
      setEditId(null);
      toast("Comment updated");
      await load(1);
    } catch (e) {
      toast(errorMessage(e), "error");
    } finally {
      setBusy(false);
    }
  }
  async function remove(id) {
    if (!window.confirm("Delete this comment?")) return;
    setBusy(true);
    try {
      await commentApi.remove(postId, id);
      toast("Comment deleted");
      await load(1);
    } catch (e) {
      toast(errorMessage(e), "error");
    } finally {
      setBusy(false);
    }
  }
  return (
    <section className="card p-5 sm:p-6">
      <h2 className="font-display text-xl font-bold">Conversation</h2>
      <p className="mt-1 text-sm text-[#9486a2]">Join the discussion.</p>
      <form onSubmit={create} className="mt-5 flex items-start gap-3">
        <Avatar user={user} size="sm" />
        <label htmlFor="comment-text" className="sr-only">
          Write a comment
        </label>
        <input
          id="comment-text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          maxLength={1000}
          placeholder="Write a thoughtful comment..."
          className="field min-w-0 flex-1 text-sm"
        />
        <button
          disabled={busy || !text.trim()}
          aria-label="Post comment"
          className="btn-primary mt-0.5 p-3"
        >
          <Send size={18} />
        </button>
      </form>
      <div className="mt-6 space-y-5">
        {loading && !comments.length ? (
          <p className="text-sm text-[#9385a1]">
            <Spinner label="Loading comments" />
          </p>
        ) : error ? (
          <p role="alert" className="text-sm text-rose-700">
            {error}{" "}
            <button onClick={() => load(1)} className="font-bold underline">
              Retry
            </button>
          </p>
        ) : comments.length ? (
          comments.map((comment) => {
            const author = comment.commentCreator || {};
            const own = Boolean(
              user?._id && String(user._id) === String(author?._id),
            );
            return (
              <div key={comment._id} className="flex items-start gap-3">
                <Avatar user={author} size="sm" />
                <div className="min-w-0 flex-1 rounded-2xl bg-[#f8f5fc] p-3.5">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <p className="font-display text-sm font-bold">
                        {author.name || "Member"}
                      </p>
                      <p className="text-xs text-[#9c90a8]">
                        @{author.username || "member"}
                      </p>
                    </div>
                    {own && (
                      <div className="flex gap-1">
                        <button
                          title="Edit comment"
                          aria-label="Edit comment"
                          onClick={() => {
                            setEditId(comment._id);
                            setEditText(comment.content || "");
                          }}
                          className="rounded-lg p-1.5 text-[#8467a5] hover:bg-white"
                        >
                          <Pencil size={15} />
                        </button>
                        <button
                          title="Delete comment"
                          aria-label="Delete comment"
                          disabled={busy}
                          onClick={() => remove(comment._id)}
                          className="rounded-lg p-1.5 text-rose-500 hover:bg-white"
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                    )}
                  </div>
                  {editId === comment._id ? (
                    <form onSubmit={update} className="mt-2 space-y-2">
                      <label className="sr-only" htmlFor="edit-comment">
                        Edit comment
                      </label>
                      <input
                        id="edit-comment"
                        value={editText}
                        onChange={(e) => setEditText(e.target.value)}
                        className="field bg-white text-sm"
                      />
                      <div className="flex gap-2">
                        <button
                          disabled={busy || !editText.trim()}
                          className="btn-primary text-xs"
                        >
                          Save
                        </button>
                        <button
                          type="button"
                          onClick={() => setEditId(null)}
                          className="btn-soft text-xs"
                        >
                          Cancel
                        </button>
                      </div>
                    </form>
                  ) : (
                    <p className="mt-2 whitespace-pre-wrap break-words text-sm leading-6 text-[#4c4058]">
                      {comment.content}
                    </p>
                  )}
                  {comment.image && (
                    <img
                      src={comment.image}
                      alt="Comment attachment"
                      className="mt-3 max-h-64 rounded-xl object-contain"
                    />
                  )}
                </div>
              </div>
            );
          })
        ) : (
          <p className="rounded-2xl bg-[#f9f6fc] p-6 text-center text-sm text-[#988aa7]">
            No comments yet. Start the conversation.
          </p>
        )}
        {more && (
          <button
            disabled={loading}
            onClick={() => load(page + 1)}
            className="btn-soft mx-auto block text-sm"
          >
            {loading ? <Spinner label="Loading" /> : "Load more comments"}
          </button>
        )}
      </div>
    </section>
  );
}
