import { Service } from '@angular/core';

@Service()
export class AuthenticationService {
    private currentUser : User | null;

    public constructor(){
        this.currentUser = null;
    }

    public getCurrentUser() : User | null {
        return this.currentUser;
    }
    
    public isLoggedIn() : boolean{
        return this.currentUser != null;
    }

    public logIn(username : String, password : String) : void {

    }

    public logOut() : void {
        this.currentUser != null;
    }
}
