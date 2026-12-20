import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAppDispatch } from "../../../store/store";
import { resetRegister } from "../../core/auth.slice";
import { useRegister } from "../hooks/use-register";
import { PasswordRules } from "./PasswordRules";

export const RegisterForm = () => {
  const presenter = useRegister();
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    if (presenter.isSuccess) {
      dispatch(resetRegister());
      navigate("/login", { state: { registered: true } });
    }
  }, [presenter.isSuccess]);

  return (
    <form onSubmit={presenter.onSubmit} noValidate>
      <div className="field">
        <label htmlFor="firstName">Prénom</label>
        <input id="firstName" name="firstName" value={presenter.form.firstName} onChange={presenter.onChange} />
      </div>
      <div className="field">
        <label htmlFor="lastName">Nom</label>
        <input id="lastName" name="lastName" value={presenter.form.lastName} onChange={presenter.onChange} />
      </div>
      <div className="field">
        <label htmlFor="email">Email</label>
        <input id="email" name="email" value={presenter.form.email} onChange={presenter.onChange} />
        {presenter.emailError && <p className="error">{presenter.emailError}</p>}
      </div>
      <div className="field">
        <label htmlFor="role">Je suis</label>
        <select id="role" name="role" value={presenter.form.role} onChange={presenter.onChange}>
          <option value="participant">Participant</option>
          <option value="organizer">Organisateur</option>
        </select>
      </div>
      <div className="field">
        <label htmlFor="password">Mot de passe</label>
        <input id="password" name="password" type="password" value={presenter.form.password} onChange={presenter.onChange} />
      </div>
      <PasswordRules rules={presenter.rules} />
      <div className="field">
        <label htmlFor="confirmPassword">Confirmer le mot de passe</label>
        <input
          id="confirmPassword"
          name="confirmPassword"
          type="password"
          value={presenter.form.confirmPassword}
          onChange={presenter.onChange}
        />
        {presenter.confirmError && <p className="error">{presenter.confirmError}</p>}
      </div>

      {presenter.error && <p className="error">{presenter.error}</p>}

      <button type="submit" disabled={!presenter.canSubmit}>
        {presenter.isLoading ? "Création..." : "Créer mon compte"}
      </button>
    </form>
  );
};
