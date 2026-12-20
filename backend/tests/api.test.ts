import jwt from "jsonwebtoken";
import request from "supertest";
import type { Dependencies } from "../src/infrastructure/container";
import { createApp } from "../src/infrastructure/http/app";
import { InMemoryCategoryRepository } from "../src/infrastructure/repositories/InMemoryCategoryRepository";
import { InMemoryEventRepository } from "../src/infrastructure/repositories/InMemoryEventRepository";
import { InMemoryUserRepository } from "../src/infrastructure/repositories/InMemoryUserRepository";
import { InMemoryVenueRepository } from "../src/infrastructure/repositories/InMemoryVenueRepository";
import { BcryptPasswordHasher } from "../src/infrastructure/security/BcryptPasswordHasher";
import { JwtTokenService } from "../src/infrastructure/security/JwtTokenService";
import { categories, seed, venues } from "../src/infrastructure/seed";

const makeApp = async () => {
  const deps: Dependencies = {
    userRepository: new InMemoryUserRepository(),
    eventRepository: new InMemoryEventRepository(),
    categoryRepository: new InMemoryCategoryRepository(categories),
    venueRepository: new InMemoryVenueRepository(venues),
    passwordHasher: new BcryptPasswordHasher(4),
    tokenService: new JwtTokenService("test-secret"),
  };
  await seed(deps);
  return createApp(deps);
};

const loginAs = async (app: Awaited<ReturnType<typeof makeApp>>, email: string) => {
  const res = await request(app).post("/auth/login").send({ email, password: "Eventhub2026!" });
  return res.headers["set-cookie"] as unknown as string[];
};

describe("API", () => {
  it("pose un cookie HttpOnly à la connexion", async () => {
    const app = await makeApp();
    const res = await request(app).post("/auth/login").send({ email: "orga@eventhub.fr", password: "Eventhub2026!" });
    expect(res.status).toBe(200);
    expect(res.body.email).toBe("orga@eventhub.fr");
    expect(res.headers["set-cookie"][0]).toContain("HttpOnly");
  });

  it("renvoie 401 sur /auth/me sans cookie", async () => {
    const app = await makeApp();
    const res = await request(app).get("/auth/me");
    expect(res.status).toBe(401);
  });

  it("renvoie 401 Session expirée avec un token expiré", async () => {
    const app = await makeApp();
    const expired = jwt.sign({ userId: "u-orga", role: "organizer" }, "test-secret", { expiresIn: -10 });
    const res = await request(app).get("/auth/me").set("Cookie", `token=${expired}`);
    expect(res.status).toBe(401);
    expect(res.body.message).toBe("Session expirée");
  });

  it("liste les événements avec la pagination", async () => {
    const app = await makeApp();
    const cookie = await loginAs(app, "valentin@eventhub.fr");
    const res = await request(app).get("/events?page=3&limit=10").set("Cookie", cookie);
    expect(res.status).toBe(200);
    expect(res.body.items).toHaveLength(3);
    expect(res.body.totalPages).toBe(3);
  });

  it("refuse la création d'événement à un participant (403)", async () => {
    const app = await makeApp();
    const cookie = await loginAs(app, "valentin@eventhub.fr");
    const res = await request(app).post("/events").set("Cookie", cookie).send({ title: "Test" });
    expect(res.status).toBe(403);
  });

  it("crée un événement pour un organisateur (201) et renvoie 400 si une règle échoue", async () => {
    const app = await makeApp();
    const cookie = await loginAs(app, "orga@eventhub.fr");
    const body = {
      title: "Nouvel event",
      startDate: new Date(Date.now() + 86400000).toISOString(),
      venueId: "confluence",
      capacity: 40,
      price: 5,
      categoryId: "atelier",
    };
    const ok = await request(app).post("/events").set("Cookie", cookie).send(body);
    expect(ok.status).toBe(201);
    expect(ok.body.organizerId).toBe("u-orga");

    const ko = await request(app).post("/events").set("Cookie", cookie).send({ ...body, title: "" });
    expect(ko.status).toBe(400);
    expect(ko.body.message).toBe("Le titre est obligatoire");
  });
});
