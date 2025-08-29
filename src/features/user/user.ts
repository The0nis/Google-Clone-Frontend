import customBaseQuery from "@/helper/customBaseQuery";
import type { UpdatePassword } from "@/types";
import { createApi } from "@reduxjs/toolkit/query/react";

export const userApi = createApi({
  reducerPath: "userApi",
  baseQuery: customBaseQuery,
  tagTypes: ["users"],
  endpoints: (build) => ({
    updatePassword: build.mutation<any, Partial<UpdatePassword>>({
      query: (data: UpdatePassword) => ({
        url: `/users/${data.username}/password`,
        method: "PUT",
        body: {
          oldPassword: data.oldPassword,
          newPassword: data.newPassword,
        },
      }),
      invalidatesTags: ["users"],
    }),
    deleteAccount: build.mutation<any, Partial<{ username: string }>>({
      query: ({ username }) => ({
        url: `/users/${username}`,
        method: "DELETE",
      }),
      invalidatesTags: ["users"],
    }),
  }),
});

export const { useUpdatePasswordMutation, useDeleteAccountMutation } = userApi;
