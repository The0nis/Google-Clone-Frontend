import CustomTooltip from "@/components/custom-tooltip/custom-tooltip";
import { FileTable } from "@/components/file-table/file-table";
import DashboardLayout from "@/components/layouts/dashboard/dashboard-layout";
import { ROUTES } from "@/routes";
import { EllipsisVertical, Folder, User, Users } from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import SharedFolderIcon from "@/assets/SharedFolder";
import { getFileIcon } from "@/lib/utils";
import type { TableHeaderConfig } from "@/types";
import { useGetSubFilesFoldersQuery } from "@/features/files/files";
import { useSelector } from "react-redux";
import type { RootState } from "@/store";
import { skipToken } from "@reduxjs/toolkit/query";
import { MenuTypes } from "@/constants";

const Folders = () => {
  const { folderId, path, fileName } = useParams();
  const routes = (path?.toUpperCase() as keyof typeof ROUTES) || "HOME";
  const navigate = useNavigate();
  const [items, setItems] = useState<any[]>([]);

  const user = useSelector((state: RootState) => state.user.user);

  const { data, isLoading, isSuccess } = useGetSubFilesFoldersQuery(
    user && fileName
      ? { username: user.username, folderName: fileName }
      : skipToken,
  );

   useEffect(() => {
      if (
        !isLoading &&
        isSuccess &&
        data
      ) {
        const foldersWithType = data?.subfolders.map((folder: any) => ({
          ...folder,
          type: "folder",
        }));
        setItems([...foldersWithType, ...data.files]);
      }
      // Avoid running effect if user is not defined
    }, [isSuccess, isLoading, data]);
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

  const transformedFiles = items
    .filter((item: any) => !item?.trashed)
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

   const handleDoubleClick = (item: any) => {
    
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
  return (
    <DashboardLayout
      paths={[
        { name: "Dashboard", path: ROUTES.HOME },
        {
          name: path
            ? path.charAt(0).toUpperCase() + path.slice(1).toLowerCase()
            : "Unknown",
          path: ROUTES[routes],
        },
        {
          name: "Folder",
          path: ROUTES.FOLDER.replace(":folderId", folderId || "").replace(
            ":path",
            path || "",
          ),
        },
      ]}
    >
      <div className={"mt-4 w-full"}>
        <FileTable
          headers={tableHeaderConfig}
          data={transformedFiles}
          onRowDoubleClick={handleDoubleClick}
          loading={isLoading}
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

export default Folders;
