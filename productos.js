/* filepath: c:\Users\alina\Nueva carpeta\tiendita\productos.js */
const productos = [
    { id: 1, nombre: 'Mini Crosaint', precio: 10, categoria: 'pan dulce' },
    { id: 2, nombre: 'Mini Gansito', precio: 10, categoria: 'pastelitos' },
    { id: 3, nombre: 'Mini Chocorrol', precio: 10, categoria: 'pastelitos' },
    { id: 4, nombre: 'Mini Pinguino', precio: 10, categoria: 'pastelitos' },
    { id: 5, nombre: 'Rebanadas', precio: 10, categoria: 'pan dulce' },
    { id: 6, nombre: 'Salma Galletas', precio: 25, categoria: 'galletas' },
    { id: 7, nombre: 'Salma Tostadas', precio: 35, categoria: 'tostadas' },
    { id: 8, nombre: 'Julitas', precio: 12, categoria: 'galletas' },
    { id: 9, nombre: 'Galletas Avena', precio: 12, categoria: 'galletas' },
    { id: 10, nombre: 'Mantecadas 2', precio: 12, categoria: 'pan dulce' },
    { id: 11, nombre: 'Mantecadas 4', precio: 24, categoria: 'pan dulce' },
    { id: 12, nombre: 'Mantecadas 6', precio: 36, categoria: 'pan dulce' },
    { id: 13, nombre: 'Pay de Nuez', precio: 24, categoria: 'pan dulce' },
    { id: 14, nombre: 'Pay de Nuez Mini', precio: 18, categoria: 'pan dulce' },
    { id: 15, nombre: 'Tartinas', precio: 18, categoria: 'galletas' },
    { id: 16, nombre: 'Bigotes', precio: 20, categoria: 'pan dulce' },
    { id: 17, nombre: 'Napolitano', precio: 22, categoria: 'pan dulce' },
    { id: 18, nombre: 'Magdalenas', precio: 20, categoria: 'pan dulce' },
    { id: 19, nombre: 'Barritas', precio: 15, categoria: 'galletas' },
    { id: 20, nombre: 'Suavicremas 100 gramos', precio: 18, categoria: 'galletas' },
    { id: 21, nombre: 'Deliciosas Chispas', precio: 22, categoria: 'galletas' },
    { id: 22, nombre: 'Grajeas', precio: 22, categoria: 'dulces' },
    { id: 23, nombre: 'Bimbuñuelos 4', precio: 20, categoria: 'pan dulce' },
    { id: 24, nombre: 'Bimbuñuelos 6', precio: 24, categoria: 'pan dulce' },
    { id: 25, nombre: 'Doraditas', precio: 16, categoria: 'galletas' },
    { id: 26, nombre: 'Doraditas Ch', precio: 12, categoria: 'galletas' },
    { id: 27, nombre: 'Donas Glaseadas 8', precio: 24, categoria: 'pan dulce' },
    { id: 28, nombre: 'Donas 4', precio: 20, categoria: 'pan dulce' },
    { id: 29, nombre: 'Donas 6', precio: 24, categoria: 'pan dulce' },
    { id: 30, nombre: 'Chocorrol Normal', precio: 25, categoria: 'pastelitos' },
    { id: 31, nombre: 'Rocko', precio: 10, categoria: 'dulces' },
    { id: 32, nombre: 'Little Bites 69 gr', precio: 12, categoria: 'pastelitos' },
    { id: 33, nombre: 'Little Bites 80 gr', precio: 15, categoria: 'pastelitos' },
    { id: 34, nombre: 'Sponch 3', precio: 10, categoria: 'dulces' },
    { id: 35, nombre: 'Cuernitos 2', precio: 20, categoria: 'pan dulce' },
    { id: 36, nombre: 'Mobi', precio: 8, categoria: 'dulces' },
    { id: 37, nombre: 'Plativolos 90 gr', precio: 22, categoria: 'papas fritas' },
    { id: 38, nombre: 'Pinguinos 2', precio: 0, categoria: 'pastelitos' },
    { id: 39, nombre: 'Roles 3 180 gr', precio: 25, categoria: 'pan dulce' },
    { id: 40, nombre: 'Roles 2', precio: 20, categoria: 'pan dulce' },
    { id: 41, nombre: 'Nitos', precio: 20, categoria: 'pastelitos' },
    { id: 42, nombre: 'Panquesitos de Chispas', precio: 24, categoria: 'pan dulce' },
    { id: 43, nombre: 'Polvorones', precio: 20, categoria: 'galletas' },
    { id: 44, nombre: 'Canelitas', precio: 20, categoria: 'galletas' },
    { id: 45, nombre: 'Triki Trakets', precio: 20, categoria: 'galletas' },
    { id: 46, nombre: 'Principe Avellana', precio: 20, categoria: 'galletas' },
    { id: 47, nombre: 'Principe Avellana Ch', precio: 10, categoria: 'galletas' },
    { id: 48, nombre: 'Besos de Nuez', precio: 13, categoria: 'galletas' },
    { id: 49, nombre: 'Gansito Normal', precio: 0, categoria: 'pastelitos' },
    { id: 50, nombre: 'Sumarinos 3', precio: 24, categoria: 'galletas' },
    { id: 51, nombre: 'Dalmata', precio: 15, categoria: 'galletas' },
    { id: 52, nombre: 'Conchas Grandes 120 gr', precio: 26, categoria: 'pan dulce' },
    { id: 53, nombre: 'Mantecadas Tía Rosa 3', precio: 26, categoria: 'pan dulce' },
    { id: 54, nombre: 'Barra Piña o Fresa', precio: 13, categoria: 'pan dulce' },
    { id: 55, nombre: 'Chicharrón Cerdo Barcel 70 gr', precio: 40, categoria: 'papas fritas' },
    { id: 56, nombre: 'Valentones Barcel 175 gr', precio: 40, categoria: 'papas fritas' },
    { id: 57, nombre: 'Chips 52 gr', precio: 20, categoria: 'papas fritas' }
];

