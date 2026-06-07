export interface Product {
  id: string;
  name: string;
  category: Category;
  description: string;
  price: number;
  images: string[];
  ingredients: string[];
  storage: string;
  allergens: string[];
  productionCost: number;
  packagingCost: number;
  operatingCost: number;
}

export type Category =
  | "Bread"
  | "Cookies"
  | "Brownies"
  | "Cupcakes"
  | "Cinnamon Rolls"
  | "Seasonal Specials";

export interface Location {
  id: string;
  name: string;
  subtitle: string;
  address: string;
  hours: string;
  description: string;
}

export interface ContactForm {
  name: string;
  email: string;
  question?: string;
}

export interface OrderForm {
  name: string;
  email: string;
  phone: string;
  date: string;
  eventType: string;
  guests: number;
  message: string;
}
