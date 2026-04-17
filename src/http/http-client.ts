import axios from 'axios';
import axiosRetry from 'axios-retry';

export const http = axios.create({
  timeout: 8000, // 5-10s
});

axiosRetry(http, {
  retries: 3,
  retryDelay: retryCount => {
    // backoff: 500ms, 1000ms, 2000ms
    return Math.min(500 * 2 ** (retryCount - 1), 4000);
  },
  retryCondition: error => {
    // retry якщо timeout / network / або 5xx
    return (
      axiosRetry.isNetworkOrIdempotentRequestError(error) ||
      error.code === 'ECONNABORTED' ||
      (error.response?.status ?? 0) >= 500
    );
  },
});
