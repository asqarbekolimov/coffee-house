import "../style.css";
import { footerElement } from "../components/footer";
import { headerElement } from "../components/header";

document.querySelector<HTMLDivElement>("#app")!.innerHTML = `
  <header></header>

  <main>
    <section class="login">
      <div class="container">
        <h2 class="heading-2 login_title">Sign In</h2>
        <form class="login_form" id="login_form">
          <div class="login_group">
            <label class="login_label body-medium" for="email">Email</label>
            <input class="login_input" type="email" id="email" name="email" placeholder="Placeholder" />
          </div>
          <div class="login_group">
            <label class="login_label body-medium" for="password">Password</label>
            <input class="login_input" type="password" id="password" name="password" placeholder="Placeholder" />
          </div>
          <button class="login_btn" type="submit">Sign In</button>
        </form>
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

const loginForm = document.getElementById("login_form") as HTMLFormElement;

loginForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const formData = new FormData(loginForm);
  const data = Object.fromEntries(formData.entries());
  console.log(data);
});
