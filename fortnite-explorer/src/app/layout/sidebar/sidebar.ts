import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatListModule } from '@angular/material/list';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule, MatIconRegistry } from '@angular/material/icon';
import { AuthenticationService } from '../../authentication-service';
import { MatTooltipModule } from '@angular/material/tooltip';

@Component({
  imports: [
    MatButtonModule,
    MatListModule,
    MatIconModule,
    RouterLink,
    MatTooltipModule
  ],
  selector: 'app-sidebar',
  styleUrl: './sidebar.css',
  templateUrl: './sidebar.html',
})
export class Sidebar {
  protected authenticationService = inject(AuthenticationService);
  private iconRegistry = inject(MatIconRegistry);
  
  constructor() {
    this.iconRegistry.setDefaultFontSetClass('material-symbols-outlined');
  }
}
