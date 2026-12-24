import { Navigate, Route, Routes } from "react-router-dom";
import { useAuth } from "./context/AuthContext";
import Layout from "./components/Layout";
import { Spinner } from "./components/Loader";
import AuthPage from "./pages/AuthPage";
import FeedPage from "./pages/FeedPage";
import ProfilePage from "./pages/ProfilePage";
import PostDetailPage from "./pages/PostDetailPage";
import SettingsPage from "./pages/SettingsPage";
function Protected() {
  const { token, loading, profileError, refresh } = useAuth();
  if (loading)
    return (
      <div className="flex min-h-screen items-center justify-center text-[#6935ad]">
        <Spinner label="Loading your space" />
      </div>
    );
  if (!token) return <Navigate to="/login" replace />;
  if (profileError)
    return (
      <div
        role="alert"
        className="flex min-h-screen flex-col items-center justify-center gap-4 p-5 text-center text-[#4d2b78]"
      >
        <p>{profileError}</p>
        <button
          className="btn-primary"
          onClick={() => refresh().catch(() => {})}
        >
          Try again
        </button>
      </div>
    );
  return <Layout />;
}
export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<AuthPage mode="login" />} />
      <Route path="/register" element={<AuthPage mode="register" />} />
      <Route element={<Protected />}>
        <Route path="/" element={<FeedPage />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/posts/:id" element={<PostDetailPage />} />
        <Route path="/settings" element={<SettingsPage />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
