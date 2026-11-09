import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { supabase, authService, isSupabaseConfigured } from '../lib/supabase';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [session, setSession] = useState(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(true);
  const [isConfigured] = useState(isSupabaseConfigured);

  // Verify server-side role in public.admin_users
  const verifyAdminRole = useCallback(async (userId) => {
    if (!userId) {
      setIsAdmin(false);
      return false;
    }
    const adminConfirmed = await authService.checkAdminStatus(userId);
    setIsAdmin(adminConfirmed);
    return adminConfirmed;
  }, []);

  useEffect(() => {
    if (!isConfigured || !supabase) {
      setLoading(false);
      return;
    }

    let isMounted = true;

    // Initial session inspection
    const initializeAuth = async () => {
      try {
        const { data: { session: initialSession }, error } = await supabase.auth.getSession();
        if (error) {
          console.warn('Initial session lookup warning:', error.message);
        }

        if (isMounted) {
          setSession(initialSession);
          setUser(initialSession?.user || null);

          if (initialSession?.user) {
            await verifyAdminRole(initialSession.user.id);
          } else {
            setIsAdmin(false);
          }
        }
      } catch (err) {
        console.warn('Auth initialization exception:', err);
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    initializeAuth();

    // Listen to Supabase Auth State Changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (event, newSession) => {
        if (!isMounted) return;

        setSession(newSession);
        setUser(newSession?.user || null);

        if (newSession?.user) {
          await verifyAdminRole(newSession.user.id);
        } else {
          setIsAdmin(false);
        }
        setLoading(false);
      }
    );

    return () => {
      isMounted = false;
      subscription?.unsubscribe();
    };
  }, [isConfigured, verifyAdminRole]);

  const login = async (email, password) => {
    setLoading(true);
    try {
      const data = await authService.signIn(email, password);
      const isRoleAdmin = await verifyAdminRole(data.user?.id);
      return { success: true, user: data.user, isAdmin: isRoleAdmin };
    } catch (error) {
      return { success: false, error: error.message };
    } finally {
      setLoading(false);
    }
  };

  const logout = async () => {
    setLoading(true);
    try {
      await authService.signOut();
      setUser(null);
      setSession(null);
      setIsAdmin(false);
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      setLoading(false);
    }
  };

  const value = {
    user,
    session,
    isAdmin,
    loading,
    isConfigured,
    login,
    logout,
    refreshAdminStatus: () => (user ? verifyAdminRole(user.id) : Promise.resolve(false))
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export default AuthContext;
