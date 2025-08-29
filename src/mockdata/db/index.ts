import { v4 as uuidv4 } from "uuid";

export interface File {
  id: string;
  name: string;
  type: "file";
  url: string;
  parent: string;
  size: string;
}

export type Folder = {
  id: string;
  name: string;
  type: "folder";
  parent: string | null;
};

export const mockFolders: Folder[] = [
  { id: "root", name: "root", type: "folder", parent: null },
  { id: "1", name: "Documents", type: "folder", parent: "root" },
  { id: "2", name: "Images", type: "folder", parent: "root" },
  { id: "3", name: "Work", type: "folder", parent: "root" },
  { id: "4", name: "Presentations", type: "folder", parent: "3" },
];

export const mockFiles: any = [
  {
    id: uuidv4(),
    fullName: "Mock File 1",
    type: "folder",
    url: "/mock-url/mockFileId1",
    parent: "root",
    size: "1.0 MB",
    extension: "mock-extension",
    owner: true,
    accountId: "accountId1",
    users: [],
    email: "onisamuelmichael@gmail.com",
    isShared: true,
    name: "Mock File 1",
    lastModified: new Date(2025, 3, 4),
  },
  {
    id: uuidv4(),
    fullName: "Mock File 2",
    type: "pdf",
    url: "/mock-url/mockFileId2",
    parent: "1",
    size: "2.0 MB",
    extension: "mock-extension",
    owner: true,
    accountId: "accountId2",
    users: [],
    email: "onisamuelmichael@gmais2wwl.com",
    isShared: true,
    name: "Mock File 1",
    lastModified: new Date(2025, 3, 4),
  },
  {
    id: uuidv4(),
    fullName: "Mock File 3",
    type: "images",
    url: "/mock-url/mockFileId3",
    parent: "2",
    size: "3.0 MB",
    extension: "mock-extension",
    owner: true,
    accountId: "accountId3",
    users: [],
    email: "onisamuaaelmichael@gmail.com",
    isShared: true,
    name: "Mock File 1",
    lastModified: new Date(2020, 3, 4),
  },
  {
    id: uuidv4(),
    fullName: "Mock File 4",
    type: "folder",
    url: "/mock-url/mockFileId4",
    parent: "3",
    size: "4.0 MB",
    extension: "mock-extension",
    owner: true,
    accountId: "accountId4",
    users: [],
    email: "onisa233muelmichael@gmail.com",
    isShared: false,
    name: "Mock File 1",
    lastModified: new Date(2025, 3, 4),
  },
  {
    id: uuidv4(),
    fullName: "Mock File 5",
    type: "documents",
    url: "/mock-url/mockFileId5",
    parent: "4",
    size: "5.0 MB",
    extension: "mock-extension",
    owner: true,
    accountId: "accountId5",
    users: [],
    email: "onisamuelmichael@gmail.com",
    isShared: false,
    name: "Mock File 1",
    lastModified: new Date(2025, 3, 4),
  },
];

export const currentUser = {
  id: "033980398309hjhdjhd",
  fullName: "Oni Michael",
  type: "documents",
  url: "/mock-url/mockFileId1",
  parent: "root",
  size: "1.0 MB",
  extension: "mock-extension",
  owner: true,
  accountId: "accountId1",
  users: [],
  email: "onimichael@gmail.com",
  avatar: "/src/assets/images/avatar.png",
  isShared: true,
  name: "Mock File 1",
  lastModified: new Date(2025, 3, 4),
};
