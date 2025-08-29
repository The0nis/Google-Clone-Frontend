import { getFileIcon } from "@/lib/utils";
import { useNavigate } from "react-router-dom";

import SharedFolderIcon from "@/assets/SharedFolder";
import CustomTooltip from "@/components/custom-tooltip/custom-tooltip";
import { FileTable } from "@/components/file-table/file-table";
import DashboardLayout from "@/components/layouts/dashboard/dashboard-layout";
import { MenuTypes } from "@/constants";
import { useGetFilesQuery, useGetFoldersQuery } from "@/features/files/files";
import { ROUTES } from "@/routes";
import type { RootState } from "@/store";
import type { TableHeaderConfig } from "@/types";
import { skipToken } from "@reduxjs/toolkit/query";
import { EllipsisVertical, Folder, User, Users } from "lucide-react";
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";

const Recent = () => {
  // const { folderId } = useParams();

  const navigate = useNavigate();
  const [items, setItems] = useState<any[]>([]);
  const user = useSelector((state: RootState) => state.user.user);

  const {
    data: files,
    isSuccess: filesSuccess,
    isLoading,
  } = useGetFilesQuery(user ? { username: user.username } : skipToken);
  const {
    data: folders,
    isSuccess: foldersSuccess,
    isLoading: folderLoading,
  } = useGetFoldersQuery(user ? { username: user.username } : skipToken);

  useEffect(() => {
    if (
      filesSuccess &&
      foldersSuccess &&
      files &&
      folders &&
      !isLoading &&
      !folderLoading
    ) {
      const foldersWithType = folders.map((folder: any) => ({
        ...folder,
        type: "folder",
      }));
      setItems([...foldersWithType, ...files]);
    }
    // Avoid running effect if user is not defined
  }, [folderLoading, isLoading, files, folders]);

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
    console.log("Item", item);
    if (item?.type === "folder") {
      navigate(
        ROUTES.FOLDER.replace(`:path`, `drive`)
          .replace(`:folderId`, `${item?.id}`)
          .replace(`:fileName`, `${item?.name.props.description}`),
      );
    } else {
      navigate(
        ROUTES.FILE.replace(`:path`, `drive`).replace(`:fileId`, `${item?.id}`),
      );
    }
  };

  const transformedFiles = items
    .filter((item: any) => !item?.trashed)
    .slice(0, 3)
    .map((item: any) => ({
      id: item.id,
      path: item.path,
      type: item?.type ?? "",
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
          name: "Recents",
          path: ROUTES.RECENT,
        },
      ]}
    >
      <div className={"mt-4 w-full"}>
        <FileTable
          headers={tableHeaderConfig}
          data={transformedFiles}
          onRowDoubleClick={handleDoubleClick}
          loading={isLoading || folderLoading}
          showMenuItems={[
            MenuTypes.RENAME,
            MenuTypes.NEW_FILE,
            MenuTypes.SHARE,
            MenuTypes.MOVE_TO_TRASH,
            MenuTypes.NEW_FOLDER,
          ]}
          emptyMessage={"No recents files yet."}
          imageSrc={"/src/assets/emptyResult.svg"}
        />
      </div>
    </DashboardLayout>
  );
};

export default Recent;
