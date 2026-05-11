export const VENDOR_SETUP_FEE = 35000; // R350 in cents
export const DEFAULT_COMMISSION_RATE = 0.1; // 10%

export const GARDEN_ROUTE_TOWNS = [
  "Mossel Bay",
  "George",
  "Wilderness",
  "Sedgefield",
  "Knysna",
  "Plettenberg Bay",
] as const;

export const PRODUCT_CATEGORIES = [
  { value: "CLOTHING", label: "Clothing" },
  { value: "VINTAGE", label: "Vintage" },
  { value: "HOME", label: "Home & Living" },
  { value: "ELECTRONICS", label: "Electronics" },
  { value: "COLLECTIBLES", label: "Collectibles" },
  { value: "CRAFTS", label: "Crafts & Handmade" },
  { value: "FURNITURE", label: "Furniture" },
  { value: "FOOD", label: "Food & Drink" },
  { value: "OTHER", label: "Other" },
] as const;

export const PRODUCT_CONDITIONS = [
  { value: "NEW", label: "New" },
  { value: "LIKE_NEW", label: "Like New" },
  { value: "GOOD", label: "Good" },
  { value: "FAIR", label: "Fair" },
  { value: "WORN", label: "Worn" },
] as const;

export const MIN_PRODUCT_IMAGES = 3;
export const MAX_PRODUCT_IMAGES = 8;