let carrito = [];s
let categoriaActual = 'todos';

function renderFiltros() {
    const filtros = document.getElementById('filtros');
    const categorias = ['todos', ...new Set(productos.map(p => p.categoria))];

    filtros.innerHTML = categorias.map(categoria => {
        const texto = categoria === 'todos' ? 'Todos' : categoria;
        const active = categoriaActual === categoria ? 'active' : '';
        return `<button class="filtro-btn ${active}" data-categoria="${categoria}">${texto}</button>`;
    }).join('');
}

function renderProductos() {
    const contenedor = document.getElementById('productos');
    const filtrados = categoriaActual === 'todos'
        ? productos
        : productos.filter(p => p.categoria === categoriaActual);

    if (filtrados.length === 0) {
        contenedor.innerHTML = '<p>No hay productos en esta categoría.</p>';
        return;
    }

    contenedor.innerHTML = filtrados.map(producto => `
        <div class="card">
            <h4>${producto.nombre}</h4>
            <p>Categoría: ${producto.categoria}</p>
            <p>Precio: $${producto.precio}</p>
            <button onclick="agregarAlCarrito(${producto.id})">Agregar</button>
        </div>
    `).join('');
}

function agregarAlCarrito(id) {
    const producto = productos.find(p => p.id === id);
    if (!producto) return;

    const existente = carrito.find(item => item.id === id);
    if (existente) {
        existente.cantidad++;
    } else {
        carrito.push({ ...producto, cantidad: 1 });
    }

    renderCarrito();
}

function renderCarrito() {
    const lista = document.getElementById('carrito');
    const totalTexto = document.getElementById('total');

    if (carrito.length === 0) {
        lista.innerHTML = '<li>Carrito vacío</li>';
        totalTexto.textContent = 'Total: $0';
        return;
    }

    lista.innerHTML = carrito.map(item => `
        <li>${item.nombre} x${item.cantidad} - $${item.precio * item.cantidad}</li>
    `).join('');

    const total = carrito.reduce((sum, item) => sum + item.precio * item.cantidad, 0);
    totalTexto.textContent = `Total: $${total}`;
}

function cobrar() {
    const pago = Number(document.getElementById('pago').value);
    const resultado = document.getElementById('resultado');
    const total = carrito.reduce((sum, item) => sum + item.precio * item.cantidad, 0);

    if (carrito.length === 0) {
        resultado.textContent = 'El carrito está vacío';
        return;
    }

    if (pago < total) {
        resultado.textContent = 'Falta dinero para pagar';
        return;
    }

    resultado.textContent = `Compra exitosa. Cambio: $${pago - total}`;
    carrito = [];
    renderCarrito();
    document.getElementById('pago').value = '';
}

document.addEventListener('DOMContentLoaded', () => {
    renderFiltros();
    renderProductos();
    renderCarrito();

    document.getElementById('filtros').addEventListener('click', (e) => {
        const boton = e.target.closest('button');
        if (!boton) return;

        categoriaActual = boton.dataset.categoria;
        renderFiltros();
        renderProductos();
    });
});

window.agregarAlCarrito = agregarAlCarrito;
window.cobrar = cobrar;
