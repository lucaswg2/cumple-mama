const fotos = [
  { src: 'mama/mama1.jpg', etiqueta: 'Foto 1' },
  { src: 'mama/mama2.jpg', etiqueta: 'Foto 2' },
  { src: 'mama/mama3.jpg', etiqueta: 'Foto 3' },
  { src: 'mama/mama4.jpg', etiqueta: 'Foto 4' },
  { src: 'mama/mama5.jpg', etiqueta: 'Foto 5' },
  { src: 'mama/mama6.jpg', etiqueta: 'Foto 6' },
  { src: 'mama/mama7.jpg', etiqueta: 'Foto 7' },
  { src: 'mama/mama8.jpg', etiqueta: 'Foto 8' },
  { src: 'mama/mama9.jpg', etiqueta: 'Foto 9' },
];

const bgs = ['bg1','bg2','bg3','bg4','bg5','bg6','bg7','bg8','bg9'];

function generarGrid() {
  const grid = document.getElementById('grid-fotos');
  fotos.forEach((foto, i) => {
    const tarjeta = document.createElement('div');
    tarjeta.className = 'tarjeta-foto';
    tarjeta.onclick = () => abrirModal(foto.src, foto.etiqueta);

    if (foto.src) {
      tarjeta.innerHTML = `
        <img src="${foto.src}" alt="${foto.etiqueta}" />
        <div class="overlay-foto"><span>${foto.etiqueta}</span></div>
      `;
    } else {
      tarjeta.innerHTML = `
        <div class="placeholder-foto ${bgs[i % bgs.length]}">
          <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="1.5">
            <rect x="3" y="3" width="18" height="18" rx="2"/>
            <circle cx="8.5" cy="8.5" r="1.5"/>
            <path d="M21 15l-5-5L5 21"/>
          </svg>
          <span>Tu foto aquí</span>
        </div>
        <div class="overlay-foto"><span>${foto.etiqueta}</span></div>
      `;
    }

    grid.appendChild(tarjeta);
  });
}

function iniciar(e) {
  const btn = document.getElementById('btn-iniciar');
  const circulo = document.getElementById('circulo-expansion');
  const rect = btn.getBoundingClientRect();
  const cx = rect.left + rect.width / 2;
  const cy = rect.top + rect.height / 2;
  const maxDim = Math.max(window.innerWidth, window.innerHeight) * 2.5;

  circulo.style.left = cx + 'px';
  circulo.style.top = cy + 'px';
  circulo.style.width = maxDim + 'px';
  circulo.style.height = maxDim + 'px';

  requestAnimationFrame(() => {
    circulo.classList.add('expandiendo');
  });

  setTimeout(() => {
    document.getElementById('pantalla-inicio').style.opacity = '0';
    document.getElementById('pantalla-inicio').style.pointerEvents = 'none';
  }, 300);

  setTimeout(() => {
    const galeria = document.getElementById('galeria');
    galeria.style.display = 'block';
    requestAnimationFrame(() => {
      galeria.classList.add('visible');
    });
  }, 650);
}

function volver() {
  const galeria = document.getElementById('galeria');
  galeria.classList.remove('visible');
  setTimeout(() => { galeria.style.display = 'none'; }, 500);

  const circulo = document.getElementById('circulo-expansion');
  circulo.classList.remove('expandiendo');

  const inicio = document.getElementById('pantalla-inicio');
  inicio.style.opacity = '1';
  inicio.style.pointerEvents = 'auto';
}

function abrirModal(src, etiqueta) {
  const modal = document.getElementById('modal');
  const img = document.getElementById('modal-img');
  if (src) {
    img.src = src;
    img.alt = etiqueta;
  } else {
    img.src = `https://placehold.co/800x600/c47a4a/fff?text=${encodeURIComponent(etiqueta)}`;
    img.alt = etiqueta;
  }
  modal.classList.add('abierto');
}

function cerrarModal() {
  document.getElementById('modal').classList.remove('abierto');
}

document.getElementById('modal').addEventListener('click', function(e) {
  if (e.target === this) cerrarModal();
});

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') cerrarModal();
});

generarGrid();
