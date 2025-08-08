const btnMostrarCarrito = document.getElementById('mostrar-carrito');
const btnClose = document.getElementById('btn-close');
const divCarritoCompras = document.getElementById('carrito-compras');
const btnsAgregar = document.querySelectorAll('.agregar');

btnMostrarCarrito.addEventListener('click', () => {
    divCarritoCompras.classList.toggle('d-none');
})

btnClose.addEventListener('click', () => {
    divCarritoCompras.classList.toggle('d-none');
})

let productos = [
    {
        id: 1,
        nombre: "Proteína vegetal",
        precio: 100000,
        imagen: "../img/productos/1.webp",
        'cantidad-disponible': 0
    },
    {
        id: 2,
        nombre: "Pre-workout",
        precio: 72000,
        imagen: "../img/productos/2.webp",
        'cantidad-disponible': 15
    },
    {
        id: 3,
        nombre: "BCAA",
        precio: 94000,
        imagen: "../img/productos/3.webp",
        'cantidad-disponible': 12
    },
    {
        id: 4,
        nombre: "Whey protein",
        precio: 130000,
        imagen: "../img/productos/4.webp",
        'cantidad-disponible': 40
    },
    {
        id: 5,
        nombre: "Creatinina",
        precio: 82000,
        imagen: "../img/productos/5.webp",
        'cantidad-disponible': 20
    },
    {
        id: 6,
        nombre: "Fat burner",
        precio: 73400,
        imagen: "../img/productos/6.webp",
        'cantidad-disponible': 7
    },
    {
        id: 7,
        nombre: "Amino",
        precio: 68000,
        imagen: "../img/productos/7.webp",
        'cantidad-disponible': 10
    },
    {
        id: 8,
        nombre: "Mass gainer",
        precio: 89000,
        imagen: "../img/productos/8.webp",
        'cantidad-disponible': 11
    },
    {
        id: 9,
        nombre: "Eflostefone",
        precio: 143000,
        imagen: "../img/productos/9.webp",
        'cantidad-disponible': 8
    },
    {
        id: 10,
        nombre: "Creatinina monohidrato",
        precio: 76700,
        imagen: "../img/productos/10.webp",
        'cantidad-disponible': 3
    },
];


let productos_carrito = JSON.parse(localStorage.getItem('productos')) || [];

btnsAgregar.forEach(btn => {
    btn.addEventListener('click', () => {
        const idProducto = parseInt(btn.getAttribute('product-id'));

        // Buscar el producto en el array de productos
        const productoSeleccionado = productos.find(p => p.id === idProducto);
        if (!productoSeleccionado) return;

        // Verificar si ya está en el carrito
        const indexProductoEnCarrito = productos_carrito.findIndex(p => p.id === idProducto);

        if (productos[idProducto - 1]['cantidad-disponible'] > 0) {
            if (indexProductoEnCarrito !== -1) {
                // Ya existe en el carrito, aumentar cantidad
                productos_carrito[indexProductoEnCarrito].cantidad += 1;
                productos[idProducto - 1]['cantidad-disponible'] -= 1;
                //Alerta producto agregado
                Swal.fire({
                    text: "Producto agregado al carrito",
                    icon: "success",
                    showConfirmButton: false,
                    timer: 2000,
                    allowEscapeKey: false,
                    allowOutsideClick: false,
                });
            } else {
                // No está en el carrito, agregarlo

                productos_carrito.push({
                    id: productoSeleccionado.id,
                    nombre: productoSeleccionado.nombre,
                    precio: productoSeleccionado.precio,
                    cantidad: 1
                });
                productos[idProducto - 1]['cantidad-disponible'] -= 1;
                //Alerta producto agregado
                Swal.fire({
                    text: "Producto agregado al carrito",
                    icon: "success",
                    showConfirmButton: false,
                    timer: 2000,
                    allowEscapeKey: false,
                    allowOutsideClick: false,
                });
            }
        }
        else {
            //Stock no disponible
            Swal.fire({
                text: "No hay unidades disponibles",
                icon: "error",
                showConfirmButton: false,
                timer: 2000,
                allowEscapeKey: false,
                allowOutsideClick: false,
            });
            return;
        }

        // Guardar en localStorage y mostrar carrito
        localStorage.setItem('productos', JSON.stringify(productos_carrito));
        productosEnCarrito();
    });
});


