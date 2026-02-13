// Product Order Roles
export enum ProductOrderRoles {
  VIEWER = 'PO.V',
  USER = 'PO.USER',
  ADMIN = 'PO.AD',
}

// Shopping Cart Roles
export enum ShoppingCartRoles {
  VIEW = 'SC.VIEW',
  OPERATIONS = 'SC.OPS',
  DELETE = 'SC.DEL',
}

// Service-specific default roles
export const DEFAULT_ROLES = {
  SHOPPING_CART: ShoppingCartRoles.VIEW,
  PRODUCT_ORDER: ProductOrderRoles.VIEWER,
} as const;
