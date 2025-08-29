import { ROUTES } from "@/routes";
import React from "react";
import { Navigate } from "react-router-dom";

interface AuthGuardProps {
  children: React.ReactNode;
}

const AuthGuard: React.FC<AuthGuardProps> = ({ children }) => {
  const isAuthenticated = React.useMemo(() => {
    const token = sessionStorage.getItem("token");
    const isToken = token && token !== "undefined" ? token : "";
    return !!isToken;
  }, []);

  console.log("isAuthenticated", isAuthenticated);
  if (!isAuthenticated) {
    // Redirect to the login page if the token is not available
    return <Navigate to={ROUTES.LOGIN} replace />;
  }

  // Render the children if the token exists
  return <>{children}</>;
};

export default AuthGuard;
