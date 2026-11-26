import React, { createContext, useContext, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';

interface User {
  id: string;
  email: string;
  name: string;
}

interface AuthContextType {
  user: User | null;
  loading: boolean;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const WEBSITE_URL = import.meta.env.VITE_WEBSITE_URL || 'http://localhost:8080';

function getHashParams(): Record<string, string> {
  const hash = window.location.hash.substring(1);
  const params: Record<string, string> = {};
  for (const part of hash.split('&')) {
    const [key, val] = part.split('=');
    if (key && val) params[key] = decodeURIComponent(val);
  }
  return params;
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    authenticateUser();
  }, []);

  const authenticateUser = async () => {
    const hashParams = getHashParams();
    const accessToken = hashParams['token'];
    const refreshToken = hashParams['refresh'];

    if (accessToken && refreshToken) {
      try {
        const { error } = await supabase.auth.setSession({
          access_token: accessToken,
          refresh_token: refreshToken,
        });

        if (error) {
          console.error('Session error:', error);
          throw error;
        }

        window.location.hash = '';
        navigate('/', { replace: true });
      } catch (error) {
        console.error('Authentication failed:', error);
        toast.error('Error de autenticación');
        redirectToLogin();
        return;
      }
    }

    // Check for existing session
    try {
      const { data: { session } } = await supabase.auth.getSession();

      if (!session) {
        redirectToLogin();
        return;
      }

      const { data: { user: authUser } } = await supabase.auth.getUser();

      if (authUser) {
        setUser({
          id: authUser.id,
          email: authUser.email || '',
          name: authUser.user_metadata?.full_name || authUser.email || 'User',
        });
      } else {
        redirectToLogin();
      }
    } catch (error) {
      console.error('Auth error:', error);
      redirectToLogin();
    } finally {
      setLoading(false);
    }
  };

  const redirectToLogin = () => {
    if (WEBSITE_URL) {
      window.location.href = `${WEBSITE_URL}/auth`;
    } else {
      console.error('VITE_WEBSITE_URL not configured');
    }
  };

  const logout = async () => {
    await supabase.auth.signOut();
    setUser(null);
    toast.success('Sesión cerrada');
    if (WEBSITE_URL) {
      window.location.href = WEBSITE_URL;
    }
  };

  return (
    <AuthContext.Provider value={{ user, loading, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
