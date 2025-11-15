const URL = "https://catfact.ninja/fact";

const factPara = document.querySelector("#facts");
const btn = document.querySelector("#btn");
// let promise = fetch(URL);
// console.log(promise);


// const getFacts = async ()=> {
//     console.log("getting data..........");
//     let response = await fetch(URL);
//     console.log(response);
//     let data = await response.json();
    
//     factPara.innerText= data[0].text
// };

// 2nd method-----------------------------------------------
function getFacts(){
    fetch(URL)
    .then((response) => {
        return response.json();
    })
    .then((data) => {
        console.log(data);
        factPara.innerText = data[2].text;

    });
};

btn.addEventListener("click" , getFacts);
