


class person {

    constructor(){
    
    this.human = "human";
    this.name = name;
    }

    eat(){
        console.log("eat");
    }

}

class Engineer extends person {
// if we are making the constructor in the child class which is extend by the parent class then we must use the super class
    constructor(name){
        super(name);  // to invike parent class constructor
       
    }
    work(){
        super.eat();
        console.log("solve problem, build something");
    }
}


//Note :- If child and parent have same method, chils method will be used

let engObj = new Engineer("ankit");

