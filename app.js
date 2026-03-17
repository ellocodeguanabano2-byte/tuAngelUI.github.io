// 1. DICCIONARIO BILINGÜE Y DATOS DE MODAL (Nivel Base de Datos)
const traducciones = {
    es: {
        "nav-projects": "Proyectos", "nav-ux": "Ingeniería UX", "nav-contact": "Contacto",
        "badge": "🟢 Disponible para proyectos remotos",
        "hero-h1": "Diseño de interfaces que <span class='resaltado'>impactan</span> y retienen.",
        "hero-p": "Especialista en UI/UX y desarrollo web. Transformo mecánicas complejas en plataformas fluidas y 100% responsivas, diseñadas para evitar la fricción del usuario.",
        "btn-hero": "Explorar Trabajo", "projects-h2": "Casos de Estudio",
        "filter-all": "Todos", "filter-web": "Web Dev", "filter-ui": "Game UI",
        "toxic-desc": "Hub central multijuegos. Estructurado para mostrar todo el contenido sin forzar al usuario a subir y bajar constantemente, eliminando sistemas VIP innecesarios para un flujo limpio.",
        "rumor-desc": "Juego de temática gossip. Jerarquía visual diseñada para generar intriga y destacar la narrativa desde el primer menú de interacción.",
        "exotic-desc": "Experiencia para parejas. Interfaz oscura y puramente táctil, enfocada en eliminar distracciones visuales.",
        "btn-case": "Ver Caso de Estudio",
        "ux-h2": "Ingeniería Visual y Refactorización",
        "slider-title": "Optimización de Interfaces (Antes / Después)",
        "slider-desc": "El diseño profesional no es solo estética, es función. Desliza para observar cómo la reestructuración de una interfaz elimina la carga cognitiva, adapta los elementos al espacio disponible y mejora la conversión.",
        "contact-h2": "¿Listo para escalar tu plataforma?",
        "contact-p": "Con base en Caracas, trabajando de forma remota para el mundo. Contáctame y hablemos de negocios.",
        "contact-wa": "WhatsApp", "contact-mail": "Gmail"
    },
    en: {
        "nav-projects": "Projects", "nav-ux": "UX Engineering", "nav-contact": "Contact",
        "badge": "🟢 Available for remote projects",
        "hero-h1": "Interface design that <span class='resaltado'>impacts</span> and retains.",
        "hero-p": "UI/UX and Web Dev specialist. I transform complex mechanics into fluid, 100% responsive platforms designed to eliminate user friction.",
        "btn-hero": "Explore Work", "projects-h2": "Case Studies",
        "filter-all": "All", "filter-web": "Web Dev", "filter-ui": "Game UI",
        "toxic-desc": "Multi-game hub. Structured to display all content without forcing the user to scroll constantly, removing unnecessary VIP systems for a clean flow.",
        "rumor-desc": "Gossip-themed game. Visual hierarchy designed to generate intrigue and highlight the narrative from the very first interaction menu.",
        "exotic-desc": "Experience for couples. Dark, purely tactile interface focused on eliminating visual distractions.",
        "btn-case": "View Case Study",
        "ux-h2": "Visual Engineering & Refactoring",
        "slider-title": "Interface Optimization (Before / After)",
        "slider-desc": "Professional design isn't just aesthetics; it's function. Slide to observe how restructuring an interface eliminates cognitive load, adapts elements to available space, and improves conversion.",
        "contact-h2": "Ready to scale your platform?",
        "contact-p": "Based in Caracas, working remotely worldwide. Contact me and let's talk business.",
        "contact-wa": "WhatsApp", "contact-mail": "Gmail"
    }
};

