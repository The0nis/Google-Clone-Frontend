import { parseStringify } from "@/lib/utils";
import { currentUser, mockFiles } from "@/mockdata/db";
import type { FileType, UploadFileProps } from "@/types";
// import { getCurrentUser } from "@/lib/actions/user.actions";

const handleError = (error: unknown, message: string) => {
  console.log(error, message);
  throw error;
};

// Mocked data

let mockFileIdCounter = 1;

const generateMockId = () => `mock-${mockFileIdCounter++}`;

export const uploadFile = ({
  file,
  ownerId,
  accountId,
}: UploadFileProps): any => {
  try {
    const mockFileId = generateMockId();
    const fileDocument = {
      id: mockFileId,
      type: "mock-type",
      name: file.name,
      url: `/mock-url/${mockFileId}`,
      extension: "mock-extension",
      size: file.size,
      owner: ownerId,
      accountId,
      users: [],
    };

    mockFiles[mockFileId] = fileDocument;

    window.location.reload();
    return parseStringify(fileDocument);
  } catch (error) {
    handleError(error, "Failed to upload file");
  }
};

export const getFiles = async ({
  username,
  folderName,
  searchText = "",
  sort = "$createdAt-desc",
  limit,
}: any) => {
  try {
    if (!username || !folderName)
      throw new Error("Username and folderName are required");
    const response = await fetch(
      `/api/folders/${username}/folders/${folderName}/contents`,
      {
        headers: {
          Authorization: `Bearer ${sessionStorage.getItem("token") || ""}`,
        },
      },
    );
    if (!response.ok) throw new Error("Failed to fetch folder contents");
    const data = await response.json();
    let files = [...(data.files || []), ...(data.subfolders || [])];
    if (searchText) {
      files = files.filter((file: any) =>
        file.name.toLowerCase().includes(searchText.toLowerCase()),
      );
    }
    if (sort) {
      const [sortBy, orderBy] = sort.split("-");
      files.sort((a: any, b: any) =>
        orderBy === "asc"
          ? a[sortBy].localeCompare(b[sortBy])
          : b[sortBy].localeCompare(a[sortBy]),
      );
    }
    if (limit) {
      files = files.slice(0, limit);
    }
    return files;
  } catch (error) {
    handleError(error, "Failed to get files");
  }
};

export const getTotalSpaceUsed = () => {
  try {
    // const currentUser = await getCurrentUser();
    if (!currentUser) throw new Error("User is not authenticated.");

    const totalSpace = {
      image: { size: 0, latestDate: "" },
      document: { size: 0, latestDate: "" },
      video: { size: 0, latestDate: "" },
      audio: { size: 0, latestDate: "" },
      other: { size: 0, latestDate: "" },
      used: 0,
      all: 2 * 1024 * 1024 * 1024 /* 2GB available bucket storage */,
    };

    Object.values(mockFiles).forEach((file: any) => {
      if (file?.owner === currentUser.id) {
        const fileType = file.type as FileType;
        totalSpace[fileType].size += file.size;
        totalSpace.used += file.size;

        if (
          !totalSpace[fileType].latestDate ||
          new Date(file.updatedAt) > new Date(totalSpace[fileType].latestDate)
        ) {
          totalSpace[fileType].latestDate = file.updatedAt;
        }
      }
    });

    return parseStringify(totalSpace);
  } catch (error) {
    handleError(error, "Error calculating total space used");
  }
};

export const moveFileToTrash = async (username: string, fileId: string) => {
  try {
    const response = await fetch(`/api/files/${username}/trash/${fileId}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${sessionStorage.getItem("token") || ""}`,
      },
    });
    if (!response.ok) throw new Error("Failed to move file to trash");
    return await response.text();
  } catch (error) {
    handleError(error, "Failed to move file to trash");
  }
};

export const getTrashedFiles = async (username: string) => {
  try {
    const response = await fetch(`/api/files/${username}/trashed`, {
      headers: {
        Authorization: `Bearer ${sessionStorage.getItem("token") || ""}`,
      },
    });
    if (!response.ok) throw new Error("Failed to fetch trashed files");
    return await response.json();
  } catch (error) {
    handleError(error, "Failed to get trashed files");
  }
};

export const restoreFile = async (username: string, fileId: string) => {
  try {
    const response = await fetch(`/api/files/${username}/restore/${fileId}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${sessionStorage.getItem("token") || ""}`,
      },
    });
    if (!response.ok) throw new Error("Failed to restore file");
    return await response.text();
  } catch (error) {
    handleError(error, "Failed to restore file");
  }
};

export const deleteFileForever = async (username: string, fileId: string) => {
  try {
    const response = await fetch(
      `/api/files/${username}/delete-forever/${fileId}`,
      {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${sessionStorage.getItem("token") || ""}`,
        },
      },
    );
    if (!response.ok) throw new Error("Failed to delete file forever");
    return await response.text();
  } catch (error) {
    handleError(error, "Failed to delete file forever");
  }
};
