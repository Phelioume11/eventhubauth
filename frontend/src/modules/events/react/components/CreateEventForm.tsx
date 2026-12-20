import { useNavigate } from "react-router-dom";
import { useCreateEvent } from "../hooks/use-create-event";

export const CreateEventForm = () => {
  const navigate = useNavigate();
  const { form, onChange, onSubmit, categories, venues, loading, error } = useCreateEvent(() => navigate("/events"));

  return (
    <form onSubmit={onSubmit} noValidate>
      <div className="field">
        <label htmlFor="title">Titre</label>
        <input id="title" name="title" value={form.title} onChange={onChange} />
      </div>
      <div className="field">
        <label htmlFor="description">Description</label>
        <textarea id="description" name="description" value={form.description} onChange={onChange} />
      </div>
      <div className="field">
        <label htmlFor="startDate">Date et heure de début</label>
        <input id="startDate" name="startDate" type="datetime-local" value={form.startDate} onChange={onChange} />
      </div>
      <div className="field">
        <label htmlFor="venueId">Lieu</label>
        <select id="venueId" name="venueId" value={form.venueId} onChange={onChange}>
          <option value="">Choisir un lieu</option>
          {venues.map((v) => (
            <option key={v.id} value={v.id}>
              {v.name} ({v.city})
            </option>
          ))}
        </select>
      </div>
      <div className="field">
        <label htmlFor="categoryId">Catégorie</label>
        <select id="categoryId" name="categoryId" value={form.categoryId} onChange={onChange}>
          <option value="">Choisir une catégorie</option>
          {categories.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>
      </div>
      <div className="field">
        <label htmlFor="capacity">Capacité</label>
        <input id="capacity" name="capacity" type="number" value={form.capacity} onChange={onChange} />
      </div>
      <div className="field">
        <label htmlFor="price">Prix (€)</label>
        <input id="price" name="price" type="number" value={form.price} onChange={onChange} />
      </div>

      {error && <p className="error">{error}</p>}

      <button type="submit" disabled={loading}>
        {loading ? "Création..." : "Créer l'événement"}
      </button>
    </form>
  );
};
