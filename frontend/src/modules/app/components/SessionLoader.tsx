import { useEffect, type ReactNode } from "react";
import { useAppDispatch } from "../../store/store";
import { checkSession } from "../../auth/core/usecases/session.usecase";

export const SessionLoader = ({ children }: { children: ReactNode }) => {
  const dispatch = useAppDispatch();

  useEffect(() => {
    dispatch(checkSession());
  }, []);

  return <>{children}</>;
};
