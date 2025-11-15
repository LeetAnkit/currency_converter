//  let btn1 = document.querySelector("#btn1");

//  btn1.onclick = () => {
//    console.log("btn1 was clicked");
//    alert('"hello');

//    let a =5;
//    a++;
//    console.log(a);

//  };

let btn1 = document.querySelector("#btn1");

// btn1.onclick = (evt) => {
//   console.log(evt);
//   console.log(evt.type);
//   console.log(evt.target);

//   let a =5;
//   a++;
//   console.log(a);

// };
  btn1.addEventListener("click" , ()=>{
    console.log("button was clciked -handler1");
    alert("handler1 one is oopen");
 
  });
  btn1.addEventListener("click" , ()=>{
    console.log("button was clciked -handler2");
    alert("handler2 one is oopen");
 
  });

  const handler3 =()=>{
    console.log("button was clciked -handler3");
    alert("handler3 one is oopen");
  }
  btn1.addEventListener("click" , handler3);

  btn1.addEventListener("click" , ()=>{
    console.log("button was clciked -handler4");
    alert("handler4 one is oopen");
 
  });


  btn1.removeEventListener("click" , handler3);
//call back refernce should be same


 let div = document.querySelector("div");

     div.onmouseover =()=> {

    console.log("mouse is hovered by jS");
    alert('hello there');
    
 };

 // if inline handling ans js handling are done both then java script handling is considered and the last handler of the same name is handled
