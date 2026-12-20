import { Link } from "react-router-dom";
import { LoginForm } from "../components/LoginForm";

export const LoginPage = () => (
  <div className="card">
    <h2>Connexion</h2>
    <LoginForm />
    <p>
      Pas encore de compte ? <Link to="/register">Inscrivez-vous</Link>
    </p>
  </div>
);
