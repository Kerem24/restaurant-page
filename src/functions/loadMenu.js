import "../styles.css";

function loadMenu() {
    const content = document.querySelector("#content");
    content.style.minHeight = "92vh";
    content.style.width = "100%";
    content.style.backgroundColor = "#2b2b2b";
    content.style.color = "white";
    content.style.padding = "3rem 4rem";
    content.style.boxSizing = "border-box";

    const title = document.createElement("h1");
    title.textContent = "Menu";
    title.style.margin = "0 0 2rem 0";

    const grid = document.createElement("div");
    grid.style.display = "grid";
    grid.style.gridTemplateColumns = "repeat(auto-fit, minmax(280px, 1fr))";
    grid.style.gap = "1.5rem";

    const items = [
        { name: "Smoked Tomato Soup", price: "$9", desc: "Wood-roasted tomatoes, basil oil, sourdough." },
        { name: "Charred Garlic Bread", price: "$7", desc: "Oak-fired flatbread, roasted garlic butter." },
        { name: "Ember Ribeye Steak", price: "$32", desc: "12oz aged beef, herb butter, baby potatoes." },
        { name: "Oak-Grilled Salmon", price: "$26", desc: "Wild-caught fillet, lemon glaze, greens." },
        { name: "Smoked Mushroom Risotto", price: "$21", desc: "Arborio rice, wild mushrooms, parmesan." },
        { name: "Burnt Cheesecake", price: "$10", desc: "Caramelized top, seasonal berry compote." }
    ];

    items.forEach(item => {
        const card = document.createElement("div");
        card.style.backgroundColor = "#383838";
        card.style.padding = "1.25rem";
        card.style.borderRadius = "6px";

        const header = document.createElement("div");
        header.style.display = "flex";
        header.style.justifyContent = "space-between";
        header.style.fontWeight = "bold";
        header.style.marginBottom = "0.5rem";

        const name = document.createElement("span");
        name.textContent = item.name;

        const price = document.createElement("span");
        price.textContent = item.price;

        const desc = document.createElement("p");
        desc.textContent = item.desc;
        desc.style.margin = "0";
        desc.style.fontSize = "0.9rem";
        desc.style.color = "#ccc";

        header.appendChild(name);
        header.appendChild(price);
        card.appendChild(header);
        card.appendChild(desc);
        grid.appendChild(card);
    });

    content.appendChild(title);
    content.appendChild(grid);
}

export default loadMenu;