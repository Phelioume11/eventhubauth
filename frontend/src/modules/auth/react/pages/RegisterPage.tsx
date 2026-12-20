import { Link } from "react-router-dom";
import { RegisterForm } from "../components/RegisterForm";

export const RegisterPage = () => (
  <div className="card">
    <h2>Créer un compte</h2>
    <RegisterForm />
    <p>
      Déjà inscrit ? <Link to="/login">Se connecter</Link>
    </p>
  </div>
);
