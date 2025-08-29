import { ROUTES } from "@/routes";
import {
  Clock8,
  CloudDownload,
  // FileText,
  FolderPen,
  // Fullscreen,
  Home,
  ReceiptText,
  Settings,
  Trash2,
  Users,
} from "lucide-react";

export const navItems = [
  {
    name: "Home",
    Icon: Home,
    url: ROUTES.HOME,
    match: "drive",
  },
  // {
  //   name: "My Page",
  //   Icon: FileText,
  //   url: ROUTES.PUBLISH,
  //   match: "my-page",
  // },
  {
    name: "Shared with me",
    Icon: Users,
    url: ROUTES.SHARED,
    match: "shared",
  },
  {
    name: "Recent",
    Icon: Clock8,
    url: ROUTES.RECENT,
    match: "recent",
  },
  {
    name: "Trash",
    Icon: Trash2,
    url: ROUTES.TRASH,
    match: "trash",
  },
  {
    name: "Settings",
    Icon: Settings,
    url: ROUTES.SETTINGS,
    match: "settings",
  },
  // {
  //   name: "Public",
  //   Icon: Fullscreen,
  //   url: ROUTES.PUBLIC,
  //   match: "Public",
  // },
];

export const actionsDropdownItems = [
  {
    label: "Rename",
    Icon: FolderPen,
    value: "rename",
  },
  {
    label: "Details",
    Icon: ReceiptText,
    value: "details",
  },
  {
    label: "Share",
    Icon: Users,
    value: "share",
  },
  {
    label: "Download",
    Icon: CloudDownload,
    value: "download",
  },
  {
    label: "Delete",
    icon: Trash2,
    value: "delete",
  },
];

export const sortTypes = [
  {
    label: "Date created (newest)",
    value: "$createdAt-desc",
  },
  {
    label: "Created Date (oldest)",
    value: "$createdAt-asc",
  },
  {
    label: "Name (A-Z)",
    value: "name-asc",
  },
  {
    label: "Name (Z-A)",
    value: "name-desc",
  },
  {
    label: "Size (Highest)",
    value: "size-desc",
  },
  {
    label: "Size (Lowest)",
    value: "size-asc",
  },
];

export const avatarPlaceholderUrl =
  "https://img.freepik.com/free-psd/3d-illustration-person-with-sunglasses_23-2149436188.jpg";

export const MAX_FILE_SIZE = 50 * 1024 * 1024; // 50MB

export const MenuTypes = {
  DOWNLOAD: "Download",
  DELETE: "Delete",
  SHARE: "Share",
  MOVE_TO_TRASH: "Move to trash",
  RENAME: "Rename",
  RESTORE: "Restore",
  DELETE_FOREVER: "Delete Forever",
  NEW_FOLDER: "New Folder",
  NEW_FILE: "New File",
  UPLOAD_FOLDER: "Upload New Folder",
  CHANGE_PRIVACY: "Change Privacy",
};

export const getDocumentType = (response: Response) => {
  // First try to get from Content-Type header
  const headerType = response.headers.get("Content-Type");
  if (headerType) return headerType;

  // Fallback to URL extension detection
  const url = new URL(response.url);
  const filename = url.pathname.split("/").pop() || "";
  const extension = filename.split(".").pop()?.toLowerCase();

  const mimeTypes: { [key: string]: string } = {
    docx: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    xlsx: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    pptx: "application/vnd.openxmlformats-officedocument.presentationml.presentation",
    pdf: "application/pdf",
    txt: "text/plain",
    html: "text/html",
    csv: "text/csv",
  };

  return mimeTypes[extension || ""] || "application/octet-stream";
};
