import { Link } from "react-router-dom";
import { useAppSelector } from "../../../store/store";
import { useEvents } from "../hooks/use-events";
import { EventList } from "../components/EventList";
import { Pagination } from "../components/Pagination";

export default function EventsPage() {
  const user = useAppSelector((state) => state.auth.user);
  const { events, page, totalPages, total, loading, error, next, previous } = useEvents();

  return (
    <div className="card wide">
      <h2>Événements</h2>
      <p>
        {total} événements à venir.{" "}
        {user?.role === "organizer" && <Link to="/events/new">Créer un événement</Link>}
      </p>
      {error && <p className="error">{error}</p>}
      {loading ? <p>Chargement...</p> : <EventList events={events} />}
      <Pagination page={page} totalPages={totalPages} onPrevious={previous} onNext={next} />
    </div>
  );
}
