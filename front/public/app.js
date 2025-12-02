console.log("java script corriendo");

const API_URL = "http://localhost:3000/api/productos";


function obtenerProductos() {
    fetch(API_URL)
        .then(response => {
            console.log("response", response);
            return response.json();
        })
        .then(productos => {
            console.log("productos", productos);
            mostrarProductos(productos);
        })
        .catch(error => {
            console.log("error", error);
        })
}

function mostrarProductos(productos) {
    const container = document.getElementById("productos-container");
    container.innerHTML = "";
    productos.forEach(producto => {
        const productoDiv = document.createElement("div");
        productoDiv.className = "producto-card";

        productoDiv.innerHTML = `
            <img src="${producto.image}" alt="${producto.title}">
            <h3>${producto.title}</h3>
            <p class="precio">$${producto.price}</p>
            <p class="descripcion">${producto.description}</p>
            <button onclick="seleccionarProducto(${producto.id}, '${producto.title}', ${producto.price})">
                COMPRAR
            </button>
        `;

        container.appendChild(productoDiv);
    });
}

async function seleccionarProducto(id, title, price) {
    console.log('Producto seleccionado:', { id, title, price });

    try {
        // Llamar al backend para crear sesión de Stripe
        const response = await fetch('http://localhost:3000/api/create-checkout-session', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                productId: id,
                productName: title,
                productPrice: price
            })
        });

        const data = await response.json();

        console.log('Respuesta de Stripe:', data);

        // Redirigir a la página de pago de Stripe
        if (data.url) {
            window.location.href = data.url;
        }

    } catch (error) {
        console.error('Error al procesar pago:', error);
        alert('Error al procesar el pago');
    }
}


obtenerProductos();