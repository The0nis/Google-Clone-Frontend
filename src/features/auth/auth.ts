import type { SignResponse, User } from "@/types";
import { createApi } from "@reduxjs/toolkit/query/react";
import { setUser } from "./userSlice";
import customBaseQuery from "@/helper/customBaseQuery";

export const authApi = createApi({
  reducerPath: "authApi",
  baseQuery: customBaseQuery,
  tagTypes: ["auth"],
  endpoints: (build) => ({
    register: build.mutation<User, Partial<User>>({
      query: (user: User) => ({
        url: `/auth/signup`,
        method: "POST",
        body: user,
        // eslint-disable-next-line @typescript-eslint/require-await
        responseHandler: async (response: any) => response.text(),
      }),
      invalidatesTags: ["auth"],
    }),
    signIn: build.mutation<SignResponse, Partial<SignResponse>>({
      query: (user: any) => ({
        url: `/auth/login`,
        method: "POST",
        body: user,
        // responseHandler: async (response) => response.text(),
      }),
      async onQueryStarted(_arg, { queryFulfilled, dispatch }) {
        try {
          const { data } = await queryFulfilled;

          // Save the token in sessionStorage
          sessionStorage.setItem("token", data?.token);

          // Save the user data in the Redux store
          dispatch(setUser(data.user));
        } catch (error) {
          console.error("Login failed:", error);
        }
      },
      invalidatesTags: ["auth"],
    }),
    logout: build.mutation<User, { username: string }>({
      query: (body) => ({
        url: `/auth/logout`,
        method: "POST",
        body,
        headers: { "Content-Type": "application/json" },
        // eslint-disable-next-line @typescript-eslint/require-await
        responseHandler: async (response: any) => response.text(),
      }),
      invalidatesTags: ["auth"],
    }),
  }),
});

export const { useRegisterMutation, useSignInMutation, useLogoutMutation } =
  authApi;
