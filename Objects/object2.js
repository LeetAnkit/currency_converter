const tinderUser =  new Object()  // singleton Object

//we can decalre the things like this also
//const tinderUser = {}

tinderUser.id ="123abc";
tinderUser.name = "Ankit";
tinderUser.isLoginIn= false;


 console.log(tinderUser);


const regularUser = {
    email : "Sone@gmail.com",
    fullname : {
        UserFullName : {
            firstName : "Ankit",
            lastName : "Kumar"
        }
    }
}
//console.log(regularUser.fullname.UserFullName.firstName)

const object1 =  { 1 :"Ankit", 2 :"Raj", 3 : "King"}
const object2 = {  4 :"Singh", 5 :"Prajapati", 6: "Kesari"}
const object4 = {  7 :"Apple", 8 :"NBA", 9: "Bnanan"}

//const object3 = {object1, object2}
//const object3 =  Object.assign({}, object1, object2, object4);
const object3 = {...object1, ...object2, ...object4}
console.log(object3)


//console.log(object3);


 const user = [
    {
        id : 1,
        email : "ankit@gmail.com"
    },
    {
        id : 2,
        email : "ait@gmail.com"
    },
    {
        id : 3,
        email : "ant@gmail.com"
    },
    {
        id : 4,
        email : "ankt@gmail.com"
    },

 ]

 user[1].email
//  console.log(tinderUser)
// console.log(Object.keys(tinderUser));
// console.log(Object.values(tinderUser));
// console.log(Object.entries(tinderUser));


// console.log(tinderUser.hasOwnProperty('isLoginIn'))


const course ={
    courseName : " Js in My Lang",
    price : "10000",
    courseInstructor : "Ankit"
}

// Another Method to Access the Element
const {courseInstructor} = course
console.log(courseInstructor);


