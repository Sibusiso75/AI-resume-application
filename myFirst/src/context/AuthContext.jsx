
import {
  createContext,
  useEffect,
  useState,
} from "react";

import {
  registerUser,
  loginUser,
  getCurrentUser,
} from "../services/authService";

export const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  const [token, setToken] = useState(() =>
    localStorage.getItem("matchlens_token")
  );

  const [loading, setLoading] = useState(true);

  // Validate saved authentication token
  useEffect(() => {
    let isMounted = true;

    const checkAuth = async () => {
      if (!token) {
        setUser(null);
        setLoading(false);
        return;
      }

      setLoading(true);

      try {
        const data = await getCurrentUser(token);

        if (isMounted) {
          setUser(data.user);
        }
      } catch (error) {
        console.error(
          "Authentication Error:",
          error.message
        );

        if (isMounted) {
          localStorage.removeItem("matchlens_token");
          setToken(null);
          setUser(null);
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    checkAuth();

    return () => {
      isMounted = false;
    };
  }, [token]);

  // Register
  const register = async (userData) => {
    const data = await registerUser(userData);

    localStorage.setItem(
      "matchlens_token",
      data.token
    );

    setUser(data.user);
    setToken(data.token);

    return data;
  };

  // Login
  const login = async (credentials) => {
    const data = await loginUser(credentials);

    localStorage.setItem(
      "matchlens_token",
      data.token
    );

    setUser(data.user);
    setToken(data.token);

    return data;
  };

  // Logout
  const logout = () => {
    localStorage.removeItem("matchlens_token");

    setUser(null);
    setToken(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        loading,
        isAuthenticated: Boolean(user && token),
        register,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};


