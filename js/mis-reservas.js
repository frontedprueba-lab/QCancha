const listaReservas = document.getElementById('lista-reservas');

function mostrarMisReservas() {
  let reservas;

  try {
    reservas = JSON.parse(
      localStorage.getItem('qcanchaReservas') || '[]'
    );

    if (!Array.isArray(reservas)) {
      throw new Error('Formato de reservas inválido');
    }
  } catch (error) {
    listaReservas.textContent = 'No se pudieron leer las reservas.';
    return;
  }

  listaReservas.textContent = '';

  if (reservas.length === 0) {
    listaReservas.textContent = 'Todavía no tenés reservas.';
    return;
  }

  for (const reserva of reservas) {
    const bloque = document.createElement('section');
    const titulo = document.createElement('h2');
    const lista = document.createElement('ul');

    titulo.textContent = reserva.cancha;

    const detalles = [
      'Día: ' + reserva.dia,
      'Turno: ' + reserva.turno,
      'Precio: $' + reserva.precio,
      'Estado: ' + reserva.estado
    ];

    for (const texto of detalles) {
      const elemento = document.createElement('li');
      elemento.textContent = texto;
      lista.appendChild(elemento);
    }

    bloque.appendChild(titulo);
    bloque.appendChild(lista);
    listaReservas.appendChild(bloque);
  }
}

mostrarMisReservas();
