import { API_URL } from "../lib/constants";
import { useCreateQuery, useGetQueryParam } from "../lib/utils";
import type { IDetaildProduct } from "../types";

const productId = useGetQueryParam("modal");

export async function openMenuModal(id: string): Promise<void> {
  const queryParams = useCreateQuery(id);
  const selectedProductId = queryParams.split("modal=", 2)[1];

  const modalElement = document.createElement("div");
  modalElement.classList.add("modal");

  modalElement.innerHTML = `
    <div class="modal_content">
      <span class="modal_close">&times;</span>
      <div class="modal_loading">
        <p>Loading...</p>
      </div>
    </div>
  `;

  document.body.appendChild(modalElement);

  const modalRemove = (): void => {
    window.history.replaceState({}, "", window.location.pathname);
    modalElement.remove();
  };

  modalElement.querySelector(".modal_close")!.addEventListener("click", () => {
    modalRemove();
  });

  modalElement.addEventListener("click", (event) => {
    if (event.target === modalElement) {
      modalRemove();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      modalRemove();
    }
  });

  try {
    const { data } = await fetchProductDetails(selectedProductId);
    console.log("Product data:", data);

    modalElement.innerHTML = `
      <div class="modal_content">
        <span class="modal_close">&times;</span>
        <div class="modal_info">
          <img src="/images/${data.category}-${data.id}.png" alt="${
      data.name
    }" />
          <div class="modal_info-cont">
            <div class="modal_heading">
              <h3 class="heading-3">${data.name}</h3>
              <p class="body-medium">${data.description}</p>
            </div>
            <div class="modal_sizes">
              <div class="body-medium">Size</div>
              <ul class="tab_list">
                ${Object.entries(data.sizes)
                  .map(([key, value]) => {
                    return `
                  <li class="tab_item" data-category="dessert">
                    <div class="tab_item-icon-bg">
                      <span class="tab_item-icon">${key}</span>
                    </div>
                    <span class="link-button">${value.size}</span>
                  </li>
                  `;
                  })
                  .join("")}
                
              </ul>
            </div>
            <div class="modal_additives">
              <div class="body-medium">Additives</div>
              <ul class="tab_list">
                ${Object.entries(data.additives)
                  .map(([key, value]) => {
                    return `
                  <li class="tab_item" data-category="dessert">
                    <div class="tab_item-icon-bg">
                      <span class="tab_item-icon">${Number(key) + 1}</span>
                    </div>
                    <span class="link-button">${value.name}</span>
                  </li>
                  `;
                  })
                  .join("")}
                
              </ul>
            </div>
            <div class="total_container">
              <div class="total_item">
                <h3 class="total_item-name heading-3">Total</h3>
                <div class="total_item-price heading-3">$${data.price}</div>
              </div>
            </div>

            <button class="add_to_cart link-button">Add to cart</button>
        </div>
      </div>
    `;

    modalElement
      .querySelector(".modal_close")!
      .addEventListener("click", () => {
        modalRemove();
      });

    modalElement.addEventListener("click", (event) => {
      if (event.target === modalElement) {
        modalRemove();
      }
    });
  } catch (error) {
    console.error(error);

    modalElement.innerHTML = `
      <div class="modal_content">
        <span class="modal_close">&times;</span>
        <div class="modal_error">
          <p>Something went wrong. Please, try again</p>
        </div>
      </div>
    `;

    modalElement
      .querySelector(".modal_close")!
      .addEventListener("click", () => {
        modalRemove();
      });

    modalElement.addEventListener("click", (event) => {
      if (event.target === modalElement) {
        modalRemove();
      }
    });
  }
}

async function fetchProductDetails(id: string): Promise<IDetaildProduct> {
  const response = await fetch(`${API_URL}/products/${id}`);
  if (!response.ok) throw new Error("Failed to fetch product details");
  const data = (await response.json()) as IDetaildProduct;
  return data;
}

if (productId !== null && productId.length > 0) {
  openMenuModal(productId).catch(console.error);
}
