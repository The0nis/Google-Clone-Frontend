import Search from "@/components/Search";
import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { Share, SquareTerminalIcon } from "lucide-react";
import CustomBreadcrumb from "./custom-breadcrumb";
import { ModeToggle } from "./mode-toggle";
import TerminalComponent from "./ui/Terminal";

import { useLogoutMutation } from "@/features/auth/auth";
import { clearUser } from "@/features/auth/userSlice";
import { ROUTES } from "@/routes";
import type { User } from "@/types";
import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

const Header = ({
  paths,
  user,
  isPublic,
}: {
  userId?: string;
  user?: User | null;
  accountId?: string;
  paths: { name: string; path: string }[];
  isPublic?: boolean;
}) => {
  const [logout, { isSuccess, isLoading }] = useLogoutMutation();
  const [isTerminalVisible, setIsTerminalVisible] = useState(false);
  const [terminalKey, setTerminalKey] = useState(0);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const openTerminal = () => {
    setTerminalKey(Date.now()); // force remount
    setIsTerminalVisible(true);
  };

  useEffect(() => {
    if (isSuccess) {
      navigate(ROUTES.LOGIN);
      dispatch(clearUser());
    }
  }, [isSuccess]);

  return (
    <header
      className={
        "flex w-full px-4 items-start h-[1rem] sm:pt-10 bg-backgound z-20 gap-5 justify-between"
      }
    >
      <div className={"h-10 items-end w-[50%]"}>
        <CustomBreadcrumb paths={paths ?? [{ name: "Home", path: "/" }]} />
      </div>
      <div className={"flex w-[50%] overflow-hidden items-end hidden md:flex"}>
        <Search />
      </div>

      <div className={"flex items-start gap-4 ml-auto bg-background "}>
        {!isPublic && (
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger
                onClick={async () => {
                  const link = `http://localhost:5173/${user?.username}`;
                  await navigator.clipboard.writeText(link);
                  toast.success(`Link Copied: ${link}`);
                }}
              >
                <Share className={"w-7 h-7 text-primary cursor-pointer"} />
              </TooltipTrigger>
              <TooltipContent>
                <p>{"Copy Public Link"}</p>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        )}
        {!isPublic && (
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger onClick={openTerminal}>
                {" "}
                <SquareTerminalIcon
                  className={"w-8 h-8 text-primary cursor-pointer"}
                />
              </TooltipTrigger>
              <TooltipContent>
                <p>{"Open Terminal"}</p>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        )}
        <div className={"flex items-start w-full"}>
          <ModeToggle />
        </div>
        {!isPublic && (
          <Button
            className={"hidden sm:flex"}
            loading={isLoading}
            variant={"secondary"}
            onClick={() => {
              if (user && user.username) {
                logout({ username: user.username });
              }
            }}
          >
            {"Sign Out"}
          </Button>
        )}
        {isPublic && (
          <Button
            className={"hidden sm:flex cursor-pointer"}
            loading={isLoading}
            variant={"secondary"}
            onClick={() => {
              navigate(ROUTES.LOGIN);
            }}
          >
            {"Login"}
          </Button>
        )}
      </div>
      <div
        id={"terminal"}
        className={
          isTerminalVisible
            ? "fixed top-0 bottom-0 left-0 right-0 bg-black bg-opacity-90 z-50 flex items-center justify-center"
            : "hidden"
        }
      >
        <div
          style={{
            width: 800,
            height: 400,
            background: "#1e1e1e",
            borderRadius: 8,
            position: "relative",
          }}
        >
          <button
            onClick={() => setIsTerminalVisible(false)}
            style={{
              position: "absolute",
              top: 8,
              right: 8,
              zIndex: 10,
              background: "#333",
              color: "#fff",
              border: "none",
              borderRadius: 4,
              padding: "4px 8px",
              cursor: "pointer",
            }}
          >
            Close
          </button>
          <TerminalComponent key={terminalKey} visible={isTerminalVisible} />
        </div>
      </div>
    </header>
  );
};
export default Header;
