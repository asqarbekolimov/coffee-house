import "../style.css";
import { footerElement } from "../components/footer";
import { headerElement } from "../components/header";
import type { ILoginFormData } from "../types";
import { API_URL } from "../lib/constants";
import { saveToken, getUserProfile } from "../lib/auth";

document.querySelector<HTMLDivElement>("#app")!.innerHTML = `
  <header></header>

  <main>
    <section class="login">
      <div class="container">
        <h2 class="heading-2 login_title">Sign In</h2>
        <form class="login_form" id="login_form" novalidate>
          <div class="login_group">
            <label class="login_label body-medium" for="login">Login</label>
            <input class="login_input" type="text" id="login" name="login" placeholder="Placeholder" required />
            <span class="error-message"></span>
          </div>
          <div class="login_group">
            <label class="login_label body-medium" for="password">Password</label>
            <input class="login_input" type="password" id="password" name="password" placeholder="Placeholder" required />
            <span class="error-message"></span>
          </div>
          <button class="login_btn link-button" type="submit">Sign In</button>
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
const loginInput = loginForm.querySelector<HTMLInputElement>("#login");
const passwordInput = loginForm.querySelector<HTMLInputElement>("#password");
const loginButton = document.querySelector<HTMLButtonElement>(".login_btn");

async function loginUser(data: ILoginFormData): Promise<void> {
  if (loginButton !== null) {
    loginButton.disabled = true;
    loginButton.textContent = "Loading...";
  }

  try {
    const response = await fetch(`${API_URL}/auth/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ ...data }),
    });

    if (!response.ok) {
      const errorData = (await response.json()) as { error?: string };
      showError(loginInput!, errorData?.error ?? "Incorrect login or password");
      showError(
        passwordInput!,
        errorData?.error ?? "Incorrect login or password"
      );

      console.log(errorData);

      if (loginButton !== null) {
        loginButton.disabled = false;
        loginButton.textContent = "Sign In";
      }
      return;
    }

    const result = (await response.json()) as {
      data?: {
        access_token?: string;
        user?: {
          id: number;
          login: string;
          city: string;
          street: string;
          houseNumber: number;
          paymentMethod: string;
          createdAt: string;
        };
      };
    };

    if (
      result.data?.access_token !== undefined &&
      result.data.access_token.length > 0
    ) {
      saveToken(result.data.access_token);

      const userProfile = await getUserProfile(result.data.access_token);
      console.log("User profile:", userProfile);
    }

    window.location.href = "/menu";
  } catch (error) {
    console.error("Error during login:", error);

    if (loginButton !== null) {
      loginButton.disabled = false;
      loginButton.textContent = "Sign In";
    }
  }
}

function showError(
  input: HTMLInputElement | HTMLSelectElement,
  message: string
): void {
  input.classList.add("input-error");
  const errorSpan = input.parentElement?.querySelector(".error-message");
  if (errorSpan) {
    errorSpan.textContent = message;
    errorSpan.classList.add("visible");
  }
}

function clearError(input: HTMLInputElement | HTMLSelectElement): void {
  input.classList.remove("input-error");
  const errorSpan = input.parentElement?.querySelector(".error-message");
  if (errorSpan) {
    errorSpan.textContent = "";
    errorSpan.classList.remove("visible");
  }
}

function validateLogin(value: string): string | null {
  if (!value) return "Login is required";
  if (value.length < 3) return "Login must be at least 3 characters";
  if (!/^[A-Za-z]/.test(value)) return "Login must start with a letter";
  if (!/^[A-Za-z]+$/.test(value)) return "Only English letters are allowed";
  return null;
}

function validatePassword(value: string): string | null {
  if (!value) return "Password is required";
  if (value.length < 6) return "Password must be at least 6 characters";
  if (!/[!@#$%^&*(),.?":{}|<>]/.test(value))
    return "Password must contain at least 1 special character";
  return null;
}

if (loginInput) {
  loginInput.addEventListener("blur", () => {
    const error = validateLogin(loginInput.value);
    if (error!) showError(loginInput, error);
  });
  loginInput.addEventListener("focus", () => clearError(loginInput));
}

if (passwordInput) {
  passwordInput.addEventListener("blur", () => {
    const error = validatePassword(passwordInput.value);
    if (error!) showError(passwordInput, error);
  });
  passwordInput.addEventListener("focus", () => clearError(passwordInput));
}

loginForm.addEventListener("submit", (event) => {
  event.preventDefault();

  let isValid = true;

  if (loginInput) {
    const error = validateLogin(loginInput.value);
    if (error !== null) {
      showError(loginInput, error);
      isValid = false;
    }
  }

  if (passwordInput) {
    const error = validatePassword(passwordInput.value);
    if (error !== null) {
      showError(passwordInput, error);
      isValid = false;
    }
  }

  if (isValid) {
    const formData = new FormData(loginForm);
    const data = Object.fromEntries(formData.entries());
    void loginUser(data as { login: string; password: string });
    loginForm.reset();
  }
});
