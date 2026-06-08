export interface TokenRequest {
  userId: string;
  role: string;
}

export interface TokenResponse {
  token: string;
}

export interface FarmCycle {
  id: string;
  farmerId: string;
  species: string;
  stockedQuantity: number;
  pondSizeSqm: number;
  stockedAt: string;
  expectedHarvestAt: string | null;
  status: 'Active' | 'Harvested' | 'Lost';
  createdAt: string;
}

export interface CreateFarmCycleRequest {
  farmerId: string;
  species: string;
  stockedQuantity: number;
  pondSizeSqm: number;
  stockedAt: string;
  expectedHarvestAt?: string;
}

export interface RecordHarvestRequest {
  harvestedWeightKg: number;
  salePricePerKg: number;
  harvestedAt: string;
}

export interface CooperativeGroup {
  id: string;
  name: string;
  description: string;
  treasurerMemberId: string;
  status: string;
  totalBalanceNaira: number;
  memberCount: number;
  contributionCount: number;
  pendingWithdrawals: number;
  createdAt: string;
  members: Member[];
  recentContributions: Contribution[];
}

export interface Member {
  id: string;
  userId: string;
  fullName: string;
  phoneNumber: string;
  status: string;
  joinedAt: string;
}

export interface Contribution {
  id: string;
  memberId: string;
  amountNaira: number;
  cycleMonth: string;
  status: string;
  recordedAt: string;
}

export interface CurrentPrice {
  market: string;
  commodity: string;
  priceNairaPerKg: number;
  priceDate: string;
  confidenceScore: number;
}