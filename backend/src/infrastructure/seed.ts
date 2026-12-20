import { Event } from "../domain/entities/Event";
import type { Dependencies } from "./container";

export const categories = [
  { id: "conference", name: "Conférence" },
  { id: "concert", name: "Concert" },
  { id: "atelier", name: "Atelier" },
  { id: "exposition", name: "Exposition" },
  { id: "sport", name: "Sport" },
  { id: "networking", name: "Networking" },
];

export const venues = [
  { id: "confluence", name: "Espace Confluence", city: "Lyon", capacity: 300 },
  { id: "hangar21", name: "Le Hangar 21", city: "Paris", capacity: 800 },
  { id: "pentes", name: "Atelier des Pentes", city: "Lyon", capacity: 25 },
  { id: "garonne", name: "Salle Garonne", city: "Toulouse", capacity: 150 },
];

const titles = [
  "Meetup TypeScript Lyon",
  "Conférence DevOps & Cloud",
  "Atelier céramique débutant",
  "Concert Jazz Garonne",
  "Afterwork entrepreneurs",
  "Expo photo urbaine",
  "Tournoi de padel solidaire",
  "Atelier React avancé",
  "Soirée startups",
  "Concert électro",
  "Conférence IA et éthique",
  "Atelier aquarelle",
  "Salon du jeu vidéo",
  "Course solidaire 10 km",
  "Meetup Node.js",
  "Festival de courts métrages",
  "Atelier pâtisserie",
  "Conférence cybersécurité",
  "Concert de musique classique",
  "Hackathon EventHub",
  "Expo street art",
  "Atelier d'écriture",
  "Soirée networking tech",
];

export const DEMO_PASSWORD = "Eventhub2026!";

export const seed = async (deps: Dependencies) => {
  const hash = await deps.passwordHasher.hash(DEMO_PASSWORD);

  await deps.userRepository.save({
    id: "u-orga",
    firstName: "Karim",
    lastName: "Benali",
    email: "orga@eventhub.fr",
    passwordHash: hash,
    role: "organizer",
    city: "Lyon",
    createdAt: new Date(),
  });
  await deps.userRepository.save({
    id: "u-valentin",
    firstName: "Valentin",
    lastName: "Martin",
    email: "valentin@eventhub.fr",
    passwordHash: hash,
    role: "participant",
    city: "Paris",
    createdAt: new Date(),
  });

  const now = new Date();
  for (let i = 0; i < titles.length; i++) {
    const venue = venues[i % venues.length];
    const start = new Date(now);
    start.setDate(now.getDate() + 3 * (i + 1));
    start.setHours(19, 0, 0, 0);
    const event = Event.create(
      {
        title: titles[i],
        description: `${titles[i]} à ${venue.city}.`,
        startDate: start,
        venueId: venue.id,
        capacity: Math.min(venue.capacity, 50 + i * 10),
        price: i % 3 === 0 ? 0 : 10 + i,
        organizerId: "u-orga",
        categoryId: categories[i % categories.length].id,
      },
      now
    );
    await deps.eventRepository.save(event);
  }
};
