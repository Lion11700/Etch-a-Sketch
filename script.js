const container = document.getElementById('sketch-container');

for (let i = 0; i < 16; i++) {
  const celda = document.createElement('div');
  celda.classList.add('celda-grid');
  container.appendChild(celda);
}