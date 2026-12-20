import { useState, type ChangeEvent, type FormEvent } from "react";
import { useAppDispatch, useAppSelector } from "../../../store/store";
import { register } from "../../core/usecases/register.usecase";
import { checkPassword, isPasswordValid } from "../../core/password-rules";
import type { UserModel } from "../../core/model/user.model";

const emptyForm = {
  firstName: "",
  lastName: "",
  email: "",
  password: "",
  confirmPassword: "",
  role: "participant" as UserModel.Role,
};

export const useRegister = () => {
  const dispatch = useAppDispatch();
  const status = useAppSelector((state) => state.auth.registerStatus);
  const error = useAppSelector((state) => state.auth.registerError);
  const [form, setForm] = useState(emptyForm);

  const onChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const rules = checkPassword(form.password);
  const emailIsValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email);
  const passwordsMatch = form.password === form.confirmPassword;

  const isFilled =
    form.firstName.trim() !== "" &&
    form.lastName.trim() !== "" &&
    form.email.trim() !== "" &&
    form.password !== "" &&
    form.confirmPassword !== "";

  const canSubmit = isFilled && emailIsValid && passwordsMatch && isPasswordValid(form.password) && status !== "loading";

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!canSubmit) return;
    dispatch(
      register({
        firstName: form.firstName.trim(),
        lastName: form.lastName.trim(),
        email: form.email.trim(),
        password: form.password,
        role: form.role,
      })
    );
  };

  return {
    form,
    onChange,
    onSubmit,
    rules,
    emailError: form.email !== "" && !emailIsValid ? "Email invalide" : "",
    confirmError: form.confirmPassword !== "" && !passwordsMatch ? "Les mots de passe ne correspondent pas" : "",
    canSubmit,
    isLoading: status === "loading",
    isSuccess: status === "success",
    error,
  };
};