const datosModal = {
    "modal-toxic": {
        img: "https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=1200",
        titulo: "Toxic Platform",
        descEs: "Arquitectura de la información para Toxic Platform, un hub central intuitivo diseñado para alojar múltiples juegos. El requerimiento principal fue estructurar la interfaz para que funcionara en pantallas de PC y teléfono sin forzar al usuario a subir y bajar la pantalla para encontrar contenido. Se implementó una lógica sin fricciones, eliminando niveles innecesarios.",
        descEn: "Information architecture for Toxic Platform, an intuitive central hub designed to host multiple games. The main requirement was to structure the interface to work on PC and phone screens without forcing the user to scroll up and down to find content. A frictionless logic was implemented, eliminating unnecessary levels."
    },
    "modal-rumor": {
        img: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=1200",
        titulo: "Rumor Game",
        descEs: "Desarrollo de UI para el juego Rumor. El reto principal fue transmitir la tensión y el dinamismo de una temática 'gossip' a través de los menús. Se aplicó una paleta de colores de alto contraste y una jerarquía de tipografía que guía inmediatamente la atención del jugador hacia las mecánicas de interacción principal.",
        descEn: "UI development for the Rumor game. The main challenge was to convey the tension and dynamism of a 'gossip' theme through the menus. A high-contrast color palette and typography hierarchy were applied to immediately guide the player's attention to the core interaction mechanics."
    },
    "modal-exotic": {
        img: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1200",
        titulo: "Exotic",
        descEs: "Diseño de producto para 'Exotic', un juego interactivo para parejas. La investigación de UX indicó que la interfaz debía ser lo más invisible posible. Se logró un diseño táctil inmersivo donde las decisiones de diseño apoyan la conexión entre los usuarios físicos, en lugar de distraerlos con la pantalla.",
        descEn: "Product design for 'Exotic', an interactive game for couples. UX research indicated that the interface should be as invisible as possible. An immersive tactile design was achieved where design decisions support the connection between physical users, rather than distracting them with the screen."
    }
};

// 2. CONTROLADOR BILINGÜE
let idiomaActual = 'es';
const btnLang = document.getElementById('switch-lang');

btnLang.addEventListener('click', () => {
    idiomaActual = idiomaActual === 'es' ? 'en' : 'es';
    btnLang.textContent = idiomaActual === 'es' ? 'EN' : 'ES';
    document.documentElement.lang = idiomaActual;

    // Cambiar textos estáticos
    document.querySelectorAll('[data-translate]').forEach(el => {
        const key = el.getAttribute('data-translate');
        if (traducciones[idiomaActual][key]) el.innerHTML = traducciones[idiomaActual][key];
    });
});

// 3. CONTROLADOR DEL MODAL (AHORA SÍ FUNCIONA Y ES BILINGÜE)
const modal = document.getElementById('modal-global');
const modalImg = document.getElementById('modal-img');
const modalTitulo = document.getElementById('modal-titulo');
const modalDesc = document.getElementById('modal-desc');

document.querySelectorAll('.btn-abrir-modal').forEach(btn => {
    btn.addEventListener('click', () => {
        const idModal = btn.getAttribute('data-modal');
        const data = datosModal[idModal];
        
        modalImg.src = data.img;
        modalTitulo.textContent = data.titulo;
        modalDesc.textContent = idiomaActual === 'es' ? data.descEs : data.descEn;
        
        modal.classList.add('mostrar');
    });
});

document.querySelector('.cerrar-modal').addEventListener('click', () => modal.classList.remove('mostrar'));
window.addEventListener('click', (e) => { if (e.target === modal) modal.classList.remove('mostrar'); });

// 4. CONTROLADOR DEL SLIDER DE COMPARACIÓN
const sliderRange = document.querySelector('.slider-range');
const sliderNuevo = document.querySelector('.slider-nuevo');
sliderRange.addEventListener('input', (e) => {
    sliderNuevo.style.clipPath = `polygon(0 0, ${e.target.value}% 0, ${e.target.value}% 100%, 0 100%)`;
});

// 5. FILTROS DE PROYECTOS
document.querySelectorAll('.filtro-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelector('.filtro-btn.activo').classList.remove('activo');
        btn.classList.add('activo');
        const filter = btn.getAttribute('data-filter');
        
        document.querySelectorAll('.item-proyecto').forEach(item => {
            if (filter === 'todos' || item.classList.contains(filter)) {
                item.style.display = 'block';
                setTimeout(() => item.style.opacity = '1', 50);
            } else {
                item.style.opacity = '0';
                setTimeout(() => item.style.display = 'none', 300);
            }
        });
    });
});

// 6. ANIMACIONES DE SCROLL (INTERSECTION OBSERVER)
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if(entry.isIntersecting) entry.target.classList.add('mostrar');
    });
}, { threshold: 0.1 });
document.querySelectorAll('.animar-scroll').forEach(el => observer.observe(el));