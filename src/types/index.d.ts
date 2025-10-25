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

export interface IDetaildProduct {
  data: IDetaildProductItem;
}

interface IDetaildProductItem extends IProductItem {
  sizes: ProductSizes[];
  additives: ProductAdditives[];
}

interface ProductSizes {
  size: string;
  s: S;
  m: M;
  l: L;
}

export interface S {
  size: string;
  price: string;
}

export interface M {
  size: string;
  price: string;
  discountPrice: string;
}

export interface L {
  size: string;
  price: string;
}

export interface ProductAdditives {
  name: string;
  price: string;
  discountPrice?: string;
}
