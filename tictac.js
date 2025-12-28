let currentPlayer = "X";
let column = document.querySelectorAll(".column");
let running = false; 
let array = ["","","","","","","","",""]; //or array(9).fill(null)

function checkWinner(){
    if(
        (array[0] !== "" && array[0] == array[1] && array[1] == array[2]) ||
        (array[3] !== "" && array[3] == array[4] && array[4] == array[5]) ||
        (array[6] !== "" && array[6] == array[7] && array[7] == array[8]) ||
        (array[0] !== "" && array[0] == array[3] && array[3] == array[6]) ||
        (array[1] !== "" && array[1] == array[4] && array[4] == array[7]) ||
        (array[2] !== "" && array[2] == array[5] && array[5] == array[8]) ||
        (array[0] !== "" && array[0] == array[4] && array[4] == array[8]) ||
        (array[2] !== "" && array[2] == array[4] && array[4] == array[6])
    ) {
        document.write("Winner is " + currentPlayer);
        running = false;
        return;
    }

    if(!array.some(el => el === "")){
        document.write("Draw");
        running = false;
        return;
    }
}

function handleClick(element){
    if(array[element.id] !== ""){
        return;
    }
    const id = Number(element.id);
    array[id] = currentPlayer;
    element.innerText = currentPlayer;
    checkWinner();
    currentPlayer = currentPlayer === "X" ? "O" : "X";
}

function clearBoard(){
    currentPlayer = "X";
    array = ["","","","","","","","",""];
    column.forEach(col => col.textContent = "");
    running = true;
}