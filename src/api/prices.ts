import { apiClient } from './client';
import type { CurrentPrice } from '../types';

export const getCurrentPrices = async (market?: string): Promise<CurrentPrice[]> => {
  const url = market
    ? `/api/prices/current?market=${encodeURIComponent(market)}`
    : '/api/prices/current';
  const { data } = await apiClient.get<CurrentPrice[]>(url);
  return data;
};