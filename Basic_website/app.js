//Question :-   you are creting a website for your college Create a class USer with @. properties, and email. it also has a method called viewData() that allows user to view webiste data
let data = "confidential"

class user{
    constructor(name, email){
        this.name = this.name;
        this.email= this.email;
    }

    viewData(){
        console.log("data =", data);
    }
}
class Admin extends User{

    constructor(name, email){
        super(name,email);
    }
    editData(){
        data= "some new value";
    }
}

let student1 = new user ( "ankit" , "ankitkumardp28@gmail.com");
let student2 = new user ( "raj" , "raj@gmail.com");

let teacher1 = new user("Dean", "mycollege.com");

let admin1 = new Admin( "admin", "admin@gmail.com");



