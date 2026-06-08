import { apiClient } from './client';
import type { FarmCycle, CreateFarmCycleRequest, RecordHarvestRequest } from '../types';

export const getFarmCycles = async (farmerId: string): Promise<FarmCycle[]> => {
  const { data } = await apiClient.get<FarmCycle[]>(`/api/farms?farmerId=${farmerId}`);
  return data;
};

export const getFarmCycle = async (id: string): Promise<FarmCycle> => {
  const { data } = await apiClient.get<FarmCycle>(`/api/farms/${id}`);
  return data;
};

export const createFarmCycle = async (request: CreateFarmCycleRequest): Promise<{ id: string }> => {
  const { data } = await apiClient.post<{ id: string }>('/api/farms', request);
  return data;
};

export const recordHarvest = async (id: string, request: RecordHarvestRequest): Promise<void> => {
  await apiClient.patch(`/api/farms/${id}/harvest`, request);
};