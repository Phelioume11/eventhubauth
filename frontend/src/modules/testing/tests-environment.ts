import type { Dependencies } from "../store/dependencies";
import { createStore, type AppState } from "../store/store"
import { InMemoryAuthGateway } from "../auth/infra/in-memory-auth.gateway";
import { InMemoryProfileGateway } from "../profile/infra/in-memory-profile.gateway";
import { InMemoryEventGateway } from "../events/infra/in-memory-event.gateway";

export const createTestStore = (config?: {
    initialState?: Partial<AppState>;
    dependencies?: Partial<Dependencies>;
}) => createStore ({
    dependencies: {
        authGateway: new InMemoryAuthGateway(),
        profileGateway: new InMemoryProfileGateway(),
        eventGateway: new InMemoryEventGateway(),
        ...config?.dependencies
    },
    preloadedState: config?.initialState
});
