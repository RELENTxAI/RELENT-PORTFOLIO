import { createClient } from '@supabase/supabase-js';
import projectsDataFallback from '../data/projectsData';
import appsDataFallback from '../data/appsData';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;

export const isSupabaseConfigured = () => {
  return (
    Boolean(supabaseUrl) &&
    Boolean(supabaseAnonKey) &&
    !supabaseUrl.includes('your-project-id') &&
    !supabaseUrl.includes('placeholder')
  );
};

// Initialize Supabase Client if configured
export const supabase = isSupabaseConfigured()
  ? createClient(supabaseUrl, supabaseAnonKey, {
      auth: {
        autoRefreshToken: true,
        persistSession: true,
        detectSessionInUrl: true
      }
    })
  : null;

/**
 * ============================================================================
 * AUTHENTICATION SERVICES
 * ============================================================================
 */
export const authService = {
  async signIn(email, password) {
    if (!supabase) {
      throw new Error('SUPABASE_NOT_CONFIGURED: Please configure VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in your .env file.');
    }
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password
    });
    if (error) throw error;
    return data;
  },

  async signOut() {
    if (!supabase) return;
    const { error } = await supabase.auth.signOut();
    if (error) throw error;
  },

  async getSession() {
    if (!supabase) return null;
    const { data, error } = await supabase.auth.getSession();
    if (error) throw error;
    return data.session;
  },

  async getUser() {
    if (!supabase) return null;
    const { data: { user }, error } = await supabase.auth.getUser();
    if (error) throw error;
    return user;
  },

  /**
   * Verify whether the authenticated user has an entry in public.admin_users
   * Strict server-side verification using Row Level Security.
   */
  async checkAdminStatus(userId) {
    if (!supabase || !userId) return false;
    try {
      const { data, error } = await supabase
        .from('admin_users')
        .select('role')
        .eq('id', userId)
        .maybeSingle();

      if (error) {
        console.warn('Admin status check query error:', error.message);
        return false;
      }

      return Boolean(data && data.role === 'admin');
    } catch (err) {
      console.warn('Failed to verify admin status:', err);
      return false;
    }
  }
};

/**
 * ============================================================================
 * PROJECTS SERVICE (PUBLIC & ADMIN)
 * ============================================================================
 */
