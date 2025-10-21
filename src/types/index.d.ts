export interface IProductItem {
  id: number;
  name: string;
  description: string;
  price: string;
  discountPrice: string;
  category: string;
}

export type CategoryType = "coffee" | "tea" | "dessert";
