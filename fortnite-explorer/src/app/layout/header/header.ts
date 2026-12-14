import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button'
import { MatIconModule } from '@angular/material/icon';
import { AuthenticationService } from '../../authentication-service';

@Component({
  imports: [RouterLink, MatButtonModule, MatIconModule],
  selector: 'app-header',
  styleUrl: './header.css',
  templateUrl: './header.html',
})
export class Header {
  protected authenticationService = inject(AuthenticationService);
}
