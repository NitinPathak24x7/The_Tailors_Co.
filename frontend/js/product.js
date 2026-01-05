const SHEET_ID = "122VpuEGnvyfXfwpAeaBGKOfSy8vV0PpRvUxS2bPNWVQ";
const SHEET_NAME = "products";
const URL = `https://opensheet.elk.sh/${SHEET_ID}/${SHEET_NAME}`;

const id = new URLSearchParams(window.location.search).get("id");

fetch(URL)
.then(res => res.json())
.then(data => {
    const p = data[id];
    document.getElementById("pImage").src = p.image;
    document.getElementById("pName").innerText = p.name;
    document.getElementById("pDesc").innerText = p.description;
    document.getElementById("pPrice").innerText = "₹" + p.price;
});

