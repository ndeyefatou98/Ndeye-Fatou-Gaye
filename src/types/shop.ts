export type CurrencyCode = 'XOF' | 'EUR';

export type ProductCategory =
  | 'Fruits frais'
  | 'Cueillettes sauvages'
  | 'Paniers Diaspora'
  | 'Édition Export';

export type SortOption = 'featured' | 'price-asc' | 'price-desc';

export type OrderStatus =
  | 'pending'
  | 'preparing'
  | 'delivering'
  | 'delivered'
  | 'cancelled';

export type PaymentStatus = 'awaiting_payment' | 'paid' | 'cod';

export interface ProductVariant {
  id: string;
  label: string;
  weightLabel: string;
  swatchHex: string;
  priceDeltaXof?: number;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  wolofName: string;
  category: ProductCategory;
  origin: string;
  seasonText: string;
  priceXof: number;
  statusText: string;
  shortDescription: string;
  story: string;
  harvestWindow: string;
  packingDetails: string;
  imageSrc?: string;
  imageAlt: string;
  isExportBoxVisual?: boolean;
  inStock?: boolean;
  variants: ProductVariant[];
}

export interface ProductCatalogOverride {
  productId: string;
  inStock: boolean;
  priceXofOverride: number;
  badgeOverride: string;
  updatedBy: string;
  updatedAt?: unknown;
}

export interface CartItem {
  productId: string;
  variantId: string;
  quantity: number;
  maturityLabel?: string;
}

export interface ShippingDetails {
  buyerType: 'diaspora' | 'local';
  senderName: string;
  senderWhatsapp: string;
  recipientName: string;
  recipientPhone: string;
  deliveryZone: string;
  addressDetails: string;
  giftNote: string;
  paymentMethod: 'wave' | 'orange-money' | 'card' | 'cod';
}

export interface OrderLineItem {
  name: string;
  variantLabel: string;
  quantity: number;
  unitPriceXof: number;
}

export interface OrderConfirmation {
  orderId?: string;
  orderNumber: string;
  createdAt: string;
  buyerType: 'diaspora' | 'local';
  senderName: string;
  senderWhatsapp: string;
  recipientName: string;
  recipientPhone: string;
  deliveryZone: string;
  paymentMethod: ShippingDetails['paymentMethod'];
  paymentStatus?: PaymentStatus;
  status?: OrderStatus;
  paymentMode?: 'gateway' | 'manual_whatsapp';
  checkoutUrl?: string;
  persistedOnline?: boolean;
  subtotalXof: number;
  shippingXof: number;
  totalXof: number;
  items: OrderLineItem[];
}

export interface FirestoreOrder {
  id: string;
  orderNumber: string;
  customerUid: string;
  buyerType: 'diaspora' | 'local';
  senderName: string;
  senderWhatsapp: string;
  recipientName: string;
  recipientPhone: string;
  deliveryZone: string;
  addressDetails: string;
  giftNote: string;
  paymentMethod: ShippingDetails['paymentMethod'];
  paymentStatus: PaymentStatus;
  status: OrderStatus;
  subtotalXof: number;
  shippingXof: number;
  totalXof: number;
  items: OrderLineItem[];
  proofPhotoUrl: string;
  adminNote: string;
  createdAtMs: number;
}

export interface OrderTrackingRecord {
  orderNumber: string;
  orderId: string;
  customerUid: string;
  buyerType: 'diaspora' | 'local';
  deliveryZone: string;
  paymentMethod: ShippingDetails['paymentMethod'];
  paymentStatus: PaymentStatus;
  status: OrderStatus;
  itemCount: number;
  totalXof: number;
  proofPhotoUrl: string;
  statusNote: string;
  createdAtMs: number;
  updatedAtMs: number;
}

export interface AssistantMessage {
  id: string;
  role: 'user' | 'assistant';
  sourceType?: 'text' | 'audio';
  detectedLanguage?: string;
  originalTranscript?: string;
  frenchText: string;
  wolofText: string;
  recommendedProductIds?: string[];
  timestamp: string;
}
