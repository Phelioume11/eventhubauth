import type { ReactNode } from "react";
import { Navigate } from "react-router-dom";
import { useAppSelector } from "../../store/store";

export const PrivateRoute = ({ children }: { children: ReactNode }) => {
  const { user, sessionChecked } = useAppSelector((state) => state.auth);

  if (!sessionChecked) {
    return <p className="page-message">Chargement...</p>;
  }
  if (!user) {
    return <Navigate to="/login" replace />;
  }
  return <>{children}</>;
};
