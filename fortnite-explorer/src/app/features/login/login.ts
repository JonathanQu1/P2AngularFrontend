import { Component, inject, signal } from '@angular/core';
import { FormField, form } from '@angular/forms/signals';
import { Router } from '@angular/router'
import { AuthenticationService } from '../../authentication-service';

@Component({
  imports: [FormField],
  selector: 'app-login',
  styleUrl: './login.css',
  templateUrl: './login.html',
})
export class Login {
  private router = inject(Router);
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
    this.router.navigate(['/browse']);
  }
}

interface LoginForm {
  username : string;
  password : string;
}