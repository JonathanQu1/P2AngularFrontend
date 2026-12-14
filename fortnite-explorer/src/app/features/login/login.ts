import { Component, inject } from '@angular/core';
import { MatFormField } from '@angular/material/form-field';
import { AuthenticationService } from '../../authentication-service';

@Component({
  imports: [MatFormField],
  selector: 'app-login',
  styleUrl: './login.css',
  templateUrl: './login.html',
})
export class Login {
  protected authenticationService = inject(AuthenticationService);
  
  protected username : String = '';
  protected password : String = '';

  public logIn(){
    this.authenticationService.logIn(this.username, this.password);
  }
}
