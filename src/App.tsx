import { ThemeProvider } from "@/components/theme-provider";
import React, { Suspense } from "react";
import { FallingLines } from "react-loader-spinner";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { Toaster } from "sonner";
import AuthGuard from "./components/AuthGard";
import ErrorBoundary from "./helper/ErrorBoundary";
import { ROUTES } from "./routes";

// Lazy load pages
const Login = React.lazy(async () => import("./pages/auth/login/page"));
const Register = React.lazy(async () => import("./pages/auth/register/page"));
const Dashboard = React.lazy(async () => import("./pages/dashboard"));
const Trash = React.lazy(async () => import("./pages/trash"));
// const Spam = React.lazy(async () => import("./pages/spam"));
const Recent = React.lazy(async () => import("./pages/recent"));
const Shared = React.lazy(async () => import("./pages/shared"));
const Folders = React.lazy(async () => import("./pages/folder"));
const NotFound = React.lazy(async () => import("./pages/notFound"));
const PublicPage = React.lazy(async () => import("./pages/publicPage"));
const File = React.lazy(async () => import("./pages/file"));
const Settings = React.lazy(async () => import("./pages/settings"));
const Public = React.lazy(async () => import("./pages/public"));

// Simple loader component
const Loader = () => (
  <div className={"w-screen h-screen flex justify-center items-center"}>
    <FallingLines color={"#6278FF"} width={"100"} visible={true} />
  </div>
);

const App = () => {
  return (
    <ThemeProvider defaultTheme={"dark"} storageKey={"vite-ui-theme"}>
      <ErrorBoundary>
        <BrowserRouter>
          <Suspense fallback={<Loader />}>
            <Routes>
              <Route
                path={"/"}
                element={<Navigate to={ROUTES.HOME} replace />}
              />
              <Route path={ROUTES.LOGIN} element={<Login />} />
              <Route path={ROUTES.REGISTER} element={<Register />} />
              <Route
                path={ROUTES.HOME}
                element={
                  <AuthGuard>
                    <Dashboard />
                  </AuthGuard>
                }
              />
              <Route
                path={ROUTES.TRASH}
                element={
                  <AuthGuard>
                    <Trash />
                  </AuthGuard>
                }
              />
              <Route
                path={ROUTES.RECENT}
                element={
                  <AuthGuard>
                    <Recent />
                  </AuthGuard>
                }
              />
              <Route
                path={ROUTES.SHARED}
                element={
                  <AuthGuard>
                    <Shared />
                  </AuthGuard>
                }
              />
              <Route
                path={ROUTES.FOLDER}
                element={
                  <AuthGuard>
                    <Folders />
                  </AuthGuard>
                }
              />
              <Route path={ROUTES.PUBLISH} element={<PublicPage />} />
              <Route path={ROUTES.PUBLIC} element={<Public />} />
              <Route
                path={ROUTES.FILE}
                element={
                  <AuthGuard>
                    <File />
                  </AuthGuard>
                }
              />
              <Route
                path={ROUTES.SETTINGS}
                element={
                  <AuthGuard>
                    <Settings />
                  </AuthGuard>
                }
              />
              <Route path={"*"} element={<NotFound />} />
            </Routes>
          </Suspense>
        </BrowserRouter>
        <Toaster position={"bottom-right"} richColors />
      </ErrorBoundary>
    </ThemeProvider>
  );
};

export default App;
