import { ApplicationConfig, provideBrowserGlobalErrorListeners } from "@angular/core";
import { provideRouter } from "@angular/router";
import { HubConnectionFactory } from "@ssv/signalr-client";

import { routes } from "./app.routes";

export const appConfig: ApplicationConfig = {
	providers: [provideBrowserGlobalErrorListeners(), provideRouter(routes), HubConnectionFactory],
};