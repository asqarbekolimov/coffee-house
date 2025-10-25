export interface IProductItem {
  id: number;
  name: string;
  description: string;
  price: string;
  discountPrice: string;
  category: string;
}

export type CategoryType = "coffee" | "tea" | "dessert";

export interface IRegisterFormData {
  city: string;
  confirmPassword: string;
  houseNumber: number;
  login: string;
  password: string;
  paymentMethod: "cash" | "card";
  street: string;
}

export interface ILoginFormData {
  login: string;
  password: string;
}
