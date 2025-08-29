import customBaseQuery from "@/helper/customBaseQuery";
import { createApi } from "@reduxjs/toolkit/query/react";

export const filesApi = createApi({
  reducerPath: "filesApi",
  baseQuery: customBaseQuery,
  tagTypes: ["files"],
  endpoints: (build) => ({
    getFiles: build.query<any, Partial<{ username: string }>>({
      query: ({ username }) => ({
        url: `/files/${username}`,
      }),
      providesTags: ["files"], // Ensures list is refetched after mutation
    }),
    getUsers: build.query<any, Partial<{}>>({
      query: () => ({
        url: `/users/info`,
      }),
      providesTags: ["files"], // Ensures list is refetched after mutation
    }),
    getPublicFolders: build.query<any, Partial<{ username: string }>>({
      query: ({ username }) => ({
        url: `/public/folders/${username}`,
      }),
      providesTags: ["files"], // Ensures list is refetched after mutation
    }),
    getPublicFiles: build.query<any, Partial<{ username: string }>>({
      query: ({ username }) => ({
        url: `/public/files/${username}`,
      }),
      providesTags: ["files"], // Ensures list is refetched after mutation
    }),
    getFolders: build.query<any, Partial<{ username: string }>>({
      query: ({ username }) => ({
        url: `/folders/${username}`,
      }),
      providesTags: ["files"],
    }),
    getTrashedFiles: build.query<any, Partial<{ username: string }>>({
      query: ({ username }) => ({
        url: `/files/${username}/trashed`,
      }),
      providesTags: ["files"],
    }),
    getTrashedFolders: build.query<any, Partial<{ username: string }>>({
      query: ({ username }) => ({
        url: `/folders/${username}/trashed`,
      }),
      providesTags: ["files"],
    }),
    getSubFilesFolders: build.query<
      any,
      Partial<{ username: string; folderName: string }>
    >({
      query: ({ username, folderName }) => ({
        url: `/folders/${username}/${folderName}/contents`,
      }),
      providesTags: ["files"],
    }),
    createFolder: build.mutation<
      any,
      Partial<{
        folderName: string;
        parentFolder: string;
        username: string;
      }>
    >({
      query: (data) => ({
        url: `/folders/create/${data?.username}`,
        method: "POST",
        body: {
          folderName: data?.folderName,
          parentFolder: data?.parentFolder,
        },
      }),
      invalidatesTags: ["files"],
    }),
    renameFolder: build.mutation<
      any,
      Partial<{
        newfolderName: string;
        oldFolderName: string;
        username: string;
        folderPath: string
      }>
    >({
      query: (data) => ({
        url: `/folders/${data?.username}/rename`,
        method: "PUT",
        body: {
          newName: data?.newfolderName,
          folderPath: data?.folderPath
        },
      }),
      invalidatesTags: ["files"],
    }),
    renameFile: build.mutation<
      any,
      Partial<{
        newName: string;
        fileId: string | number;
        username: string;
      }>
    >({
      query: (data) => ({
        url: `/files/${data?.username}/rename/${data?.fileId}`,
        method: "PUT",
        body: {
          newName: data?.newName,
        },
      }),
      invalidatesTags: ["files"],
    }),
    restoreFile: build.mutation<
      any,
      Partial<{
        fileId: number | null | string;
        username: string;
      }>
    >({
      query: (data) => ({
        url: `/files/${data?.username}/restore/${data?.fileId}`,
        method: "PUT",
      }),
      invalidatesTags: ["files"],
    }),
    restoreFolder: build.mutation<
      any,
      Partial<{
        folderName: number;
        username: string;
      }>
    >({
      query: ({ username, folderName }) => ({
        url: `/folders/${username}/restore?path=${folderName}`,
        method: "PUT",
      }),
      invalidatesTags: ["files"],
    }),
    deleteFileForever: build.mutation<
      any,
      Partial<{
        fileId: number;
        username: string;
      }>
    >({
      query: (data) => ({
        url: `/files/${data?.username}/delete-forever/${data?.fileId}`,
        method: "DELETE",
      }),
      invalidatesTags: ["files"],
    }),
    deleteFolderForever: build.mutation<
      any,
      Partial<{
        folderName: number;
        username: string;
      }>
    >({
      query: (data) => ({
        url: `/folders/${data?.username}/delete-forever?path=${data?.folderName}`,
        method: "DELETE",
      }),
      invalidatesTags: ["files"],
    }),

    deleteFolder: build.mutation<
      any,
      Partial<{
        newfolderName: string;
        oldFolderName: string;
        username: string;
      }>
    >({
      query: (data) => ({
        url: `/folders/delete/${data?.username}/${data?.oldFolderName}`,
        method: "PUT",
        body: {
          newfolderName: data?.newfolderName,
        },
      }),
      invalidatesTags: ["files"],
    }),
    moveFolderToTrash: build.mutation<
      any,
      Partial<{
        folderName: string;
        username: string;
      }>
    >({
      query: (data) => ({
        url: `/folders/${data.username}/trash?path=${data.folderName}`,
        method: "PUT",
      }),
      invalidatesTags: ["files"],
    }),
    moveFileToTrash: build.mutation<
      any,
      Partial<{
        fileID: string;
        username: string;
      }>
    >({
      query: (data) => ({
        url: `/files/${data.username}/trash/${data.fileID}`,
        method: "PUT",
      }),
      invalidatesTags: ["files"],
    }),
    uploadFile: build.mutation<
      any,
      Partial<{
        fileId: number;
        username: string;
      }>
    >({
      query: (data) => ({
        url: `/files/upload/${data?.username}`,
        method: "POST",
        body: {
          fileId: data?.fileId,
        },
      }),
      invalidatesTags: ["files"],
    }),
    shareFolders: build.mutation<
      any,
      Partial<{
        folderName: string;
        username: string;
        users: string[];
      }>
    >({
      query: ({ username, folderName, users }) => ({
        url: `/folders/${username}/${folderName}/share`,
        method: "POST",
        body: {
          usernames: users
        },
      }),
      invalidatesTags: ["files"],
    }),
    shareFiles: build.mutation<
      any,
      Partial<{
        fileId: number | string;
        username: string;
        users: string[];
      }>
    >({
      query: ({ username, fileId, users }) => ({
        url: `/files/${username}/share/${fileId}`,
        method: "POST",
        body: {
          usernames: users
        },
      }),
      invalidatesTags: ["files"],
    }),
    updateFilePrivacy: build.mutation<
      any,
      Partial<{
        fileId: number | string;
        username: string;
        privacy: string;
      }>
    >({
      query: ({ username, fileId, privacy }) => ({
        url: `/files/${username}/${fileId}/privacy`,
        method: "PUT",
        body: {
          privacy
        },
      }),
      invalidatesTags: ["files"],
    }),
    updateFolderPrivacy: build.mutation<
      any,
      Partial<{
        folderName: string;
        username: string;
        privacy: string;
      }>
    >({
      query: ({ username, folderName, privacy }) => ({
        url: `/folders/${username}/${folderName}/privacy`,
        method: "PUT",
        body: {
          privacy
        },
      }),
      invalidatesTags: ["files"],
    }),
    getSharedWithMe: build.query<any, { username: string; currentUser: string }>({
      query: ({ username, currentUser }) => ({
        url: `/public/all/${username}`,
        headers: { 'X-Current-User': currentUser },
      }),
      providesTags: ["files"],
    }),
  }),
});

export const {
  useGetFilesQuery,
  useCreateFolderMutation,
  useGetFoldersQuery,
  useGetSubFilesFoldersQuery,
  useRenameFolderMutation,
  useDeleteFolderMutation,
  useShareFoldersMutation,
  useGetPublicFoldersQuery,
  useGetPublicFilesQuery,
  useMoveFileToTrashMutation,
  useMoveFolderToTrashMutation,
  useGetTrashedFilesQuery,
  useRestoreFileMutation,
  useRestoreFolderMutation,
  useGetTrashedFoldersQuery,
  useDeleteFileForeverMutation,
  useDeleteFolderForeverMutation,
  useGetUsersQuery,
  useShareFilesMutation,
  useRenameFileMutation,
  useUpdateFilePrivacyMutation,
  useGetSharedWithMeQuery,
  useUpdateFolderPrivacyMutation
} = filesApi;
