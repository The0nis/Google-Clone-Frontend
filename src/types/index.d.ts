import type React from "react";
declare type FileType = "document" | "image" | "video" | "audio" | "other";

declare interface ActionType {
  label: string;
  icon: string;
  value: string;
}

declare interface UploadFileProps {
  file: File;
  ownerId: string;
  accountId: string;
  path: string;
}
declare interface GetFilesProps {
  types: FileType[];
  searchText?: string;
  sort?: string;
  limit?: number;
}
declare interface RenameFileProps {
  fileId: string;
  name: string;
  extension: string;
  path: string;
}
declare interface UpdateFileUsersProps {
  fileId: string;
  emails: string[];
  path: string;
}
declare interface DeleteFileProps {
  fileId: string;
  bucketFileId: string;
  path: string;
}

declare interface FileUploaderProps {
  ownerId: string;
  accountId: string;
  className?: string;
}

declare interface MobileNavigationProps {
  ownerId: string;
  accountId: string;
  fullName: string;
  avatar: string;
  email: string;
}
declare interface SidebarProps {
  fullName: string;
  avatar: string;
  email: string;
}

declare interface ThumbnailProps {
  type: string;
  extension: string;
  url: string;
  className?: string;
  imageClassName?: string;
}
interface TableHeaderConfig {
  key: string;
  label: string;
  sortable?: boolean;
  className?: string;
}

interface ReusableTableProps {
  headers: TableHeaderConfig[];
  data: any[];
  onRowClick?: (item: any) => void;
  onRowDoubleClick?: (item: any) => void;
}

interface BoxComponent {
  type: "Box";
  style?: React.CSSProperties;
  classes?: string[];
  components?: Component[];
}

interface TextComponent {
  type: "text";
  style?: React.CSSProperties;
  classes?: string[];
  content?: string;
}

interface AvatarComponent {
  type: "avatar";
  style?: React.CSSProperties;
  classes?: string[];
  src?: string;
  text?: string;
}

type Component = BoxComponent | TextComponent | AvatarComponent;

interface MenuTypesProp {
  open: boolean;
  item: string | null;
  selectedId: string | null;
  fileName?: string;
}

interface User {
  username?: string;
  email?: string;
  password: string;
  id?: number;
}
interface UserSideBar {
  username?: string;
  email?: string;
  password: string;
  id?: number;
  isPublic?: boolean;
}
interface SignResponse {
  user: any;
  token: string;
}

interface UpdatePassword {
  oldPassword: string;
  newPassword: string;
  username: string;
}
