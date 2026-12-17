
const productos = [
    // BATIDOS
    { nombre: "Fresa", categoria: "Batidos", descripcion: "Batido preparado con fresas.", precio: 1.25, disponible: true, imagen: "assets/images/batido_fresa.jpg" },
    { nombre: "Mora", categoria: "Batidos", descripcion: "Batido preparado con mora.", precio: 1.25, disponible: true, imagen: "assets/images/batido_mora.jpg" },
    { nombre: "Durazno", categoria: "Batidos", descripcion: "Batido preparado con duraznos.", precio: 1.25, disponible: true, imagen: "assets/images/batido_durazno.jpg" },
    { nombre: "Aguacate", categoria: "Batidos", descripcion: "Batido preparado con aguacate.", precio: 1.25, disponible: true, imagen: "assets/images/batido_aguacate.jpg" },
    { nombre: "Melón", categoria: "Batidos", descripcion: "Batido preparado con melón.", precio: 1.25, disponible: true, imagen: "assets/images/batido_melon.jpg" },
    { nombre: "Piña", categoria: "Batidos", descripcion: "Batido preparado con piña.", precio: 1.25, disponible: true, imagen: "assets/images/batido_pina.jpg" },
    { nombre: "Banano", categoria: "Batidos", descripcion: "Batido preparado con banano.", precio: 1.25, disponible: true, imagen: "assets/images/batido_banana.jpg" },
    { nombre: "Tomate de árbol", categoria: "Batidos", descripcion: "Batido preparado con tomate de árbol.", precio: 1.25, disponible: true, imagen: "assets/images/batido_tomate.jpg" },
    { nombre: "Manzana", categoria: "Batidos", descripcion: "Batido preparado con manzana.", precio: 1.25, disponible: false, imagen: "assets/images/batido_manzana.jpg" },
    { nombre: "Mango", categoria: "Batidos", descripcion: "Batido preparado con mango.", precio: 1.25, disponible: false, imagen: "assets/images/batido_mango.jpg" },    

    // JUGOS
    { nombre: "Naranja", categoria: "Jugos", descripcion: "Jugo preparado con naranja.", precio: 1.25, disponible: true, imagen: "assets/images/jugo_naranja.jpg" },
    { nombre: "Fresa", categoria: "Jugos", descripcion: "Jugo preparado con fresa.", precio: 1.25, disponible: true, imagen: "assets/images/jugo_fresa.jpg" },
    { nombre: "Mora", categoria: "Jugos", descripcion: "Jugo preparado con mora.", precio: 1.25, disponible: true, imagen: "assets/images/jugo_mora.jpg" },
    { nombre: "Melón", categoria: "Jugos", descripcion: "Jugo preparado con melón.", precio: 1.25, disponible: true, imagen: "assets/images/jugo_melon.jpg" },
    { nombre: "Piña", categoria: "Jugos", descripcion: "Jugo preparado con piña.", precio: 1.25, disponible: true, imagen: "assets/images/jugo_pina.jpg" },
    { nombre: "Tomate de árbol", categoria: "Jugos", descripcion: "Jugo preparado con tomate de árbol.", precio: 1.25, disponible: true, imagen: "assets/images/jugo_tomate.jpg" },
    { nombre: "Maracuyá", categoria: "Jugos", descripcion: "Jugo preparado con maracuyá.", precio: 1.25, disponible: true, imagen: "assets/images/jugo_maracuya.jpg" },
 
    // TOSTADAS
    { nombre: "Normal", categoria: "Tostadas", descripcion: "Tostada normal. Mantequilla - Queso", precio: 0.50, disponible: true, imagen: "assets/images/tostada_normal.jpg" },
    { nombre: "Mixta", categoria: "Tostadas", descripcion: "Tostada mixta. Mantequilla - Queso - Jamón", precio: 0.75, disponible: true, imagen: "assets/images/tostada_mixta.jpg" },

    // HAMBURGUESAS
    { nombre: "Sencilla", categoria: "Hamburguesas", descripcion: "Sencilla. Carne - Huevo - Pan- Lechuga - salsas.", precio: 1.50, disponible: true, imagen: "assets/images/hamburguesa_sencilla.jpg" },
    { nombre: "Completa", categoria: "Hamburguesas", descripcion: "Completa. Carne - Huevo - Queso - Jamón - Pan - Lechuga - salsas.", precio: 2.00, disponible: true, imagen: "assets/images/hamburguesa_completa.jpg" },
    { nombre: "Doble carne", categoria: "Hamburguesas", descripcion: "Doble carne. Carne x2 - Huevo - Queso - Jamón - Pan - Lechuga -salsas.", precio: 2.25, disponible: true, imagen: "assets/images/hamburguesa_doble_carne.jpg" },

    // BEBIDAS CALIENTES
    { nombre: "Café", categoria: "Bebidas calientes", descripcion: "Café negro.", precio: 0.50, disponible: true, imagen: "assets/images/cafe.jpg" },
    { nombre: "Aguas aromáticas", categoria: "Bebidas calientes", descripcion: "Aguas aromáticas. Hierba luisa - Manzanilla - Canela -Anís", precio: 0.50, disponible: true, imagen: "assets/images/aguas_aromaticas.jpg" },

    // SALCHIPAPAS
    { nombre: "Salchipapa", categoria: "Salchipapas", descripcion: "Papas fritas - salchicha", precio: 1.00, disponible: true, imagen: "assets/images/salchipapa15.jpg" },
    { nombre: "Salchipapa", categoria: "Salchipapas", descripcion: "Papas fritas - salchicha", precio: 1.50, disponible: true, imagen: "assets/images/salchipapa1.jpg" },

    // PAPIPOLLO
    { nombre: "Papipollo", categoria: "Papipollo", descripcion: "Papas fritas - pollo", precio: 1.00, disponible: true, imagen: "assets/images/papipollo1.jpg" },
    { nombre: "Papipollo", categoria: "Papipollo", descripcion: "Papas fritas - pollo", precio: 1.50, disponible: true, imagen: "assets/images/papipollo15.jpg" },
    { nombre: "Papipollo", categoria: "Papipollo", descripcion: "Papas fritas - pollo", precio: 2.00, disponible: true, imagen: "assets/images/papipollo2.jpg" },
    { nombre: "Papipollo", categoria: "Papipollo", descripcion: "Papas fritas - pollo", precio: 2.50, disponible: true, imagen: "assets/images/papipollo25.jpg" },

    // FRITADA
    { nombre: "Fritada con papa y chifle", categoria: "Fritada", descripcion: "Chancho + papa + chifle.", precio: 2.00, disponible: true, imagen: "assets/images/fritada.jpg" },
    { nombre: "Fritada con papa y chifle", categoria: "Fritada", descripcion: "Chancho + papa + chifle.", precio: 2.50, disponible: true, imagen: "assets/images/fritada2.jpg" },
    // CHUZOS
    { nombre: "Chuzo cuencano", categoria: "Chuzos", descripcion: "Delicioso chuzo cuencano.", precio: 1.25, disponible: true, imagen: "assets/images/chuzo.jpg" },

    // GASEOSAS
    { nombre: "Colas personales", categoria: "Gaseosas", descripcion: "Coca Cola, Fanta, Fioravanti", precio: 0.50, disponible: true, imagen: "assets/images/personales_colas.jpg" },
    { nombre: "Colas de litro (Vidrio)", categoria: "Gaseosas", descripcion: "Coca-Cola, Fioravanti", precio: 1.00, disponible: true, imagen: "assets/images/litro_colas.jpg" }
];

