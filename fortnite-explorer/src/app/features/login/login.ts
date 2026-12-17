import { Component, inject } from '@angular/core';
import { ReactiveFormsModule, FormGroup, FormControl } from '@angular/forms';
import { Router } from '@angular/router'
import { AuthenticationService } from '../../authentication-service';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-login',
  styleUrl: './login.css',
  templateUrl: './login.html',
})
export class Login {
  private router = inject(Router);
  protected authenticationService = inject(AuthenticationService);

  protected loginForm = new FormGroup({
    username: new FormControl(''),
    password: new FormControl('')
  });

  public logIn(){
    this.authenticationService.logIn(this.loginForm.value.username, this.loginForm.value.password);
    if(!this.authenticationService.hasDetectedLoginFailure()){
      this.router.navigate(['/browse']);
    }
  }
}