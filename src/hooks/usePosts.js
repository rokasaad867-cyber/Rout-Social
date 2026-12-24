import { useCallback, useEffect, useState } from "react";
import { errorMessage } from "../api/client";
// A reusable hook for the paginated feed and profile posts.
export function usePosts(fetchPage, key) {
  const [posts, setPosts] = useState([]);
  const [page, setPage] = useState(1);
  const [next, setNext] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const load = useCallback(
    async (number = 1) => {
      setLoading(true);
      setError("");
      try {
        const result = await fetchPage(number);
        setPosts((previous) =>
          number === 1
            ? result.data?.posts || []
            : [...previous, ...(result.data?.posts || [])],
        );
        setPage(number);
        setNext(Boolean(result.meta?.pagination?.nextPage));
      } catch (e) {
        setError(errorMessage(e));
      } finally {
        setLoading(false);
      }
    },
    [fetchPage],
  );
  useEffect(() => {
    load(1);
  }, [load, key]);
  return {
    posts,
    page,
    next,
    loading,
    error,
    reload: () => load(1),
    loadMore: () => load(page + 1),
  };
}
