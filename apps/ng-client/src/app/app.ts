import { Component, inject, signal, ChangeDetectionStrategy } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SignalrComponent } from "./signalr/signalr.component";

@Component({
	selector: 'app-root',
	imports: [SignalrComponent, RouterOutlet],
	templateUrl: './app.html',
	changeDetection: ChangeDetectionStrategy.Eager,
	styleUrl: './app.css',
})
export class App {

	protected readonly title = signal('ng-client');
}
