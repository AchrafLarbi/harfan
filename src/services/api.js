import { store } from "../store/store";
import {
  loginStart,
  loginSuccess,
  loginFailure,
  signupStart,
  signupSuccess,
  signupFailure,
} from "../store/slices/authSlice";

import {
  apiCallStart,
  apiCallSuccess,
  apiCallFailure,
} from "../store/slices/apiSlice";
import { demoUsers, MOCK_TOKEN } from "../data/staticData";

// Helper function to decode JWT token (kept for compatibility)
export const decodeJWT = (token) => {
  try {
    const base64Url = token.split(".")[1];
    const base64 = base64Url.replace(/-/g, "+").replace(/_/g, "/");
    const jsonPayload = decodeURIComponent(
      atob(base64)
        .split("")
        .map(function (c) {
          return "%" + ("00" + c.charCodeAt(0).toString(16)).slice(-2);
        })
        .join("")
    );
    return JSON.parse(jsonPayload);
  } catch (error) {
    console.error("Error decoding JWT:", error);
    return null;
  }
};

// API Configuration (kept for compatibility)
const API_CONFIG = {
  baseURL: "http://localhost:8000/",
  version: "v1",
  timeout: 10000,
};

// Authentication API calls — uses static/mock data
export const authAPI = {
  // Login user
  login: async (credentials) => {
    const { dispatch } = store;

    try {
      dispatch(loginStart());
      dispatch(apiCallStart());

      // Simulate network delay
      await new Promise((resolve) => setTimeout(resolve, 500));

      // Find matching demo user by email
      const demoUser = Object.values(demoUsers).find(
        (u) => u.email === credentials.email
      );

      if (!demoUser || demoUser.password !== credentials.password) {
        throw new Error("البريد الإلكتروني أو كلمة المرور غير صحيحة");
      }

      const user = { ...demoUser.user };

      // Role verification (skip for admin)
      if (
        user.role !== "admin" &&
        !user.is_superuser &&
        credentials.role &&
        user.role !== credentials.role
      ) {
        throw new Error(
          `هذا الحساب مخصص لـ ${
            user.role === "teacher" ? "المعلمين" : "الطلاب"
          } فقط`
        );
      }

      // Store user info
      localStorage.setItem("harfan_token", MOCK_TOKEN);
      localStorage.setItem("harfan_user", JSON.stringify(user));

      dispatch(
        loginSuccess({
          user,
          token: MOCK_TOKEN,
        })
      );
      dispatch(apiCallSuccess());

      return {
        access: MOCK_TOKEN,
        user,
      };
    } catch (error) {
      dispatch(loginFailure(error.message));
      dispatch(apiCallFailure(error.message));
      throw error;
    }
  },

  // Signup user
  signup: async (userData) => {
    const { dispatch } = store;

    try {
      dispatch(signupStart());
      dispatch(apiCallStart());

      // Simulate network delay
      await new Promise((resolve) => setTimeout(resolve, 500));

      const email =
        userData instanceof FormData ? userData.get("email") : userData.email;
      const firstName =
        userData instanceof FormData
          ? userData.get("first_name")
          : userData.firstName || userData.first_name;
      const lastName =
        userData instanceof FormData
          ? userData.get("last_name")
          : userData.lastName || userData.last_name;
      const role =
        userData instanceof FormData ? userData.get("role") : userData.role;

      const newUser = {
        id: Date.now(),
        email,
        first_name: firstName,
        last_name: lastName,
        role: role || "student",
        is_active: true,
      };

      dispatch(
        signupSuccess({
          user: {
            id: newUser.id,
            email: newUser.email,
            firstName: newUser.first_name,
            lastName: newUser.last_name,
            role: newUser.role,
            isActive: newUser.is_active,
          },
          token: null,
        })
      );
      dispatch(apiCallSuccess());

      return newUser;
    } catch (error) {
      console.error("Signup error:", error);
      dispatch(signupFailure(error.message));
      dispatch(apiCallFailure(error.message));
      throw error;
    }
  },

  // Logout user
  logout: async () => {
    const { dispatch } = store;
    localStorage.removeItem("harfan_user");
    localStorage.removeItem("harfan_token");
    dispatch({ type: "auth/logout" });
  },

  // Verify email — mock success
  verifyEmail: async (_token) => {
    await new Promise((resolve) => setTimeout(resolve, 300));
    return { message: "تم التحقق من البريد الإلكتروني بنجاح" };
  },

  // Refresh token — mock
  refreshToken: async () => {
    return MOCK_TOKEN;
  },

  // Request password reset — mock success
  requestPasswordReset: async (_email) => {
    await new Promise((resolve) => setTimeout(resolve, 300));
    return { message: "تم إرسال رابط إعادة تعيين كلمة المرور" };
  },

  // Reset password — mock success
  resetPassword: async (_newPassword, _encodedPk, _token) => {
    await new Promise((resolve) => setTimeout(resolve, 300));
    return { message: "تم تغيير كلمة المرور بنجاح" };
  },
};

// User API calls — mock
export const userAPI = {
  getProfile: async () => {
    const userStr = localStorage.getItem("harfan_user");
    if (userStr) return JSON.parse(userStr);
    throw new Error("لم يتم تسجيل الدخول");
  },

  updateProfile: async (userData) => {
    await new Promise((resolve) => setTimeout(resolve, 300));
    const updatedUser = { ...userData };
    localStorage.setItem("harfan_user", JSON.stringify(updatedUser));
    return updatedUser;
  },

  changePassword: async (_passwordData) => {
    await new Promise((resolve) => setTimeout(resolve, 300));
    return { message: "تم تغيير كلمة المرور بنجاح" };
  },
};

// Export configuration for compatibility
export { API_CONFIG };

export const initializeAPI = (baseURL) => {
  API_CONFIG.baseURL = baseURL;
};

// Restore user session from localStorage
export const restoreUserSession = () => {
  const { dispatch } = store;
  try {
    const token = localStorage.getItem("harfan_token");
    const userStr = localStorage.getItem("harfan_user");

    if (token && userStr) {
      const user = JSON.parse(userStr);
      dispatch(loginSuccess({ user, token }));
    }
  } catch (error) {
    console.error("Failed to restore user session:", error);
    localStorage.removeItem("harfan_user");
    localStorage.removeItem("harfan_token");
  }
};

// Clear all authentication data
export const clearAuthData = () => {
  localStorage.removeItem("harfan_user");
  localStorage.removeItem("harfan_token");
  const { dispatch } = store;
  dispatch({ type: "auth/logout" });
};

// Initialize auth on startup
export const initializeAuth = () => {
  restoreUserSession();
};
