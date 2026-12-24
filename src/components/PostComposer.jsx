import { useEffect, useRef, useState } from "react";
import { ImagePlus, X, Send } from "lucide-react";
import { useSearchParams } from "react-router-dom";
import { postApi } from "../api/services";
import { errorMessage } from "../api/client";
import { useToast } from "../context/ToastContext";
import { useAuth } from "../context/AuthContext";
import Avatar from "./Avatar";
import { Spinner } from "./Loader";
export default function PostComposer({ onCreated, post, onClose }) {
  const { user } = useAuth();
  const toast = useToast();
  const fileRef = useRef(null);
  const textareaRef = useRef(null);
  const [params] = useSearchParams();
  const [body, setBody] = useState(post?.body || "");
  const [image, setImage] = useState(null);
  const [busy, setBusy] = useState(false);
  const [preview, setPreview] = useState("");
  useEffect(() => {
    if (params.get("compose") === "1") textareaRef.current?.focus();
  }, [params]);
  useEffect(() => {
    if (!image) {
      setPreview("");
      return;
    }
    const url = URL.createObjectURL(image);
    setPreview(url);
    return () => URL.revokeObjectURL(url);
  }, [image]);
  async function submit(e) {
    e.preventDefault();
    if (!body.trim() && !image) return;
    setBusy(true);
    try {
      if (post) await postApi.update(post._id, body.trim(), image);
      else await postApi.create(body.trim(), image);
      toast(post ? "Post updated" : "Post shared");
      setBody("");
      setImage(null);
      if (fileRef.current) fileRef.current.value = "";
      onCreated?.();
      onClose?.();
    } catch (error) {
      toast(errorMessage(error), "error");
    } finally {
      setBusy(false);
    }
  }
  return (
    <form onSubmit={submit} className="card animate-rise p-5">
      <div className="flex gap-3">
        <Avatar user={user} />
        <div className="min-w-0 flex-1">
          <label
            htmlFor={post ? "edit-post" : "new-post"}
            className="mb-2 block font-display text-base font-bold"
          >
            {post
              ? "Edit your post"
              : `What's on your mind${user?.name ? `, ${user.name.split(" ")[0]}` : ""}?`}
          </label>
          <textarea
            id={post ? "edit-post" : "new-post"}
            ref={textareaRef}
            value={body}
            onChange={(e) => setBody(e.target.value)}
            rows={post ? 3 : 2}
            maxLength={2000}
            placeholder="Share a thought with your community..."
            className="w-full resize-y rounded-xl border border-transparent bg-[#faf8fd] p-3 text-sm outline-none placeholder:text-[#a89cb5] focus:border-[#c6a8e9]"
          />
        </div>
      </div>
      {preview && (
        <div className="relative mt-3 ml-14 w-fit">
          <img
            src={preview}
            alt="Selected post preview"
            className="max-h-48 max-w-full rounded-xl object-cover"
          />
          <button
            type="button"
            aria-label="Remove selected image"
            onClick={() => {
              setImage(null);
              if (fileRef.current) fileRef.current.value = "";
            }}
            className="absolute right-2 top-2 rounded-full bg-white p-1"
          >
            <X size={15} />
          </button>
        </div>
      )}
      <div className="mt-3 flex items-center justify-between border-t border-[#f0ebf5] pt-3">
        <label className="flex cursor-pointer items-center gap-2 rounded-xl px-3 py-2 text-sm font-bold text-[#7653a5] hover:bg-[#f7f1fc]">
          <ImagePlus size={19} /> <span>Photo</span>
          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            className="sr-only"
            onChange={(e) => setImage(e.target.files?.[0] || null)}
          />
        </label>
        <div className="flex gap-2">
          {onClose && (
            <button
              type="button"
              onClick={onClose}
              className="btn-soft text-sm"
            >
              Cancel
            </button>
          )}
          <button
            type="submit"
            disabled={busy || (!body.trim() && !image)}
            className="btn-primary flex items-center gap-2 text-sm"
          >
            {busy ? (
              <Spinner label="Saving" />
            ) : (
              <>
                <Send size={16} />
                {post ? "Save changes" : "Share post"}
              </>
            )}
          </button>
        </div>
      </div>
    </form>
  );
}
