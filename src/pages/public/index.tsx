import { FileTable } from "@/components/file-table/file-table";
import DashboardLayout from "@/components/layouts/dashboard/dashboard-layout";
import { MenuTypes } from "@/constants";
import { useGetPublicFoldersQuery, useGetPublicFilesQuery } from "@/features/files/files";
import { ROUTES } from "@/routes";
import type { TableHeaderConfig } from "@/types";
import { skipToken } from "@reduxjs/toolkit/query";
import { useNavigate, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import CustomTooltip from "@/components/custom-tooltip/custom-tooltip";
import { getFileIcon } from "@/lib/utils";
import { EllipsisVertical, Folder, User, Users } from "lucide-react";
import SharedFolderIcon from "@/assets/SharedFolder";

const Public = () => {
  const { username } = useParams();
  const [items, setItems] = useState<any[]>([]);

  const { data: publicFolders, isLoading: foldersLoading } = useGetPublicFoldersQuery(
    username ? { username } : skipToken,
  );
  
  const { data: publicFiles, isLoading: filesLoading } = useGetPublicFilesQuery(
    username ? { username } : skipToken,
  );

  useEffect(() => {
    if (publicFolders || publicFiles) {
      const allItems = [];
      
      // Add folders with type
      if (publicFolders && Array.isArray(publicFolders)) {
        const foldersWithType = publicFolders.map((folder: any) => ({
          ...folder,
          type: "folder",
        }));
        allItems.push(...foldersWithType);
      }
      
      // Add files
      if (publicFiles && Array.isArray(publicFiles)) {
        allItems.push(...publicFiles);
      }
      
      setItems(allItems);
    }
  }, [publicFolders, publicFiles]);

  const navigate = useNavigate();
  const tableHeaderConfig: TableHeaderConfig[] = [
    { key: "name", label: "Name", className: "w-[40%]" },
    { key: "owner", label: "Owner", className: "w-[20%]" },
    {
      key: "lastModified",
      label: "Last Modified",
      sortable: true,
      className: "w-[20%]",
    },
    { key: "fileSize", label: "File Size", className: "w-[10%]" },
    { key: "actions", label: "Actions", className: "w-[10%]" },
  ];

  const handleDoubleClick = (item: any) => {
    if (item?.type === "folder") {
      navigate(
        ROUTES.FOLDER.replace(":folderId", `${item?.id}`).replace(
          ":path",
          "public",
        ).replace(":fileName", `${item?.name}`),
      );
    } else {
      navigate(
        ROUTES.FILE.replace(`:path`, `public`).replace(
          `:fileId`,
          `${item?.id}`,
        ),
      );
    }
  };

  // Transform the data for the table
  const transformedFiles = items.map((item: any) => ({
    id: item.id,
    path: item.path,
    type: item?.type ?? "",
    name: (
      <CustomTooltip
        trigger={
          <div className={"flex gap-1 items-center"}>
            {item?.type === "folder" ? (
              <Folder className={"w-4 h-4 mr-2"} />
            ) : (
              <img
                src={getFileIcon(item.type, item.mimeType)}
                alt={"File Icon"}
                className={"w-4 h-4 mr-2"}
              />
            )}
            {item?.name}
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
                item?.owner ||
                username ||
                "-"}
            </span>
          </div>
        }
        description={
          item?.user?.fullName ||
          item?.user?.username ||
          item?.owner ||
          username ||
          "-"
        }
      />
    ),
    lastModified: (
      <CustomTooltip
        trigger={
          item.lastModified && !isNaN(new Date(item.lastModified).getTime())
            ? new Date(item.lastModified).toLocaleDateString(undefined, {
                year: "numeric",
                month: "short",
                day: "numeric",
                timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone,
              })
            : "-"
        }
        description={
          item.lastModified && !isNaN(new Date(item.lastModified).getTime())
            ? new Date(item.lastModified).toLocaleDateString(undefined, {
                year: "numeric",
                month: "short",
                day: "numeric",
                timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone,
              })
            : "-"
        }
      />
    ),
    fileSize: item?.size ? `${(item.size / 1024 / 1024).toFixed(2)} MB` : "-",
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
          name: "Public",
          path: ROUTES.PUBLIC.replace(":username", `${username}`),
        },
      ]}
    >
      <div className={"mt-4 w-full"}>
        <FileTable
          headers={tableHeaderConfig}
          data={transformedFiles}
          onRowDoubleClick={handleDoubleClick}
          loading={foldersLoading || filesLoading}
          showMenuItems={[MenuTypes.DOWNLOAD]}
          emptyMessage={"No public files yet."}
          imageSrc={"/src/assets/emptyResult.svg"}
        />
      </div>
    </DashboardLayout>
  );
};

export default Public;
