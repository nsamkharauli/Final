import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SmartStore } from "./features/containers/smart-store/smart-store";
import { Header } from './header/header';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, SmartStore, Header],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('FinalProject');
}
