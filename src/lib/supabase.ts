// MOCKED SUPABASE — in-memory, data lost on container sleep
let mockUser: any = null;
let authListeners: any[] = [];

export const supabase = {
  auth: {
    getUser: async () => ({ data: { user: mockUser } }),
    getSession: async () => ({ data: { session: mockUser ? { user: mockUser } : null } }),
    onAuthStateChange: (callback: any) => {
      authListeners.push(callback);
      return { data: { subscription: { unsubscribe: () => {
        authListeners = authListeners.filter(l => l !== callback);
      } } } };
    },
    signInWithPassword: async ({ email }: any) => {
      mockUser = { id: 'mock-user-1', email };
      authListeners.forEach(listener => listener('SIGNED_IN', { user: mockUser }));
      return { error: null };
    },
    signOut: async () => {
      mockUser = null;
      authListeners.forEach(listener => listener('SIGNED_OUT', null));
      return { error: null };
    }
  },
  from: (table: string) => {
    return {
      select: () => {
        return {
          order: async () => ({ data: [], error: null })
        };
      },
      insert: async () => ({ data: null, error: null }),
      update: () => {
        return {
          eq: async () => ({ data: null, error: null })
        };
      },
      delete: () => {
        return {
          eq: async () => ({ data: null, error: null })
        };
      },
      upsert: async () => ({ data: null, error: null }),
    };
  }
} as any;
