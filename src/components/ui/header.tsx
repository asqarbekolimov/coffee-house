import type { INavItem } from "@/types";
import { Link } from "react-router-dom";

type HeaderProps = {
  navItems: INavItem[];
};

const Header = ({ navItems }: HeaderProps) => {
  return (
    <div className="container">
      <nav className="nav">
        <div className="logo">
          <Link to="/">
            <img src="/images/logo.svg" alt="Logo" />
          </Link>
        </div>
        <ul className="nav_links">
          {navItems.map((nav) => (
            <li className="nav_link_container" key={nav.path}>
              <Link to={nav.path} className="link-button">
                {nav.title}
              </Link>
              <span className="nav_link_underline"></span>
            </li>
          ))}
        </ul>

        <div className="nav_right_section">
          <div className="menu_btn">
            <div className="menu_btn_container">
              <Link to="/menu" className="link-button">
                Menu
              </Link>
              <img src="/icons/coffe-icon.svg" alt="Coffee Icon" />
            </div>
            <span className="link_btn_underline"></span>
          </div>
        </div>
        <div className="mobile_navbar">
          <ul className="nav_links">
            <li className="nav_link_container">
              <a href="#favorite" className="link-button">
                Favorite coffee
              </a>
              <span className="nav_link_underline"></span>
            </li>
            <li className="nav_link_container">
              <a href="#about" className="link-button">
                About
              </a>
              <span className="nav_link_underline"></span>
            </li>
            <li className="nav_link_container">
              <a href="#mobile" className="link-button">
                Mobile app
              </a>
              <span className="nav_link_underline"></span>
            </li>
            <li className="nav_link_container">
              <a href="#contact" className="link-button">
                Contact us
              </a>
              <span className="nav_link_underline"></span>
            </li>
          </ul>
          <div className="menu_btn">
            <div className="menu_btn_container">
              <a href="menu.html" className="link-button">
                Menu
              </a>
              <img src="/icons/coffe-icon.svg" alt="Coffee Icon" />
            </div>
            <span className="link_btn_underline"></span>
          </div>
        </div>
        <div className="burger_menu">
          <span className="buger_item"></span>
          <span className="buger_item"></span>
        </div>
      </nav>
    </div>
  );
};

export default Header;
