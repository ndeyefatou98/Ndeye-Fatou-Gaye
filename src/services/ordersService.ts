import {
  collection,
  doc,
  getDoc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  Timestamp,
  where,
  writeBatch,
} from 'firebase/firestore';
import {
  ADMIN_BOOTSTRAPPED_EMAIL,
  auth,
  db,
  handleFirestoreError,
  OperationType,
} from '../firebase';
import {
  FirestoreOrder,
  OrderLineItem,
  OrderStatus,
  OrderTrackingRecord,
  PaymentStatus,
  ProductCatalogOverride,
  ShippingDetails,
} from '../types/shop';

const TRACKING_CODE_REGEX = /^SD-[0-9]{4}-[A-Z0-9]{4}$/;

export function isValidTrackingCodeFormat(code: string): boolean {
  return TRACKING_CODE_REGEX.test(code.trim().toUpperCase());
}

export function generateTrackingCode(): string {
  const digits = Math.floor(1000 + Math.random() * 9000);
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let suffix = '';
  for (let i = 0; i < 4; i++) {
    suffix += chars[Math.floor(Math.random() * chars.length)];
  }
  return `SD-${digits}-${suffix}`;
}

function clampString(value: string, maxLen: number): string {
  return value.trim().slice(0, maxLen);
}

function toTimestampMs(val: unknown): number {
  if (val instanceof Timestamp) {
    return val.toMillis();
  }
  if (typeof val === 'string') {
    const parsed = Date.parse(val);
    return Number.isNaN(parsed) ? Date.now() : parsed;
  }
  return Date.now();
}

export async function checkIsAdminUser(
  uid: string,
  email: string | null | undefined,
  emailVerified: boolean,
): Promise<boolean> {
  if (!emailVerified) return false;
  if (email && email.toLowerCase() === ADMIN_BOOTSTRAPPED_EMAIL) {
    return true;
  }
  const path = `admins/${uid}`;
  try {
    const snap = await getDoc(doc(db, 'admins', uid));
    return snap.exists();
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
  }
}

export async function saveOrderToFirestore(params: {
  orderNumber: string;
  customerUid: string;
  details: ShippingDetails;
  subtotalXof: number;
  shippingXof: number;
  totalXof: number;
  items: OrderLineItem[];
}): Promise<string> {
  const {
    orderNumber,
    customerUid,
    details,
    subtotalXof,
    shippingXof,
    totalXof,
    items,
  } = params;

  const orderRef = doc(collection(db, 'orders'));
  const trackingRef = doc(db, 'order_tracking', orderNumber);
  const paymentStatus: PaymentStatus =
    details.paymentMethod === 'cod' ? 'cod' : 'awaiting_payment';

  const boundedItems = items.slice(0, 20).map((item) => ({
    name: clampString(item.name, 100),
    variantLabel: clampString(item.variantLabel, 80),
    quantity: Math.max(1, Math.min(10, Math.round(item.quantity))),
    unitPriceXof: Math.max(0, Math.round(item.unitPriceXof)),
  }));

  const itemCount = boundedItems.reduce((sum, item) => sum + item.quantity, 0);

  const batch = writeBatch(db);

  batch.set(orderRef, {
    orderNumber,
    customerUid,
    buyerType: details.buyerType,
    senderName: clampString(details.senderName, 80),
    senderWhatsapp: clampString(details.senderWhatsapp, 32),
    recipientName: clampString(details.recipientName, 80),
    recipientPhone: clampString(details.recipientPhone, 32),
    deliveryZone: clampString(details.deliveryZone, 120),
    addressDetails: clampString(details.addressDetails, 240),
    giftNote: clampString(details.giftNote, 300),
    paymentMethod: details.paymentMethod,
    paymentStatus,
    status: 'pending' as OrderStatus,
    subtotalXof: Math.round(subtotalXof),
    shippingXof: Math.round(shippingXof),
    totalXof: Math.round(subtotalXof) + Math.round(shippingXof),
    items: boundedItems,
    proofPhotoUrl: '',
    adminNote: '',
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });

  batch.set(trackingRef, {
    orderNumber,
    orderId: orderRef.id,
    customerUid,
    buyerType: details.buyerType,
    deliveryZone: clampString(details.deliveryZone, 120),
    paymentMethod: details.paymentMethod,
    paymentStatus,
    status: 'pending' as OrderStatus,
    itemCount: Math.max(1, Math.min(200, itemCount)),
    totalXof: Math.round(totalXof),
    proofPhotoUrl: '',
    statusNote: '',
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });

  try {
    await batch.commit();
    return orderRef.id;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `orders/${orderRef.id}`);
  }
}

