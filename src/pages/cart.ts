import "../style.css";
import { footerElement } from "../components/footer";
import { headerElement } from "../components/header";

const isRegistered = localStorage.getItem("authToken") !== null;

document.querySelector<HTMLDivElement>("#app")!.innerHTML = `
  <header></header>

  <main>
    <section class="cart">
      <div class="container">
        <h2 class="heading-2 cart_title">Cart</h2>

        ${
          isRegistered
            ? `
          <h1 class="heading-1 accent empty_title">Your Cart is Empty</h1>
          `
            : ``
        }

        <div class="cart_total-container">
          <h3 class="heading-3 cart_item_title">Total:</h3>
          
          <div class="heading-3">$0.00</div>
        </div>

        <div class="button-group">
        ${
          isRegistered
            ? `
          <a href="menu.html">
            <button class="login_btn link-button">Go back shopping</button>
          </a>
          `
            : `
          <a href="login.html">
            <button class="login_btn link-button">Sign In</button>
          </a>
          <a href="register.html">
            <button class="login_btn link-button">Registration</button>
          </a>
          
          `
        }
        </div>
      </div>
    </section>
  </main>

  <footer></footer>
`;

const headerEl = document.querySelector<HTMLElement>("header");
const footerEl = document.querySelector<HTMLElement>("footer");
if (!footerEl) {
  throw new Error("Footer element not found");
}
if (!headerEl) {
  throw new Error("Header element not found");
}
headerElement(headerEl);
footerElement(footerEl);
