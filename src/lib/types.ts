export type Group = "components" | "prebuilt" | "accessories";

export type CategoryId =
  | "cpu"
  | "gpu"
  | "motherboard"
  | "ram"
  | "storage"
  | "psu"
  | "case"
  | "cooling"
  | "gaming-pc"
  | "workstation"
  | "office-pc"
  | "monitor"
  | "keyboard"
  | "mouse"
  | "headset"
  | "webcam";

export interface Category {
  id: CategoryId;
  name: string;
  group: Group;
  /** spec keys shown as filters when this category is selected */
  filters: string[];
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  brand: string;
  category: CategoryId;
  price: number;
  oldPrice?: number;
  stock: number;
  featured?: boolean;
  added: string; // ISO date the product was added to the database, used for "newest" sort
  description: string;
  specs: Record<string, string>;
  images: string[];
}
