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
const formularioReserva = document.getElementById('form-reserva');
const diaReserva = document.getElementById('dia');

for (const campo of [cancha, diaReserva, turno]) {
  campo.required = true;
}

formularioReserva.addEventListener('submit', function (evento) {
  evento.preventDefault();

  if (!formularioReserva.reportValidity()) {
    return;
  }

  let total = Number(cancha.selectedOptions[0].dataset.precio);

  if (Number(turno.value) >= 19) {
    total = Math.round(total * 1.20);
  }

  const nuevaReserva = {
    id: String(Date.now()),
    cancha: cancha.selectedOptions[0].textContent.trim(),
    dia: diaReserva.value,
    turno: turno.selectedOptions[0].textContent.trim(),
    precio: total,
    estado: 'Confirmada'
  };

  try {
    const reservas = JSON.parse(
      localStorage.getItem('qcanchaReservas') || '[]'
    );

    if (!Array.isArray(reservas)) {
      throw new Error('Formato de reservas inválido');
    }

    reservas.push(nuevaReserva);
    localStorage.setItem('qcanchaReservas', JSON.stringify(reservas));
  } catch (error) {
    alert('No se pudo guardar la reserva en este navegador.');
    return;
  }

  window.location.href = 'mis-reservas.html';
});
