import "../style.css";
import { headerElement } from "../components/header";
import { footerElement } from "../components/footer";
import { menuItems } from "../components/menu-items";

document.querySelector<HTMLDivElement>("#app")!.innerHTML = `
  <header></header>

  <main>
    <section>
      <div class="menu">
          <div class="menu_section-container">
            <h2 class="heading-2">
              Behind each of our cups hides an
              <span class="heading-2 accent">amazing surprise</span>
            </h2>
          </div>
          </div>
          <div id="menu"></div>
    </section>
  </main>

  <footer id="contact"></footer>
`;

const headerEl = document.querySelector<HTMLElement>("header");
const footerEl = document.querySelector<HTMLElement>("#contact");
const menuSection = document.querySelector<HTMLElement>("#menu");

if (!headerEl) {
  throw new Error("Header element not found");
}
if (!footerEl) {
  throw new Error("Footer element not found");
}
if (!menuSection) {
  throw new Error("menuSection element not found");
}

document.addEventListener("DOMContentLoaded", () => {
  headerElement(headerEl);
  footerElement(footerEl);
  menuItems(menuSection);
});
