import Logo from "@/assets/logo";
import Sphere from "@/assets/sphere";
import { ModeToggle } from "@/components/mode-toggle";
import React from "react";

const Layout = ({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) => {
  return (
    <div
      className={
        "w-full h-screen overflow-hidden px-4 pb-[10rem] relative bg-background text-primary scroll-smooth"
      }
    >
      {/* ModeToggle */}
      <div className={"w-full flex items-end justify-end p-4 z-20 relative"}>
        <ModeToggle />
      </div>

      {/* Main Content */}
      <div
        className={
          "flex w-full flex-col md:flex-row items-center justify-center h-full z-10"
        }
      >
        {/* Left Section: Logo and Form */}
        <div
          className={
            "w-full h-full flex flex-col items-center justify-center gap-[3rem]"
          }
        >
          <div>
            <Logo />
          </div>
          {/* Form goes here */}
          <div className={"z-[99999]"}>{children}</div>
        </div>

        {/* Right Section: Sphere */}
        <div
          className={
            "w-full h-full hidden md:flex items-center justify-center relative"
          }
        >
          <Sphere />
        </div>
      </div>
    </div>
  );
};

export default Layout;
