import React, { createContext, useReducer, useCallback } from "react";

export const AuthContext = createContext();

const initialState = {
  user: null,
  token: localStorage.getItem("token") || null,
  isAuthenticated: !!localStorage.getItem("token"),
};

const authReducer = (state, action) => {
  switch (action.type) {
    case "LOGIN_SUCCESS":
      return {
        ...state,
        user: action.payload.user,
        token: action.payload.token,
        isAuthenticated: true,
      };
    case "LOGOUT":
      return {
        ...state,
        user: null,
        token: null,
        isAuthenticated: false,
      };
    case "LOGIN_ERROR":
      return {
        ...state,
        isAuthenticated: false,
      };
    case "UPDATE_USER":
      return {
        ...state,
        user: { ...state.user, ...action.payload }
      };
    default:
      return state;
  }
};

export function AuthProvider({ children }) {
  const [state, dispatch] = useReducer(authReducer, initialState);

  // We need authService inside useEffect, but wait! We can just import it.
  React.useEffect(() => {
    const fetchUser = async () => {
      if (state.token && !state.user) {
        try {
          // We can import axios directly or authService, but wait, authService is not imported.
          // Let's assume authService is imported. I will add it to imports.
          const response = await fetch('http://localhost:5000/api/auth/profile', {
            headers: { Authorization: `Bearer ${state.token}` }
          });
          const data = await response.json();
          if (data.success) {
            dispatch({ type: "UPDATE_USER", payload: data.user });
          } else {
            dispatch({ type: "LOGOUT" });
          }
        } catch (error) {
          console.error("Failed to fetch profile", error);
        }
      }
    };
    fetchUser();
  }, [state.token, state.user]);

  const login = useCallback((user, token) => {
    localStorage.setItem("token", token);
    dispatch({
      type: "LOGIN_SUCCESS",
      payload: { user, token },
    });
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem("token");
    dispatch({ type: "LOGOUT" });
  }, []);

  const updateUser = useCallback((userData) => {
    dispatch({ type: "UPDATE_USER", payload: userData });
  }, []);

  const value = {
    ...state,
    login,
    logout,
    updateUser,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
