import { fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type { BaseQueryFn } from "@reduxjs/toolkit/query";
import { clearUser } from "@/features/auth/userSlice";
import { ROUTES } from "../routes";

const BASE_URL =
  import.meta.env.VITE_BACKEND_BASE_URL || "http://localhost:8000";

const rawBaseQuery = fetchBaseQuery({
  baseUrl: `${BASE_URL}/api`,
  prepareHeaders: (headers, api) => {
    // Get the URL from the api object
    const args = api.arg;
    const url = typeof args === 'string' ? args : args?.url || '';
    
    // Check if this is a public endpoint
    const isPublicEndpoint = 
      url.includes("/public/all/") || 
      url.includes("/public-page") || 
      url.includes("/public") ||
      api.endpoint === "signIn" || 
      api.endpoint === "register";
    
    if (!isPublicEndpoint) {
      const token = sessionStorage.getItem("token");
      if (token) {
        headers.set("Authorization", `Bearer ${token}`);
      }
    }
    return headers;
  },
});

// Wrapper to handle 401 errors globally
const customBaseQuery: BaseQueryFn = async (args, api, extraOptions) => {
  const result = await rawBaseQuery(args, api, extraOptions);

  if (result.error && result.error.status === 401) {
    // Remove token and user data
    sessionStorage.removeItem("token");
    api.dispatch(clearUser());
    // Optionally, redirect to login
    window.location.href = ROUTES.LOGIN;
  }

  return result;
};

export default customBaseQuery;
