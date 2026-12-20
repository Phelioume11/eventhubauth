import { useAppSelector } from "../../../store/store";
import { CreateEventForm } from "../components/CreateEventForm";

export default function CreateEventPage() {
  const user = useAppSelector((state) => state.auth.user);

  if (user?.role !== "organizer") {
    return (
      <div className="card">
        <h2>Créer un événement</h2>
        <p className="error">Action réservée aux organisateurs</p>
      </div>
    );
  }

  return (
    <div className="card">
      <h2>Créer un événement</h2>
      <CreateEventForm />
    </div>
  );
}
