import { apiRequest } from './apiClient';

/**
 * Contact & Support REST Service
 * Sends support ticket submissions to POST /messages on JSON Server.
 */
export const submitContactMessage = async (messagePayload) => {
  return apiRequest('/messages', {
    method: 'POST',
    body: JSON.stringify({
      ...messagePayload,
      createdAt: new Date().toISOString(),
    }),
  });
};
