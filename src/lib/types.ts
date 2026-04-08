export type UserRole = "developer" | "buyer";

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  /** Buyer’s assigned apartment */
  apartmentId?: string;
}

export interface Project {
  id: string;
  name: string;
  location?: string;
  /** Street, district, or postal area — for display only */
  addressLine?: string;
}

export interface Apartment {
  id: string;
  projectId: string;
  unitNumber: string;
  type: string;
  squareMeters: number;
  buyerId?: string;
}

export type DocumentCategoryType =
  | "pre-contract"
  | "payment-confirmation"
  | "floor-plan"
  | "technical-description"
  | "equipment-standard";

export interface DocumentItem {
  id: string;
  apartmentId: string;
  title: string;
  category: DocumentCategoryType;
  uploadedAt: string;
  fileName: string;
}

export type PhaseStatus = "pending" | "active" | "completed";

export interface ConstructionPhase {
  id: string;
  projectId: string;
  name: string;
  order: number;
  status: PhaseStatus;
}

export interface UpdateEntry {
  id: string;
  apartmentId: string;
  title: string;
  body: string;
  createdAt: string;
}

export interface MaterialCategory {
  id: string;
  projectId: string;
  name: string;
  order: number;
}

export interface MaterialOption {
  id: string;
  categoryId: string;
  label: string;
  description?: string;
}

export interface BuyerSelection {
  apartmentId: string;
  categoryId: string;
  optionId: string;
}

export interface AppData {
  users: User[];
  projects: Project[];
  apartments: Apartment[];
  documents: DocumentItem[];
  phases: ConstructionPhase[];
  updates: UpdateEntry[];
  materialCategories: MaterialCategory[];
  materialOptions: MaterialOption[];
  buyerSelections: BuyerSelection[];
}
