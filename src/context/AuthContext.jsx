import { createContext, useContext, useEffect, useState } from "react";
import { authApi } from "../api/services";
import { errorMessage } from "../api/errors";
const AuthContext = createContext(null);
export const useAuth = () => useContext(AuthContext);
export function AuthProvider({ children }) {
  const [token, setToken] = useState(() =>
    localStorage.getItem("social_connect_token"),
  );
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(Boolean(token));
  const [profileError, setProfileError] = useState("");
  useEffect(() => {
    if (!token) {
      setUser(null);
      setLoading(false);
      return;
    }
    let active = true;
    authApi
      .profile()
      .then((data) => {
        if (active) {
          setUser(data.user);
          setProfileError("");
        }
      })
      .catch((error) => {
        if (!active) return;
        if (error?.response?.status === 401) logout();
        else setProfileError(errorMessage(error));
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [token]);
  function acceptSession(data) {
    setProfileError("");
    localStorage.setItem("social_connect_token", data.token);
    setToken(data.token);
    setUser(data.user);
  }
  function logout() {
    localStorage.removeItem("social_connect_token");
    setToken(null);
    setUser(null);
  }
  async function signin(values) {
    acceptSession(await authApi.signin(values));
  }
  async function signup(values) {
    acceptSession(await authApi.signup(values));
  }
  async function refresh() {
    try {
      const data = await authApi.profile();
      setUser(data.user);
      setProfileError("");
    } catch (error) {
      setProfileError(errorMessage(error));
      throw error;
    }
  }
  async function changePassword(values) {
    const data = await authApi.changePassword(values);
    if (data.token) {
      localStorage.setItem("social_connect_token", data.token);
      setToken(data.token);
    }
  }
  return (
    <AuthContext.Provider
      value={{
        token,
        user,
        loading,
        profileError,
        signin,
        signup,
        logout,
        refresh,
        changePassword,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
