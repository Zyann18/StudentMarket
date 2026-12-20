export type UserRole = "buyer" | "seller" | "admin";

export type AccountStatus = "active" | "restricted";

export type VerificationStatus = "pending" | "approved" | "rejected";

export type ProductCategory =
  | "Electronics"
  | "Fashion"
  | "Books"
  | "Stationery"
  | "Food & Drinks"
  | "Accessories"
  | "Other";

export type OrderStatus =
  | "pending"
  | "accepted"
  | "processing"
  | "completed"
  | "cancelled";

export type ReportStatus =
  | "pending"
  | "under_review"
  | "resolved"
  | "rejected";

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  studyProgram: string;
  faculty: string;
  studentId: string;
  phone: string;
  status: AccountStatus;
  storeId?: string;
  joinedAt: string;
}

export interface SellerStore {
  id: string;
  ownerUserId: string;
  ownerName: string;
  name: string;
  description: string;
  categoryFocus: ProductCategory;
  contactPhone: string;
  contactEmail: string;
  pickupLocation: string;
  verificationStatus: VerificationStatus;
  rejectionReason?: string;
  rating: number;
  completedOrders: number;
  submittedAt: string;
  accentColor: string;
  imageUrl?: string;
  documentNames: string[];
  verificationHistory: Array<{
    date: string;
    action: string;
    note: string;
  }>;
}

export interface Product {
  id: string;
  sellerId: string;
  name: string;
  description: string;
  price: number;
  category: ProductCategory;
  stock: number;
  isAvailable: boolean;
  condition: "New" | "Like New" | "Good (Used)";
  rating: number;
  reviewCount: number;
  isFeatured?: boolean;
  accentColor: string;
  imageUrl?: string;
  createdAt: string;
}

export interface Order {
  id: string;
  sellerId: string;
  buyerUserId: string;
  buyerName: string;
  productId: string;
  productName: string;
  quantity: number;
  unitPrice: number;
  status: OrderStatus;
  pickupNote: string;
  createdAt: string;
}

export interface Conversation {
  id: string;
  buyerUserId: string;
  buyerName: string;
  sellerId: string;
  storeName: string;
  productName: string;
  lastMessage: string;
  lastMessageAt: string;
  unreadCount: number;
}

export interface ChatMessage {
  id: string;
  conversationId: string;
  senderUserId: string;
  senderName: string;
  text: string;
  sentAt: string;
  isFromBuyer: boolean;
}

export interface Review {
  id: string;
  productId: string;
  userId: string;
  userName: string;
  rating: number;
  comment: string;
  createdAt: string;
}

export interface Report {
  id: string;
  reporterUserId: string;
  reporterName: string;
  productId: string;
  productName: string;
  storeName: string;
  reason: string;
  description: string;
  status: ReportStatus;
  adminNotes?: string;
  createdAt: string;
}
