import { Navigate } from "react-router-dom";
import { useAppSelector } from "../../../store/store";
import { ProfileForm } from "../components/ProfileForm";

export const ProfilePage = () => {
  const user = useAppSelector((state) => state.auth.user);

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className="card">
      <h2>Mon profil</h2>
      <p>
        Bonjour {user.firstName}, vous êtes {user.role === "organizer" ? "organisateur" : "participant"}.
      </p>
      <ProfileForm />
    </div>
  );
};
