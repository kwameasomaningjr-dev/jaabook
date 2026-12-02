import { getBookBySlug, getBookPrice } from "@/lib/books";
import { siteConfig } from "@/config/site";
import type { Book, CartItem } from "@/types/book";

const CART_STORAGE_KEY = "jaabook-cart";
const MAX_QUANTITY = 99;

function sanitizeQuantity(value: unknown): number {
  if (typeof value !== "number" || !Number.isFinite(value)) return 1;
  return Math.min(MAX_QUANTITY, Math.max(1, Math.floor(value)));
}

function resolveFormat(
  book: Book,
  format: unknown
): "physical" | "digital" | undefined {
  if (book.format === "both") {
    return format === "digital" ? "digital" : "physical";
  }
  return undefined;
}

export function normalizeCartData(raw: unknown): CartItem[] {
  if (!Array.isArray(raw)) return [];

  const normalized: CartItem[] = [];

  for (const entry of raw) {
    if (!entry || typeof entry !== "object") continue;
    const candidate = entry as {
      book?: { slug?: unknown; id?: unknown };
      quantity?: unknown;
      selectedFormat?: unknown;
    };

    const slug =
      typeof candidate.book?.slug === "string"
        ? candidate.book.slug
        : typeof candidate.book?.id === "string"
          ? candidate.book.id
          : "";
    if (!slug) continue;

    const authoritativeBook = getBookBySlug(slug);
    if (!authoritativeBook || !authoritativeBook.available) continue;

    const quantity = sanitizeQuantity(candidate.quantity);
    const selectedFormat = resolveFormat(
      authoritativeBook,
      candidate.selectedFormat
    );

    const existing = normalized.find(
      (item) =>
        item.book.id === authoritativeBook.id &&
        (item.selectedFormat ?? undefined) === (selectedFormat ?? undefined)
    );

    if (existing) {
      existing.quantity = Math.min(MAX_QUANTITY, existing.quantity + quantity);
    } else {
      normalized.push({
        book: authoritativeBook,
        quantity,
        selectedFormat,
      });
    }
  }

  return normalized;
}

export function getCart(): CartItem[] {
  if (typeof window === "undefined") return [];
  try {
    const stored = localStorage.getItem(CART_STORAGE_KEY);
    if (!stored) return [];
    return normalizeCartData(JSON.parse(stored));
  } catch {
    return [];
  }
}

export function saveCart(cart: CartItem[]): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
  window.dispatchEvent(new Event("cart-update"));
}

export function addToCart(
  book: Book,
  quantity: number = 1,
  selectedFormat?: "physical" | "digital"
): CartItem[] {
  const authoritativeBook = getBookBySlug(book.slug) ?? book;
  if (!authoritativeBook.available) return getCart();

  const cart = getCart();
  const safeQuantity = sanitizeQuantity(quantity);
  const resolvedFormat = resolveFormat(authoritativeBook, selectedFormat);

  const existingIndex = cart.findIndex(
    (item) =>
      item.book.id === authoritativeBook.id &&
      (item.selectedFormat ?? undefined) === (resolvedFormat ?? undefined)
  );

  if (existingIndex >= 0) {
    cart[existingIndex].quantity = Math.min(
      MAX_QUANTITY,
      cart[existingIndex].quantity + safeQuantity
    );
  } else {
    cart.push({
      book: authoritativeBook,
      quantity: safeQuantity,
      selectedFormat: resolvedFormat,
    });
  }

  saveCart(cart);
  return cart;
}

export function removeFromCart(
  bookId: string,
  selectedFormat?: "physical" | "digital"
): CartItem[] {
  const cart = getCart().filter(
    (item) =>
      !(
        item.book.id === bookId &&
        (item.selectedFormat ?? undefined) === (selectedFormat ?? undefined)
      )
  );
  saveCart(cart);
  return cart;
}

export function updateQuantity(
  bookId: string,
  quantity: number,
  selectedFormat?: "physical" | "digital"
): CartItem[] {
  const cart = getCart();
  const item = cart.find(
    (entry) =>
      entry.book.id === bookId &&
      (entry.selectedFormat ?? undefined) === (selectedFormat ?? undefined)
  );
  if (item) {
    item.quantity = sanitizeQuantity(quantity);
    saveCart(cart);
  }
  return cart;
}

export function updateFormat(
  bookId: string,
  oldFormat: "physical" | "digital" | undefined,
  newFormat: "physical" | "digital"
): CartItem[] {
  const cart = getCart();
  const currentIndex = cart.findIndex(
    (item) =>
      item.book.id === bookId &&
      (item.selectedFormat ?? undefined) === (oldFormat ?? undefined)
  );
  if (currentIndex < 0) return cart;

  const resolvedNewFormat = resolveFormat(cart[currentIndex].book, newFormat);
  if (!resolvedNewFormat) return cart;

  const targetIndex = cart.findIndex(
    (item, index) =>
      index !== currentIndex &&
      item.book.id === bookId &&
      item.selectedFormat === resolvedNewFormat
  );

  if (targetIndex >= 0) {
    cart[targetIndex].quantity = Math.min(
      MAX_QUANTITY,
      cart[targetIndex].quantity + cart[currentIndex].quantity
    );
    cart.splice(currentIndex, 1);
  } else {
    cart[currentIndex].selectedFormat = resolvedNewFormat;
  }

  saveCart(cart);
  return cart;
}

export function clearCartStorage(): void {
  if (typeof window !== "undefined") {
    localStorage.removeItem(CART_STORAGE_KEY);
    window.dispatchEvent(new Event("cart-update"));
  }
}

export function getCartItemUnitPrice(item: CartItem): number {
  return getBookPrice(item.book, item.selectedFormat);
}

export function getCartTotal(cart: CartItem[]): number {
  return cart.reduce(
    (total, item) => total + getCartItemUnitPrice(item) * item.quantity,
    0
  );
}

export function hasPhysicalBooks(cart: CartItem[]): boolean {
  return cart.some(
    (item) =>
      item.book.format === "physical" ||
      (item.book.format === "both" &&
        (item.selectedFormat === "physical" || !item.selectedFormat))
  );
}

export function getPhysicalBookCount(cart: CartItem[]): number {
  return cart.reduce((count, item) => {
    const isPhysical =
      item.book.format === "physical" ||
      (item.book.format === "both" &&
        (item.selectedFormat === "physical" || !item.selectedFormat));
    return isPhysical ? count + item.quantity : count;
  }, 0);
}

export function hasExclusiveBulkDelivery(cart: CartItem[]): boolean {
  return getPhysicalBookCount(cart) >= siteConfig.pricing.bulkDeliveryMinCopies;
}
