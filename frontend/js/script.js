/* LAUNCH ANIMATION */
window.addEventListener("load", () => {
    setTimeout(() => document.body.classList.remove("preload"), 40);
});

/* DARK MODE */
const darkToggle = document.getElementById("darkToggle");
darkToggle.onclick = () => {
    document.body.classList.toggle("dark");
};

/* PROFILE */
document.getElementById("profileBtn").onclick = () => {
    const isTailor = confirm("Login as Tailor?\nCancel = Customer");
    window.location.href = isTailor ? "login.html?role=tailor" : "login.html?role=customer";
};

/* SEARCH SUGGESTIONS */
const suggestionsData = [
    "Men Kurta",
"Women Blouse",
"Wedding Suit",
"Kids Dress",
"Custom Shirt",
"Express Stitching"
];

const searchInput = document.getElementById("searchInput");
const suggestionsBox = document.getElementById("suggestions");

searchInput.addEventListener("input", () => {
    const val = searchInput.value.toLowerCase();
    suggestionsBox.innerHTML = "";
    if (!val) return;

    suggestionsData
    .filter(s => s.toLowerCase().includes(val))
    .forEach(item => {
        const div = document.createElement("div");
        div.innerText = item;
        div.onclick = () => alert("Search: " + item);
        suggestionsBox.appendChild(div);
    });
});

// ===== HEADER BUTTON FIXES =====

// Dark mode
document.getElementById("darkToggle")?.addEventListener("click", () => {
    document.body.classList.toggle("dark");
});

// Login / Profile
document.getElementById("loginBtn")?.addEventListener("click", () => {
    window.location.href = "login.html";
});

// Cart
document.getElementById("cartBtn")?.addEventListener("click", () => {
    alert("Cart feature coming soon");
});

// Become Seller
document.getElementById("sellerBtn")?.addEventListener("click", () => {
    alert("Seller onboarding coming soon");
});

// Language toggle (UI only for now)
document.getElementById("langToggle")?.addEventListener("click", () => {
    alert("Language switch coming soon");
});

