const doc = document.querySelector(".container");

for (let i = 1; i < 256; i++) {
    const newDiv = document.createElement("div");
    newDiv.classList.add("square");
    doc.appendChild(newDiv);
}

const squares = document.querySelectorAll(".square");

squares.forEach(square => {
    square.addEventListener('mouseenter', () => {
        square.style.backgroundColor = 'blue';
    });

    square.addEventListener('mouseleave', () => {
        square.style.backgroundColor = 'initial';
    });
});