export async function lookupOrderTracking(
  trackingCode: string,
): Promise<OrderTrackingRecord | null> {
  const normalized = trackingCode.trim().toUpperCase();
  if (!isValidTrackingCodeFormat(normalized)) {
    return null;
  }
  const path = `order_tracking/${normalized}`;
  try {
    const snap = await getDoc(doc(db, 'order_tracking', normalized));
    if (!snap.exists()) return null;
    const data = snap.data();
    return {
      orderNumber: String(data.orderNumber ?? normalized),
      orderId: String(data.orderId ?? ''),
      customerUid: String(data.customerUid ?? ''),
      buyerType: data.buyerType === 'local' ? 'local' : 'diaspora',
      deliveryZone: String(data.deliveryZone ?? ''),
      paymentMethod: data.paymentMethod ?? 'wave',
      paymentStatus: data.paymentStatus ?? 'awaiting_payment',
      status: data.status ?? 'pending',
      itemCount: Number(data.itemCount ?? 1),
      totalXof: Number(data.totalXof ?? 0),
      proofPhotoUrl: String(data.proofPhotoUrl ?? ''),
      statusNote: String(data.statusNote ?? ''),
      createdAtMs: toTimestampMs(data.createdAt),
      updatedAtMs: toTimestampMs(data.updatedAt),
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
  }
}

export async function fetchCustomerOrders(
  uid: string,
): Promise<OrderTrackingRecord[]> {
  const path = 'order_tracking';
  try {
    const q = query(
      collection(db, 'order_tracking'),
      where('customerUid', '==', uid),
      limit(25),
    );
    const snap = await getDocs(q);
    return snap.docs
      .map((d) => {
        const data = d.data();
        return {
          orderNumber: String(data.orderNumber ?? d.id),
          orderId: String(data.orderId ?? ''),
          customerUid: String(data.customerUid ?? ''),
          buyerType: (data.buyerType === 'local' ? 'local' : 'diaspora') as
            | 'local'
            | 'diaspora',
          deliveryZone: String(data.deliveryZone ?? ''),
          paymentMethod: data.paymentMethod ?? 'wave',
          paymentStatus: data.paymentStatus ?? 'awaiting_payment',
          status: data.status ?? 'pending',
          itemCount: Number(data.itemCount ?? 1),
          totalXof: Number(data.totalXof ?? 0),
          proofPhotoUrl: String(data.proofPhotoUrl ?? ''),
          statusNote: String(data.statusNote ?? ''),
          createdAtMs: toTimestampMs(data.createdAt),
          updatedAtMs: toTimestampMs(data.updatedAt),
        };
      })
      .sort((a, b) => b.createdAtMs - a.createdAtMs);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function adminFetchOrders(): Promise<FirestoreOrder[]> {
  const path = 'orders';
  try {
    const q = query(
      collection(db, 'orders'),
      orderBy('createdAt', 'desc'),
      limit(50),
    );
    const snap = await getDocs(q);
    return snap.docs.map((d) => {
      const data = d.data();
      return {
        id: d.id,
        orderNumber: String(data.orderNumber ?? ''),
        customerUid: String(data.customerUid ?? ''),
        buyerType: data.buyerType === 'local' ? 'local' : 'diaspora',
        senderName: String(data.senderName ?? ''),
        senderWhatsapp: String(data.senderWhatsapp ?? ''),
        recipientName: String(data.recipientName ?? ''),
        recipientPhone: String(data.recipientPhone ?? ''),
        deliveryZone: String(data.deliveryZone ?? ''),
        addressDetails: String(data.addressDetails ?? ''),
        giftNote: String(data.giftNote ?? ''),
        paymentMethod: data.paymentMethod ?? 'wave',
        paymentStatus: data.paymentStatus ?? 'awaiting_payment',
        status: data.status ?? 'pending',
        subtotalXof: Number(data.subtotalXof ?? 0),
        shippingXof: Number(data.shippingXof ?? 0),
        totalXof: Number(data.totalXof ?? 0),
        items: Array.isArray(data.items) ? (data.items as OrderLineItem[]) : [],
        proofPhotoUrl: String(data.proofPhotoUrl ?? ''),
        adminNote: String(data.adminNote ?? ''),
        createdAtMs: toTimestampMs(data.createdAt),
      };
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function adminUpdateOrderStatus(params: {
  orderId: string;
  orderNumber: string;
  status: OrderStatus;
  paymentStatus: PaymentStatus;
  proofPhotoUrl: string;
  adminNote: string;
}): Promise<void> {
  const { orderId, orderNumber, status, paymentStatus, proofPhotoUrl, adminNote } =
    params;

  const cleanPhotoUrl = clampString(proofPhotoUrl, 500);
  if (cleanPhotoUrl && !cleanPhotoUrl.startsWith('https://')) {
    throw new Error('La URL de preuve photo doit commencer par https://');
  }

  const orderRef = doc(db, 'orders', orderId);
  const trackingRef = doc(db, 'order_tracking', orderNumber);
  const batch = writeBatch(db);

  batch.update(orderRef, {
    status,
    paymentStatus,
    proofPhotoUrl: cleanPhotoUrl,
    adminNote: clampString(adminNote, 300),
    updatedAt: serverTimestamp(),
  });

  batch.update(trackingRef, {
    status,
    paymentStatus,
    proofPhotoUrl: cleanPhotoUrl,
    statusNote: clampString(adminNote, 240),
    updatedAt: serverTimestamp(),
  });

  try {
    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `orders/${orderId}`);
  }
}

export async function fetchCatalogOverrides(): Promise<
  Record<string, ProductCatalogOverride>
> {
  const path = 'products_catalog';
  try {
    const snap = await getDocs(query(collection(db, 'products_catalog'), limit(50)));
    const map: Record<string, ProductCatalogOverride> = {};
    snap.docs.forEach((d) => {
      const data = d.data();
      const productId = String(data.productId ?? d.id);
      map[productId] = {
        productId,
        inStock: Boolean(data.inStock ?? true),
        priceXofOverride: Number(data.priceXofOverride ?? 0),
        badgeOverride: String(data.badgeOverride ?? ''),
        updatedBy: String(data.updatedBy ?? ''),
        updatedAt: data.updatedAt,
      };
    });
    return map;
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function adminUpsertProductOverride(params: {
  productId: string;
  inStock: boolean;
  priceXofOverride: number;
  badgeOverride: string;
}): Promise<void> {
  const uid = auth.currentUser?.uid;
  if (!uid) {
    throw new Error('Connexion administrateur requise.');
  }
  const path = `products_catalog/${params.productId}`;
  try {
    await setDoc(doc(db, 'products_catalog', params.productId), {
      productId: params.productId,
      inStock: Boolean(params.inStock),
      priceXofOverride: Math.max(0, Math.min(1000000, Math.round(params.priceXofOverride))),
      badgeOverride: clampString(params.badgeOverride, 40),
      updatedBy: uid,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}
