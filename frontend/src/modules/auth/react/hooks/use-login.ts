import { useState } from "react";
import { useAppDispatch, useAppSelector } from "../../../store/store";
import { login } from "../../core/usecases/login.usecase";

export function useLogin() {
  const dispatch = useAppDispatch();
  const { loginStatus, loginError } = useAppSelector((state) => state.auth);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const submit = async () => {
    const result = await dispatch(login({ email, password }));
    return login.fulfilled.match(result);
  };

  return {
    email,
    setEmail,
    password,
    setPassword,
    submit,
    loading: loginStatus === "loading",
    error: loginStatus === "error" ? loginError : null,
  };
}
