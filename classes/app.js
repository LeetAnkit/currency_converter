//extends  Keyword is used to inherite the parent properties
// class Parent {
//     hello(){
//         console.log("hello");
//     }
// }

// class Child extends Parent {

// }
// let obj = new Child();


//Another  Example


class person {

    constructor(){
    this.human = "human";
    }
    eat(){
        console.log("eat");
    }

    sleep(){
        console.log("sleep");
    }

    work(){
        console.log("do nothing");
    }
}

class Engineer extends person {
    work(){
        console.log("solve problem, build something");
    }
}


//Note :- If child and parent have same method, chils method will be used



class Doctor extends person {
    work(){
        console.log("treat patience");
    }
}


let ankitObj = new Engineer();

let ankitobj2 =  new Doctor();
