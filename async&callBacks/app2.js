//Async and Await 
 function api(){
    return new Promise((resolve, reject) => {
        setTimeout(()=>{
            console.log("weather data");
        resolve(200);
        },2000);
    });
}


async function getWeatherData(){
    await api();
    await api();

}

//Async function always return a promise 

//Await pauses the execution of its surroundiung aync function until the promise is settled



///----------------------------------------------
function getdata(dataId ){
    return new Promise((resolve, reject) =>{
      setTimeout(()=> {
          console.log("data", dataId);
          resolve("success");
         }, 2000);
    });

  }

  async function getAllData(){
    await getdata(1);
    console.log("getting data 1");

    await getdata(2);
    console.log("getting data 2");

    await getdata(3);
    console.log("getting data 3");

    await getdata(4);
    console.log("getting data 4");

    await getdata(5);
    console.log("getting data 5");

    await getdata(6);
    console.log("getting data 6");

  }






