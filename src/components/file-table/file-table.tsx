import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { MenuTypes } from "@/constants";
import {
  deleteFileForever,
  moveFileToTrash,
  restoreFile,
} from "@/lib/actions/file.actions";
import type { ReusableTableProps } from "@/types";
import {
  ArchiveRestore,
  ChevronDown,
  ChevronUp,
  DeleteIcon,
  Download,
  DownloadCloudIcon,
  Edit2Icon,
  EllipsisVertical,
  FolderPlus,
  Share2,
  Trash2,
  UserRoundPlus,
  X,
  Folder,
  Lock,
} from "lucide-react";
import { useState } from "react";
import CustomContent from "../custom-content/custom-content";

export const FileTable = ({
  headers,
  data,
  loading,
  onRowClick,
  onRowDoubleClick,
  imageSrc = "/src/assets/empty.svg",
  emptyMessage = "No data available",
  showMenuItems = [
    MenuTypes.RENAME,
    MenuTypes.NEW_FILE,
    MenuTypes.SHARE,
    MenuTypes.DELETE,
    MenuTypes.NEW_FOLDER,
  ],
}: ReusableTableProps & {
  loading?: boolean;
  imageSrc?: string;
  emptyMessage?: string;
  showMenuItems?: string[];
}) => {
  const [selectedItems, setSelectedItems] = useState<string[]>([]);
  const [sortConfig, setSortConfig] = useState<{
    key: string;
    direction: "asc" | "desc";
  } | null>(null);
  const [openModal, setOpenModal] = useState<{
    open: boolean;
    item: string | null;
    selectedId: string | null;
    fileName?: string;
    type?: string;
    path?: string | null;
  }>({
    open: false,
    item: null,
    selectedId: null,
    fileName: undefined,
    type: "",
    path: null,
  });
  const [clickTimeout, setClickTimeout] = useState<any>(null);

  // Selection handling
  const handleSelect = (id: string) => {
    setSelectedItems((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id],
    );
  };

  const handleSingleClick = (item: any) => {
    const compoundId = `${item.type}-${item.id}`;
    handleSelect(compoundId);
    onRowClick?.(item);
  };

  const handleDoubleClick = (item: any) => {
    setSelectedItems([]);
    onRowDoubleClick?.(item);
  };

  const handleRowClick = (item: any) => {
    if (clickTimeout) {
      // Handle double click
      clearTimeout(clickTimeout);
      setClickTimeout(null);
      handleDoubleClick(item);
    } else {
      // Handle single click
      const timeout = setTimeout(() => {
        handleSingleClick(item);
        setClickTimeout(null);
      }, 250); // Adjust timing as needed
      setClickTimeout(timeout);
    }
  };

  // Sorting logic
  const sortedData = [...data].map(item => ({
    ...item,
    compoundId: `${item.type}-${item.id}`, // Create compound ID for each item
  })).sort((a, b) => {
    if (!sortConfig) return 0;

    const aValue = a[sortConfig.key];
    const bValue = b[sortConfig.key];

    if (typeof aValue === "string" && typeof bValue === "string") {
      return sortConfig.direction === "asc"
        ? aValue.localeCompare(bValue)
        : bValue.localeCompare(aValue);
    }

    if (typeof aValue === "number" && typeof bValue === "number") {
      return sortConfig.direction === "asc" ? aValue - bValue : bValue - aValue;
    }

    return 0;
  });

  // Action handlers
  const handleDownload = () => {
    /* Implement download logic */
  };
  const handleDelete = () => {
    /* Implement delete logic */
  };
  const handleShare = () => {
    /* Implement share logic */
  };
  const handleMove = () => {
    /* Implement move logic */
  };

  const menuItems = [
    {
      name: MenuTypes.DOWNLOAD,
      handleClick: (id: string | null, fileName?: string, type?: string, path?: string) => {
        setSelectedItems([])
        setOpenModal({
          open: true,
          item: MenuTypes.DOWNLOAD,
          selectedId: id,
          fileName: fileName,
          type: type,
           path: path
        });
      },
      icon: <DownloadCloudIcon className={"h-5 w-5"} />,
    },
    {
      name: MenuTypes.NEW_FILE,
      handleClick: (id: string | null, fileName?: string, type?: string, path?: string) => {
         setSelectedItems([])
         setOpenModal({
          open: true,
          item: MenuTypes.NEW_FILE,
          selectedId: id,
          fileName: fileName,
          type: type,
           path: path
        });
      },
      icon: <DownloadCloudIcon className={"h-5 w-5"} />,
    },
    {
      name: MenuTypes.RENAME,
      handleClick: (id: string | null, fileName?: string, type?: string, path?: string) => {
         setSelectedItems([])
         setOpenModal({
          open: true,
          item: MenuTypes.RENAME,
          selectedId: id,
          fileName: fileName,
          type: type,
           path: path
        });
      },
      icon: <Edit2Icon className={"h-5 w-5"} />,
    },
    {
      name: MenuTypes.SHARE,
      handleClick: (id: string | null, fileName?: string, type?: string, path?: string) => {
         setSelectedItems([])
         setOpenModal({
          open: true,
          item: MenuTypes.SHARE,
          selectedId: id,
          fileName: fileName,
          type: type,
           path: path
        });
      },
      icon: <UserRoundPlus className={"h-5 w-5"} />,
    },
    {
      name: MenuTypes.MOVE_TO_TRASH,
      handleClick: (id: string | null, fileName?: string, type?: string, path?: string) => {
        setSelectedItems([])
         setOpenModal({
          open: true,
          item: MenuTypes.MOVE_TO_TRASH,
          selectedId: id,
          fileName: fileName,
          type: type,
          path: path
        });
      },
      icon: <Trash2 className={"h-5 w-5"} />,
    },
    {
      name: MenuTypes.RESTORE,
      handleClick: (id: string | null, fileName?: string, type?: string, path?: string) => {
         setSelectedItems([])
         setOpenModal({
          open: true,
          item: MenuTypes.RESTORE,
          selectedId: id,
          fileName: fileName,
          type: type,
          path: path
        });
      },
      icon: <ArchiveRestore className={"h-5 w-5"} />,
    },
    {
      name: MenuTypes.DELETE_FOREVER,
      handleClick: (id: string | null, fileName?: string, type?: string, path?: string) => {
         setSelectedItems([])
         setOpenModal({
          open: true,
          item: MenuTypes.DELETE_FOREVER,
          selectedId: id,
          fileName: fileName,
          type: type,
          path: path
        });
      },
      icon: <DeleteIcon className={"h-5 w-5"} />,
    },
    {
      name: MenuTypes.DELETE,
      handleClick: (id: string | null, fileName?: string, type?: string, path?: string) => {
         setSelectedItems([])
         setOpenModal({
          open: true,
          item: MenuTypes.DELETE,
          selectedId: id,
          fileName: fileName,
          type: type,
          path: path
        });
      },
      icon: <DeleteIcon className={"h-5 w-5"} />,
    },
    {
      name: MenuTypes.NEW_FOLDER,
      handleClick: (id: string | null, fileName?: string, type?: string, path?: string) => {
         setSelectedItems([])
         setOpenModal({
          open: true,
          item: MenuTypes.NEW_FOLDER,
          selectedId: id,
          fileName: fileName,
          type: type,
          path: path
        });
      },
      icon: <Folder className={"h-5 w-5"} />,
    },
    {
      name: MenuTypes.CHANGE_PRIVACY,
      handleClick: (id: string | null, fileName?: string, type?: string, path?: string) => {
         setSelectedItems([])
         setOpenModal({
          open: true,
          item: MenuTypes.CHANGE_PRIVACY,
          selectedId: id,
          fileName: fileName,
          type: type,
          path: path
        });
      },
      icon: <Lock className={"h-5 w-5"} />,
    },
  ];

  const selectedMenuItems = menuItems.filter((menuItem) =>
    showMenuItems.some(
      (item) => item.toLowerCase() === menuItem.name.toLowerCase(),
    ),
  );
  return (
    <div
      className={
      "w-full h-[calc(100vh-25vh)] overflow-hidden overflow-y-auto select-none mt-5" +
      (openModal.open ? " pointer-events-none opacity-60" : "")
      }
      aria-disabled={openModal.open}
      style={openModal.open ? { userSelect: "none" } : {}}
    >
      {/* Top Action Bar */}
      {selectedItems.length > 0 && !openModal?.open && (
      <div
        className={
        "absolute top-3 bg-white dark:bg-gray-900 p-2 mb-4 border-b flex items-center gap-4 z-10 left-0 right-0"
        }
      >
        <Button variant={"ghost"} onClick={() => setSelectedItems([])}>
        <X className={"w-4 h-4 mr-2"} /> {"Cancel\r"}
        </Button>
        <span className={"text-sm"}>
        {selectedItems.length}
        {" selected"}
        </span>
        <div className={"flex gap-2"}>
        <Button variant={"ghost"} onClick={handleShare}>
          <Share2 className={"w-4 h-4"} />
        </Button>
        <Button variant={"ghost"} onClick={handleDownload}>
          <Download className={"w-4 h-4"} />
        </Button>
        <Button variant={"ghost"} onClick={handleMove}>
          <FolderPlus className={"w-4 h-4"} />
        </Button>
        <Button variant={"ghost"} onClick={handleDelete}>
          <Trash2 className={"w-4 h-4"} />
        </Button>
        </div>
      </div>
      )}
      {/* Table */}
      <Table className={"w-full h-full overflow-hidden pb-10 mt-8"}>
      <TableHeader className={"sticky top-0 bg-white dark:bg-gray-900"}>
        <TableRow>
        {headers.map((header) => (
          <TableHead
          key={header.key}
          className={`${header?.className} cursor-pointer`}
          onClick={() =>
            header.sortable &&
            setSortConfig({
            key: header.key,
            direction:
              sortConfig?.key === header.key &&
              sortConfig.direction === "asc"
              ? "desc"
              : "asc",
            })
          }
          >
          <div className={"flex items-center"}>
            {header.label === "Actions" ? (
            <EllipsisVertical className={"w-4 h-4"} />
            ) : (
            header.label
            )}
            {header.sortable &&
            sortConfig?.key === header.key &&
            (sortConfig.direction === "asc" ? (
              <ChevronUp className={"ml-1 w-4"} />
            ) : (
              <ChevronDown className={"ml-1 w-4"} />
            ))}
          </div>
          </TableHead>
        ))}
        </TableRow>
      </TableHeader>
      <TableBody>
        {loading ? (
        Array.from({ length: 5 }).map((_, index) => (
          <TableRow key={index}>
          {headers.map((header) => (
            <TableCell key={header.key}>
            <div
              className={
              "h-4 bg-gray-200 dark:bg-gray-700 rounded animate-pulse"
              }
            ></div>
            </TableCell>
          ))}
          </TableRow>
        ))
        ) : data.length === 0 ? (
        <TableRow>
          <TableCell colSpan={headers.length} className={"text-center"}>
          <div
            className={"flex flex-col items-center justify-center py-10"}
          >
            <img
            src={imageSrc}
            alt={"No data"}
            className={"w-1/5 mx-auto mb-4"}
            />
            <span className={"text-gray-500 dark:text-gray-400"}>
            {emptyMessage}
            </span>
          </div>
          </TableCell>
        </TableRow>
        ) : (
        sortedData.map((item) => (
          <TableRow
          key={item.compoundId}
          className={` transition-colors duration-100
            ${
            selectedItems.includes(item.compoundId)
              ? "bg-blue-50 dark:bg-blue-900"
              : ""
            }`}
          onClick={() => {
            !openModal?.open && handleRowClick(item)
          }}
          onContextMenu={(e) => {
            e.preventDefault();
            // Logic to show inspect modal
            console.log("Right-clicked on:", item);
          }}
          >
          {headers.map((header) => (
            <TableCell key={header.key}>
            <CustomContent
              trigger={item[header.key]}
              menuItems={
              item.type === "folder"
                ? selectedMenuItems.filter(
                  (menu) =>
                  menu.name.toLowerCase() !==
                  MenuTypes.DOWNLOAD.toLowerCase(),
                )
                : selectedMenuItems.filter(
                  (menu) =>
                  menu.name.toLowerCase() !==
                  MenuTypes.NEW_FILE.toLowerCase(),
                )
              }
              openOnClick={header?.key === "actions"}
              Id={`${item.id}`}
              fileName={item.name.props.description}
              openModal={openModal}
              setOpenModal={setOpenModal}
              type={item.type}
              path={item.path}
            />
            </TableCell>
          ))}
          </TableRow>
        ))
        )}
      </TableBody>
      </Table>
    </div>
  );
};
