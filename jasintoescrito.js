// 1. BASE DE DATOS DE PRODUCTOS (1 vinilo + 1 ropa + 1 accesorio por banda = 15 productos)
const productos = [
    // --- PANCHIKO ---
    {
        id: 1,
        nombre: "Vinilo D>E>A>T>H>M>E>T>A>L",
        artista: "Panchiko",
        categoria: "Vinilos",
        precio: 750,
        imagen: "https://imgs.search.brave.com/btDMfL08SPCoWZPeswA9DvKfAy9c-t4l4m2xn5SOvmg/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly93d3cu/cGljY2xpY2tpbWcu/Y29tL3BUVUFBZVN3/NjVWcHZ4bE0vUGFu/Y2hpa28tRGVhdGht/ZXRhbC1OZW9uLVBp/bmstVmlueWwtTFAt/THRkLTEwMDAud2Vi/cA"
    },
    {
        id: 2,
        nombre: "Playera Panchiko D>E>A>T>H>M>E>T>A>L",
        artista: "Panchiko",
        categoria: "Ropa",
        precio: 430,
        imagen: "https://imgs.search.brave.com/5nWVgYYVWyvz4HmnzMKrgmskbHr8zRG2E2NKZ3EzyUc/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9paDEu/cmVkYnViYmxlLm5l/dC9pbWFnZS41OTM0/OTYxODc5LjYwMDIv/c3NyY28sY2xhc3Np/Y190ZWUsd29tZW5z/XzAyLDEwMTAxMDow/MWM1Y2EyN2M2LGZy/b250LHByb2R1Y3Rf/c3F1YXJlLHg2MDAu/MS5qcGc"
    },
    {
        id: 3,
        nombre: "Pin Metálico Ferric Oxide",
        artista: "Panchiko",
        categoria: "Accesorios",
        precio: 150,
        imagen: "https://imgs.search.brave.com/e3OB-ixQb3NV_wTofdQO_lvlRBvzMfpOfh6NhOo45Ac/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pLnBp/bmltZy5jb20vb3Jp/Z2luYWxzLzE5LzQ1/LzNhLzE5NDUzYWMy/OWEwM2I5NmIwZGQ1/MmU0N2Q2Y2Q5NDZi/LmpwZw"
    },

    // --- DEFTONES ---
    {
        id: 4,
        nombre: "Vinilo Around the Fur",
        artista: "Deftones",
        categoria: "Vinilos",
        precio: 790,
        imagen: "https://imgs.search.brave.com/JGs083bIdVOlj3PLAVtNzjo1IOvTCBGwctphAWJshz0/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly92aW5p/bG9zYWx2YXJvLmNs/L3dwLWNvbnRlbnQv/dXBsb2Fkcy8yMDIx/LzAzL0RlZnRvbmVz/LSVFMiU4MCU5My1B/cm91bmQtVGhlLUZ1/ci0uanBn"
    },
    {
        id: 5,
        nombre: "Playera White Pony Vintage",
        artista: "Deftones",
        categoria: "Ropa",
        precio: 420,
        imagen: "https://imgs.search.brave.com/XNvypSUxW3pELirDOkCPpUZAKHG_06PGnWidE2ra9cM/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9ibGFj/a3Jvb20uYm91dGlx/dWUvd3AtY29udGVu/dC91cGxvYWRzLzIw/MjQvMTEvcGxheWVy/YS1kZWZ0b25lcy1h/cm91bmQtdGhlLWZ1/ci5qcGc"
    },
    {
        id: 6,
        nombre: "Llavero Pony Metálico",
        artista: "Deftones",
        categoria: "Accesorios",
        precio: 140,
        imagen: "https://imgs.search.brave.com/uY3eHaBK4eUoUqLOeIIK18YNU4eaMqN621Xe7E3XUdQ/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9mYmku/Y3VsdHMzZC5jb20v/dXBsb2FkZXJzLzI1/MTk0NTAyL2lsbHVz/dHJhdGlvbi1maWxl/L2QyMmIwNjM0LTU3/ZDMtNDZjMS1iZTdk/LTE1ZTZmYWFkZmM1/Yi9kZWZ0b25lc193/aGl0ZV9wb255X2tl/eWNoYWluLmpwZw"
    },

    // --- SYSTEM OF A DOWN ---
    {
        id: 7,
        nombre: "Vinilo Toxicity (Edición Negra)",
        artista: "System of a Down",
        categoria: "Vinilos",
        precio: 680,
        imagen: "https://imgs.search.brave.com/Yu8TWSR3zZUHFXBmp0k7MJ5Sl45YMNX8m75lvh2KaAY/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly92aW55/bC5jb20vY2RuL3No/b3AvZmlsZXMvODQ0/OTQ2OTUxNDAzM184/NXF1YWxpdHlfU3lz/dGVtX29mX2FfRG93/bl8tX1RveGljaXR5/LndlYnA_dj0xNzM0/MzI1NzYy"
    },
    {
        id: 8,
        nombre: "Sudadera System of a Down Mezmerize",
        artista: "System of a Down",
        categoria: "Ropa",
        precio: 660,
        imagen: "https://imgs.search.brave.com/dlsLxpGpohBa0wP7dLW99BsYDTmSz6utJQ4aqjWein4/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9tLm1l/ZGlhLWFtYXpvbi5j/b20vaW1hZ2VzL0kv/MzF2VUlraVQ3OEwu/anBn"
    },
    {
        id: 9,
        nombre: "Gorra Bordada Toxicity",
        artista: "System of a Down",
        categoria: "Accesorios",
        precio: 310,
        imagen: "https://imgs.search.brave.com/veMzlVJz8vESZcXAWP0YDQd5eYRfMtcIj7kyFNuJHbY/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9zdG9y/ZS5zeXN0ZW1vZmFk/b3duLmNvbS9jZG4v/c2hvcC9maWxlcy8y/NlNPQUQ0NDlfQS5w/bmc_dj0xNzg4Mzcx/NDgyJndpZHRoPTUz/Mw"
    },

    // --- VACATIONS ---
    {
        id: 10,
        nombre: "Vinilo Forever in Bloom",
        artista: "Vacations",
        categoria: "Vinilos",
        precio: 710,
        imagen: "https://imgs.search.brave.com/2MZ0zdHa_CpjWWWgolHIiuRuWVEir6E3cQLh5xYbRZQ/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly93d3cu/Y2hlZXJzcXVhZC5j/b20uYXUvd3AtY29u/dGVudC91cGxvYWRz/LzIwMjAvMDcvSU1H/XzM2ODUtMS5qcGc"
    },
    {
        id: 11,
        nombre: "Sudadera Vibes / Changes",
        artista: "Vacations",
        categoria: "Ropa",
        precio: 650,
        imagen: "https://imgs.search.brave.com/Wk3h9lmK0qnIiMuZXKsaf19zLwYvM7CENmZtTF2TAq4/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9hcnRp/c3RmaXJzdC5jb20u/YXUvY2RuL3Nob3Av/ZmlsZXMvVkFDQVRJ/T05TV0hJVEVURUUu/anBnP3Y9MTcxMzg1/Mzc2MyZ3aWR0aD0z/ODQw"
    },
    {
        id: 12,
        nombre: "vinilo pursult of anything",
        artista: "Vacations",
        categoria: "Vinilos",
        precio: 110,
        imagen: "https://imgs.search.brave.com/GdggTsjTq6a4veSV-zRuCV32dD-j4Ytqr5UijsQhYJw/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pLmVi/YXlpbWcuY29tL2lt/YWdlcy9nL2s4QUFB/ZVN3NWFocXY0cGov/cy1sNTAwLmpwZw"
    },

    // --- MEPHISTOFELES ---
    {
        id: 13,
        nombre: "Vinilo whore",
        artista: "Mephistofeles",
        categoria: "Vinilos",
        precio: 820,
        imagen: "https://imgs.search.brave.com/3U7c2UvV5NBtPMYTIzGeHTGlkuNEsffe7nCNgaHhD50/rs:fit:0:180:1:0/g:ce/aHR0cHM6Ly9mNC5i/Y2JpdHMuY29tL2lt/Zy8wMDM0MTg2NDc2/XzM4LmpwZw"
    },
    {
        id: 14,
        nombre: "Playera Negra Mephistofeles",
        artista: "Mephistofeles",
        categoria: "Ropa",
        precio: 410,
        imagen: "https://imgs.search.brave.com/UsxhgNkc2xJKjWW3x9Vfv694GmOFg6Krrd5zGW0gJ5I/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pLmVi/YXlpbWcuY29tL2lt/YWdlcy9nL0p4c0FB/ZVN3eEZWcW1qfkYv/cy1sNTAwLmpwZw"
    },
    {
        id: 15,
        nombre: "Vinilo mephistoepheles",
        artista: "Mephistofeles",
        categoria: "Vinilos",
        precio: 120,
        imagen: "https://imgs.search.brave.com/OM1sj_FQNJ61MyFq2B9bJ7Xv4ZCV7q0j_aLsW06penM/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pLmRp/c2NvZ3MuY29tLzF1/d0hpUVRacDhzT3RV/OG9PaTZQNmU5M1U4/anpKOFJlaXJ6eW5L/U1l4NkkvcnM6Zml0/L2c6c20vcTo0MC9o/OjMwMC93OjMwMC9j/ek02THk5a2FYTmpi/MmR6L0xXUmhkR0Zp/WVhObExXbHQvWVdk/bGN5OVNMVEU0TURj/MC9PRGMxTFRFMk1U/Y3dPVFk1L016UXRO/VEl6T1M1cWNHVm4u/anBlZw"
    }
];

