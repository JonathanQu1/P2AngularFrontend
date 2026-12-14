import { Service } from '@angular/core';

@Service()
export class AuthenticationService {
    private currentUser : User | null;

    private username_secure = '';
    private password_secure = '';

    public constructor(){
        this.currentUser = null;

        //FIXME: Implement demo credential initialization using environment variables or properties file
    }

    public getCurrentUser() : User | null {
        return this.currentUser;
    }

    public isLoggedIn() : boolean {
        return this.currentUser !== null;
    }

    public logIn(username : String, password : String) : void {
        if(username === this.username_secure && password === this.password_secure){
            this.currentUser = new User(username);
            console.log("You successfully logged in!");
        }
    }

    public logOut() : void {
        this.currentUser = null;
        console.log("You successfully logged out!");
    }
}
