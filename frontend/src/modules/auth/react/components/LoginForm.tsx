import type { FormEvent } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useLogin } from "../hooks/use-login";
import { useAppSelector } from "../../../store/store";

export const LoginForm = () => {
  const { email, setEmail, password, setPassword, submit, loading, error } = useLogin();
  const navigate = useNavigate();
  const location = useLocation();
  const sessionMessage = useAppSelector((state) => state.auth.sessionMessage);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (await submit()) {
      navigate("/events");
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate>
      {location.state?.registered && <p className="success">Compte créé, vous pouvez vous connecter</p>}
      {sessionMessage && <p className="error">{sessionMessage}</p>}
      <div className="field">
        <label htmlFor="email">Email</label>
        <input id="email" value={email} onChange={(e) => setEmail(e.target.value)} />
      </div>
      <div className="field">
        <label htmlFor="password">Mot de passe</label>
        <input id="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
      </div>
      {error && <p className="error">{error}</p>}
      <button type="submit" disabled={loading}>
        {loading ? "Connexion..." : "Se connecter"}
      </button>
    </form>
  );
};
