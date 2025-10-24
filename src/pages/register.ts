import "../style.css";
import { headerElement } from "../components/header";
import { footerElement } from "../components/footer";

document.querySelector<HTMLDivElement>("#app")!.innerHTML = `
 <header></header>

 <main>
  <section class="register">
    <div class="container">
      <h2 class="heading-2 register_title">Register</h2>
      <form class="register_form" novalidate>
        <div class="register_field-row-1">
          <div class="register_field">
            <label class="register_label body-medium" for="login">Login</label>
            <input class="register_input" type="text" placeholder="Placeholder" id="login" name="login" required />
            <span class="error-message"></span>
          </div>
          <div class="register_field">
            <label class="register_label body-medium" for="password">Password</label>
            <input class="register_input" type="password" placeholder="Placeholder" id="password" name="password" required />
            <span class="error-message"></span>
          </div>
          <div class="register_field">
            <label class="register_label body-medium" for="confirm-password">Confirm Password</label>
            <input class="register_input" type="password" placeholder="Placeholder" id="confirm-password" name="confirm-password" required />
            <span class="error-message"></span>
          </div>
        </div>

        <div class="register_field-row-2">
          <div class="register_field">
            <label class="register_label body-medium" for="city-list">City</label>
            <select class="register_input register_select" name="city-list" id="city-list" required>
              <option class="body-medium register_option" value="">Select a city</option>
              <option class="body-medium register_option" value="new-york">New York</option>
              <option class="body-medium register_option" value="los-angeles">Los Angeles</option>
              <option class="body-medium register_option" value="chicago">Chicago</option>
            </select>
            <span class="error-message"></span>
          </div>
          <div class="register_field">
            <label class="register_label body-medium" for="street">Street</label>
            <select class="register_input register_select" name="street-type" id="street-type" required disabled>
              <option class="body-medium register_option" value="">Select a street</option>
            </select>
            <span class="error-message"></span>
          </div>
          <div class="register_field">
            <label class="register_label body-medium" for="house-number">House number</label>
            <input class="register_input" type="number" placeholder="Placeholder" id="house-number" name="house-number" required />
            <span class="error-message"></span>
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

const streetsData: Record<string, string[]> = {
  "new-york": [
    "Broadway",
    "Fifth Avenue",
    "Madison Avenue",
    "Park Avenue",
    "Wall Street",
    "Houston Street",
    "Canal Street",
    "Bleecker Street",
    "Lexington Avenue",
    "Amsterdam Avenue",
  ],
  "los-angeles": [
    "Hollywood Boulevard",
    "Sunset Boulevard",
    "Wilshire Boulevard",
    "Rodeo Drive",
    "Melrose Avenue",
    "Santa Monica Boulevard",
    "Ventura Boulevard",
    "Mulholland Drive",
    "Beverly Boulevard",
    "La Brea Avenue",
  ],
  chicago: [
    "Michigan Avenue",
    "State Street",
    "Lake Shore Drive",
    "Clark Street",
    "Wacker Drive",
    "Rush Street",
    "Division Street",
    "Halsted Street",
    "Lincoln Avenue",
    "Ashland Avenue",
  ],
};

const form = document.querySelector<HTMLFormElement>(".register_form");
const loginInput = document.querySelector<HTMLInputElement>("#login");
const passwordInput = document.querySelector<HTMLInputElement>("#password");
const confirmPasswordInput =
  document.querySelector<HTMLInputElement>("#confirm-password");
const citySelect = document.querySelector<HTMLSelectElement>("#city-list");
const streetSelect = document.querySelector<HTMLSelectElement>("#street-type");
const houseNumberInput =
  document.querySelector<HTMLInputElement>("#house-number");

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

function validateConfirmPassword(
  password: string,
  confirmPassword: string
): string | null {
  if (!confirmPassword) return "Please confirm your password";
  if (password !== confirmPassword) return "Passwords do not match";
  return null;
}

function validateCity(value: string): string | null {
  if (!value) return "Please select a city";
  return null;
}

function validateStreet(value: string): string | null {
  if (!value) return "Please select a street";
  return null;
}

function validateHouseNumber(value: string): string | null {
  if (!value) return "House number is required";
  const num = parseInt(value);
  if (isNaN(num) || num <= 1) return "House number must be greater than 1";
  return null;
}

if (citySelect && streetSelect) {
  citySelect.addEventListener("change", () => {
    const selectedCity = citySelect.value;
    streetSelect.disabled = !selectedCity;
    streetSelect.innerHTML = '<option value="">Select a street</option>';

    if (selectedCity && streetsData[selectedCity]) {
      streetsData[selectedCity].forEach((street) => {
        const option = document.createElement("option");
        option.value = street.toLowerCase().replace(/\s+/g, "-");
        option.textContent = street;
        option.className = "body-medium register_option";
        streetSelect.appendChild(option);
      });
    }
    clearError(streetSelect);
  });
}

if (loginInput) {
  loginInput.addEventListener("blur", () => {
    const error = validateLogin(loginInput.value);
    if (error) showError(loginInput, error);
  });
  loginInput.addEventListener("focus", () => clearError(loginInput));
}

if (passwordInput) {
  passwordInput.addEventListener("blur", () => {
    const error = validatePassword(passwordInput.value);
    if (error) showError(passwordInput, error);
  });
  passwordInput.addEventListener("focus", () => clearError(passwordInput));
}

if (confirmPasswordInput && passwordInput) {
  confirmPasswordInput.addEventListener("blur", () => {
    const error = validateConfirmPassword(
      passwordInput.value,
      confirmPasswordInput.value
    );
    if (error) showError(confirmPasswordInput, error);
  });
  confirmPasswordInput.addEventListener("focus", () =>
    clearError(confirmPasswordInput)
  );
}

if (citySelect) {
  citySelect.addEventListener("blur", () => {
    const error = validateCity(citySelect.value);
    if (error) showError(citySelect, error);
  });
  citySelect.addEventListener("focus", () => clearError(citySelect));
}

if (streetSelect) {
  streetSelect.addEventListener("blur", () => {
    const error = validateStreet(streetSelect.value);
    if (error) showError(streetSelect, error);
  });
  streetSelect.addEventListener("focus", () => clearError(streetSelect));
}

if (houseNumberInput) {
  houseNumberInput.addEventListener("blur", () => {
    const error = validateHouseNumber(houseNumberInput.value);
    if (error) showError(houseNumberInput, error);
  });
  houseNumberInput.addEventListener("focus", () =>
    clearError(houseNumberInput)
  );
}

if (form) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();

    let isValid = true;

    if (loginInput) {
      const error = validateLogin(loginInput.value);
      if (error) {
        showError(loginInput, error);
        isValid = false;
      }
    }

    if (passwordInput) {
      const error = validatePassword(passwordInput.value);
      if (error) {
        showError(passwordInput, error);
        isValid = false;
      }
    }

    if (confirmPasswordInput && passwordInput) {
      const error = validateConfirmPassword(
        passwordInput.value,
        confirmPasswordInput.value
      );
      if (error) {
        showError(confirmPasswordInput, error);
        isValid = false;
      }
    }

    if (citySelect) {
      const error = validateCity(citySelect.value);
      if (error) {
        showError(citySelect, error);
        isValid = false;
      }
    }

    if (streetSelect) {
      const error = validateStreet(streetSelect.value);
      if (error) {
        showError(streetSelect, error);
        isValid = false;
      }
    }

    if (houseNumberInput) {
      const error = validateHouseNumber(houseNumberInput.value);
      if (error) {
        showError(houseNumberInput, error);
        isValid = false;
      }
    }

    if (isValid) {
      const formData = new FormData(form);
      const data = Object.fromEntries(formData.entries());
      console.log("Form submitted successfully:", data);
      alert("Registration successful!");
      form.reset();
      if (streetSelect) {
        streetSelect.disabled = true;
        streetSelect.innerHTML = '<option value="">Select a street</option>';
      }
    }
  });
}
