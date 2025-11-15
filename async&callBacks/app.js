//Asynchronous Programming

// function hello(){
//     console.log("hello");
// }
// console.log("one");
// console.log("two");
// console.log("three");

// setTimeout(hello, 4000);


// console.log("four");
// console.log("five");


// //CallBacks :-  a function passed as an argument to another function
// function sum(a,b){
//     console.log(a+b);
// }

// function calculator(a,b, sumCallback){
//          sumCallback(a,b, sum);
// }

// calculator(1,2,sum);

//--------------------------------------------------------------
//CallBack Hell :- Nested callbacks stacked below one another forming a pyramid structure 
//(Pyramid dome)

//nesting

// let age = 19;
// if( age >=18){
//     if(age>=60){
//         console.log("Underage");

//     }
//     else{
//         console.log("fine")
//     }
// }

////////////////-----------------------

//callBack hell

// function getdata(dataId ,getNextData){
//     //
//        setTimeout(()=> {
//         console.log("data", dataId);
//         if(getNextData){
//             getNextData();
//         }
//        }, 2000);
  
// }

// getdata(1 , ()=>{
//     console.log("Getting log 2");
//  getdata(2 ,() => {
//     getdata(3);
//  });
// });


//Promises
//:- Promise is for "eventual" competion of task . it is an object in JS
//it is a solution to call Back hell
// const getPromise = () => {
//    return  new Promise((resolve, reject)=>{
//         console.log("I am a Promise");
//         // resolve("success");
//         reject("eeror !")

//     });
// };

// let promise = getPromise();
// promise.then(() => {
//     console.log("promise fullfilled");
// });

// promise.catch((err) => {
//     console.log("rejected" ,err);
// })

// // function getdata(dataId ,getNextData){
// //       return new Promise((resolve, reject) =>{
// //         setTimeout(()=> {
// //             console.log("data", dataId);
// //             resolve("success");
// //             if(getNextData){
// //                 getNextData();
// //             }
// //            }, 2000);
// //       });

// //     }




// function asynFunc(){
//     return new Promise((resolve, reject) => {
//        setTimeout(()=>{

//             console.log("some data1");
//             resolve("sucess");
//        }, 2000) ;
//     });
// }
// console.log("fetching data1.........");
// let p1 = asyncFunc();
// p1.then((res) => {
//   //  console.log(res);
//     console.log("fetching data2.........");
// let p2 = asyncFunc();
// p2.then((res) => {
//   //  console.log(res);
// });


// });


// function getdata(dataId ,getNextData){
//       return new Promise((resolve, reject) =>{
//         setTimeout(()=> {
//             console.log("data", dataId);
//             resolve("success");
//             if(getNextData){
//                 getNextData();
//             }
//            }, 2000);
//       });

//     }

//--------------------------------------------------------------------

    function getdata(dataId ,getNextData){
      return new Promise((resolve, reject) =>{
        setTimeout(()=> {
            console.log("data", dataId);
            resolve("success");
            if(getNextData){
                getNextData();
            }
           }, 2000);
      });

    }

    //promise chain

    let p1 = getdata(1);
    p1.then((res) =>{
      console.log(res);  

      getdata(2).then(()=>{
        console.log(res);
      });
    });

    //aother approach to write promise chain

    getdata(1)
      .then((res) => {
        return getdata(2);
      })
      .then((res) => {
        return getdata(3);
      }).then((res) => {
        console.log(res);
      })


       

