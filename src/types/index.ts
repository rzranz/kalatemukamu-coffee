export type MenuCategory =
  | "Kopi & Signature"
  | "Freeze & Non-Kopi"
  | "Makanan Utama"
  | "Light Bites";

export interface MenuItem {
  id: string;
  name: string;
  category: MenuCategory;
  price: number;
  description: string;
  tastingNote: string;
  image: string;
  available: boolean;
  featured?: boolean;
  customizable?: boolean;
}

export interface TableSeat {
  id: string;
  code: string;
  name: string;
  zone: "Indoor WFC" | "Taman Outdoor" | "Teras Senja";
  capacity: number;
  status: "available" | "occupied" | "reserved";
}

export interface OrderItemModifiers {
  temp?: "Iced" | "Hot";
  sweetness?: "Normal" | "Less Sugar";
  extraShot?: boolean;
  note?: string;
}

export interface OrderItem {
  menuId: string;
  name: string;
  price: number;
  qty: number;
  modifiers?: OrderItemModifiers;
}

export type OrderStatus = "pending" | "preparing" | "ready" | "completed" | "cancelled";
export type PaymentMethod = "unpaid" | "cash" | "qris" | "transfer";

export interface OrderRecord {
  id: string;
  orderNumber: string;
  tableId: string;
  tableName: string;
  customerName: string;
  items: OrderItem[];
  subtotal: number;
  tax: number;
  total: number;
  status: OrderStatus;
  paymentMethod: PaymentMethod;
  paidAt?: string;
  createdAt: string;
}

export type BookingKind = "Kalatemu Villa" | "Private Gathering" | "WFC & Komunitas";
export type BookingStatus = "pending" | "confirmed" | "cancelled";

export interface VillaEventBooking {
  id: string;
  kind: BookingKind;
  name: string;
  phone: string;
  date: string;
  timeSlot: string;
  guests: number;
  notes?: string;
  status: BookingStatus;
  createdAt: string;
}

export interface StoreInfo {
  name: string;
  tagline: string;
  groupName: string;
  address: string;
  district: string;
  hours: string;
  instagramHandle: string;
  instagramUrl: string;
  grabFoodLabel: string;
  grabFoodUrl: string;
  mapsUrl: string;
  mapsEmbedUrl: string;
  taxRate: number;
}

export interface StoreDatabase {
  store: StoreInfo;
  menu: MenuItem[];
  tables: TableSeat[];
  orders: OrderRecord[];
  events: VillaEventBooking[];
}
