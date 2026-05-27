let boxes = document.querySelectorAll(".box");
let reset = document.querySelector("#reset");
let newGameBtn = document.querySelector("#new-btn");
let msgContainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");
let count = 0;

let turnO = true;
const winPattern = [
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8],
];

const resetGame = () => {
     turnO = true;
     count = 0;
     enableBoxes();
     msgContainer.classList.add("hide");
}

boxes.forEach((box) => {
    box.addEventListener("click", () => {
        if(box.innerText !== ""){
            return;
        }
        count++;
        if(turnO){
             box.innerText = "O";
             box.style.color = "rgb(103, 0, 206)"
             turnO = false;
            
        } else{
            box.innerText = "X";
            box.style.color = "rgb(104, 0, 106)";
            turnO = true;
        }
       checkWinner();
    });
});

const disableBoxes = () => {
    for(let box of boxes){
        box.disabled = true;
    }
};

const enableBoxes = () => {
    for(let box of boxes){
        box.disabled = false;
        box.innerText = "";
    }
};


const showWinner = (winner) => {
    msg.innerText = `Congratulations 🎉, Winner is ${winner} `;
    msgContainer.classList.remove("hide");
    disableBoxes();
};

const checkWinner = () => {
    let winnerFound = false;
        for(pattern of  winPattern){
            let pos1Val = boxes[pattern[0]].innerText;
            let pos2Val = boxes[pattern[1]].innerText;
            let pos3Val = boxes[pattern[2]].innerText;

            if(pos1Val != "" && pos2Val != "" && pos3Val != ""){
                if(pos1Val === pos2Val && pos2Val === pos3Val){
                    winnerFound = true;
                showWinner(pos1Val);
            }
            }
            
        }
        if(count === 9 && !winnerFound){
    msg.innerText = "Game Draw 🤝";
    msgContainer.classList.remove("hide");

}
};

newGameBtn.addEventListener("click", resetGame);
reset.addEventListener("click", resetGame);

