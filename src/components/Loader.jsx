import { LoaderCircle } from "lucide-react";
export function Spinner({ label = "Loading" }) {
  return (
    <span className="inline-flex items-center gap-2">
      <LoaderCircle size={17} className="animate-spin" />
      {label}
    </span>
  );
}
export function PostSkeleton() {
  return (
    <div className="card space-y-5 p-5">
      <div className="flex items-center gap-3">
        <div className="skeleton h-11 w-11 rounded-full" />
        <div className="space-y-2">
          <div className="skeleton h-3 w-32 rounded" />
          <div className="skeleton h-3 w-20 rounded" />
        </div>
      </div>
      <div className="skeleton h-3 w-full rounded" />
      <div className="skeleton h-3 w-4/5 rounded" />
      <div className="skeleton h-48 w-full rounded-xl" />
    </div>
  );
}
