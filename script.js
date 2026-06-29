let box = document.querySelectorAll(".btn");
let reset = document.querySelector(".reset");

let turnX = true;

const winCombinations = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];

box.forEach((btn) => {
    btn.addEventListener("click", () => {

        if (turnX) {
            btn.textContent = "X";
            btn.style.backgroundColor = "#be3535";
            turnX = false;
        } else {
            btn.textContent = "O";
            btn.style.backgroundColor = "#15a7d8";
            turnX = true;
        }

        btn.disabled = true;

        setTimeout(() => {
            checkWin();
        }, 50);

    });
});

function checkWin() {

    for (let comb of winCombinations) {

        let [a, b, c] = comb;

        if (
            box[a].textContent !== "" &&
            box[a].textContent === box[b].textContent &&
            box[a].textContent === box[c].textContent
        ) {
            alert(`Player ${box[a].textContent} Wins!`);
            resetGame();
            return;
        }
    }
}

reset.addEventListener("click", resetGame);

function resetGame() {

    box.forEach((btn) => {
        btn.textContent = "";
        btn.disabled = false;
        btn.style.backgroundColor = "#d9ded8"; 
    });

    turnX = true;
}