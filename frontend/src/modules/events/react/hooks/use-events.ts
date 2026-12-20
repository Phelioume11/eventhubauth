import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "../../../store/store";
import { fetchEvents } from "../../core/usecases/fetch-events.usecase";

export const useEvents = () => {
  const dispatch = useAppDispatch();
  const { items, page, totalPages, total, status, error } = useAppSelector((state) => state.events);

  useEffect(() => {
    dispatch(fetchEvents(1));
  }, []);

  const goToPage = (p: number) => {
    if (p < 1 || p > totalPages) return;
    dispatch(fetchEvents(p));
  };

  return {
    events: items,
    page,
    totalPages,
    total,
    loading: status === "loading",
    error,
    next: () => goToPage(page + 1),
    previous: () => goToPage(page - 1),
  };
};
