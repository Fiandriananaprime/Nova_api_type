import type {
  ApiError,
  ApiResponse,
  Error,
  ErrorResponse,
  HttpStatusCode,
  NotImplementedCode,
  PaginatedResponse,
  PaginationMeta,
  Product,
  ProductImage,
  ProductInput,
  RegisterRequest,
  User,
  UserRole,
} from "../src/index.js";
import type { ProductCreateRequest, ProductUpdateRequest } from "../src/products/index.js";
import type { LoginResponse } from "../src/auth/index.js";
import type { PaginatedResponse as CommonPaginatedResponse } from "../src/common/index.js";

type Equal<A, B> = (<T>() => T extends A ? 1 : 2) extends <T>() => T extends B ? 1 : 2
  ? true
  : false;
type Assert<T extends true> = T;

type _errorAliases = Assert<Equal<ApiError, Error>>;
type _errorResponseAliases = Assert<Equal<ErrorResponse, Error>>;
type _productCreate = Assert<Equal<ProductCreateRequest, ProductInput>>;
type _productUpdate = Assert<Equal<ProductUpdateRequest, ProductInput>>;
type _paginated = Assert<Equal<PaginatedResponse<User>, CommonPaginatedResponse<User>>>;

const image: ProductImage = { path: "products/store/product/a.jpg", isDefault: true };
const product: Partial<Product> = { id: "p1", name: "Demo", images: [image] };
const input: ProductInput = {
  name: "Demo",
  price: 1000,
  stock: 2,
  status: "active",
  images: [image],
  categoryId: "c1",
  storeName: "Store",
  categoryName: "Cat",
};
const register: RegisterRequest = {
  firstName: "A",
  lastName: "B",
  email: "a@example.com",
  password: "secret",
};
const role: UserRole = "buyer";
const loginResponse: LoginResponse = { user: product as unknown as User };
const paginated: PaginatedResponse<User> = { data: [] };
const response: ApiResponse<Product> = { data: product as Product };
const status: HttpStatusCode = 501;
const code: NotImplementedCode = "NOT_IMPLEMENTED";
const meta: PaginationMeta = { page: 1, limit: 20 };
void [input, register, role, loginResponse, paginated, response, status, code, meta];
