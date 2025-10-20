import { API_URL } from "../lib/constants";
import type { IFavouritesItem } from "../types";

function fetchFavourites(): Promise<IFavouritesItem[]> {
  return fetch(`${API_URL}/products/favorites`)
    .then((res) => {
      if (!res.ok) {
        throw new Error("Failed to fetch favourites");
      }
      return res.json();
    })
    .then(({ data }) => {
      return data as IFavouritesItem[];
    })
    .catch((error) => {
      console.error("Error fetching favourites:", error);
      return [];
    });
}

export function favouriteSection(element: HTMLElement): void {
  element.innerHTML = `<p>Loading favourites...</p>`;

  fetchFavourites()
    .then((favourites) => {
      if (!favourites.length) {
        element.innerHTML = `<p>No favourite products found.</p>`;
        return;
      }

      let currentIndex = 0;

      const renderFavProducts = favourites
        .map(
          (item, index) => `
            <div class="slider_item ${index === currentIndex ? "active" : ""}">
                  <img
                    src="/images/coffee-slider-${item.id}.png"
                    alt="${item.name}"
                  >
                  <div class="slider_item-info">
                    <h3 class="heading-3">${item.name}</h3>
                    <p class="body-medium">${item.description}</p>
                    <span class="heading-3">${item.price}</span>
                  </div>
                </div>
          `
        )
        .join("");

      element.innerHTML = `
        <div class="container">
          <div class="favorite_container">
            <div class="favorite_header">
              <h2 class="heading-2">
                Choose your
                <span class="heading-2 accent">favorite</span> coffee
              </h2>
            </div>
            <div class="slider_container">
              <div class="slider_button" id="slider-left-btn">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="14"
                  height="14"
                  viewBox="0 0 14 14"
                  fill="none"
                >
                  <path
                    d="M13.5 7H1M1 7L7 1M1 7L7 13"
                    stroke="currentColor"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </svg>
              </div>

              <div class="slider_inner">
                ${renderFavProducts}
                
              </div>
              <div class="slider_button" id="slider-right-btn">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="14"
                  height="14"
                  viewBox="0 0 14 14"
                  fill="none"
                >
                  <path
                    d="M1 7H13.5M13.5 7L7.5 1M13.5 7L7.5 13"
                    stroke="currentColor"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </svg>
              </div>
            </div>
            <div class="slider_status">
              ${favourites
                .map(
                  (_, i) =>
                    `<span class="slider_status-item ${
                      i === 0 ? "active" : ""
                    }"></span>`
                )
                .join("")}
            </div>
          </div>
        </div>
      `;
      const sliderItems = element.querySelectorAll(".slider_item");
      const dots = element.querySelectorAll(".slider_status-item");
      let autoSlideInterval: number;

      function updateSlider(index: number): void {
        sliderItems.forEach((slider, idx) =>
          slider.classList.toggle("active", idx === index)
        );
        dots.forEach((dot, i) => dot.classList.toggle("active", i === index));
      }

      function nextSlide(): void {
        currentIndex = (currentIndex + 1) % sliderItems.length;
        updateSlider(currentIndex);
      }

      function startAutoSlide(): void {
        autoSlideInterval = window.setInterval(nextSlide, 5000);
      }

      function resetAutoSlide(): void {
        clearInterval(autoSlideInterval);
        startAutoSlide();
      }

      element
        .querySelector("#slider-right-btn")
        ?.addEventListener("click", () => {
          currentIndex = (currentIndex + 1) % sliderItems.length;
          updateSlider(currentIndex);
          resetAutoSlide();
        });

      element
        .querySelector("#slider-left-btn")
        ?.addEventListener("click", () => {
          currentIndex =
            (currentIndex - 1 + sliderItems.length) % sliderItems.length;
          updateSlider(currentIndex);
          resetAutoSlide();
        });

      updateSlider(currentIndex);
      startAutoSlide();
    })
    .catch((error) => {
      console.error("Rendering error:", error);
      element.innerHTML = `<p>Error loading favourites.</p>`;
    });
}
