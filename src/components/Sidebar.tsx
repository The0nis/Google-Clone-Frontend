import Logo from "@/assets/logo";
import { MenuTypes, navItems } from "@/constants";
import { cn } from "@/lib/utils";
import { Link, useLocation, useParams } from "react-router-dom";
import { Button } from "./ui/button";
import {
  Folder,
  Fullscreen,
  PlusIcon,
  UploadCloudIcon,
  UploadIcon,
} from "lucide-react";
import { Storage } from "./Storage";
import CustomContent from "./custom-content/custom-content";
import { useState } from "react";
import type { UserSideBar } from "@/types";
import { ROUTES } from "@/routes";

const Sidebar = (data: UserSideBar) => {
  const { username, email, isPublic = false } = data;
  const { pathname } = useLocation();
  const { username: pubicUser, fileName, folderId } = useParams();

  const [openModal, setOpenModal] = useState<{
    open: boolean;
    item: string | null;
    selectedId: string | null;
    fileName?: string;
  }>({
    open: false,
    item: null,
    selectedId: null,
    fileName: undefined,
  });

  const menuItems = [
    {
      name: "New Folder",
      handleClick: () => {
        setOpenModal({
          open: true,
          item: MenuTypes.NEW_FOLDER,
          selectedId: folderId ?? '',
          fileName: fileName ?? '',
          type: "Folder",
        });
      },
      icon: <Folder className={"h-5 w-5"} />,
    },
    {
      name: "Upload File",
      handleClick: () => {
        setOpenModal({
          open: true,
          item: MenuTypes.NEW_FILE,
          selectedId: folderId ?? '',
          fileName: fileName ?? '',
          type: 'file',

        });
      },
      icon: <UploadIcon className={"h-5 w-5"} />,
    },
    {
      name: "Upload Folder",
      handleClick: () => {
        setOpenModal({
          open: true,
          item: MenuTypes.UPLOAD_FOLDER,
         selectedId: folderId ?? '',
          fileName: fileName ?? '',
        });
      },
      icon: <UploadCloudIcon className={"h-5 w-5"} />,
    },
  ];
  return (
    <aside
      className={
        "remove-scrollbar hidden h-screen w-[90px] flex-col overflow-auto px-2 py-7 sm:flex lg:w-[200px] xl:w-[220px]"
      }
    >
      <div className={"flex flex-col gap-6 w-full"}>
        <Link to={"/"}>
          <Logo width={"60%"} />
        </Link>
        {!isPublic && (
          <div className={"w-full flex items-center"}>
            <CustomContent
              trigger={
                <Button
                  className={
                    "w-fit mx-[1rem] py-5 flex gap-2 items-center justify-center shadow-lg text-md"
                  }
                  size={"lg"}
                  variant={"secondary"}
                >
                  <PlusIcon className={"h-5 w-5"} />{" "}
                  <span className={"hidden lg:flex"}>{"NEW"}</span>
                </Button>
              }
              menuItems={menuItems}
              openOnClick={true}
              openModal={openModal}
              setOpenModal={setOpenModal}
            />
          </div>
        )}
      </div>

      <nav className={"mt-4 flex-1 gap-1 text-brand"}>
        <ul className={"flex flex-1 flex-col gap-1"}>
          {navItems
            .filter(({ name }) => (isPublic ? name === "Public" : true))
            .map(({ url, name, Icon, match }) => (
              <Link
                key={name}
                to={url}
                className={
                  "lg:w-full hover:text-primary-foreground hover:rounded-md  hover:bg-foreground text-sm"
                }
              >
                <li
                  className={cn(
                    "flex text-light-100 gap-2 rounded-xl lg:w-full justify-center lg:justify-start items-center h5 lg:px-[30px] h-[30px] lg:rounded-full",
                    (pathname === url || pathname.includes(`${match}`)) &&
                      "rounded-sm bg-foreground text-primary-foreground opacity-50",
                  )}
                >
                  <Icon
                    className={cn(
                      "w-4 hover:text-primary-foreground hover:rounded-md  hover:bg-foreground",
                      (pathname === url || pathname.includes(`${match}`)) &&
                        "invert-0 opacity-100 text-blue",
                    )}
                  />
                  <p
                    className={cn(
                      "hidden lg:block",
                      (pathname === url || pathname.includes(`${match}`)) &&
                        "invert-0 opacity-100 text-blue",
                    )}
                  >
                    {name}
                  </p>
                </li>
              </Link>
            ))}
          {isPublic && (
            <Link
              key={pubicUser}
              to={`${ROUTES.PUBLIC.replace(":username", `${pubicUser}`)}`}
              className={
                "lg:w-full hover:text-primary-foreground hover:rounded-md  hover:bg-foreground text-sm"
              }
            >
              <li
                className={cn(
                  "flex text-light-100 gap-2 rounded-xl lg:w-full justify-center lg:justify-start items-center h5 lg:px-[30px] h-[30px] lg:rounded-full rounded-sm bg-foreground text-primary-foreground opacity-50",
                )}
              >
                <Fullscreen
                  className={cn(
                    "w-4 hover:text-primary-foreground hover:rounded-md  hover:bg-foreground invert-0 opacity-100 text-blue",
                  )}
                />
                <p
                  className={cn(
                    "hidden lg:block invert-0 opacity-100 text-blue",
                  )}
                >
                  {pubicUser}{" "}
                </p>
              </li>
            </Link>
          )}
        </ul>
      </nav>

      {!isPublic && (
        <div
          className={
            "mt-4  flex-col gap-2 rounded-full bg-brand/10 p-1 text-light-100 lg:justify-start lg:p-3 hidden md:flex"
          }
        >
          <div>
            <Storage used={8} />
          </div>
          <div className={"flex items-center justify-center mt-4 gap-1"}>
            <img
              src={"/src/assets/images/avatar.png"}
              alt={"Avatar"}
              width={44}
              height={44}
              className={"aspect-square w-10 rounded-full object-cover"}
            />
            <div className={"hidden lg:block"}>
              <p
                className={
                  "text-[14px] leading-[20px] font-semibold capitalize"
                }
              >
                {username}
              </p>
              <p className={"text-[12px] leading-[16px] font-normal"}>
                {email}
              </p>
            </div>
          </div>
        </div>
      )}
    </aside>
  );
};
export default Sidebar;
