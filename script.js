// ==========================================
// MEL DE IRMÁNS
// ==========================================

// Teléfono de WhatsApp da empresa, co prefixo de España (34).
// Sen espazos, + nin guións. Exemplo: 34600111222
const whatsappNumber = "34644827820";

// REDES SOCIAIS: pega aquí a ligazón completa do perfil.
// Exemplo: "https://www.instagram.com/o_teu_usuario/"
// Se queda baleiro, o botón non se mostra. Para engadir outra rede,
// ponlle un enlace con data-social="nome" no HTML e engade o nome aquí.
const socialLinks = {
    instagram: "https://www.instagram.com/meldeirmans/"
};

document.querySelectorAll("[data-social]").forEach(link => {
    const url = socialLinks[link.dataset.social];
    if (url) {
        link.href = url;
        link.hidden = false;
    }
});

// CATÁLOGO: aquí se cambian nomes, prezos, fotos e descricións.
// Fotos: están no repositorio de GitHub. Cambia aquí o campo "image" de cada produto.
const BASE = "https://meldeirmans.github.io/";
const IMG1 = BASE + "arpa1.webp";
const IMG2 = BASE + "arpa2.webp";

const products = [
    {
        id: 1, category: "mel", label: "Mel", price: 10,
        name: "Frasco mel artesanal 1 kg",
        description: "Mel 100 % natural de Galicia. Sabor intenso, sen aditivos nin tratamentos térmicos.",
        image: BASE + "miel.jpg",
        alt: "Frasco de mel dourada"
    },
    {
        id: 2, category: "anti-velutina", label: "Anti-velutina", price: 40,
        name: "Electrónica para velutinas 220V",
        description: "Sistema electrónico de alta tensión para arpa anti Vespa velutina. Conexión á rede eléctrica 220V.",
        image: IMG1, alt: "Electrónica para velutinas 220V"
    },
    {
        id: 3, category: "anti-velutina", label: "Anti-velutina", price: 25,
        name: "Protector piquera anti-velutina",
        description: "Protexe a entrada da colmea impedindo o acceso da Vespa velutina. Instalación sinxela.",
        image: BASE + "colmenas.jpg", alt: "Protector piquera anti-velutina"
    },
    {
        id: 4, category: "anti-velutina", label: "Anti-velutina", price: 25,
        name: "Kit de montaxe para arpa velutina",
        description: "Conxunto de pezas e accesorios para o montaxe da arpa electrónica anti-velutina.",
        image: IMG2, alt: "Kit de montaxe para arpa velutina"
    },
    {
        id: 5, category: "anti-velutina", label: "Anti-velutina", price: 35,
        name: "Electrónica para velutinas 15V",
        description: "Sistema electrónico para arpa anti-velutina. Batería 15V, ideal para localizacións sen rede eléctrica.",
        image: IMG2, alt: "Electrónica para velutinas 15V"
    },
    {
        id: 6, category: "anti-velutina", label: "Anti-velutina", price: 60,
        name: "Arpas para velutinas",
        description: "Arpa electrificada completa para a eliminación eficaz da Vespa velutina nas proximidades da colmea.",
        image: BASE + "arpas.jpg", alt: "Arpa electrificada para velutinas"
    }
];


// ==========================================
// UTILIDADES
// ==========================================

const $ = id => document.getElementById(id);

function formatPrice(price) {
    return price.toFixed(2).replace(".", ",") + " €";
}

function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
}


// ==========================================
// MENÚ MÓBIL
// ==========================================

const menuToggle = $("menu-toggle");
const navigation = $("navigation");

function setMenu(open) {
    navigation.classList.toggle("open", open);
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute("aria-label", open ? "Pechar menú" : "Abrir menú");
    menuToggle.textContent = open ? "✕" : "☰";
}

menuToggle.addEventListener("click", () => {
    setMenu(!navigation.classList.contains("open"));
});

navigation.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => setMenu(false));
});

document.addEventListener("keydown", event => {
    if (event.key === "Escape") setMenu(false);
});

$("current-year").textContent = new Date().getFullYear();


// ==========================================
// CATÁLOGO E FILTROS
// ==========================================

const grid = $("product-grid");

