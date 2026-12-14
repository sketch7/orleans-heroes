import { TestBed } from "@angular/core/testing";
import { HubConnection, HubConnectionFactory } from "@ssv/signalr-client";
import { of } from "rxjs";
import { vi } from "vitest";

import { App } from "./app";
import { HeroHubClient } from "./signalr/hero.hubclient";

describe("App", () => {
	beforeEach(async () => {
		// Exercise the real typed hub and event subscriptions without opening a network connection.
		vi.spyOn(HubConnection.prototype, "connect").mockReturnValue(of(undefined));
		await TestBed.configureTestingModule({
			imports: [App],
			providers: [HubConnectionFactory],
		}).compileComponents();
	});

	afterEach(() => {
		TestBed.inject(HubConnectionFactory).remove("hero");
		vi.restoreAllMocks();
	});

	it("should create the app", () => {
		const fixture = TestBed.createComponent(App);
		expect(fixture.componentInstance).toBeTruthy();
	});

	it("should render the SignalR sample", async () => {
		const fixture = TestBed.createComponent(App);
		await fixture.whenStable();
		const compiled = fixture.nativeElement as HTMLElement;
		expect(compiled.querySelector("h1")?.textContent).toContain("SignalR");
		expect(TestBed.inject(HeroHubClient).get().connect).toHaveBeenCalled();
	});
});