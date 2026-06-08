const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';

export const getToken = () => localStorage.getItem('skillverse_token');
export const setToken = (t: string) => localStorage.setItem('skillverse_token', t);
export const removeToken = () => localStorage.removeItem('skillverse_token');

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const token = getToken();
  const res = await fetch(`${BASE_URL}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    },
    ...options,
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || 'Request failed');
  return data;
}

export const authAPI = {
  register: (payload: any) => request<any>('/auth/register', { method: 'POST', body: JSON.stringify(payload) }),
  login: (payload: any) => request<any>('/auth/login', { method: 'POST', body: JSON.stringify(payload) }),
  sendOTP: (phone: string) => request<any>('/auth/send-otp', { method: 'POST', body: JSON.stringify({ phone }) }),
  verifyOTP: (payload: any) => request<any>('/auth/verify-otp', { method: 'POST', body: JSON.stringify(payload) }),
  me: () => request<any>('/auth/me'),
};

export const jobsAPI = {
  getAll: (params?: any) => {
    const q = new URLSearchParams(params).toString();
    return request<any>(`/jobs${q ? `?${q}` : ''}`);
  },
  getById: (id: string) => request<any>(`/jobs/${id}`),
  create: (payload: any) => request<any>('/jobs', { method: 'POST', body: JSON.stringify(payload) }),
  apply: (id: string) => request<any>(`/jobs/${id}/apply`, { method: 'POST' }),
};

export const usersAPI = {
  getWorkers: (params?: any) => {
    const q = new URLSearchParams(params).toString();
    return request<any>(`/users/workers${q ? `?${q}` : ''}`);
  },
  getProfile: (id: string) => request<any>(`/users/${id}`),
  updateProfile: (payload: any) => request<any>('/users/profile', { method: 'PUT', body: JSON.stringify(payload) }),
};

export const messagesAPI = {
  getConversations: () => request<any>('/messages/conversations'),
  getMessages: (id: string) => request<any>(`/messages/${id}`),
  send: (payload: any) => request<any>('/messages', { method: 'POST', body: JSON.stringify(payload) }),
};

export const videosAPI = {
  getAll: () => request<any>('/videos'),
  create: (payload: any) => request<any>('/videos', { method: 'POST', body: JSON.stringify(payload) }),
  like: (id: string) => request<any>(`/videos/${id}/like`, { method: 'POST' }),
};

export const reviewsAPI = {
  create: (payload: any) => request<any>('/reviews', { method: 'POST', body: JSON.stringify(payload) }),
};