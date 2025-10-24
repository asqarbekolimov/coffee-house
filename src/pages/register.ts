import "../style.css";
import { headerElement } from "../components/header";
import { footerElement } from "../components/footer";

// ...existing code...

document.querySelector<HTMLDivElement>("#app")!.innerHTML = `
 <header></header>

 <main>
  <section class="register">
    <div class="container">
      <h2 class="heading-2 register_title">Register</h2>
      <form class="register_form">
        <div class="register_field-row-1">
          <div class="register_field">
            <label class="register_label body-medium" for="login">Login</label>
            <input class="register_input" type="text" placeholder="Placeholder" id="login" name="login" />
          </div>
          <div class="register_field">
            <label class="register_label body-medium" for="password">Password</label>
            <input class="register_input" type="password" placeholder="Placeholder" id="password" name="password" />
          </div>
          <div class="register_field">
            <label class="register_label body-medium" for="confirm-password">Confirm Password</label>
            <input class="register_input" type="password" placeholder="Placeholder" id="confirm-password" name="confirm-password" />
          </div>
        </div>

        <div class="register_field-row-2">
          <div class="register_field">
            <label class="register_label body-medium" for="city-list">City</label>
            <select class="register_input register_select" name="city-list" id="city-list">
              <option class="body-medium register_option" value="">Select a city</option>
              <option class="body-medium register_option" value="new-york">New York</option>
              <option class="body-medium register_option" value="los-angeles">Los Angeles</option>
              <option class="body-medium register_option" value="chicago">Chicago</option>
            </select>
          </div>
          <div class="register_field">
            <label class="register_label body-medium" for="street">Street</label>
            <select class="register_input register_select" name="street-type" id="street-type">
              <option class="body-medium register_option" value="">Select a street</option>
              <option class="body-medium register_option" value="avenue">Avenue</option>
              <option class="body-medium register_option" value="boulevard">Boulevard</option>
            </select>
          </div>
          <div class="register_field">
            <label class="register_label body-medium" for="house-number">House number</label>
            <input class="register_input" type="number" placeholder="Placeholder" id="house-number" name="house-number" pattern="[0-9]*" />
          </div>
          <div class="register_field-pay">
            <div class="register_label body-medium">Pay by</div>
            <input class="register_input" type="radio" placeholder="Placeholder" id="payment-method-cash" name="payment-method" value="cash" checked />
            <label class="register_label body-medium" for="payment-method-cash">Cash</label>
            <input class="register_input" type="radio" placeholder="Placeholder" id="payment-method-card" name="payment-method" value="card" />
            <label class="register_label body-medium" for="payment-method-card">Card</label>
          </div>
        </div>

        <button class="button-primary register_button link-button" type="submit">Registration</button>

      </form>
    </div>
  </section>
 </main>

 <footer id="contact"></footer>
`;

// ...existing code...

const headerEl = document.querySelector<HTMLElement>("header");
const footerEl = document.querySelector<HTMLElement>("#contact");

if (!footerEl) {
  throw new Error("Footer element not found");
}

if (!headerEl) {
  throw new Error("Header element not found");
}

headerElement(headerEl);
footerElement(footerEl);

const form = document.querySelector<HTMLFormElement>(".register_form");

form?.addEventListener("submit", (event) => {
  event.preventDefault();

  const formData = new FormData(form);
  const data = Object.fromEntries(formData.entries());

  console.log("Form submitted:", data);
});