function productosEnCarrito() {
    const contenedor = document.getElementById('productos-carrito');
    contenedor.innerHTML = '';
    const textoCarroVacio = document.getElementById('text-carrito-vacio');
    textoCarroVacio.classList.add('d-none')

    let totalCarrito = 0;

    if (productos_carrito.length > 0) {
        productos_carrito.forEach(p => {
            const fila = document.createElement('tr');

            const totalProducto = p.precio * p.cantidad;
            totalCarrito += totalProducto;

            fila.innerHTML = `
                <td>${p.nombre}</td>
                <td>$${p.precio}</td>
                <td>
                    <button type="button" class="mas-producto" onclick="btnsSumar(${p.id})">
                        <i class="bi bi-plus"></i>
                    </button>
                    <span class="mx-1">${p.cantidad}</span>
                    <button type="button" class="menos-producto" onclick="btnsRestar(${p.id})">
                        <i class="bi bi-dash menos-producto"></i>
                    </button>
                </td>
                <td>$${totalProducto.toFixed(2)}</td>
                <td>
                    <button type="button" class="quitar-producto btn btn-danger p-1" onclick="btnsQuitar(${p.id})">
                        <i class="bi bi-trash3-fill quitar-producto"></i>
                    </button>
                </td>
            `;
            contenedor.appendChild(fila);
        });

        // Fila de total a pagar
        const filaTotal = document.createElement('tr');
        filaTotal.innerHTML = `
            <td colspan="3" class="text-end fw-bold">Total a pagar:</td>
            <td  class="text-center fw-bold">$${totalCarrito.toFixed(2)}</td>
        `;
        contenedor.appendChild(filaTotal);

    } else {
        textoCarroVacio.classList.remove('d-none')
    }
}


function btnsSumar(id) {
    const index = productos_carrito.findIndex(p => p.id === id);

    if (productos[id - 1]['cantidad-disponible'] > 0) {
        productos[id - 1]['cantidad-disponible'] -= 1;
        if (index !== -1) {
            productos_carrito[index].cantidad += 1;
            localStorage.setItem('productos', JSON.stringify(productos_carrito));
            productosEnCarrito();
        }
    }
    else {
        //Stock no disponible
        Swal.fire({
            text: "No hay unidades disponibles",
            icon: "error",
            showConfirmButton: false,
            timer: 2000,
            allowEscapeKey: false,
            allowOutsideClick: false,
        });
        return;
    }
}

function btnsRestar(id) {
    const index = productos_carrito.findIndex(p => p.id === id);
    if (index !== -1) {
        if (productos_carrito[index].cantidad > 1) {
            productos_carrito[index].cantidad -= 1;
            productos[id - 1]['cantidad-disponible'] += 1;
        } else {
            productos_carrito.splice(index, 1);
            productos[id - 1]['cantidad-disponible'] += 1;
        }
        localStorage.setItem('productos', JSON.stringify(productos_carrito));
        productosEnCarrito();
    }
}

function btnsQuitar(id) {
    const index = productos_carrito.findIndex(p => p.id === id);
    productos[id - 1]['cantidad-disponible'] += productos_carrito[index].cantidad;
    productos_carrito = productos_carrito.filter(p => p.id !== id);
    localStorage.setItem('productos', JSON.stringify(productos_carrito));
    productosEnCarrito();
}

document.addEventListener('DOMContentLoaded', function () {
    productosEnCarrito();
});

const formContacto = document.getElementById('form-contacto');
formContacto.addEventListener('submit', function (event) {
    event.preventDefault(); // Prevent default submission
    const name = nameInput.value;
    Swal.fire({
        text: `Gracias ${name.toUpperCase()}. Te contactaremos a la brevedad.`,
        icon: "success",
        showConfirmButton: false,
        timer: 2000,
        allowEscapeKey: false,
        allowOutsideClick: false,
    });
});
