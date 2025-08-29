import SharedFolderIcon from "@/assets/SharedFolder";
import CustomTooltip from "@/components/custom-tooltip/custom-tooltip";
import { FileTable } from "@/components/file-table/file-table";
import DashboardLayout from "@/components/layouts/dashboard/dashboard-layout";
import { useGetSharedWithMeQuery } from "@/features/files/files";
import { getFileIcon } from "@/lib/utils";
import { ROUTES } from "@/routes";
import type { TableHeaderConfig } from "@/types";
import { EllipsisVertical, Folder, User, Users } from "lucide-react";
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

const Shared = () => {
  const navigate = useNavigate();
  const user = useSelector((state: any) => state.user.user);
  const [items, setItems] = useState<any[]>([]);

  const { data, isLoading } = useGetSharedWithMeQuery(
    user ? { username: user.username, currentUser: user.username } : { username: "", currentUser: "" }
  );

  useEffect(() => {
    if (data && user) {
      // Only show items that are shared with the current user (not owned)
      const sharedFiles = (data.files || []).filter(
        (item: any) =>
          item?.sharedWith?.[user.username] &&
          item?.user?.username !== user.username
      ).map((item: any) => ({ ...item, type: item.type || "file" }));

      const sharedFolders = (data.folders || []).filter(
        (item: any) =>
          (item?.sharedWith?.[user.username] || item?.shared) &&
          item?.user?.username !== user.username
      ).map((item: any) => ({ ...item, type: "folder" }));

      setItems([...sharedFolders, ...sharedFiles]);
    }
  }, [data, user]);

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
        ROUTES.FOLDER.replace(`:path`, `shared`).replace(`:folderId`, `${item?.id}`).replace(`:fileName`, `${item?.name}`)
      );
    } else {
      navigate(
        ROUTES.FILE.replace(`:path`, `shared`).replace(`:fileId`, `${item?.id}`)
      );
    }
  };

  const transformedFiles = items.map((item: any) => ({
    id: item.id,
    path: item.path,
    type: item?.type ?? "",
    name: (
      <CustomTooltip
        trigger={
          <div className={"flex gap-1 items-center"}>
            {item?.type === "folder" && item?.isShared ? (
              <SharedFolderIcon />
            ) : item?.type === "folder" ? (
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
          "-"}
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
            : "-"}
        description={
          item.lastOpened && !isNaN(new Date(item.lastOpened).getTime())
            ? new Date(item.lastOpened).toLocaleDateString(undefined, {
                year: "numeric",
                month: "short",
                day: "numeric",
                timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone,
              })
            : "-"}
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
          name: "Shared",
          path: ROUTES.SHARED,
        },
      ]}
    >
      <div className={"mt-4 w-full"}>
        <FileTable
          headers={tableHeaderConfig}
          data={transformedFiles}
          onRowDoubleClick={handleDoubleClick}
          loading={isLoading}
          emptyMessage={"No files shared with you."}
          imageSrc={"/src/assets/emptyResult.svg"}
        />
      </div>
    </DashboardLayout>
  );
};

export default Shared;