function renderProducts(filter) {
    grid.innerHTML = "";

    products
        .filter(p => filter === "todos" || p.category === filter)
        .forEach((p, index) => {
            const card = el("article", "product-card");
            card.style.setProperty("--i", index);

            const imageBox = el("div", "product-image");
            const img = el("img");
            img.src = p.image;
            img.alt = p.alt;
            img.loading = "lazy";
            imageBox.append(img, el("span", "product-tag", p.label));

            const info = el("div", "product-info");
            const bottom = el("div", "product-bottom");
            const button = el("button", "add-button", "Engadir");
            button.type = "button";
            button.setAttribute("aria-label", "Engadir á cesta: " + p.name);
            button.addEventListener("click", () => {
                addToCart(p.id);
                flyToCart(button);
                button.textContent = "Engadido ✓";
                button.classList.add("added");
                setTimeout(() => {
                    button.textContent = "Engadir";
                    button.classList.remove("added");
                }, 1000);
            });
            bottom.append(el("strong", "product-price", formatPrice(p.price)), button);

            info.append(el("h3", "", p.name), el("p", "", p.description), bottom);
            card.append(imageBox, info);
            grid.appendChild(card);
        });
}

const filterButtons = document.querySelectorAll(".filter-button");

filterButtons.forEach(button => {
    button.addEventListener("click", () => {
        filterButtons.forEach(b => b.setAttribute("aria-pressed", "false"));
        button.setAttribute("aria-pressed", "true");
        renderProducts(button.dataset.filter);
    });
});


// ==========================================
// CESTA (gárdase no navegador)
// ==========================================

const STORAGE_KEY = "mel-de-irmans-cesta";

function loadCart() {
    try {
        const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
        if (!Array.isArray(saved)) return [];
        return saved.filter(i => products.some(p => p.id === i.id) && i.quantity > 0);
    } catch {
        return [];
    }
}

function saveCart() {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
    } catch { /* sen almacenamento: a cesta segue a funcionar */ }
}

let cart = loadCart();

const cartItems = $("cart-items");
const cartTotal = $("cart-total");
const cartCount = $("cart-count");
const cartStatus = $("cart-status");
const whatsappOrder = $("whatsapp-order");

function addToCart(productId) {
    const existing = cart.find(i => i.id === productId);
    if (existing) existing.quantity++;
    else cart.push({ id: productId, quantity: 1 });
    cartStatus.textContent = "";
    renderCart();
    cartCount.classList.remove("bump");
    void cartCount.offsetWidth;
    cartCount.classList.add("bump");
}

function changeQuantity(productId, amount) {
    const item = cart.find(i => i.id === productId);
    if (!item) return;
    item.quantity += amount;
    if (item.quantity <= 0) cart = cart.filter(i => i.id !== productId);
    renderCart();
}

function cartTotalValue() {
    return cart.reduce((sum, item) => {
        const product = products.find(p => p.id === item.id);
        return sum + product.price * item.quantity;
    }, 0);
}

function renderCart() {
    saveCart();
    cartItems.innerHTML = "";

    const units = cart.reduce((sum, i) => sum + i.quantity, 0);
    cartCount.textContent = units;
    cartTotal.textContent = formatPrice(cartTotalValue());
    whatsappOrder.disabled = cart.length === 0;

    if (cart.length === 0) {
        cartItems.appendChild(el("p", "empty-cart", "A cesta está baleira. Engade un produto do catálogo para comezar."));
        return;
    }

    cart.forEach(item => {
        const product = products.find(p => p.id === item.id);

        const row = el("div", "cart-item");

        const info = el("div", "cart-item-info");
        info.append(el("strong", "", product.name), el("span", "", formatPrice(product.price) + " / unidade"));

        const controls = el("div", "quantity-controls");
        const minus = el("button", "", "−");
        minus.type = "button";
        minus.setAttribute("aria-label", "Quitar unha unidade de " + product.name);
        minus.addEventListener("click", () => changeQuantity(item.id, -1));
        const plus = el("button", "", "+");
        plus.type = "button";
        plus.setAttribute("aria-label", "Engadir unha unidade de " + product.name);
        plus.addEventListener("click", () => changeQuantity(item.id, 1));
        controls.append(minus, el("span", "", item.quantity), plus);

        row.append(info, controls, el("div", "cart-item-subtotal", formatPrice(product.price * item.quantity)));
        cartItems.appendChild(row);
    });
}


// ==========================================
// WHATSAPP
// ==========================================

