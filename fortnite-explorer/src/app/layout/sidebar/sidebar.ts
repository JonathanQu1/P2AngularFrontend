import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatListModule } from '@angular/material/list';
import { MatIconModule, MatIconRegistry } from '@angular/material/icon';
import { AuthenticationService } from '../../authentication-service';


@Component({
  imports: [
    MatListModule,
    MatIconModule,
    RouterLink
  ],
  selector: 'app-sidebar',
  styleUrl: './sidebar.css',
  templateUrl: './sidebar.html',
})
export class Sidebar {
  protected authenticationService = inject(AuthenticationService);
  private iconRegistry = inject(MatIconRegistry);
  
  constructor(){
    //this.iconRegistry.addSvgIcon("", "");
  }
}
