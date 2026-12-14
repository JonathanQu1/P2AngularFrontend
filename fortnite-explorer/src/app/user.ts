class User {
    private username : String;

    constructor(username : String){
        this.username = username;
    }

    public getUsername() : String {
        return this.username;
    }
}