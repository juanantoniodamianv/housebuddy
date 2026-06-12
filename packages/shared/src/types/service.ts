export type ServiceCategory =
  | "cleaning"
  | "plumbing"
  | "electrical"
  | "painting"
  | "gardening"
  | "moving"
  | "carpentry"
  | "other";

export type PricingType = "hourly" | "fixed";

export interface Service {
  id: string;
  workerId: string;
  title: string;
  description: string;
  category: ServiceCategory;
  pricingType: PricingType;
  price: number;
  currency: string;
  estimatedDuration?: number;
  images: string[];
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface CreateServiceDto {
  title: string;
  description: string;
  category: ServiceCategory;
  pricingType: PricingType;
  price: number;
  estimatedDuration?: number;
}

export interface UpdateServiceDto extends Partial<CreateServiceDto> {
  isActive?: boolean;
}
