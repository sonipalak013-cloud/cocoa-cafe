const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

// Get token from localStorage
const getToken = () => localStorage.getItem('token');

// Set token in localStorage
const setToken = (token) => localStorage.setItem('token', token);

// Remove token from localStorage
const removeToken = () => localStorage.removeItem('token');

// Base fetch with auth headers
const fetchWithAuth = async (url, options = {}) => {
  const token = getToken();
  const headers = {
    'Content-Type': 'application/json',
    ...options.headers,
  };

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const response = await fetch(`${API_URL}${url}`, {
    ...options,
    headers,
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || 'Something went wrong');
  }

  return data;
};

// Auth API
export const authAPI = {
  register: async (email, password) => {
    const data = await fetchWithAuth('/auth/register', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
    if (data.token) {
      setToken(data.token);
    }
    return data;
  },

  login: async (email, password) => {
    const data = await fetchWithAuth('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
    if (data.token) {
      setToken(data.token);
    }
    return data;
  },

  logout: () => {
    removeToken();
  },

  verify: async () => {
    try {
      return await fetchWithAuth('/auth/verify');
    } catch (error) {
      removeToken();
      throw error;
    }
  },
};

// Orders API
export const ordersAPI = {
  create: async (orderData) => {
    return await fetchWithAuth('/orders', {
      method: 'POST',
      body: JSON.stringify(orderData),
    });
  },

  getMyOrders: async () => {
    return await fetchWithAuth('/orders/my-orders');
  },

  getOrderById: async (id) => {
    return await fetchWithAuth(`/orders/${id}`);
  },
};

// Menu API
export const menuAPI = {
  getAll: async () => {
    return await fetchWithAuth('/menu');
  },

  getByCategory: async (category) => {
    return await fetchWithAuth(`/menu/category/${category}`);
  },

  search: async (query) => {
    return await fetchWithAuth(`/menu/search?q=${encodeURIComponent(query)}`);
  },
};

// Users API
export const usersAPI = {
  getProfile: async () => {
    return await fetchWithAuth('/users/profile');
  },

  updateProfile: async (profileData) => {
    return await fetchWithAuth('/users/profile', {
      method: 'PATCH',
      body: JSON.stringify(profileData),
    });
  },

  getFavorites: async () => {
    return await fetchWithAuth('/users/favorites');
  },

  addFavorite: async (itemId) => {
    return await fetchWithAuth('/users/favorites', {
      method: 'POST',
      body: JSON.stringify({ itemId }),
    });
  },

  removeFavorite: async (itemId) => {
    return await fetchWithAuth(`/users/favorites/${itemId}`, {
      method: 'DELETE',
    });
  },
};

export { getToken, setToken, removeToken };
