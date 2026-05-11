export type UserRole = "CUSTOMER" | "VENDOR" | "ADMIN";

export type ProductCategory =
  | "CLOTHING"
  | "VINTAGE"
  | "HOME"
  | "ELECTRONICS"
  | "COLLECTIBLES"
  | "CRAFTS"
  | "FURNITURE"
  | "FOOD"
  | "OTHER";

export type ProductCondition = "NEW" | "LIKE_NEW" | "GOOD" | "FAIR" | "WORN";

export type OrderStatus =
  | "PENDING"
  | "CONFIRMED"
  | "READY_FOR_PICKUP"
  | "DELIVERING"
  | "COMPLETED"
  | "CANCELLED";

export type PickupMethod = "PICKUP" | "DELIVERY";
