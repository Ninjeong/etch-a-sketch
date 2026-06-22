const doc = document.querySelector(".container");

function createGrid(squareCount) {    

    for (let i = 0; i < squareCount*squareCount; i++) {
        const newDiv = document.createElement("div");
        newDiv.style.width = 960 / squareCount + "px";
        newDiv.style.height = 960 / squareCount + "px";
        newDiv.classList.add("square");
        doc.appendChild(newDiv);
    }

    const squares = document.querySelectorAll(".square");

    squares.forEach(square => {
        square.addEventListener('mouseenter', () => {
            const hue = Math.floor(Math.random() * 360);
            square.style.backgroundColor = `hsl(${hue}, 100%, 70%)`;
            
        });
    });
}
createGrid(16);

const reqBtn = document.querySelector("#reqBtn");

reqBtn.addEventListener("click", () => {
    let userGrids = prompt("Enter grid size (Max of 100): ");
    if (userGrids > 100) {
        userGrids = prompt("Please enter a valid grid size (Max of 100): ");
    }

    const squares = document.querySelectorAll(".square");

    doc.innerHTML = "";

    createGrid(Number(userGrids));
});