# Migration to 2.0.0

`@Fiandriananaprime/nova_api_type@2.0.0` is a major release organized by
business domain.

## Changes

### New import paths

Every domain now has a dedicated subpath export (`common`, `auth`, `users`,
`products`, `inventory`, `stores`, `reviews`, `orders`, `payments`,
`seller-payments`, `delivery`, `promotions`, `notifications`, `administration`,
`events`, `seller`). The root import `@Fiandriananaprime/nova_api_type` still
exports all public contracts.

### Type changes

- `ProductImage` replaces the inline `{ url, isDefault }` image shape with
  `{ path, isDefault }`. `Product.images`, `ProductBuyer.images`,
  `ProductInput.images` and `ProductImageUploadResponse` use this contract.
- Added `ProductCreateRequest`, `ProductUpdateRequest`, `ProductImageInput`,
  `ProductImageUploadRequest`, `ProductFilters`, `InventoryUpdateRequest`,
  `OrderFilters` and `ReviewResponse` aliases.
- Added common contracts: `ApiError`, `ErrorResponse`, `ApiResponse<T>`,
  `PaginatedResponse<T>`, `PaginationQuery`, `SortOrder`, `SortParam`,
  `SearchQuery`, `HttpStatusCode`, `Identifier`, `UUID`,
  `NOT_IMPLEMENTED_CODE`.
- Added auth contracts: `LoginResponse`, `RegisterResponse`.
- `AdminSettings` is an alias of `PlatformSettings`; `AdminNotificationPrefs`
  is an alias of `NotificationPrefs`; `AddPaymentMethodRequest` is an alias of
  `CreatePaymentMethodRequest`.

### Removed types

No previously exported type was removed. Previously generated aliases for
OpenAPI schemas that are no longer present (`AdminSettings` and
`AdminNotificationPrefs`) are kept as compatibility aliases above.

### Renamed types

No existing type was renamed.

### Required / optional property changes

The OpenAPI contract regenerated for this release adds the new endpoint
schemas already present in `NovaApiGateway/openapi.yaml` (seller
subscriptions, AI tools, automations, team, API keys, webhooks, integrations,
delivery summaries). Existing property optionality is unchanged except for the
image shape, where `path` and `isDefault` are required on `ProductImage`.

## Migration steps

1. Set the exact dependency version in every TypeScript consumer:

   ```json
   "@Fiandriananaprime/nova_api_type": "2.0.0"
   ```

2. Update the lockfile and install dependencies.
3. Replace local API contract definitions with imports from this package.
4. Replace image contracts `{ url, isDefault }` with `{ path, isDefault }`.
5. Remove local copies of shared contracts.
6. Run the consumer typecheck and build.
