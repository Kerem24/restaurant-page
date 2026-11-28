import "./styles.css";
import background from "./assets/background.jpg";

document.body.style.overflowX = "hidden";
const content = document.querySelector("#content");
content.style.boxSizing = "border-box";
content.style.width = "100%";
content.style.minHeight = "92vh";
content.style.backgroundImage = `linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.6)), url(${background})`;
content.style.backgroundSize = "cover";
content.style.backgroundPosition = "center";
content.style.backgroundRepeat = "no-repeat";
content.style.display = "flex";
content.style.flexDirection = "column";
content.style.justifyContent = "flex-end";

const subContent = document.createElement("div");
subContent.style.boxSizing = "border-box";
subContent.style.width = "100%";
subContent.style.padding = "3rem 4rem";
subContent.style.color = "white";
subContent.style.backgroundColor = "rgba(0, 0, 0, 0.55)";

const title = document.createElement("h1");
title.textContent = "Ember & Oak Bistro";
title.style.margin = "0 0 0.5rem 0";
title.style.fontSize = "3rem";

const description = document.createElement("p");
description.textContent = "Traditional flavors, fresh ingredients, and the unique harmony of wood-fired cooking. Serving at your table since 1998.";
description.style.margin = "0";
description.style.fontSize = "1.2rem";
description.style.maxWidth = "600px";

subContent.appendChild(title);
subContent.appendChild(description);
content.appendChild(subContent);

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