import type { File, Folder } from "./db";
import { mockFiles, mockFolders } from "./db";

export const MOCK_QUERIES = {
  getFolders: function (folderId: string) {
    return mockFolders.filter((folder) => folder.parent === folderId);
  },

  getFiles: function (folderId: string) {
    return mockFiles.filter((file: any) => file.parent === folderId);
  },

  getAllParentsForFolder: function (folderId: string) {
    const parents: Folder[] = [];
    let currentId: string | null = folderId;

    while (currentId !== null) {
      const folder = mockFolders.find((f) => f.id === currentId);
      if (!folder) {
        throw new Error("Parent folder not found");
      }
      parents.unshift(folder);
      currentId = folder.parent;
    }

    return parents;
  },

  getFolderById: function (folderId: string) {
    return mockFolders.find((folder) => folder.id === folderId) || null;
  },

  getRootFolder: function () {
    return mockFolders.find((folder) => folder.parent === null) || null;
  },
};

export const MOCK_MUTATIONS = {
  createFile: function (input: {
    name: string;
    size: string;
    url: string;
    parent: string;
  }) {
    const newFile: File = {
      id: (mockFiles.length + 1).toString(),
      name: input.name,
      size: input.size,
      url: input.url,
      parent: input.parent,
      type: "file",
    };

    mockFiles.push(newFile);
    return newFile;
  },

  createFolder: function (input: { name: string; parent: string | null }) {
    const newFolder: Folder = {
      id: (mockFolders.length + 1).toString(),
      name: input.name,
      parent: input.parent,
      type: "folder",
    };

    mockFolders.push(newFolder);
    return newFolder;
  },
};
