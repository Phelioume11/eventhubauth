import { useEffect, useState, type ChangeEvent, type FormEvent } from "react";
import { useAppDispatch, useAppSelector } from "../../../store/store";
import { createEvent, fetchEventOptions } from "../../core/usecases/create-event.usecase";

export const useCreateEvent = (onCreated: () => void) => {
  const dispatch = useAppDispatch();
  const { categories, venues, createStatus, createError } = useAppSelector((state) => state.events);
  const [form, setForm] = useState({
    title: "",
    description: "",
    startDate: "",
    venueId: "",
    categoryId: "",
    capacity: "",
    price: "0",
  });

  useEffect(() => {
    dispatch(fetchEventOptions());
  }, []);

  const onChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const result = await dispatch(
      createEvent({
        title: form.title,
        description: form.description,
        startDate: form.startDate ? new Date(form.startDate).toISOString() : "",
        venueId: form.venueId,
        categoryId: form.categoryId,
        capacity: Number(form.capacity),
        price: Number(form.price),
      })
    );
    if (createEvent.fulfilled.match(result)) {
      onCreated();
    }
  };

  return {
    form,
    onChange,
    onSubmit,
    categories,
    venues,
    loading: createStatus === "loading",
    error: createStatus === "error" ? createError : null,
  };
};