function sendWhatsAppMessage(message) {
    if (whatsappNumber === "34XXXXXXXXX") {
        cartStatus.textContent =
            "Falta configurar o teléfono de WhatsApp na primeira liña de script.js.";
        $("pedido").scrollIntoView();
        return;
    }

    const url = "https://wa.me/" + whatsappNumber + "?text=" + encodeURIComponent(message);
    window.open(url, "_blank", "noopener,noreferrer");
}

whatsappOrder.addEventListener("click", () => {
    if (cart.length === 0) return;

    let message = "Ola! Gustaríame facer este pedido en Mel de Irmáns:\n\n";

    cart.forEach(item => {
        const product = products.find(p => p.id === item.id);
        message +=
            "• " + product.name + "\n" +
            "  Cantidade: " + item.quantity + "\n" +
            "  Importe: " + formatPrice(product.price * item.quantity) + "\n\n";
    });

    message += "--------------------------\n";
    message += "TOTAL: " + formatPrice(cartTotalValue()) + "\n\n";
    message += "Quedo á espera de confirmar dispoñibilidade e detalles. Grazas!";

    sendWhatsAppMessage(message);
});

$("whatsapp-contact").addEventListener("click", event => {
    event.preventDefault();
    sendWhatsAppMessage("Ola! Gustaríame obter información sobre os produtos de Mel de Irmáns.");
});


// ==========================================
// INICIO
// ==========================================

renderProducts("todos");
renderCart();


// ==========================================
// MOVEMENTO
// ==========================================

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Gota de mel que voa do botón ao contador da cesta
function flyToCart(button) {
    if (reduceMotion || !button.animate) return;
    const from = button.getBoundingClientRect();
    const to = document.querySelector(".cart-link").getBoundingClientRect();
    const dot = el("span", "fly-dot");
    document.body.appendChild(dot);
    const dx = to.left + to.width / 2 - (from.left + from.width / 2);
    const dy = to.top + to.height / 2 - (from.top + from.height / 2);
    const x0 = from.left + from.width / 2 - 11;
    const y0 = from.top + from.height / 2 - 11;
    dot.style.left = x0 + "px";
    dot.style.top = y0 + "px";
    dot.animate([
        { transform: "translate(0, 0) rotate(-45deg) scale(1)", opacity: 1 },
        { transform: `translate(${dx * 0.5}px, ${dy * 0.5 - 70}px) rotate(-45deg) scale(1.1)`, opacity: 1, offset: 0.5 },
        { transform: `translate(${dx}px, ${dy}px) rotate(-45deg) scale(.3)`, opacity: .4 }
    ], { duration: 700, easing: "ease-in" }).onfinish = () => dot.remove();
}

// Cabeceira compacta ao baixar
const header = document.querySelector(".header");
function onScroll() { header.classList.toggle("scrolled", window.scrollY > 40); }
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

// Lema: divídese en palabras e revélase ao chegar
const quote = document.querySelector(".quote-section p");
if (quote && "IntersectionObserver" in window) {
    let w = 0;
    const wrap = node => {
        node.childNodes.forEach(child => {
            if (child.nodeType === 3) {
                const frag = document.createDocumentFragment();
                child.textContent.split(/(\s+)/).forEach(part => {
                    if (!part.trim()) { frag.appendChild(document.createTextNode(part)); return; }
                    const span = el("span", "word", part);
                    span.style.setProperty("--w", w++);
                    frag.appendChild(span);
                });
                node.replaceChild(frag, child);
            } else if (child.nodeType === 1) {
                wrap(child);
            }
        });
    };
    wrap(quote);
    new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.closest(".quote-section").classList.add("in");
                obs.unobserve(entry.target);
            }
        });
    }, { threshold: 0.6 }).observe(quote);
} else if (quote) {
    quote.closest(".quote-section").classList.add("in");
}

// Menú: marca a sección que se está vendo
if ("IntersectionObserver" in window) {
    const links = [...navigation.querySelectorAll("a")];
    const sections = links.map(a => document.querySelector(a.getAttribute("href"))).filter(Boolean);
    const spy = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            links.forEach(a =>
                a.toggleAttribute("aria-current", false));
            const active = links.find(a => a.getAttribute("href") === "#" + entry.target.id);
            if (active) active.setAttribute("aria-current", "true");
        });
    }, { rootMargin: "-40% 0px -55% 0px" });
    sections.forEach(section => spy.observe(section));
}
