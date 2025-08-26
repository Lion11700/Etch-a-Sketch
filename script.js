const container = document.getElementById('sketch-container');
 const totalSize = 960;

document.body.addEventListener("mousedown", () => {
  mousePresionado = true;
});

document.body.addEventListener("mouseup", () => {
  mousePresionado = false;
});

function crearGrid(size) {

  container.innerHTML = "";

  const cellSize = totalSize / size;

  for (let i = 0; i < size * size; i++) {
    const celda = document.createElement("div");
    celda.classList.add("celda");
    celda.style.width = `${cellSize}px`;
    celda.style.height = `${cellSize}px`;

    celda.addEventListener("mouseover", () => {
      if (mousePresionado) {
        celda.style.backgroundColor = "black";
      }
    });

    container.appendChild(celda);
  }
}

 function crearNuevaGrid() {
    let input = prompt("Ingrese el número de cuadrados por lado (máx 100):");
    let size = parseInt(input);

    if (isNaN(size) || size <= 0 || size > 100) {
      alert("Por favor, ingrese un número válido (1-100).");
      return;
    }

    crearGrid(size);
  }
crearNuevaGrid();

const botonGrid = document.getElementById("Boton-Grid");

botonGrid.addEventListener("click", () => {
  crearNuevaGrid();
});