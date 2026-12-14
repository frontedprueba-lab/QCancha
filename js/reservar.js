const cancha = document.getElementById('cancha');
const turno = document.getElementById('turno');
const precio = document.getElementById('precio');
const parametros = new URLSearchParams(window.location.search);
const canchaElegida = parametros.get('cancha');

if (canchaElegida && cancha.querySelector('option[value="' + CSS.escape(canchaElegida) + '"]')) {
  cancha.value = canchaElegida;
}

function mostrarPrecio() {
  if (cancha.value === '' || turno.value === '') {
    precio.textContent = 'Precio estimado: —';
    return;
  }

  let importe = Number(cancha.selectedOptions[0].dataset.precio);
  if (Number(turno.value) >= 19) {
    importe = Math.round(importe * 1.20);
  }

  precio.textContent = 'Precio estimado: $' + importe;
}

cancha.addEventListener('change', mostrarPrecio);
turno.addEventListener('change', mostrarPrecio);
mostrarPrecio();
