
<script>
let carrito = [];

function agregar(nombre, precio) {
  let producto = carrito.find(p => p.nombre === nombre);

  if (producto) {
    producto.cantidad++;
  } else {
    carrito.push({
      nombre: nombre,
      precio: precio,
      cantidad: 1
    });
  }

  mostrarCarrito();
  abrirCarrito();
}

function mostrarCarrito() {
  const lista = document.getElementById("lista-carrito");
  lista.innerHTML = "";

  let total = 0;
  let cantidadTotal = 0;

  if (carrito.length === 0) {
    lista.innerHTML = `
      <p style="text-align:center; padding:25px; color:#777;">
        🛒 Tu carrito está vacío.<br>
        ¡Agrega tus productos favoritos!
      </p>
    `;
  }

  carrito.forEach((p, i) => {
    let subtotal = p.precio * p.cantidad;
    total += subtotal;
    cantidadTotal += p.cantidad;

    let item = document.createElement("div");
    item.className = "item-carrito";

    let detalle = document.createElement("div");
    detalle.className = "detalle";

    let nombre = document.createElement("strong");
    nombre.textContent = p.nombre;

    let precio = document.createElement("p");
    precio.textContent = p.precio + " Bs. cada uno";

    let subtotalTexto = document.createElement("p");
    subtotalTexto.textContent = "Subtotal: " + subtotal + " Bs.";

    detalle.append(nombre, precio, subtotalTexto);

    let controles = document.createElement("div");
    controles.className = "cantidad";

    let menos = document.createElement("button");
    menos.textContent = "−";
    menos.onclick = () => cambiarCantidad(i, -1);

    let numero = document.createElement("span");
    numero.textContent = p.cantidad;

    let mas = document.createElement("button");
    mas.textContent = "+";
    mas.onclick = () => cambiarCantidad(i, 1);

    let eliminar = document.createElement("button");
    eliminar.textContent = "🗑";
    eliminar.className = "eliminar";
    eliminar.onclick = () => quitar(i);

    controles.append(menos, numero, mas, eliminar);
    item.append(detalle, controles);
    lista.appendChild(item);
  });

  document.getElementById("total").textContent =
    "Total: " + total + " Bs.";

  document.getElementById("contador").textContent =
    cantidadTotal;
}

function cambiarCantidad(i, cambio) {
  if (!carrito[i]) return;

  carrito[i].cantidad += cambio;

  if (carrito[i].cantidad <= 0) {
    carrito.splice(i, 1);
  }

  mostrarCarrito();
}

function quitar(i) {
  carrito.splice(i, 1);
  mostrarCarrito();
}

function vaciarCarrito() {
  if (carrito.length === 0) {
    alert("El carrito ya está vacío.");
    return;
  }

  if (confirm("¿Estás segura de vaciar todo el carrito?")) {
    carrito = [];
    mostrarCarrito();
  }
}

function abrirCarrito() {
  document.getElementById("fondoCarrito")
    .classList.add("activo");
}

function cerrarCarrito() {
  document.getElementById("fondoCarrito")
    .classList.remove("activo");
}

function cerrarFondo(event) {
  if (event.target.id === "fondoCarrito") {
    cerrarCarrito();
  }
}

function comprar(event) {
  event.preventDefault();

  if (carrito.length === 0) {
    alert("Tu carrito está vacío. Agrega un producto primero.");
    return;
  }

  // REEMPLAZA LAS X POR TU NÚMERO DE WHATSAPP
  let telefono = "591XXXXXXXXX";

  let mensaje = "¡Hola! 💕 Quiero realizar este pedido:\n\n";
  let total = 0;

  carrito.forEach(p => {
    let subtotal = p.precio * p.cantidad;

    mensaje += "🎁 " + p.nombre + "\n";
    mensaje += "Cantidad: " + p.cantidad + "\n";
    mensaje += "Precio: " + subtotal + " Bs.\n\n";

    total += subtotal;
  });

  mensaje += "----------------------\n";
  mensaje += "💰 TOTAL: " + total + " Bs.\n";
  mensaje += "💕 Gracias por su atención.";

  let url = "https://wa.me/" + telefono +
    "?text=" + encodeURIComponent(mensaje);

  window.open(url, "_blank");
}

mostrarCarrito();
</script>
