// const { use } = require("react");

// let c = 400;
// if(true){
//    let a = 3;
//    const b = 5;
//    let c = 100;

// console.log("Innner:", c);


// }

// console.log(a);
// console.log(b);
// console.log(c);

function one(){
   const username = "Ankit Kumar"

   function two(){
      const website = "Youtube"
      console.log(username);
      console.log(website);
   }
   //console.log(website);
  two()

}

one()


if(true){
   const username = "Ankit "
   if(username === "Ankit "){
      const website = "Youtube "
      console.log(username + website);
   }
   //console.log(website);

}
//console.log(username);

function addone(num){
   return num+1;

}
addone(5)  // here we can access before this Declartion

const addTwo = function(num){
   return num +2
}

addTwo(5) // this Function can not be declared before the function
