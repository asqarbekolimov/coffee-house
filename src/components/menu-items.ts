import { API_URL } from "../lib/constants";
import type { CategoryType, IProductItem } from "../types";
import { openMenuModal } from "./modal";

let isLoading = true;
let menuProducts: IProductItem[] = [];

function fetchProducts(): Promise<IProductItem[]> {
  return fetch(`${API_URL}/products`)
    .then((res) => {
      if (!res.ok) {
        throw new Error("Failed to fetch favourites");
      }
      return res.json();
    })
    .then(({ data }) => {
      return data as IProductItem[];
    })
    .catch((error) => {
      console.error("Error fetching favourites:", error);
      isLoading = false;
      return [];
    });
}

export function menuItems(menuElement: HTMLElement): void {
  let activeCategory: CategoryType = "coffee";
  let visibleCount = 4;

  function getInitialVisibleCount(): number {
    const width = window.innerWidth;
    if (width >= 1024) {
      return menuProducts.length; // Desktop - barcha elementlar
    } else if (width >= 768) {
      return 6; // Tablet - 6 ta element
    } else {
      return 4; // Mobile - 4 ta element
    }
  }

  const isRegistered = localStorage.getItem("authToken") !== null;
  console.log(isRegistered);

  function renderMenu(): void {
    const renderProducts = menuProducts.slice(0, visibleCount).map(
      (product) => `
        <div class="menu_item" data-id="${product.id}">
          <div class="menu_item-img-wrapper">
            <img
              class="menu_item-img"
              src="/images/${product.category}-${product.id}.png"
              alt="${product.name}"
            />
          </div>

          <div class="menu_item-text">
            <h3 class="heading-3">${product.name}</h3>
            <p class="body-medium">
              ${product.description}
            </p>

            <div class="cost">
              <div class="heading-3">$${product.price}</div>

              ${
                isRegistered
                  ? `
                
                <div class="discount-price heading-3">$${product.discountPrice}</div>
                `
                  : ""
              }
            </div>
          </div>
        </div>
      `
    );

    menuElement.innerHTML = `
      <div class="container">
        <ul class="tab_list">
          <li class="tab_item${
            activeCategory === "coffee" ? " active" : ""
          }" data-category="coffee">
            <div class="tab_item-icon-bg">
              <img
                class="tab_item-icon"
                src="/icons/coffe-icon.png"
                alt="coffe icon"
              >
            </div>
            <span class="link-button">Coffee</span>
          </li>
          <li class="tab_item${
            activeCategory === "tea" ? " active" : ""
          }" data-category="tea">
            <div class="tab_item-icon-bg">
              <img
                class="tab_item-icon"
                src="/icons/tea.png"
                alt="tea icon"
              >
            </div>
            <span class="link-button">Tea</span>
          </li>
          <li class="tab_item${
            activeCategory === "dessert" ? " active" : ""
          }" data-category="dessert">
            <div class="tab_item-icon-bg">
              <img
                class="tab_item-icon"
                src="/icons/dessert.png"
                alt="dessert icon"
              >
            </div>
            <span class="link-button">Dessert</span>
          </li>
        </ul>

        ${
          isLoading
            ? `<p>Loading...</p>`
            : ` <div class="menu_container">${renderProducts.join("")}</div>`
        }

        ${
          !menuProducts.length
            ? `<p>Something went wrong. Please, refresh the page</p>`
            : ""
        }

        <div class="load_more_btn" style="${
          visibleCount < menuProducts.length ? "display: flex" : "display: none"
        }">
          <img src="/icons/refresh.svg" alt="refresh icon">
        </div>
      </div>
    `;

    const menuItem = document.querySelectorAll<HTMLElement>(".menu_item");
    menuItem.forEach((item) => {
      item.onclick = (): void => {
        const id = item.getAttribute("data-id");
        if (id !== null && id.length > 0) {
          void openMenuModal(id);
        }
      };
    });

    // Load More tugmasi uchun event
    const loadBtn = menuElement.querySelector<HTMLElement>(".load_more_btn");
    if (loadBtn) {
      loadBtn.onclick = (): void => {
        visibleCount = menuProducts.length;
        renderMenu();
      };
    }

    // Tablarni bog'lash
    changeActiveCategory();
  }

  fetchProducts()
    .then((products) => {
      isLoading = false;
      const filteredProducts = products.filter(
        (product) => product.category === activeCategory
      );
      menuProducts = filteredProducts;
      visibleCount = getInitialVisibleCount();
      renderMenu();
    })
    .catch(() => {
      isLoading = false;
      menuElement.innerHTML = "<p>Error loading menu. Please try again.</p>";
    });

  function changeActiveCategory(): void {
    const tabItems = menuElement.querySelectorAll<HTMLElement>(".tab_item");
    tabItems.forEach((tab) => {
      tab.addEventListener("click", () => {
        const selectedCategory = tab.getAttribute(
          "data-category"
        ) as CategoryType;
        if (selectedCategory === activeCategory) return;
        activeCategory = selectedCategory;

        tabItems.forEach((t) => t.classList.remove("active"));
        tab.classList.add("active");

        isLoading = true;
        menuElement.innerHTML = "<p>Loading...</p>";

        fetchProducts()
          .then((products) => {
            isLoading = false;
            const filteredProducts = products.filter(
              (product) => product.category === activeCategory
            );
            menuProducts = filteredProducts;
            visibleCount = getInitialVisibleCount();
            renderMenu();
          })
          .catch(() => {
            isLoading = false;
            menuElement.innerHTML =
              "<p>Error loading menu. Please try again.</p>";
          });
      });
    });
  }
}
