export enum ProposalStatus {
  PENDING = 'PENDING',
  ACCEPTED = 'ACCEPTED',
  REJECTED = 'REJECTED',
  NEGOTIATING = 'NEGOTIATING',
}

export enum WorkStatus {
  COMPLETED = 'COMPLETED',
  IN_PROGRESS = 'IN_PROGRESS',
  CANCELLED = 'CANCELLED',
}

export interface Client {
  id: string;
  name: string;
  avatar?: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  category: string;
  pricePerHour: number;
  estimatedHours: number;
  proposalsCount: number;
  isActive: boolean;
  createdAt: string;
}

export interface Proposal {
  id: string;
  serviceName: string;
  description: string;
  client: Client;
  offeredValue: number;
  suggestedValue: number;
  proposedDate: string;
  proposedTime: string;
  location?: string;
  status: ProposalStatus;
  createdAt: string;
}

export interface WorkHistory {
  id: string;
  serviceName: string;
  client: Client;
  value: number;
  completedDate: string;
  status: WorkStatus;
  rating: number;
  comment: string;
}

export interface ProfessionalProfile {
  id: string;
  name: string;
  specialty: string;
  bio: string;
  rating: number;
  totalJobs: number;
  acceptanceRate: number;
  email: string;
  phone?: string;
  joinedDate: string;
}

export interface User {
  id: string;
  email: string;
  password: string;
  profile: ProfessionalProfile;
}

export interface AuthState {
  isAuthenticated: boolean;
  user: User | null;
  loading: boolean;
}
