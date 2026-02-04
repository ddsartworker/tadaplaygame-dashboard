import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check for existing token on mount
    const token = localStorage.getItem('tadaplay_token');
    const userData = localStorage.getItem('tadaplay_user');

    if (token && userData) {
      try {
        setUser(JSON.parse(userData));
      } catch {
        localStorage.removeItem('tadaplay_token');
        localStorage.removeItem('tadaplay_user');
      }
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    // Simulate API call - replace with real API
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        // Demo users
        const users = {
          'admin@tadaplaygame.it': {
            id: 1,
            name: 'Admin TadaPlay',
            email: 'admin@tadaplaygame.it',
            role: 'admin',
          },
          'user@example.com': {
            id: 2,
            name: 'Giulio Furo',
            email: 'user@example.com',
            role: 'user',
          },
        };

        const foundUser = users[email];
        if (foundUser && password === 'demo123') {
          const token = 'demo_jwt_token_' + Date.now();
          localStorage.setItem('tadaplay_token', token);
          localStorage.setItem('tadaplay_user', JSON.stringify(foundUser));
          setUser(foundUser);
          resolve(foundUser);
        } else {
          reject(new Error('Credenziali non valide'));
        }
      }, 800);
    });
  };

  const logout = () => {
    localStorage.removeItem('tadaplay_token');
    localStorage.removeItem('tadaplay_user');
    setUser(null);
  };

  const isAdmin = user?.role === 'admin';
  const isAuthenticated = !!user;

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        login,
        logout,
        isAdmin,
        isAuthenticated,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
