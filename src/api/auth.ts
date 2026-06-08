import { apiClient } from './client';
import type { TokenRequest, TokenResponse } from '../types';

export const getToken = async (request: TokenRequest): Promise<TokenResponse> => {
  const { data } = await apiClient.post<TokenResponse>('/api/auth/token', request);
  return data;
};