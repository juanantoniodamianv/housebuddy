export type UserRole = "client" | "worker";

export interface UserProfile {
  id: string;
  clerkId: string;
  email: string;
  name: string;
  avatarUrl?: string;
  role: UserRole;
  phone?: string;
  createdAt: string;
  updatedAt: string;
}

export interface WorkerProfile extends UserProfile {
  role: "worker";
  bio?: string;
  skills: string[];
  averageRating: number;
  totalReviews: number;
  isAvailable: boolean;
  serviceArea?: string;
}

export interface ClientProfile extends UserProfile {
  role: "client";
  address?: string;
}
