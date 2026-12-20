import type { AuthGateway } from "../auth/core/gateways/auth.gateway";
import type { EventGateway } from "../events/core/gateways/event.gateway";
import type { ProfileGateway } from "../profile/core/gateways/profile.gateway";

export type Dependencies = {
    authGateway: AuthGateway;
    profileGateway: ProfileGateway;
    eventGateway: EventGateway;
};
