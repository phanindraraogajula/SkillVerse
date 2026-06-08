const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';

// ─── Token helpers ────────────────────────────────────────────
export const getToken = () => localStorage.getItem('skillverse_token');
export const setToken = (t: string) => localStorage.setItem('skillverse_token', t);
export const removeToken = () => localStorage.removeItem('skillverse_token');

// ─── Core fetch wrapper ───────────────────────────────────────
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

// ─── Auth ─────────────────────────────────────────────────────
export const authAPI = {
  register: (payload: {
    name: string;
    phone: string;
    email?: string;
    password: string;
    userType: 'worker' | 'customer';
  }) => request<{ success: boolean; token: string; user: any }>('/auth/register', {
    method: 'POST',
    body: JSON.stringify(payload),
  }),

  login: (payload: { email?: string; phone?: string; password: string }) =>
    request<{ success: boolean; token: string; user: any }>('/auth/login', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  sendOTP: (phone: string) =>
    request<{ success: boolean; message: string; otp?: string }>('/auth/send-otp', {
      method: 'POST',
      body: JSON.stringify({ phone }),
    }),

  verifyOTP: (payload: { phone: string; otp: string; name?: string; userType?: string }) =>
    request<{ success: boolean; token: string; user: any }>('/auth/verify-otp', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  me: () => request<{ success: boolean; user: any }>('/auth/me'),
};

// ─── Jobs ─────────────────────────────────────────────────────
export const jobsAPI = {
  getAll: (params?: { category?: string; location?: string }) => {
    const q = new URLSearchParams(params as any).toString();
    return request<{ success: boolean; data: any[] }>(`/jobs${q ? `?${q}` : ''}`);
  },
  getById: (id: string) =>
    request<{ success: boolean; data: any }>(`/jobs/${id}`),
  create: (payload: any) =>
    request<{ success: boolean; data: any }>('/jobs', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  apply: (id: string) =>
    request<{ success: boolean; message: string }>(`/jobs/${id}/apply`, {
      method: 'POST',
    }),
};

// ─── Users ────────────────────────────────────────────────────
export const usersAPI = {
  getWorkers: (params?: { skill?: string; location?: string }) => {
    const q = new URLSearchParams(params as any).toString();
    return request<{ success: boolean; data: any[] }>(`/users/workers${q ? `?${q}` : ''}`);
  },
  getProfile: (id: string) =>
    request<{ success: boolean; data: any }>(`/users/${id}`),
  updateProfile: (payload: any) =>
    request<{ success: boolean; data: any }>('/users/profile', {
      method: 'PUT',
      body: JSON.stringify(payload),
    }),
};

// ─── Messages ─────────────────────────────────────────────────
export const messagesAPI = {
  getConversations: () =>
    request<{ success: boolean; data: any[] }>('/messages/conversations'),
  getMessages: (conversationId: string) =>
    request<{ success: boolean; data: any[] }>(`/messages/${conversationId}`),
  send: (payload: { recipientId: string; content: string }) =>
    request<{ success: boolean; data: any }>('/messages', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
};

// ─── Videos ───────────────────────────────────────────────────
export const videosAPI = {
  getAll: () => request<{ success: boolean; data: any[] }>('/videos'),
  create: (payload: any) =>
    request<{ success: boolean; data: any }>('/videos', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  like: (id: string) =>
    request<{ success: boolean }>(`/videos/${id}/like`, { method: 'POST' }),
};

// ─── Reviews ──────────────────────────────────────────────────
export const reviewsAPI = {
  create: (payload: { workerId: string; rating: number; comment: string; jobId?: string }) =>
    request<{ success: boolean; data: any }>('/reviews', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
};