import { FileTable } from "@/components/file-table/file-table";
import DashboardLayout from "@/components/layouts/dashboard/dashboard-layout";
import { MenuTypes } from "@/constants";
import { ROUTES } from "@/routes";
import type { TableHeaderConfig } from "@/types";
import { useNavigate } from "react-router-dom";

import SharedFolderIcon from "@/assets/SharedFolder";
import CustomTooltip from "@/components/custom-tooltip/custom-tooltip";
import { getFileIcon, getUsageSummary } from "@/lib/utils";
import { EllipsisVertical, Folder, User, Users } from "lucide-react";

import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import type { RootState } from "@/store";
import { skipToken } from "@reduxjs/toolkit/query";
import {
  useGetTrashedFilesQuery,
  useGetTrashedFoldersQuery,
} from "@/features/files/files";

const Trash = () => {
  const [items, setItems] = useState<any[]>([]);
  const user = useSelector((state: RootState) => state.user.user);

  const { data: files, isSuccess: filesSuccess } = useGetTrashedFilesQuery(
    user ? { username: user.username } : skipToken,
  );
  const { data: folders, isSuccess: foldersSuccess } =
    useGetTrashedFoldersQuery(user ? { username: user.username } : skipToken);

  useEffect(() => {
    if (filesSuccess && foldersSuccess && files && folders) {
      const foldersWithType = folders.map((folder: any) => ({
        ...folder,
        type: "folder",
      }));
      setItems([...foldersWithType, ...files]);
    }
  }, [filesSuccess, foldersSuccess, files, folders]);

  const navigate = useNavigate();
  const tableHeaderConfig: TableHeaderConfig[] = [
    { key: "name", label: "Name", className: "w-[40%]" },
    { key: "owner", label: "Owner", className: "w-[20%]" },
    {
      key: "lastOpened",
      label: "Last Opened",
      sortable: true,
      className: "w-[20%]",
    },
    { key: "actions", label: "Actions", className: "w-[10%]" },
  ];

  const handleDoubleClick = (item: any) => {
    if (item?.type === "folder") {
      navigate(
        ROUTES.FOLDER.replace(":folderId", `${item?.id}`).replace(
          ":path",
          "trash",
        ),
      );
    } else {
      navigate(
        ROUTES.FILE.replace(`:path`, `home`).replace(`:fileId`, `${item?.id}`),
      );
    }
  };

  const transformedFiles = items
    .filter((item: any) => item?.trashed)
    .map((item: any) => ({
      id: item.id,
      type: item?.type ?? "",
      path: item?.path ?? '',
      name: (
        <CustomTooltip
          trigger={
            <div className={"flex gap-1 items-center"}>
              {item?.type === "folder" && item?.isShared ? (
                <SharedFolderIcon />
              ) : item?.type === "folder" && !item?.shared ? (
                <Folder className={"w-4 h-4 mr-2"} />
              ) : (
                <img
                  src={getFileIcon(item.type, item.type)}
                  alt={"File Icon"}
                  className={"w-4 h-4 mr-2"}
                />
              )}
              {item?.name}
              {item?.isShared && item?.type !== "folder" && (
                <Users className={"w-4 h-4 ml-2"} />
              )}
            </div>
          }
          description={item?.name ?? "File name"}
        />
      ),
      owner: (
        <CustomTooltip
          trigger={
            <div className={"flex gap-1 items-center"}>
              <User className={"w-4 h-4"} />
              <span>
                {item?.user?.fullName ||
                  item?.user?.username ||
                  item?.fullName ||
                  item?.owner ||
                  "-"}
              </span>
            </div>
          }
          description={
            item?.user?.fullName ||
            item?.user?.username ||
            item?.fullName ||
            item?.owner ||
            "-"
          }
        />
      ),
      lastOpened: (
        <CustomTooltip
          trigger={
            item.lastOpened && !isNaN(new Date(item.lastOpened).getTime())
              ? new Date(item.lastOpened).toLocaleDateString(undefined, {
                  year: "numeric",
                  month: "short",
                  day: "numeric",
                  timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone,
                })
              : "-"
          }
          description={
            item.lastOpened && !isNaN(new Date(item.lastOpened).getTime())
              ? new Date(item.lastOpened).toLocaleDateString(undefined, {
                  year: "numeric",
                  month: "short",
                  day: "numeric",
                  timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone,
                })
              : "-"
          }
        />
      ),
      actions: (
        <CustomTooltip
          trigger={<EllipsisVertical className={"w-4 h-4 cursor-pointer"} />}
          description={"More actions"}
        />
      ),
    }));

  return (
    <DashboardLayout
      paths={[
        { name: "Dashboard", path: ROUTES.HOME },
        {
          name: "Trash",
          path: ROUTES.TRASH,
        },
      ]}
    >
      <div className={"mt-4 w-full"}>
        <FileTable
          headers={tableHeaderConfig}
          data={transformedFiles}
          onRowDoubleClick={handleDoubleClick}
          loading={false}
          emptyMessage={
            "No files in trash, Files after 30 days will be permanently deleted."
          }
          imageSrc={"/src/assets/emptyTrash.svg"}
          showMenuItems={[MenuTypes.DELETE_FOREVER, MenuTypes.RESTORE]}
        />
      </div>
    </DashboardLayout>
  );
};

export default Trash;
