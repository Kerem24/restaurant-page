import "../styles.css";

function loadAbout() {
    const content = document.querySelector("#content");

    content.style.minHeight = "92vh";
    content.style.width = "100%";
    content.style.backgroundColor = "#2b2b2b";
    content.style.color = "white";
    content.style.padding = "3rem 4rem";
    content.style.boxSizing = "border-box";


    const title = document.createElement("h1");
    title.textContent = "About Us";
    title.style.margin = "0 0 2rem 0";

    const grid = document.createElement("div");
    grid.style.display = "grid";
    grid.style.gridTemplateColumns = "repeat(auto-fit, minmax(300px, 1fr))";
    grid.style.gap = "1.5rem";

    const sections = [
        {
            heading: "Our Story",
            text: "\"Founded by Kerem K. in 2026, Ember & Oak Bistro started with a simple brick oven and a love for honest, wood-fired cooking. We keep things straightforward: fresh local ingredients, real oak fire, and a warm table.\""
        },
        {
            heading: "Contact & Visit",
            text: "12 Flavor Street, Downtown • Open Daily: 11:00 AM - 11:00 PM • Phone: (555) 234-5678 • Email: contact@emberandoak.com"
        }
    ];


    sections.forEach(sec => {
        const card = document.createElement("div")
        card.style.backgroundColor = "#383838";
        card.style.padding = "1.5rem";
        card.style.borderRadius = "6px";

        const heading = document.createElement("h2");
        heading.textContent = sec.heading;
        heading.style.margin = "0 0 0.75rem 0";
        heading.style.fontSize = "1.25rem";


        const para = document.createElement("p");
        para.textContent = sec.text;
        para.style.margin = "0";
        para.style.fontSize = "0.95rem";
        para.style.color = "#ccc";
        para.style.lineHeight = "1.5";

        card.appendChild(heading);
        card.appendChild(para);
        grid.appendChild(card);
    });

    content.appendChild(title);
    content.appendChild(grid);
}

export default loadAbout;