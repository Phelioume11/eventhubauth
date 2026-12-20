import type { EventModel } from "../../core/model/event.model";

const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString("fr-FR", { weekday: "short", day: "numeric", month: "long", hour: "2-digit", minute: "2-digit" });

export const EventList = ({ events }: { events: EventModel.Event[] }) => {
  if (events.length === 0) {
    return <p>Aucun événement pour le moment.</p>;
  }

  return (
    <ul className="event-list">
      {events.map((event) => (
        <li key={event.id} className="event-item">
          <b>{event.title}</b>
          <span>{formatDate(event.startDate)}</span>
          <span>
            {event.price === 0 ? "Gratuit" : `${event.price} €`} · {event.availableTickets} places
          </span>
        </li>
      ))}
    </ul>
  );
};