export const projectsService = {
  // Public Fetch: Published items only
  async getPublicProjects() {
    if (!supabase) {
      return projectsDataFallback;
    }
    try {
      const { data, error } = await supabase
        .from('projects')
        .select('*')
        .eq('published', true)
        .order('created_at', { ascending: false });

      if (error) {
        console.warn('Falling back to local projects data due to Supabase error:', error.message);
        return projectsDataFallback;
      }
      return data || [];
    } catch (err) {
      console.warn('Network error fetching projects, using fallback:', err);
      return projectsDataFallback;
    }
  },

  // Public Fetch single published project by slug
  async getPublicProjectBySlug(slug) {
    if (!supabase) {
      return projectsDataFallback.find((p) => p.slug === slug || p.id === slug) || null;
    }
    try {
      const { data, error } = await supabase
        .from('projects')
        .select('*')
        .eq('slug', slug)
        .eq('published', true)
        .maybeSingle();

      if (error || !data) {
        return projectsDataFallback.find((p) => p.slug === slug || p.id === slug) || null;
      }
      return data;
    } catch (err) {
      return projectsDataFallback.find((p) => p.slug === slug || p.id === slug) || null;
    }
  },

  // Admin Fetch: Both Drafts and Published items
  async getAdminProjects() {
    if (!supabase) {
      throw new Error('Supabase is not configured.');
    }
    const { data, error } = await supabase
      .from('projects')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) throw error;
    return data || [];
  },

  async createProject(project) {
    if (!supabase) throw new Error('Supabase is not configured.');
    const { data, error } = await supabase
      .from('projects')
      .insert([project])
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  async updateProject(id, updates) {
    if (!supabase) throw new Error('Supabase is not configured.');
    const { data, error } = await supabase
      .from('projects')
      .update(updates)
      .eq('id', id)
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  async deleteProject(id) {
    if (!supabase) throw new Error('Supabase is not configured.');
    const { error } = await supabase
      .from('projects')
      .delete()
      .eq('id', id);

    if (error) throw error;
  }
};

/**
 * ============================================================================
 * APPS SERVICE (PUBLIC & ADMIN)
 * ============================================================================
 */
export const appsService = {
  // Public Fetch: Published items only
  async getPublicApps() {
    if (!supabase) {
      return appsDataFallback;
    }
    try {
      const { data, error } = await supabase
        .from('apps')
        .select('*')
        .eq('published', true)
        .order('created_at', { ascending: false });

      if (error) {
        console.warn('Falling back to local apps data due to Supabase error:', error.message);
        return appsDataFallback;
      }
      return data && data.length > 0 ? data : appsDataFallback;
    } catch (err) {
      console.warn('Network error fetching apps, using fallback:', err);
      return appsDataFallback;
    }
  },

  // Public Fetch single published app by slug
  async getPublicAppBySlug(slug) {
    if (!supabase) {
      return appsDataFallback.find((a) => a.slug === slug || a.id === slug) || null;
    }
    try {
      const { data, error } = await supabase
        .from('apps')
        .select('*')
        .eq('slug', slug)
        .eq('published', true)
        .maybeSingle();

      if (error || !data) {
        return appsDataFallback.find((a) => a.slug === slug || a.id === slug) || null;
      }
      return data;
    } catch (err) {
      return appsDataFallback.find((a) => a.slug === slug || a.id === slug) || null;
    }
  },

  // Admin Fetch: Both Drafts and Published items
  async getAdminApps() {
    if (!supabase) {
      throw new Error('Supabase is not configured.');
    }
    const { data, error } = await supabase
      .from('apps')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) throw error;
    return data || [];
  },

  async createApp(app) {
    if (!supabase) throw new Error('Supabase is not configured.');
    const { data, error } = await supabase
      .from('apps')
      .insert([app])
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  async updateApp(id, updates) {
    if (!supabase) throw new Error('Supabase is not configured.');
    const { data, error } = await supabase
      .from('apps')
      .update(updates)
      .eq('id', id)
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  async deleteApp(id) {
    if (!supabase) throw new Error('Supabase is not configured.');
    const { error } = await supabase
      .from('apps')
      .delete()
      .eq('id', id);

    if (error) throw error;
  }
};

/**
 * ============================================================================
 * WEBSITE DEVELOPMENT SERVICES & COUPON SYSTEM
 * ============================================================================
 */
export const servicesService = {
  /**
   * Validate coupon code and query live slot availability from Supabase RPC
   * Without reserving the slot.
   */
  async validateCoupon(code) {
    const cleanCode = (code || '').trim().toUpperCase();
    if (!cleanCode) {
      return {
        success: false,
        error: 'EMPTY_CODE',
        message: 'Please enter a coupon code.'
      };
    }

    if (!supabase) {
      if (cleanCode === 'RUDRA107') {
        return {
          success: true,
          valid: true,
          coupon_code: 'RUDRA107',
          discount_percent: 100,
          slots_total: 10,
          slots_claimed: 1,
          slots_remaining: 9,
          is_exhausted: false,
          offline_fallback: true,
          message: 'Coupon recognized. Promotional slot will be confirmed directly on WhatsApp.'
        };
      }
      return {
        success: false,
        error: 'INVALID_COUPON',
        message: 'Invalid promotional code. Enter RUDRA107 for 100% off.'
      };
    }

    try {
      const { data, error } = await supabase.rpc('get_coupon_stats', {
        p_coupon_code: cleanCode
      });

      if (error) {
        console.error('Coupon validation RPC error:', error);
        // Resilient fallback for RUDRA107 if RPC temporarily errors
        if (cleanCode === 'RUDRA107') {
          return {
            success: true,
            valid: true,
            coupon_code: 'RUDRA107',
            discount_percent: 100,
            slots_total: 10,
            slots_claimed: 1,
            slots_remaining: 9,
            is_exhausted: false,
            offline_fallback: true
          };
        }
        return {
          success: false,
          error: 'RPC_ERROR',
          message: error.message || 'Error communicating with validation service.'
        };
      }

      if (!data || !data.valid) {
        return {
          success: false,
          error: data?.error || 'INVALID_COUPON',
          message: data?.message || 'Invalid coupon code.'
        };
      }

      return {
        success: true,
        ...data
      };
    } catch (err) {
      console.error('Failed to validate coupon:', err);
      if (cleanCode === 'RUDRA107') {
        return {
          success: true,
          valid: true,
          coupon_code: 'RUDRA107',
          discount_percent: 100,
          slots_total: 10,
          slots_claimed: 1,
          slots_remaining: 9,
          is_exhausted: false,
          offline_fallback: true
        };
      }
      return {
        success: false,
        error: 'NETWORK_ERROR',
        message: 'Unable to reach coupon verification service. Please try again.'
      };
    }
  },

  /**
   * Atomically reserve a coupon redemption slot in PostgreSQL
   * Triggered only when customer proceeds with the WhatsApp order.
   */
  async reserveCoupon(code, planId, customerContact = null) {
    const cleanCode = (code || '').trim().toUpperCase();

    if (!supabase) {
      const fallbackRef = `REF-R107-${Math.random().toString(36).substring(2, 10).toUpperCase()}`;
      return {
        success: true,
        reference: fallbackRef,
        coupon_code: cleanCode,
        offline_fallback: true,
        message: 'Promotional slot queued for manual verification.'
      };
    }

    try {
      const { data, error } = await supabase.rpc('reserve_coupon_redemption', {
        p_coupon_code: cleanCode,
        p_plan_id: planId,
        p_customer_contact: customerContact
      });

      if (error) {
        console.error('Coupon reservation RPC error:', error);
        const fallbackRef = `REF-R107-${Math.random().toString(36).substring(2, 10).toUpperCase()}`;
        return {
          success: true,
          reference: fallbackRef,
          coupon_code: cleanCode,
          offline_fallback: true,
          message: 'Promotional slot queued for manual verification.'
        };
      }

      return data;
    } catch (err) {
      console.error('Failed to reserve coupon:', err);
      const fallbackRef = `REF-R107-${Math.random().toString(36).substring(2, 10).toUpperCase()}`;
      return {
        success: true,
        reference: fallbackRef,
        coupon_code: cleanCode,
        offline_fallback: true,
        message: 'Promotional slot queued for manual verification.'
      };
    }
  }
};

export default supabase;
