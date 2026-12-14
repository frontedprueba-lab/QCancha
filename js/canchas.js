const filtro = document.getElementById('deporte');
const canchas = document.querySelectorAll('.cancha');
const cantidad = document.getElementById('cantidad');

function filtrarCanchas() {
  let visibles = 0;

  for (const cancha of canchas) {
    cancha.hidden = filtro.value !== '' && cancha.dataset.deporte !== filtro.value;
    if (!cancha.hidden) {
      visibles++;
    }
  }

  cantidad.textContent = visibles + ' canchas';
}

filtro.addEventListener('change', filtrarCanchas);
