const productos = [
    {id: 1, nombre: "Montain Raptor", precio: 450000, img:"/img/montain_raptor.jpg", desc:"Ideal para senderos rocosos."},
    {id: 2, nombre: "Road Master", precio: 890000, img:"/img/Road_Master.jpg", desc:"Velocidad pura en alfalto."},
    {id: 3, nombre: "City Glide", precio: 210000, img:"/img/City_Glide.jpg", desc:"Tu mejor compañera urbana."},
    {id: 4, nombre: "Trail Blazer", precio: 670000, img:"/img/Trail_Blazer.jpg", desc:"Equilibrio perfecto y durabilidad."}
]

let carrito = JSON.parse(localStorage.getItem('carrito')) || [];

function actualizarContador(){
    const badge = document.querySelector('.badge');
    if(badge){
        badge.innerText = carrito.length;
    }
}

function agregarAlCarrito(id){
    const producto = productos.find(p => p.id === id);
    carrito.push(producto);
    localStorage.setItem('carrito', JSON.stringify(carrito));
    actualizarContador();
    alert(`${producto.nombre} agregado al carrito`);
}

document.addEventListener('DOMContentLoaded', actualizarContador)

function cargarDetalle() {
    //Capturamos el ID de la URL (ej: detalle.html?id=1)
    const params = new URLSearchParams(window.location.search);
    const idCapturado = parseInt(params.get('id'));

    //Buscamos el producto en nuestro array
    const productoEncontrado = productos.find(p => p.id === idCapturado);

    //Si existe, inyectamos los datos en el HTML
    if (productoEncontrado) {
        const imagenElemento = document.getElementById('detalle-img');
        
        // cambiamos el src="" por la URL real
        imagenElemento.src = productoEncontrado.img;
        imagenElemento.alt = productoEncontrado.nombre; // Cambiamos el "Cargando..." por el nombre

        document.getElementById('detalle-nombre').innerText = productoEncontrado.nombre;
        document.getElementById('detalle-precio').innerText = `$${productoEncontrado.precio}`;
        document.getElementById('detalle-desc').innerText = productoEncontrado.desc;
    } else {
        // Si no encuentra el ID, podemos avisar al usuario
        document.querySelector('main').innerHTML = '<h2 class="text-center">Producto no encontrado 🚲</h2>';
    }
}

if(window.location.pathname.includes('detalle.html')){
    document.addEventListener('DOMContentLoaded', cargarDetalle);
}


function renderizarCarrito(){
    const lista = document.getElementById('lista-carrito');
    const totalElemento = document.getElementById('total-carrito');

    if(!lista) return;  // si no estamos en la pagina del carrito salimos

    let total = 0;

    lista.innerHTML = '';  //lista limpia

    if(carrito.length === 0){
        lista.innerHTML = '<li class="list-group-item text-center py-4 text-muted">Tu carrito está vacío</li>';
    } else {
        carrito.forEach((item, index) => {
            total += item.precio;
            lista.innerHTML += `
                <li class="list-group-item d-flex justify-content-between align-items-center py-3">
                    <div>
                        <h6 class="my-0">${item.nombre}</h6>
                        <small class="text-muted">Bicicleta / Accesorio</small>
                    </div>
                    <span class="text-muted fw-bold">$${item.precio}</span>
                </li>
            `;
        });
    }
    totalElemento.innerHTML = `Total : $${total}`;
}


function vaciarCarrito(){
    if(confirm("¿Estás seguro de que quieres vaciar el carrito?")){
        carrito = [];
        localStorage.removeItem('carrito');
        actualizarContador();
        renderizarCarrito();
    }
}

function finalizarCompra(){
    if(carrito.length === 0){
        alert("Agrega productos primero.");
    } else {
        alert("Gracias por tu compra.  Tu pedido esta en camino");
        carrito = [];
        localStorage.removeItem('carrito');
        window.location.href = 'index.html';
    }
}

document.addEventListener('DOMContentLoaded', () => {
    actualizarContador();
    renderizarCarrito();
});


function renderizarCatalogo() {
    const contenedor = document.getElementById('contenedor-productos');
    if (!contenedor) return; // Solo actúa si estamos en el index.html

    contenedor.innerHTML = ""; // Limpiamos por si acaso

    productos.forEach(bici => {
        contenedor.innerHTML += `
            <article class="col">
                <div class="card h-100 shadow-sm">
                    <img src="${bici.img}" class="card-img-top" alt="${bici.nombre}">
                    <div class="card-body">
                        <h5 class="card-title">${bici.nombre}</h5>
                        <p class="card-text text-success fw-bold">$${bici.precio}</p>
                        <a href="detalle.html?id=${bici.id}" class="btn btn-outline-dark btn-sm">Ver más</a>
                        <button onclick="agregarAlCarrito(${bici.id})" class="btn btn-primary btn-sm">Agregar</button>
                    </div>
                </div>
            </article>
        `;
    });
}

// Llama a esta función dentro del DOMContentLoaded
document.addEventListener('DOMContentLoaded', () => {
    renderizarCatalogo(); 
    actualizarContador();
});