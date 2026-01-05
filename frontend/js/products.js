// ================= GOOGLE SHEET CONFIG =================
const SHEET_ID = "122VpuEGnvyfXfwpAeaBGKOfSy8vV0PpRvUxS2bPNWVQ";
const SHEET_NAME = "products";
const SHEET_URL = `https://opensheet.elk.sh/${SHEET_ID}/${SHEET_NAME}`;

// ================= DOM ELEMENT =================
const productGrid = document.getElementById("productGrid");

// ================= FALLBACK (in case sheet fails) =================
const fallbackProducts = [
    {
        name: "Sample Kurta",
        price: 699,
        image: "assets/sample/kurta.jpg",
        description: "Custom kurta stitching"
    }
];

// ================= INIT =================
loadProducts();

// ================= FUNCTIONS =================
async function loadProducts() {
    try {
        const res = await fetch(SHEET_URL, { cache: "no-store" });
        if (!res.ok) throw new Error("Sheet fetch failed");

        const data = await res.json();
        if (!Array.isArray(data)) throw new Error("Invalid data");

        renderProducts(data);
    } catch (err) {
        console.error("Products load error:", err);
        renderProducts(fallbackProducts);
    }
}

function renderProducts(products) {
    productGrid.innerHTML = "";

    products.forEach((p, index) => {
        const card = document.createElement("div");
        card.className = "product-card";

        // click → open product page
        card.addEventListener("click", () => {
            window.location.href = `product.html?id=${index}`;
        });

        card.innerHTML = `
        <img src="${p.image}" alt="${p.name}">
        <h3>${p.name}</h3>
        <p class="price">₹${p.price}</p>
        <p class="desc">${p.description || ""}</p>
        <button class="pill" onclick="event.stopPropagation()">Customize</button>
        `;

        productGrid.appendChild(card);
    });
}
