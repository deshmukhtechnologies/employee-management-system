import { apiGet } from '../../shared/api/apiClient.js';

export function getHealth() {
  return apiGet('/health');
}
