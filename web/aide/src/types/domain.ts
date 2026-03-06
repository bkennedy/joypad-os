export type BookingMode = "asap" | "scheduled";
export type BookingStatus =
  | "draft"
  | "requested"
  | "matched"
  | "accepted"
  | "in_progress"
  | "completed"
  | "canceled";

export type Booking = {
  id: string;
  category: string;
  mode: BookingMode;
  status: BookingStatus;
  memberBudgetCents: number;
  helperBaseRateCents?: number;
  city: string;
  approximateLat?: number;
  approximateLng?: number;
};

export type UserRole = "member" | "helper" | "admin" | "support";

export type UserProfile = {
  id: string;
  role: UserRole;
  displayName: string;
  rating: number;
  verifiedIdentity: boolean;
};

export type PayoutPreference = "weekly" | "instant_cashout";
