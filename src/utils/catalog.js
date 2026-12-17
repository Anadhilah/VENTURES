export function readStored(key, fallback) {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
}

export function money(amount) {
  return `GH₵${Number(amount).toLocaleString("en-GH", {
    minimumFractionDigits: Number.isInteger(Number(amount)) ? 0 : 2,
    maximumFractionDigits: 2
  })}`;
}

export function productPrice(item, variantName = "") {
  const variant = (item.variants || []).find((entry) => entry.name === variantName);
  return variant ? variant.price : item.price;
}
