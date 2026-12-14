export function productId(product) {
  return product?._id || product?.id;
}

export function productName(product) {
  return product?.name || product?.title || "Untitled product";
}

export function productImage(product) {
  return product?.image || product?.thumbnail || product?.images?.[0] || "";
}

export function productCategory(product) {
  return product?.category?.name || product?.category || "Other";
}

export function money(value) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 2
  }).format(Number(value) || 0);
}