const contenedorProductos = document.getElementById("products-container");
const contenedorFiltros = document.getElementById("category-filters");

// Generar las tarjetas de productos
function mostrarProductos(categoria = "Todos") {

    contenedorProductos.innerHTML = ""; // Borra todo lo que había antes en el contenedor para evitar que los productos nuevos se sumen a los anteriores cada vez que filtras.

    const productosFiltrados = categoria === "Todos"
        ? productos
        : productos.filter(producto => producto.categoria === categoria);

    productosFiltrados.forEach(producto => {

        const tarjeta = document.createElement("article");
        tarjeta.classList.add("product-card");

        const precio = producto.precio === null
            ? "Consultar precio"
            : `$${producto.precio.toFixed(2)}`;

        const disponibilidad = producto.disponible
            ? "Disponible"
            : "Agotado";

        const claseDisponibilidad = producto.disponible
            ? "available"
            : "unavailable";

        tarjeta.innerHTML = `
            <div class="christmas-lights-wrapper">
                <div class="light-wire"></div>
                <div class="lights-row">
                    <span class="bulb red"></span>
                    <span class="bulb green"></span>
                    <span class="bulb yellow"></span>
                    <span class="bulb blue"></span>
                    <span class="bulb red"></span>
                    <span class="bulb green"></span>
                    <span class="bulb yellow"></span>
                    <span class="bulb blue"></span>
                    <span class="bulb red"></span>
                    <span class="bulb green"></span>
                </div>
                <img src="assets/images/gorroNavidad.webp" class="santa-hat-img" alt="Gorro de Santa">
            </div>
            <div class="product-image">
                <img
                    src="${producto.imagen}"
                    alt="${producto.nombre}"
                    loading="lazy"
                >
            </div>

            <div class="product-info">

                <div class="product-heading">
                    <h3>${producto.nombre}</h3>

                    <span class="availability ${claseDisponibilidad}">
                        ${disponibilidad}
                    </span>
                </div>

                <p class="product-category">
                    ${producto.categoria}
                </p>

                <p class="product-description">
                    ${producto.descripcion}
                </p>

                <p class="product-price">
                    ${precio}
                </p>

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