// Variable para guardar lo que el usuario va agregando al carrito
let carrito = [];

// 2. REFERENCIAS A ELEMENTOS DEL DOM (HTML)
const gridProductos = document.getElementById("grid-productos");
const botonesFiltro = document.querySelectorAll(".btn-filtro");
const contadorCarrito = document.getElementById("contador-carrito");
const listaCarrito = document.getElementById("lista-carrito");
const totalCarrito = document.getElementById("total-carrito");
const modalCarrito = document.getElementById("modal-carrito");
const notificacion = document.getElementById("notificacion");

// 3. FUNCIÓN PARA MOSTRAR PRODUCTOS EN PANTALLA
function renderizarProductos(lista) {
    gridProductos.innerHTML = ""; // Limpiamos el contenedor antes de dibujar

    lista.forEach(producto => {
        const tarjeta = document.createElement("div");
        tarjeta.classList.add("tarjeta");

        tarjeta.innerHTML = `
            <img src="${producto.imagen}" alt="${producto.nombre}">
            <div class="tarjeta-info">
                <span class="tarjeta-categoria">${producto.categoria} • ${producto.artista}</span>
                <h4>${producto.nombre}</h4>
                <p class="tarjeta-precio">$${producto.precio} MXN</p>
                <button class="btn-primario" onclick="agregarAlCarrito(${producto.id})">
                    Agregar al carrito
                </button>
            </div>
        `;
        gridProductos.appendChild(tarjeta);
    });
}

