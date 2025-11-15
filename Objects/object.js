const  mysym = Symbol("Key1")   // decarling   the Symbol

const jsUser = {

    name :"Ankit",
    "full name " : "Ankit  is Best",

    age : 21,
    location : "India",
    [mysym] : "myKey1",   // this is  showing  the correct use  mySym
    email : "ankit@example.com",
    isLoggedIn : true,
    lastDayLogin : ["Monday", "Tuesday"],

    
}


console.log(jsUser.age);
console.log(jsUser["email"]);
console.log(jsUser["full name "]);
console.log(jsUser[mysym])
console.log(typeof jsUser[mysym]);


jsUser.email = "ankitkumarbmw28@gmail.com"
console.log( jsUser["email"])
//Object.freeze(jsUser)
jsUser.email = "ankitkumarbmw38@gmail.com"   // this  will get changed in the  as it is freezed
console.log( jsUser["email"])   


// Practical use of Symbol in JS

const password = Symbol('password')

const user = {
  name: "Ankit",
  [password]: "myRealPassword123"
}

console.log(user.password) // undefined
console.log(user[password])




  jsUser.greeitng = function(){
      console.log("Hello Ankit Kumar, How are you !")
  }
  console.log(jsUser.greeitng());


  jsUser.greeitngTwo = function(){
      console.log(`Hello Ankit Kumar, How are, ${this["full name "]}`)
  }
  console.log(jsUser.greeitngTwo());

  