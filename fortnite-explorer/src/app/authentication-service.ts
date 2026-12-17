import { Service, signal } from '@angular/core';

@Service()
export class AuthenticationService {
    private username_secure = 'fortniteuser';
    private password_secure = 'euyeh7HS+?lkefje';

    private loggedIn = signal(false);
    protected loginFailureDetected = signal(false);

    public constructor(){
        //FIXME: Implement demo credential initialization using environment variables or properties file
    }

    public getCurrentUserName() : string | null {
        return (this.loggedIn()) ? null : this.username_secure;
    }

    public isLoggedIn() : boolean {
        return this.loggedIn();
    }

    public hasDetectedLoginFailure() : boolean {
        return this.loginFailureDetected();
    }

    public logIn(username : string | null | undefined, password : string | null | undefined) : void {
        if(username === this.username_secure && password === this.password_secure){
            this.loggedIn.set(true);
            console.log("You successfully logged in!");
            this.loginFailureDetected.set(false);
        } else {
            this.loginFailureDetected.set(true);
        }
    }

    public logOut() : void {
        this.loggedIn.set(false);
        console.log("You successfully logged out!");
    }

    public relax() : void {
        this.loginFailureDetected.set(false);
    }
}