// 4. LÓGICA DE FILTRADO POR CATEGORÍA
botonesFiltro.forEach(boton => {
    boton.addEventListener("click", () => {
        botonesFiltro.forEach(btn => btn.classList.remove("activo"));
        boton.classList.add("activo");

        const categoriaSeleccionada = boton.getAttribute("data-categoria");

        if (categoriaSeleccionada === "Todos") {
            renderizarProductos(productos);
        } else {
            const productosFiltrados = productos.filter(p => p.categoria === categoriaSeleccionada);
            renderizarProductos(productosFiltrados);
        }
    });
});

// 5. FUNCIONES DEL CARRITO DE COMPRAS
function agregarAlCarrito(idProducto) {
    const productoEncontrado = productos.find(p => p.id === idProducto);
    carrito.push(productoEncontrado);

    actualizarCarrito();
    mostrarNotificacion(`Agregaste: ${productoEncontrado.nombre}`);
}

function eliminarDelCarrito(indice) {
    carrito.splice(indice, 1);
    actualizarCarrito();
}

function actualizarCarrito() {
    contadorCarrito.textContent = carrito.length;
    listaCarrito.innerHTML = "";

    if (carrito.length === 0) {
        listaCarrito.innerHTML = "<p>Tu carrito está vacío.</p>";
        totalCarrito.textContent = "0";
        return;
    }

    let sumaTotal = 0;

    carrito.forEach((item, index) => {
        sumaTotal += item.precio;

        const fila = document.createElement("div");
        fila.classList.add("item-carrito");
        fila.innerHTML = `
            <div>
                <strong>${item.nombre}</strong><br>
                <small>$${item.precio} MXN</small>
            </div>
            <button class="btn-cerrar" onclick="eliminarDelCarrito(${index})">Quitar</button>
        `;
        listaCarrito.appendChild(fila);
    });

    totalCarrito.textContent = sumaTotal;
}

// Notificación flotante
function mostrarNotificacion(texto) {
    notificacion.textContent = texto;
    notificacion.classList.remove("oculto");
    setTimeout(() => {
        notificacion.classList.add("oculto");
    }, 2500);
}

// 6. EVENTOS DE BOTONES
document.getElementById("btn-abrir-carrito").addEventListener("click", () => {
    modalCarrito.classList.remove("oculto");
});

document.getElementById("btn-cerrar-carrito").addEventListener("click", () => {
    modalCarrito.classList.add("oculto");
});

document.getElementById("btn-comprar").addEventListener("click", () => {
    if (carrito.length === 0) {
        alert("Agrega al menos un producto antes de comprar.");
        return;
    }
    alert("¡Gracias por tu compra! Tu pedido de merch ha sido registrado.");
    carrito = [];
    actualizarCarrito();
    modalCarrito.classList.add("oculto");
});

// Cambio de tema oscuro / claro
const btnTema = document.getElementById("btn-tema");
btnTema.addEventListener("click", () => {
    document.body.classList.toggle("tema-claro");

    if (document.body.classList.contains("tema-claro")) {
        btnTema.textContent = "Modo Oscuro";
    } else {
        btnTema.textContent = "Modo Claro";
    }
});

// Formulario de contacto
document.getElementById("form-contacto").addEventListener("submit", (e) => {
    e.preventDefault();
    const nombre = document.getElementById("nombre").value;
    alert(`¡Gracias ${nombre}! Hemos recibido tu mensaje y te responderemos pronto.`);
    e.target.reset();
});

// 7. CONTADOR DE VISITAS CON LOCALSTORAGE
let visitas = localStorage.getItem("visitas_tienda") || 0;
visitas++;
localStorage.setItem("visitas_tienda", visitas);
document.getElementById("contador-visitas").textContent = visitas;

// Mezclamos los 15 productos aleatoriamente al cargar la página
const productosAleatorios = [...productos].sort(() => Math.random() - 0.5);
renderizarProductos(productosAleatorios);