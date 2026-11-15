class Credentails{

    #apikey;

    constructor(user,key){
        this.user=user;
        this.#apikey=key;
    }

    getAPI(){
        return this.#apikey;
    }
}
let cred = new Credentails("admin","#scret_key_1234");
console.log(cred.user);
//console.log(cred.#apikey);