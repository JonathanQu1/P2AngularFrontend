import { Component, inject, signal } from '@angular/core';
import { FormField, form } from '@angular/forms/signals';
import { MatFormField } from '@angular/material/form-field';
import { AuthenticationService } from '../../authentication-service';

@Component({
  imports: [FormField],
  selector: 'app-login',
  styleUrl: './login.css',
  templateUrl: './login.html',
})
export class Login {
  protected authenticationService = inject(AuthenticationService);

  protected loginForm;
  protected loginFormP;

  constructor(){
    this.loginFormP = signal<LoginForm>({
      username: '',
      password: ''
    });

    this.loginForm = form(this.loginFormP);
  }


  public logIn(){
    this.authenticationService.logIn(this.loginFormP().username, this.loginFormP().password);
    //console.log(this.loginFormP().username);
    //console.log(this.loginFormP().password);
  }
}

interface LoginForm {
  username : string;
  password : string;
}