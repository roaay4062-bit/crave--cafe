
const $ = s => document.querySelector(s);
const $$ = s => document.querySelectorAll(s);

let cart = [];

$("#year").textContent = new Date().getFullYear();

// Mobile Menu
$("#toggle").addEventListener("click", () => {
    $("#nav").classList.toggle("open");

    $("#toggle").textContent =
        $("#nav").classList.contains("open") ? "×" : "☰";
});

$$("nav a").forEach(a => {
    a.addEventListener("click", () => {
        $("#nav").classList.remove("open");
    });
});

// Menu Filters
$$(".filter").forEach(btn => {
    btn.addEventListener("click", () => {

        $$(".filter").forEach(b =>
            b.classList.remove("active")
        );

        btn.classList.add("active");

        $$(".product").forEach(p => {
            p.style.display =
                btn.dataset.filter === "all" ||
                p.dataset.cat === btn.dataset.filter
                ? ""
                : "none";
        });
    });
});

// Notifications
function toast(t) {
    $("#toast").textContent = t;
    $("#toast").classList.add("show");

    clearTimeout(window.toastTimer);

    window.toastTimer = setTimeout(() => {
        $("#toast").classList.remove("show");
    }, 2200);
}

// Shopping Cart
function openCart() {
    $("#drawer").classList.add("open");
    $("#shade").classList.add("open");
}

function closeCart() {
    $("#drawer").classList.remove("open");
    $("#shade").classList.remove("open");
}

$("#openCart").onclick = openCart;
$("#closeCart").onclick = closeCart;
$("#shade").onclick = closeCart;

document.addEventListener("keydown", e => {
    if (e.key === "Escape") closeCart();
});

// Add Products
$$(".add").forEach(b => {
    b.addEventListener("click", () => {

        let item = cart.find(i => i.name === b.dataset.name);

        if (item) {
            item.qty++;
        } else {
            cart.push({
                name: b.dataset.name,
                price: +b.dataset.price,
                qty: 1
            });
        }

        render();

        toast(b.dataset.name + " added to your bag");
    });
});

// Render Cart
function render() {

    let n = cart.reduce((s, i) => s + i.qty, 0);

    let sum = cart.reduce(
        (s, i) => s + i.price * i.qty,
        0
    );

    $("#count").textContent = n;
    $("#drawerCount").textContent = "(" + n + ")";
    $("#total").textContent = "$" + sum.toFixed(2);

    if (!cart.length) {
        $("#cartItems").innerHTML =
            "<p>Your bag is waiting for something lovely.</p>";
        return;
    }

    $("#cartItems").innerHTML = cart.map((i, k) => `
        <div class="cartRow">
            <div>
                <b>${i.name}</b>
                <small>$${i.price.toFixed(2)} each</small>
            </div>

            <div class="qty">
                <button data-act="minus" data-i="${k}">−</button>
                <span>${i.qty}</span>
                <button data-act="plus" data-i="${k}">+</button>
            </div>
        </div>
    `).join("");

    $$(".qty button").forEach(b => {
        b.onclick = () => {

            let i = cart[+b.dataset.i];

            i.qty += b.dataset.act === "plus" ? 1 : -1;

            cart = cart.filter(x => x.qty > 0);

            render();
        };
    });
}

// Checkout
$("#checkout").onclick = () => {

    toast(
        cart.length
        ? "Demo checkout only — connect a real ordering service to take orders."
        : "Add something delicious to your bag first."
    );
};

// Contact Form
$("#contactForm").addEventListener("submit", e => {

    e.preventDefault();

    $("#formNote").textContent =
        "Thanks! This demo form can be connected to an email service.";

    e.target.reset();
});
