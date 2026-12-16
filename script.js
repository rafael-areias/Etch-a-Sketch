const mainContainer = document.querySelector('#main-container');
const gridSize = document.createElement('input');
mainContainer.appendChild(gridSize);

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

gridBuilder(sketchGrid,16);
console.log(sketchGrid.children.length);
