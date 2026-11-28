import "./styles.css";

import loadHome from "./functions/loadHome.js";
import loadMenu from "./functions/loadMenu.js";
import loadAbout from "./functions/loadAbout.js";

const content = document.querySelector("#content");
const buttons = document.querySelectorAll("button");

function createFooter() {
    const footer = document.createElement("div");
    footer.style.boxSizing = "border-box";
    footer.style.width = "100%";
    footer.style.height = "8vh";
    footer.style.backgroundColor = "#111";
    footer.style.color = "#ccc";
    footer.style.display = "flex";
    footer.style.justifyContent = "space-between";
    footer.style.alignItems = "center";
    footer.style.padding = "0 4rem";
    footer.style.fontSize = "0.9rem";

    const hours = document.createElement("span");
    hours.textContent = "Hours: Daily 11:00 AM - 11:00 PM";

    const address = document.createElement("span");
    address.textContent = "Address: 12 Flavor Street, Downtown";

    footer.appendChild(hours);
    footer.appendChild(address);
    document.body.appendChild(footer);
}


function clearPage() {
    content.innerHTML = "";
    content.style = "";
}

buttons.forEach(btn => {
    btn.addEventListener("click", () => {
        const page = btn.getAttribute("data-page");
        clearPage();

        if (page === "home") {
            loadHome(); // switch the page to "home"
        } else if (page === "menu") {
            loadMenu();
        } else if (page === "about") {
            loadAbout();
        }
    });
});

loadHome(); // default page when you enter the website
createFooter(); // making the footer remain