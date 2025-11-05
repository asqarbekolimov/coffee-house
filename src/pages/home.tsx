import { HeaderComponent } from "@/components/ui";
import type { INavItem } from "@/types";

const HomePage = () => {
  return (
    <>
      <HeaderComponent navItems={headerLinks} />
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
