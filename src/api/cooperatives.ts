import { apiClient } from './client';
import type { CooperativeGroup } from '../types';

export const getCooperative = async (id: string): Promise<CooperativeGroup> => {
  const { data } = await apiClient.get<CooperativeGroup>(`/api/cooperatives/${id}`);
  return data;
};

export const addMember = async (
  cooperativeId: string,
  request: { userId: string; fullName: string; phoneNumber: string }
): Promise<{ memberId: string }> => {
  const { data } = await apiClient.post<{ memberId: string }>(
    `/api/cooperatives/${cooperativeId}/members`, request);
  return data;
};

export const recordContribution = async (
  cooperativeId: string,
  request: { memberId: string; amountNaira: number; cycleMonth: string }
): Promise<{ contributionId: string }> => {
  const { data } = await apiClient.post<{ contributionId: string }>(
    `/api/cooperatives/${cooperativeId}/contributions`, request);
  return data;
};