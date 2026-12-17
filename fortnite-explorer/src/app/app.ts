import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MatSidenavModule } from '@angular/material/sidenav';


import { Sidebar } from './layout/sidebar/sidebar';
import { Footer } from './layout/footer/footer';
@Component({
  imports: [
    RouterOutlet,
    MatSidenavModule,
    Sidebar,
    Footer
  ],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('fortnite-explorer');
}
