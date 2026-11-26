// ===== Landing: muestra las mascotas de la db (usa index() de api.js) =====
const IMG_DEFAULT = "./img/perritoadopcion1-removebg.png";

const carrusel = document.getElementById("carrusel-perritos");

let mascotas = [];

// Evita que texto de la db se interprete como HTML
function escapar(valor) {
    return String(valor ?? "").replace(/[&<>"']/g, (c) => ({
        "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
    }[c]));
}

function textoEdad(edad) {
    const n = Number(edad);
    if (!n) return "Cachorro";
    return n === 1 ? "1 año" : `${n} años`;
}

function iconoGenero(genero) {
    return genero === "Macho" ? "bi-gender-male" : "bi-gender-female";
}

// ---------- Carrusel tipo collar ----------
const splide = new Splide(".splide", {
    type: "loop",
    perPage: 4,
    perMove: 1,
    gap: "1.5rem",
    focus: "center",
    autoplay: true,
    interval: 3500,
    pauseOnHover: true,
    pagination: false,
    breakpoints: {
        1024: { perPage: 3 },
        768: { perPage: 2 },
        480: { perPage: 1 },
    },
});

function pintarCarrusel() {
    carrusel.innerHTML = mascotas.map((m) => `
        <li class="splide__slide">
            <button class="medalla" data-id="${escapar(m.id)}" aria-label="Ver a ${escapar(m.name)}">
                <img src="${escapar(m.img || IMG_DEFAULT)}" alt="${escapar(m.name)}" onerror="this.src='${IMG_DEFAULT}'">
                <h3>${escapar(m.name)}</h3>
                <small>${escapar(m.race)} · ${textoEdad(m.age)}</small>
            </button>
        </li>
    `).join("");
    splide.mount();
}

function pintarCifras() {
    const contar = (fn) => mascotas.filter(fn).length;
    document.getElementById("stat-total").textContent = mascotas.length;
    document.getElementById("stat-hembras").textContent = contar((m) => m.genre === "Hembra");
    document.getElementById("stat-machos").textContent = contar((m) => m.genre === "Macho");
    document.getElementById("stat-cachorros").textContent = contar((m) => Number(m.age) < 3);
}

// ---------- Modal de detalle ----------
const modal = new bootstrap.Modal(document.getElementById("modal-mascota"));

function abrirModal(id) {
    const m = mascotas.find((x) => String(x.id) === String(id));
    if (!m) return;
    const img = document.getElementById("modal-img");
    img.src = m.img || IMG_DEFAULT;
    img.alt = m.name;
    img.onerror = () => { img.src = IMG_DEFAULT; };
    document.getElementById("modal-titulo").textContent = m.name;
    document.getElementById("modal-genero").innerHTML = `<i class="bi ${iconoGenero(m.genre)}"></i> ${escapar(m.genre)}`;
    document.getElementById("modal-raza").textContent = m.race;
    document.getElementById("modal-edad").textContent = textoEdad(m.age);
    document.getElementById("modal-tamano").textContent = m.size;
    document.getElementById("modal-detalles").textContent = m.details || "Pronto contaremos más de su historia.";
    const adoptar = document.getElementById("modal-adoptar");
    adoptar.innerHTML = `<i class="bi bi-heart-fill"></i> Quiero adoptar a ${escapar(m.name)}`;
    adoptar.href = `mailto:info@huellitas.org?subject=${encodeURIComponent(`Solicitud de adopción: ${m.name}`)}`;
    modal.show();
}

// Abre el modal al tocar una medalla del carrusel
carrusel.addEventListener("click", (e) => {
    const btn = e.target.closest(".medalla[data-id]");
    if (btn) abrirModal(btn.dataset.id);
});

// ---------- Inicio ----------
async function catalogoMascotas() {
    mascotas = await index();
    if (!mascotas.length) {
        console.warn("No pudimos cargar las mascotas. ¿Está corriendo json-server en el puerto 3000?");
    }
    pintarCarrusel();
    pintarCifras();
}

document.getElementById("anio").textContent = new Date().getFullYear();
catalogoMascotas();
