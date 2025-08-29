import Header from "@/components/Header";
import MobileNavigation from "@/components/MobileNavigation";
import Sidebar from "@/components/Sidebar";
import { currentUser } from "@/mockdata/db";
import React from "react";
import { useSelector } from "react-redux";
import type { RootState } from "@/store";

const DashboardLayout = ({
  children,
  paths,
}: Readonly<{
  children: React.ReactNode;
  paths: { name: string; path: string }[];
}>) => {
  const user = useSelector((state: RootState) => state.user.user);
  const unkownUser = {
    username: "unkwown",
    id: 1,
    email: "unknown",
    password: "",
    isPublic: true,
  };
  return (
    <main
      className={
        "flex h-screen overflow-hidden bg-background text-primary scroll-smooth"
      }
    >
      <div>
        {user && user?.username ? (
          <Sidebar {...user} />
        ) : (
          <Sidebar {...unkownUser} />
        )}
      </div>

      <section className={"flex h-full flex-1 flex-col"}>
        {user && user?.username ? <MobileNavigation {...user} /> : null}
        <Header
          userId={currentUser.id}
          accountId={currentUser.accountId}
          paths={paths}
          user={user}
          isPublic={!user}
        />
        <div
          className={
            "p-4 h-full overflow-x-hidden overflow-y-scroll mt-8 z-[1] relative"
          }
        >
          {children}
        </div>
      </section>
    </main>
  );
};
export default DashboardLayout;
