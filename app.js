
const productos = [
    // BATIDOS
    { nombre: "Fresa", categoria: "Batidos", precio: null },
    { nombre: "Mora", categoria: "Batidos", precio: null },
    { nombre: "Durazno", categoria: "Batidos", precio: null },
    { nombre: "Aguacate", categoria: "Batidos", precio: null },
    { nombre: "Melón", categoria: "Batidos", precio: null },
    { nombre: "Piña", categoria: "Batidos", precio: null },
    { nombre: "Banano", categoria: "Batidos", precio: null },
    { nombre: "Tomate de árbol", categoria: "Batidos", precio: null },

    // JUGOS
    { nombre: "Naranja", categoria: "Jugos", precio: null },
    { nombre: "Fresa", categoria: "Jugos", precio: null },
    { nombre: "Mora", categoria: "Jugos", precio: null },
    { nombre: "Melón", categoria: "Jugos", precio: null },
    { nombre: "Piña", categoria: "Jugos", precio: null },
    { nombre: "Tomate de árbol", categoria: "Jugos", precio: null },

    // TOSTADAS
    { nombre: "Normal", categoria: "Tostadas", precio: null },
    { nombre: "Mixta", categoria: "Tostadas", precio: null },

    // HAMBURGUESAS
    { nombre: "Sencilla", categoria: "Hamburguesas", precio: null },
    { nombre: "Completa", categoria: "Hamburguesas", precio: null },
    { nombre: "Doble carne", categoria: "Hamburguesas", precio: null },

    // BEBIDAS CALIENTES
    { nombre: "Café", categoria: "Bebidas calientes", precio: null },
    { nombre: "Aguas aromáticas", categoria: "Bebidas calientes", precio: null },

    // SALCHIPAPAS
    { nombre: "Salchipapa", categoria: "Salchipapas", precio: 1.00 },
    { nombre: "Salchipapa", categoria: "Salchipapas", precio: 1.50 },

    // PAPIPOLLO
    { nombre: "Papipollo", categoria: "Papipollo", precio: 1.00 },
    { nombre: "Papipollo", categoria: "Papipollo", precio: 1.50 },
    { nombre: "Papipollo", categoria: "Papipollo", precio: 2.00 },
    { nombre: "Papipollo", categoria: "Papipollo", precio: 2.50 },

    // FRITADA
    { nombre: "Fritada con papa y chifle", categoria: "Fritada", precio: 2.00 },
    { nombre: "Fritada con papa y chifle", categoria: "Fritada", precio: 2.50 },

    // CHUZOS
    { nombre: "Chuzo cuencano", categoria: "Chuzos", precio: 1.25 },

    // GASEOSAS
    { nombre: "Coca-Cola personal", categoria: "Gaseosas", precio: 0.50 },
    { nombre: "Coca-Cola botella de vidrio (1 litro)", categoria: "Gaseosas", precio: 1.00 }
];

const contenedorProductos = document.getElementById("products-container");
const contenedorFiltros = document.getElementById("category-filters");

// Generar las tarjetas de productos
function mostrarProductos(categoria = "Todos") {

    contenedorProductos.innerHTML = "";

    const productosFiltrados = categoria === "Todos"
        ? productos
        : productos.filter(producto => producto.categoria === categoria);

    productosFiltrados.forEach(producto => {

        const tarjeta = document.createElement("article");
        tarjeta.classList.add("product-card");

        const precio = producto.precio === null
            ? "Consultar precio"
            : `$${producto.precio.toFixed(2)}`;

        tarjeta.innerHTML = `
            <div class="product-image">
                <span>GlaMar's</span>
            </div>

            <div class="product-info">
                <h3>${producto.nombre}</h3>
                <p class="product-category">${producto.categoria}</p>
                <p class="product-price">${precio}</p>
            </div>
        `;

        contenedorProductos.appendChild(tarjeta);
    });
}

// Generar los botones de categorías
function mostrarCategorias() {

    const categorias = [
        "Todos",
        ...new Set(productos.map(producto => producto.categoria))
    ];

    categorias.forEach(categoria => {

        const boton = document.createElement("button");

        boton.textContent = categoria;
        boton.classList.add("filter-button");

        if (categoria === "Todos") {
            boton.classList.add("active");
        }

        boton.addEventListener("click", () => {

            document.querySelectorAll(".filter-button")
                .forEach(b => b.classList.remove("active"));

            boton.classList.add("active");

            mostrarProductos(categoria);
        });

        contenedorFiltros.appendChild(boton);
    });
}

// Inicializar catálogo
mostrarCategorias();
mostrarProductos();
