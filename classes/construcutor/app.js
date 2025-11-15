class BMWCars {
    // custom constructor
    constructor(brand ,milege){
        console.log(" Creating new Object");
        this.brand=brand;
        this.milege = milege;
    }
    start() {
        console.log("start");
    }

    stop(){
        console.log("stop");
    }

    // setBrand(brand){
    //     this.brand=brand;
     
    //     //the brand which is written with this is the property of the object and the other brand is the argument which is coming from the above 
    // }
}

let M8 = new BMWCars("X6" , 10);  // constructor is invoked by default 
// M8.setBrand("BMW");
//using of the objects with the class
let M4 = new BMWCars("X3" , 13);  //  constructor is invoked by default 