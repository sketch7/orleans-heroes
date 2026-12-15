import { inject, Injectable } from "@angular/core";
import { HubConnectionFactory, HubConnection } from "@ssv/signalr-client";
import { defer, Observable } from "rxjs";

export interface Hero {
	id: string;
	name: string;
	role: HeroRoleType;
	abilities?: string[];
	popularity?: number;

	health?: number;
}

export type HeroRoleType = "assassin" | "fighter" | "mage" | "support" | "tank" | "marksman";

export interface HeroHub {
	events: {
		Send(message: string): void;
		HeroChanged(hero: Hero): void;
	};
	methods: {
		AddToGroup(name: string): Promise<void>;
		AddToGroups(groups: string[]): Promise<void>;
		StreamUnsubscribe(methodName: string, id: string): Promise<void>;
		Echo(message: string): Promise<string>;
		EchoGroup(message: string[]): Promise<string>;
	};
	streams: {
		GetUpdates(id: string): Hero;
	};
}

const connectionKey = "hero";

@Injectable({
	providedIn: "root",
})
export class HeroHubClient {
	readonly connection: HubConnection<HeroHub>;

	constructor() {
		const hubFactory = inject(HubConnectionFactory);
		hubFactory.create({
			key: connectionKey,
			endpointUri: `http://localhost:6600/real-time/hero`,
			// configureSignalRHubConnection: hub => {
			// 	hub.keepAliveIntervalInMilliseconds = 2000
			// }
		});
		this.connection = hubFactory.get<HeroHub>(connectionKey);
	}

	get(): HubConnection<HeroHub> {
		return this.connection;
	}

	send$(): Observable<string> {
		return this.connection.on("Send");
	}

	heroChanged$(): Observable<Hero> {
		return this.connection.on("HeroChanged");
	}

	addToGroup$(groupId: string): Observable<void> {
		return defer(() => this.connection.send("AddToGroup", groupId));
	}

	addToGroups$(groups: string[]): Observable<void> {
		return defer(() => this.connection.send("AddToGroups", groups));
	}
}