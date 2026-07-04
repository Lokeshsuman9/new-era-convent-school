const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

interface RequestOptions extends RequestInit {
  token?: string;
}

const getHeaders = (token?: string) => {
  const headers: HeadersInit = {
    'Content-Type': 'application/json',
  };

  // On client side, grab token from localStorage if not provided explicitly
  const authToken = token || (typeof window !== 'undefined' ? localStorage.getItem('token') : null);

  if (authToken) {
    headers['Authorization'] = `Bearer ${authToken}`;
  }

  return headers;
};

export const apiFetch = async (endpoint: string, options: RequestOptions = {}) => {
  const url = `${API_BASE_URL}${endpoint}`;
  const headers = getHeaders(options.token);

  const config = {
    ...options,
    headers: {
      ...headers,
      ...options.headers,
    },
  };

  try {
    const response = await fetch(url, config);

    // Increment download counter or similar if it's a success text file, etc.
    const contentType = response.headers.get('content-type');
    let data;

    if (contentType && contentType.includes('application/json')) {
      data = await response.json();
    } else {
      data = await response.text();
    }

    if (!response.ok) {
      const errorMessage = data?.message || 'Something went wrong';
      throw new Error(errorMessage);
    }

    return data;
  } catch (error: any) {
    console.error(`API Fetch Error [${endpoint}]:`, error);
    throw error;
  }
};

export const api = {
  get: (endpoint: string, options?: RequestOptions) =>
    apiFetch(endpoint, { method: 'GET', ...options }),

  post: (endpoint: string, body: any, options?: RequestOptions) =>
    apiFetch(endpoint, {
      method: 'POST',
      body: JSON.stringify(body),
      ...options,
    }),

  put: (endpoint: string, body: any, options?: RequestOptions) =>
    apiFetch(endpoint, {
      method: 'PUT',
      body: JSON.stringify(body),
      ...options,
    }),

  delete: (endpoint: string, options?: RequestOptions) =>
    apiFetch(endpoint, { method: 'DELETE', ...options }),

  upload: async (file: File) => {
    const formData = new FormData();
    formData.append('file', file);

    const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
    const headers: any = {};
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    const response = await fetch(`${API_BASE_URL}/media/upload`, {
      method: 'POST',
      body: formData,
      headers,
    });

    const data = await response.json();
    if (!response.ok) {
      throw new Error(data.message || 'File upload failed');
    }

    return data;
  },
};

export const getMediaUrl = (url?: string) => {
  if (!url) return 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&q=80&w=600';
  if (url.startsWith('http://') || url.startsWith('https://')) return url;
  // If it starts with /uploads, point it to the backend server port 5000
  if (url.startsWith('/uploads')) {
    return `http://localhost:5000${url}`;
  }
  // If it's a seed fallback path like /images/...
  return url;
};
