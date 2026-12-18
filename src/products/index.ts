export type {
  Category,
  CategoryAttribute,
  CategoryDetails,
  CategoryInput,
  ProductSpecs,
  ProductImage,
  ProductImageUploadResponse,
  ProductVariant,
  ProductBuyer,
  Product,
  ProductModerationStatus,
  ProductStatus,
  ProductSummary,
  SellerProductSummary,
  ProductInput,
  ProductModerationRequest,
  FavoriteToggleResponse,
  FavoriteProduct,
} from "../types.js";

export type ProductCreateRequest = import("../types.js").ProductInput;
export type ProductUpdateRequest = import("../types.js").ProductInput;
export type ProductImageInput = import("../types.js").ProductImage;
export type ProductImageUploadRequest = {
  path: string;
  isDefault?: boolean;
};
export type ProductFilters = {
  search?: string;
  categoryId?: string;
  minPrice?: number;
  maxPrice?: number;
  minRating?: number;
  onSale?: boolean;
  sort?:
    | "price_asc"
    | "price_desc"
    | "rating"
    | "newest"
    | "relevance"
    | "popularity";
};
