# @Fiandriananaprime/nova_api_type

Shared TypeScript API contracts for the NovaMarket ecosystem.

## Source of truth

The generated types in `src/api.ts` come from the API Gateway OpenAPI contract
(`NovaApiGateway/openapi.yaml`). Do not edit `src/api.ts` by hand.

```bash
npm run generate        # regenerate src/api.ts from the gateway OpenAPI spec
npm run generate:aliases # regenerate src/types.ts aliases
npm run generate:all
npm run typecheck
npm run test
```

## Usage

Install the exact version used by your service:

```json
"@Fiandriananaprime/nova_api_type": "2.0.0"
```

Import shared contracts from the root or from a domain subpath, using type-only
imports:

```ts
import type { Product, ProductInput, ProductImage } from "@Fiandriananaprime/nova_api_type";
import type { LoginRequest, Session } from "@Fiandriananaprime/nova_api_type/auth";
import type { ApiError, PaginatedResponse } from "@Fiandriananaprime/nova_api_type/common";
```

## Domains

| Import path | Domain |
| --- | --- |
| `@Fiandriananaprime/nova_api_type/common` | Errors, responses, pagination, sorting, search, HTTP status codes |
| `@Fiandriananaprime/nova_api_type/auth` | Registration, login, sessions, verification, 2FA, CSRF, roles |
| `@Fiandriananaprime/nova_api_type/users` | Users, profiles, addresses, privacy, consents, buyer preferences |
| `@Fiandriananaprime/nova_api_type/products` | Categories, products, variants, images, moderation, favorites |
| `@Fiandriananaprime/nova_api_type/inventory` | Inventory items, updates, audits |
| `@Fiandriananaprime/nova_api_type/stores` | Stores, seller profiles, business hours, policies, settings, seller applications |
| `@Fiandriananaprime/nova_api_type/reviews` | Reviews, review inputs, moderation |
| `@Fiandriananaprime/nova_api_type/orders` | Carts, cart items, orders, checkout, order status updates |
| `@Fiandriananaprime/nova_api_type/payments` | Payment methods, transactions, summaries, refunds |
| `@Fiandriananaprime/nova_api_type/seller-payments` | Seller balances, payout methods, payouts, seller metrics |
| `@Fiandriananaprime/nova_api_type/delivery` | Delivery states, events, tracking, assignments, agents |
| `@Fiandriananaprime/nova_api_type/promotions` | Promotions and promotion inputs |
| `@Fiandriananaprime/nova_api_type/notifications` | Notifications and notification preferences |
| `@Fiandriananaprime/nova_api_type/administration` | Admin accounts, dashboards, audit logs, platform events and settings |
| `@Fiandriananaprime/nova_api_type/events` | Platform and real-time events |
| `@Fiandriananaprime/nova_api_type/seller` | Seller subscriptions, AI tools, automations, team, API keys, webhooks, integrations |

The root import remains supported for backward compatibility.

## Conventions

- Shared API contracts are defined once in this package. Services and frontends
  must not redefine the same request or response structure locally.
- Prisma models, Fastify internals, React component props and state types stay
  local to their repository.
- Image contracts use `{ path, isDefault }`, where `path` is the Firebase
  Storage full path returned by the frontend upload.
- Unimplemented endpoints answer `501` with `code: "NOT_IMPLEMENTED"`.
- Use `import type` for contract imports.
- Shared packages are installed with an exact version, without `^`, `~` or
  version ranges.

See [MIGRATION.md](./MIGRATION.md) for the 2.0.0 migration notes.
