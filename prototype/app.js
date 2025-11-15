// const student = {
//     fullName : "Ankit Kumar",
//     marks : 89.0,
//     printMarks : function(){
//         console.log("marks =" , this.marks);
//     },

// };

const employee ={
    //mostly used
      calcTax(){
        console.log("tax rate is 10%");
      },

      calcTax2 : function (){
        console.log("tax rate is 10%");

      }
};


const newEmp1= {
    salary : 50000,
    calcTax(){
        console.log("tex rate is 20%");
    }

};
const newEmp2= {
    salary : 50000,


};
const newEmp3= {
    salary : 50000,

};
const newEmp4= {
    salary : 50000,

};


newEmp1.__proto__= employee;  
  // this is usually used to set prototype
  newEmp2.__proto__= employee;  
  newEmp3.__proto__= employee;     
  newEmp4.__proto__= employee;     
//