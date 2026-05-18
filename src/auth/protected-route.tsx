import { Navigate, useLocation } from "react-router-dom";
import { type PropsWithChildren } from "react";
import { useAuth } from "./auth-provider";

export function ProtectedRoute({ children }: PropsWithChildren) {
  const { user } = useAuth();
  const location = useLocation();
  if (!user)
    return <Navigate to="/" replace state={{ from: location.pathname }} />;

  return <>{children}</>;
}
