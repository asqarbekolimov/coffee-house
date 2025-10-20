import { favouriteSection } from "../components/favourite-section";
import { footerElement } from "../components/footer";
import { headerElement } from "../components/header";
import "../style.css";
document.querySelector<HTMLDivElement>("#app")!.innerHTML = `
  <header></header>

  <main>
    <section class="enjoy">
        <div class="container">
          <div class="hero_content">
            <video
              class="hero_image"
              src="/video/bg-video.mp4"
              autoplay
              muted
              loop
              poster="/images/img-hero.png"
            ></video>

            <div class="hero_info">
              <h1 class="heading-1 hero_title">
                <span class="heading-1 accent">Enjoy</span> premium coffee at
                our charming cafe
              </h1>
              <p class="body-medium">
                With its inviting atmosphere and delicious coffee options, the
                Coffee House Resource is a popular destination for coffee lovers
                and those seeking a warm and inviting space to enjoy their
                favorite beverage.
              </p>
              <a href="menu.html" class="hero_btn">
                <span class="link-button">Menu</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <section class="favorite" id="favorite"></section>

      <section class="about" id="about">
        <div class="container">
          <div class="about_container">
            <h2 class="heading-2">
              Resource is
              <span class="heading-2 accent">the perfect and cozy place</span>
              where you can enjoy a variety of hot beverages, relax, catch up
              with friends, or get some work done.
            </h2>
            <div class="images">
              <div class="column-1">
                <div class="image-wrapper">
                  <img src="/images/about-1.png" alt="About image 1">
                </div>
                <div class="image-wrapper">
                  <img src="/images/about-2.png" alt="About image 2">
                </div>
              </div>
              <div class="column-2">
                <div class="image-wrapper">
                  <img src="/images/about-3.png" alt="About image 3">
                </div>
                <div class="image-wrapper">
                  <img src="/images/about-4.png" alt="About image 4">
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section class="mobile" id="mobile">
        <div class="container">
          <div class="mobile_container">
            <div class="offer">
              <h2 class="heading-2">
                <span class="heading-2 accent">Download</span> our apps to start
                ordering
              </h2>
              <p class="body-medium">
                Download the Resource app today and experience the comfort of
                ordering your favorite coffee from wherever you are
              </p>
              <div class="app_buttons">
                <a href="#" class="app_button">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="28"
                    height="33"
                    viewBox="0 0 28 33"
                    fill="none"
                  >
                    <path
                      d="M22.7073 17.6307C22.6704 13.6324 26.065 11.6872 26.2203 11.5966C24.2977 8.86366 21.3178 8.49026 20.2707 8.46048C17.7679 8.20369 15.3403 9.92062 14.0654 9.92062C12.765 9.92062 10.8017 8.48529 8.68579 8.52747C5.96293 8.56841 3.41566 10.1055 2.0186 12.4923C-0.864579 17.359 1.28572 24.5108 4.04802 28.4446C5.42981 30.3712 7.04444 32.5223 9.15784 32.4466C11.2254 32.3635 11.9978 31.1614 14.4929 31.1614C16.9651 31.1614 17.6903 32.4466 19.8457 32.3983C22.0647 32.3635 23.4618 30.463 24.7952 28.519C26.392 26.3108 27.0333 24.1362 27.0588 24.0245C27.0066 24.0071 22.7493 22.4229 22.7073 17.6307Z"
                      fill="currentColor"
                    />
                    <path
                      d="M18.6357 5.87268C19.7477 4.51675 20.5086 2.67205 20.2974 0.800049C18.6879 0.86952 16.675 1.88554 15.5159 3.21169C14.4903 4.38029 13.5742 6.29571 13.8109 8.097C15.6189 8.2285 17.4753 7.20752 18.6357 5.87268Z"
                      fill="currentColor"
                    />
                  </svg>
                  <div class="app_info-text">
                    <span class="body-caption">Download on the</span>
                    <span class="link-button">App Store</span>
                  </div>
                </a>
                <a href="#" class="app_button">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="36"
                    height="36"
                    viewBox="0 0 36 36"
                    fill="none"
                  >
                    <path
                      d="M3.7558 3.20297C3.39335 3.57289 3.18359 4.14884 3.18359 4.89471V31.4994C3.18359 32.2453 3.39335 32.8212 3.7558 33.1911L3.84525 33.2723L19.1359 18.37V18.0181L3.84525 3.11575L3.7558 3.20297Z"
                      fill="currentColor"
                    />
                    <path
                      d="M26.0776 23.34L20.9863 18.37V18.0181L26.0837 13.0482L26.1979 13.1128L32.2345 16.4617C33.9573 17.4121 33.9573 18.976 32.2345 19.9324L26.1979 23.2753L26.0776 23.34Z"
                      fill="currentColor"
                    />
                    <path
                      d="M25.2733 24.2007L20.0617 19.1195L4.68164 34.1166C5.25384 34.7031 6.18695 34.7737 7.24807 34.1873L25.2733 24.2007Z"
                      fill="currentColor"
                    />
                    <path
                      d="M25.2733 12.1876L7.24807 2.20103C6.18695 1.62058 5.25384 1.69125 4.68164 2.27772L20.0617 17.2688L25.2733 12.1876Z"
                      fill="currentColor"
                    />
                  </svg>
                  <div class="app_info-text">
                    <span class="body-caption">Get it on</span>
                    <span class="link-button">Google Play</span>
                  </div>
                </a>
              </div>
            </div>
            <img src="/images/mobile-screens.png" alt="mobile">
          </div>
        </div>
      </section>
  </main>


  <footer id="contact"></footer>
`;

const headerEl = document.querySelector<HTMLElement>("header");
const footerEl = document.querySelector<HTMLElement>("#contact");
const favouriteEl = document.querySelector<HTMLElement>("#favorite");

if (!headerEl) {
  throw new Error("Header element not found");
}
if (!footerEl) {
  throw new Error("Footer element not found");
}
if (!favouriteEl) {
  throw new Error("Favourite section element not found");
}

document.addEventListener("DOMContentLoaded", () => {
  headerElement(headerEl);
  footerElement(footerEl);
  favouriteSection(favouriteEl);
});
