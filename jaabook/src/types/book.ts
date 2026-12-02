export interface Book {
  id: string;
  slug: string;
  title: string;
  author: string;
  price: number;
  format: "physical" | "digital" | "both";
  coverImage: string;
  description: string;
  available: boolean;
  category: "business" | "gospel" | "children";
}

export interface CartItem {
  book: Book;
  quantity: number;
  selectedFormat?: "physical" | "digital";
}

export type PaymentMethod = "momo" | "bank" | "cod";

export interface OrderFormData {
  name: string;
  phone: string;
  deliveryLocation: string;
  paymentMethod: PaymentMethod;
  paymentReference?: string;
  referenceId?: string;
}
