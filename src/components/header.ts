export function headerElement(element: HTMLElement): void {
  element.innerHTML = `
      <div class="container">
        <nav class="nav">
          <div class="logo">
            <a href="#">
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
          <div class="menu_btn">
            <div class="menu_btn_container">
              <a href="menu.html" class="link-button">Menu</a>
              <img src="/icons/coffe-icon.svg" alt="Coffee Icon">
            </div>
            <span class="link_btn_underline"></span>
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
