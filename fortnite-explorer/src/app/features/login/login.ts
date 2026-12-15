import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatFormField } from '@angular/material/form-field';
import { AuthenticationService } from '../../authentication-service';

@Component({
  imports: [],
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
    console.log(this.username);
    console.log(this.password);
  }
}
