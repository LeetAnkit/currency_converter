let boxes = document.querySelectorAll(".box");
let resetBtn = document.querySelector("#rst-btn");
let newGameBtn = document.querySelector("#new-btn");
let msgConatiner = document.querySelector(".msg-container");
let msg = document.querySelector("#msg")

let turnO = true; // player x, player o

// We need a 2D array for storing winning patterns
const winPatterns = [
    [0, 1, 2],
    [0, 3, 6],
    [0, 4, 8],
    [1, 4, 7],
    [2, 5, 8],
    [2, 4, 6],
    [3, 4, 5],
    [6, 7, 8]
];

const resetGame =()=>{
    turnO = true;
    EnableBoxes();
    msgConatiner.classList.add("hide");

    

}

// We will add event listeners
boxes.forEach((box) => {
    box.addEventListener("click", () => {
        console.log("Box was clicked");
        if (turnO) { // Player O's turn
            box.innerText = "O";
            turnO = false;
        } else { // Player X's turn
            box.innerText = "X";
            turnO = true;
        }
        box.disabled = true;

        checkWinner();
    });
});

const disableBoxes = () => {
    for(let box of boxes){
        box.disabled=true;  // disabling the buttons for when onw winner we get otherwise winner value get changed
    }
};


// from here we have to start to enalbke 
const EnableBoxes = () => {
    for(let box of boxes){
        box.disabled=true;  // disabling the buttons for when one  winner we get otherwise winner value get changed
        box.innerText="";
    }
};

const showWinner = (winner) => {
           msg.innerText = `Congatulations, Winner is ${winner}`;
           msgConatiner.classList.remove("hide");
           disableBoxes();
};

const checkWinner = () => {
    for (let pattern of winPatterns) {
        // console.log(pattern[0],pattern[1], pattern[2]);
        // console.log(boxes[pattern[0]].innerText,
        //     boxes[pattern[1]].innerText, 
        //     boxes[pattern[2]].innerText);


        let posVal1 = boxes[pattern[0]].innerText;
        let posVal2 = boxes[pattern[1]].innerText;
        let posVal3= boxes[pattern[2]].innerText;


        if(posVal1 != "" && posVal2 != "" && posVal3 != ""){
            if(posVal1 === posVal2 && posVal2===posVal3){
                console.log("winner", posVal1);  // winning condition
            showWinner( posVal1);
            
            }
        }


    }
};



newGameBtn.addEventListener("click", resetGame);

resetBtn.addEventListener("click", resetGame);
