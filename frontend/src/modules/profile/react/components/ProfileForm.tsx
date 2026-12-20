import { useProfile } from "../hooks/use-profile";

export const ProfileForm = () => {
  const { form, change, save, status, error } = useProfile();

  return (
    <form
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        save();
      }}
    >
      <div className="field">
        <label htmlFor="firstName">Prénom</label>
        <input id="firstName" value={form.firstName} onChange={(e) => change("firstName", e.target.value)} />
      </div>
      <div className="field">
        <label htmlFor="lastName">Nom</label>
        <input id="lastName" value={form.lastName} onChange={(e) => change("lastName", e.target.value)} />
      </div>
      <div className="field">
        <label htmlFor="email">Email</label>
        <input id="email" value={form.email} onChange={(e) => change("email", e.target.value)} />
      </div>
      <div className="field">
        <label htmlFor="phone">Téléphone</label>
        <input id="phone" value={form.phone} onChange={(e) => change("phone", e.target.value)} />
      </div>
      <div className="field">
        <label htmlFor="city">Ville</label>
        <input id="city" value={form.city} onChange={(e) => change("city", e.target.value)} />
      </div>

      {status === "error" && <p className="error">{error}</p>}
      {status === "success" && <p className="success">Profil mis à jour</p>}

      <button type="submit" disabled={status === "loading"}>
        {status === "loading" ? "Enregistrement..." : "Enregistrer"}
      </button>
    </form>
  );
};
