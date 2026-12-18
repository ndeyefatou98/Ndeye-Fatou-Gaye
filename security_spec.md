# Security Specification — SANDIKA délices Firestore Rules

## 1. Data Invariants
1. **PII Isolation**: Customer phone numbers, sender/recipient names, and delivery addresses live strictly inside `/orders/{orderId}` and are NEVER exposed to unauthenticated callers or non-owners.
2. **Public Lookup Safety**: `/order_tracking/{trackingCode}` contains zero PII and allows `get` only on exact 12-char `^SD-[0-9]{4}-[A-Z0-9]{4}$` codes (`list` is strictly restricted to admins or `resource.data.customerUid == request.auth.uid`).
3. **Atomic Tracking Pair**: Creating `/order_tracking/{trackingCode}` requires `existsAfter` + `getAfter` verifying the matching `/orders/{orderId}` exists with identical `orderNumber` and `customerUid == request.auth.uid`.
4. **Verified Identity**: All client writes require `request.auth != null` and `request.auth.token.email_verified == true`.
5. **Privilege Integrity**: Only the bootstrapped verified admin (`gaye74435@gmail.com`) or UIDs listed in `/admins/{uid}` can manage `/products_catalog`, fulfill orders, attach proof photos, or list all orders.

## 2. Dirty Dozen Adversarial Payloads (Must Return PERMISSION_DENIED)
1. Unauthenticated `create` on `/orders/order1`.
2. Verified user `create` on `/orders/order1` with `customerUid: "other_uid"` (identity spoofing).
3. Verified user `create` on `/orders/order1` with extra ghost field `isPaidByAdmin: true` (shadow field injection).
4. Verified user `create` on `/orders/order1` with `status: "delivered"` instead of `"pending"` (state shortcutting).
5. Verified user `create` on `/orders/order1` with fake `createdAt` not equal to `request.time` (timestamp spoofing).
6. Verified user `get` or `list` on `/orders` owned by another user (PII blanket read).
7. Non-admin verified user `update` on `/orders/order1` changing `totalXof` or `paymentStatus` (price/payment tampering).
8. Non-admin verified user `update` on `/orders/order1` trying to cancel when status is already `"delivering"` (terminal/in-flight state bypass).
9. Verified user `create` on `/order_tracking/SD-1234-ABCD` without matching `/orders/{orderId}` in the same batch (`existsAfter`/`getAfter` failure).
10. Unauthenticated `list` on `/order_tracking` (collection scraping).
11. Unverified email matching admin email (`email_verified: false`) trying to `create` `/products_catalog/mangue-kent-senegal` (email spoofing).
12. Non-admin user trying to `create` `/admins/{selfUid}` to escalate privileges.
