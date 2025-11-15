let userScore =0;
let computerScore =0;


const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");


const uscore = document.querySelector("#user-score");
const cscore = document.querySelector("#computer-score");


 const genComputerChoice =()=>{
    //rock, paper, scissor
    const options = ["rock", "paper", "scissors"];
    //we will generate random home number 
    const randIdx = Math.floor(Math.random() * 3);
    return options[randIdx];

 }
 

 const drawGame= () => {
    console.log( "Game was Draw");
    msg.innerText = "Game was Draw Play Again!";
    msg.style.backgroundColor = 'goldenrod'
 }


 const showWinner = (userWin ,userChoice , compChoice)=> {
    if( userWin){
        userScore++;
        uscore.innerText= userScore;
        console.log("you win!");
        msg.innerText = `You Win ! ${userChoice} beats ${compChoice}`;
        msg.style.backgroundColor = 'green'
    }
    else{
        computerScore++;
        cscore.innerText= computerScore;
        console.log("you loose!");
        msg.innerText =  `You loose  ! ${compChoice} beats your ${userChoice}`;
        msg.style.backgroundColor = 'red'
    }
 }


//for the computer to generate the random choice
const playGame=(userChoice)=> {
    // this is the user choice 
   console.log("user choice =", userChoice);

   // this is computer Choice
   const compChoice = genComputerChoice();
   console.log("comp choice", compChoice);


   if( userChoice === compChoice){
    drawGame();
   }else{
    let userWin = true;
    if(userChoice === "rock"){
        userWin= compChoice==="paper" ? false: true;
    }
    else if ( userChoice==="paper"){
        userWin= compChoice=== "scissors" ? false : true;
    }
    else{
        // rock, paper
        userWin= compChoice==="rock"? false: true;

    }
    showWinner(userWin, userChoice, compChoice);
   }

};


choices.forEach((choice) => {
    console.log(choice);
    choice.addEventListener("click", () => {
        // const choiceId = choice.getAttribute("id");
        //   console.log("choice was clicked" , userChoice);
        const userChoice = choice.getAttribute("id");  
        playGame(userChoice);
    });
});