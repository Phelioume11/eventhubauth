import type { Dependencies } from "../store/dependencies";
import { createStore, type AppStore } from "../store/store";
import { HttpAuthGateway } from "../auth/infra/http-auth.gateway";
import { HttpProfileGateway } from "../profile/infra/http-profile.gateway";
import { HttpEventGateway } from "../events/infra/http-event.gateway";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";

export class App {
    public dependencies: Dependencies;
    public store: AppStore;

    constructor(){
        this.dependencies = this.setupDependencies();
        this.store = createStore({dependencies: this.dependencies});
    }

    setupDependencies(): Dependencies {
        return {
            authGateway: new HttpAuthGateway(API_URL),
            profileGateway: new HttpProfileGateway(API_URL),
            eventGateway: new HttpEventGateway(API_URL),
        };
    }
}

export const app = new App(); // Je créé une seule instance pour toute l'application => Pattern Singleton
