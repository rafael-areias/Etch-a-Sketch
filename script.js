const mainContainer = document.querySelector('#main-container');
let size = 16;
const btnSize = document.createElement('button');
btnSize.classList.add("btn-size");
btnSize.textContent = "Grid Size";
const clearButton = document.createElement('button');
clearButton.classList.add("clear-button");
clearButton.textContent = "Clear Sketch";

const gridSizeText = document.createElement('h3');
gridSizeText.textContent = `Size ${size} x ${size}`; 


const greyMode = document.createElement('button');
greyMode.classList.add("grey-button");
greyMode.textContent = "Grey color";

const randomColorBtn = document.createElement('button');
randomColorBtn.classList.add("random-button");
randomColorBtn.textContent = "Random color";


mainContainer.appendChild(clearButton);
mainContainer.appendChild(btnSize);
mainContainer.appendChild(gridSizeText);
mainContainer.appendChild(greyMode);
mainContainer.appendChild(randomColorBtn);

const sketchArea = document.createElement('div');
sketchArea.classList.add('sketchArea');
const sketchTitle = document.createElement('div');
sketchTitle.classList.add('sketchTitle');
sketchTitle.textContent = "Etch-a-Sketch";
sketchArea.appendChild(sketchTitle);

const sketchGrid = document.createElement('div');
sketchGrid.classList.add('sketchGrid');
sketchArea.appendChild(sketchGrid);

mainContainer.appendChild(sketchArea);

function gridBuilder(container, size) {
    container.replaceChildren();
    for (let i = 0; i < size; i++){
        for (let j = 0; j < size; j++) {
            const cell = document.createElement('div');
            cell.classList.add('singleGrid');
            container.append(cell);
        }
    }
}

function getRandomColor() {
    const r = Math.floor(Math.random() * 255);
    const g = Math.floor(Math.random() * 255);
    const b = Math.floor(Math.random() * 255);

    return `rgb(${r},${g},${b})`;
}



sketchGrid.style.setProperty('--random-color', getRandomColor());

clearButton.addEventListener("click", () => {
    gridBuilder(sketchGrid, size);
})

btnSize.addEventListener("click", () =>{
    size = parseInt(prompt("What size do you want a Grid?"));
    sketchGrid.style.setProperty('--per-side', size);
    gridBuilder(sketchGrid, size);
    gridSizeText.textContent = `Size ${size} x ${size}`; 
})

sketchGrid.style.setProperty('--per-side', size);
gridBuilder(sketchGrid, size);
console.log(sketchGrid.children.length);

let rainbow = false;
let grey = true;
let randomColor = getRandomColor();

greyMode.addEventListener('click', () => {
    rainbow = false;
    grey = true;

    if (grey === true) {
    sketchGrid.addEventListener('mouseover', (event) => {
    if (event.target.classList.contains('singleGrid')) {
        {event.target.classList.add("hovered");}
    } 
    });
    }
    console.log(`rainbow: ${rainbow}`);
    console.log(`grey ${grey}`);
})

console.log(randomColor);
randomColorBtn.addEventListener('click', () => {
    rainbow = true;
    grey = false;
    if (rainbow === true) {
        sketchGrid.addEventListener('mouseover', (event) => {
            randomColor = getRandomColor();
            if (event.target.classList.contains('singleGrid')) {
                event.target.style.setProperty('--random-color', randomColor);
                {event.target.classList.add("random-button")}
            }
        });
    }
    
    console.log(`rainbow: ${rainbow}`);
    console.log(`grey ${grey}`);
})
