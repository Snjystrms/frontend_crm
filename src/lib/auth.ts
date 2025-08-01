// Simple client-side auth utilities

type User = {
  id: string;
  email: string;
  name: string;
  role: string;
};

export const login = async (email: string, password: string): Promise<User> => {
  // In a real app, this would be an API call to your backend
  return new Promise((resolve) => {
    // Simulate API call
    setTimeout(() => {
      // For demo purposes, accept any non-empty email/password
      if (email && password) {
        const user = {
          id: '1',
          email,
          name: email.split('@')[0],
          role: 'admin',
        };
        // Store user in localStorage for demo purposes
        // In a real app, use HTTP-only cookies or secure storage
        localStorage.setItem('user', JSON.stringify(user));
        document.cookie = `auth-token=demo-token; path=/; max-age=86400`; // 24 hours
        resolve(user);
      } else {
        throw new Error('Invalid credentials');
      }
    }, 1000);
  });
};

export const logout = (): void => {
  // Clear user data
  localStorage.removeItem('user');
  document.cookie = 'auth-token=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT';
  // Redirect to login
  if (typeof window !== 'undefined') {
    window.location.href = '/login';
  }
};

export const getCurrentUser = (): User | null => {
  if (typeof window === 'undefined') return null;
  
  const userStr = localStorage.getItem('user');
  if (!userStr) return null;
  
  try {
    return JSON.parse(userStr);
  } catch {
    return null;
  }
};

export const isAuthenticated = (): boolean => {
  if (typeof document === 'undefined') return false;
  
  // Check for auth token in cookies
  const token = document.cookie
    .split('; ')
    .find(row => row.startsWith('auth-token='))
    ?.split('=')[1];
  
  return !!token;
};
