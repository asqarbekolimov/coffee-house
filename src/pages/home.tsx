import {
  AboutSection,
  HeroSection,
  MobileSection
} from "@/components/sections";
import { FooterComponent, HeaderComponent } from "@/components/ui";
import type { INavItem } from "@/types";

const HomePage = () => {
  return (
    <>
      <HeaderComponent navItems={headerLinks} />
      <main>
        <HeroSection />
        <AboutSection />
        <MobileSection />
      </main>
      <FooterComponent />
    </>
  );
};

export default HomePage;

const headerLinks: INavItem[] = [
  {
    title: "Favorite coffee",
    path: "#favorite"
  },
  {
    title: "About",
    path: "#mobile"
  },
  {
    title: "Contact us",
    path: "#contact"
  }
];
