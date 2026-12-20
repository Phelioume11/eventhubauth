import { useState } from "react";
import { useAppDispatch, useAppSelector } from "../../../store/store";
import { updateProfile } from "../../core/usecases/update-profile.usecase";
import type { UserModel } from "../../../auth/core/model/user.model";

export const useProfile = () => {
  const dispatch = useAppDispatch();
  const user = useAppSelector((state) => state.auth.user);
  const { status, error } = useAppSelector((state) => state.profile);

  const [form, setForm] = useState<UserModel.ProfileData>({
    firstName: user?.firstName || "",
    lastName: user?.lastName || "",
    email: user?.email || "",
    phone: user?.phone || "",
    city: user?.city || "",
  });

  const change = (field: keyof UserModel.ProfileData, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const save = () => {
    dispatch(updateProfile(form));
  };

  return { user, form, change, save, status, error };
};
