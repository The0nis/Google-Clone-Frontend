import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { useState } from "react";
import { Separator } from "@radix-ui/react-separator";
import { navItems } from "@/constants";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Link, useLocation } from "react-router-dom";
import { AlignJustifyIcon } from "lucide-react";
import type { User } from "@/types";

const MobileNavigation = (data: User) => {
  const { username, email } = data;
  const [open, setOpen] = useState(false);
  const pathname = useLocation().pathname;

  return (
    <header className={"sm:hidden p-4 "}>
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetTrigger className={"cursor-pointer"}>
          <AlignJustifyIcon />
        </SheetTrigger>
        <SheetContent className={"h-screen p-3"}>
          <SheetTitle>
            <div className={"flex w-full pt-5 gap-1 text-sm"}>
              <img
                src={"/src/assets/images/avatar.png"}
                alt={"avatar"}
                width={44}
                height={44}
                className={"header-user-avatar"}
              />
              <div className={"sm:hidden lg:block"}>
                <p className={"subtitle-2 capitalize"}>{username}</p>
                <p className={"caption"}>{email}</p>
              </div>
            </div>
            <Separator className={"mb-4 bg-light-200/20"} />
          </SheetTitle>

          <nav className={"flex flex-col gap-1 w-full"}>
            <ul className={"flex flex-1 flex-col gap-1 items-start"}>
              {navItems.map(({ url, name, Icon, match }) => (
                <Link key={name} to={url} className={"lg:w-full"}>
                  <li
                    className={cn(
                      "flex text-light-100 gap-2 rounded-xl lg:w-full justify-center lg:justify-start items-center h5 lg:px-[30px] h-[30px] lg:rounded-full",
                      (pathname === url || pathname.includes(`${match}`)) &&
                        "bg-brand text-white shadow-drop-2",
                    )}
                  >
                    <Icon
                      className={cn(
                        "w-4 hover:text-primary-foreground hover:rounded-md  hover:bg-foreground",
                        (pathname === url || pathname.includes(`${match}`)) &&
                          "invert-0 opacity-100 text-blue",
                      )}
                    />
                    <p>{name}</p>
                  </li>
                </Link>
              ))}
            </ul>
          </nav>

          <Separator className={"my-5 bg-light-200/20"} />

          <div className={"flex flex-col justify-between gap-5 pb-5"}>
            <Button
              type={"submit"}
              className={"mobile-sign-out-button"}
              // onClick={async () => await signOutUser()}
            >
              <img
                src={"/src/assets/icons/logout.svg"}
                alt={"logo"}
                width={24}
                height={24}
              />
              <p>{"Logout"}</p>
            </Button>
          </div>
        </SheetContent>
      </Sheet>
    </header>
  );
};

export default MobileNavigation;
