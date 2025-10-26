import { usePath } from "../lib/utils";

export function headerElement(element: HTMLElement): void {
  element.innerHTML = `
      <div class="container">
        <nav class="nav">
          <div class="logo">
            <a href="index.html">
              <img src="/images/logo.svg" alt="Logo">
            </a>
          </div>
          <ul class="nav_links">
            <li class="nav_link_container">
              <a href="#favorite" class="link-button">Favorite coffee</a>
              <span class="nav_link_underline"></span>
            </li>
            <li class="nav_link_container">
              <a href="#about" class="link-button">About</a>
              <span class="nav_link_underline"></span>
            </li>
            <li class="nav_link_container">
              <a href="#mobile" class="link-button">Mobile app</a>
              <span class="nav_link_underline"></span>
            </li>
            <li class="nav_link_container">
              <a href="#contact" class="link-button">Contact us</a>
              <span class="nav_link_underline"></span>
            </li>
          </ul>

          <div class="nav_right_section">
            ${
              usePath() === "/" || usePath() === "/index.html"
                ? ""
                : `<a href="cart.html" class="cart">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M16.0942 8.36255L17.1455 15.1959C17.3319 16.4074 16.3945 17.5 15.1688 17.5H4.83122C3.60545 17.5 2.66809 16.4074 2.85448 15.1959L3.90576 8.36255C4.05586 7.38689 4.89536 6.66667 5.88251 6.66667H14.1175C15.1046 6.66667 15.9441 7.38689 16.0942 8.36255Z" stroke="#403F3D" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M11.6663 4.16667C11.6663 3.24619 10.9201 2.5 9.99967 2.5C9.0792 2.5 8.33301 3.24619 8.33301 4.16667" stroke="#403F3D" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
              <span class="cart_count link-button">0</span>
            </a>`
            }
            <div class="menu_btn">
              <div class="menu_btn_container">
                <a href="menu.html" class="link-button">Menu</a>
                <img src="/icons/coffe-icon.svg" alt="Coffee Icon">
              </div>
              <span class="link_btn_underline"></span>
            </div>
          </div>
          <div class="mobile_navbar">
            <ul class="nav_links">
              <li class="nav_link_container">
                <a href="#favorite" class="link-button">Favorite coffee</a>
                <span class="nav_link_underline"></span>
              </li>
              <li class="nav_link_container">
                <a href="#about" class="link-button">About</a>
                <span class="nav_link_underline"></span>
              </li>
              <li class="nav_link_container">
                <a href="#mobile" class="link-button">Mobile app</a>
                <span class="nav_link_underline"></span>
              </li>
              <li class="nav_link_container">
                <a href="#contact" class="link-button">Contact us</a>
                <span class="nav_link_underline"></span>
              </li>
            </ul>
            <div class="menu_btn">
              <div class="menu_btn_container">
                <a href="menu.html" class="link-button">Menu</a>
                <img src="/icons/coffe-icon.svg" alt="Coffee Icon">
              </div>
              <span class="link_btn_underline"></span>
            </div>
          </div>
          <div class="burger_menu">
            <span class="buger_item"></span>
            <span class="buger_item"></span>
          </div>
        </nav>
      </div>
  `;
}
