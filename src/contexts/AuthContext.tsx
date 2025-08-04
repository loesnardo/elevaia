import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { User, Session } from '@supabase/supabase-js';
import { supabase, Profile } from '@/lib/supabase';
import { useToast } from '@/hooks/use-toast';
import { useNavigate } from 'react-router-dom';

interface AuthContextType {
  user: User | null;
  profile: Profile | null;
  session: Session | null;
  loading: boolean;
  signUp: (email: string, password: string, name: string) => Promise<void>;
  signIn: (email: string, password: string) => Promise<void>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    console.log('🔧 Configurando AuthContext...');
    
    // Safety timeout to prevent infinite loading
    const safetyTimeout = setTimeout(() => {
      console.log('⚠️ Timeout de segurança atingido, forçando loading=false');
      setLoading(false);
    }, 5000); // 5 seconds max
    
    // Get initial session
    supabase.auth.getSession().then(({ data: { session } }) => {
      console.log('📱 Sessão inicial obtida:', session ? 'Existe' : 'Não existe');
      setSession(session);
      setUser(session?.user ?? null);
      if (session?.user) {
        console.log('👤 Usuário encontrado na sessão:', session.user.email);
        loadProfile(session.user.id);
      }
      console.log('✅ Loading inicial finalizado');
      setLoading(false);
      clearTimeout(safetyTimeout);
    });

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (event, session) => {
        console.log('🔄 Mudança de estado de auth:', event, session ? 'Session existe' : 'Sem session');
        setSession(session);
        setUser(session?.user ?? null);
        
        if (session?.user) {
          console.log('👤 Novo usuário logado:', session.user.email);
          await loadProfile(session.user.id);
        } else {
          console.log('🚪 Usuário deslogado');
          setProfile(null);
        }
        console.log('✅ Loading atualizado para false');
        setLoading(false);
        clearTimeout(safetyTimeout);
      }
    );

    return () => {
      subscription.unsubscribe();
      clearTimeout(safetyTimeout);
    };
  }, []);

  const loadProfile = async (userId: string) => {
    try {
      console.log('👤 Carregando perfil para usuário:', userId);
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', userId)
        .single();

      if (error && error.code !== 'PGRST116') {
        console.error('❌ Erro ao carregar perfil:', error);
        // Continue anyway, don't block the app
        setProfile(null);
        return;
      }

      if (data) {
        console.log('✅ Perfil carregado:', data.name);
        setProfile(data);
      } else {
        console.log('ℹ️ Perfil não encontrado, criando perfil padrão');
        // Create a default profile if none exists
        setProfile({
          id: userId,
          name: 'Usuário',
          created_at: new Date().toISOString()
        });
      }
    } catch (error) {
      console.error('❌ Erro inesperado ao carregar perfil:', error);
      // Set a default profile to prevent blocking
      setProfile({
        id: userId,
        name: 'Usuário',
        created_at: new Date().toISOString()
      });
    }
  };

  const signUp = async (email: string, password: string, name: string) => {
    try {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
      });

      if (error) throw error;

      if (data.user && data.session) {
        // Create profile
        const { error: profileError } = await supabase
          .from('profiles')
          .insert([{ id: data.user.id, name }]);

        if (profileError) {
          console.error('Error creating profile:', profileError);
          // Continue anyway as auth was successful
        }

        toast({
          title: "Cadastro realizado com sucesso!",
          description: "Você já está logado e pode acessar o conteúdo.",
        });
      } else if (data.user && !data.session) {
        toast({
          title: "Cadastro realizado com sucesso!",
          description: "Por favor, verifique seu e-mail para confirmar sua conta.",
        });
      }
    } catch (error: any) {
      if (error.message.includes('already registered') || error.message.includes('already exists')) {
        throw new Error('Este e-mail já está em uso. Tente fazer login ou redefinir a senha.');
      }
      throw new Error(error.message || 'Erro ao criar conta');
    }
  };

  const signIn = async (email: string, password: string) => {
    console.log('🔐 Iniciando login para:', email);
    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      console.log('📡 Resposta do Supabase:', { data, error });

      if (error) {
        console.error('❌ Erro do Supabase:', error);
        throw error;
      }

      if (data.user) {
        console.log('✅ Login bem-sucedido, usuário:', data.user.email);
        // Profile will be loaded automatically by the auth state change listener
        toast({
          title: "Login bem-sucedido!",
          description: "Bem-vindo(a)!",
        });
        console.log('🎉 Toast exibido com sucesso');
        console.log('🔚 signIn finalizado com sucesso - retornando');
        return; // Explicitly return to resolve the promise
      }
    } catch (error: any) {
      console.error('❌ Erro no login:', error);
      if (error.message.includes('Invalid login credentials')) {
        throw new Error('Email ou senha incorretos. Por favor, tente novamente.');
      }
      throw new Error(error.message || 'Erro ao fazer login');
    }
  };

  const signOut = async () => {
    console.log('🔐 Iniciando signOut no contexto...');
    try {
      console.log('📡 Chamando supabase.auth.signOut...');
      
      // Add timeout to prevent hanging
      const signOutPromise = supabase.auth.signOut();
      const timeoutPromise = new Promise((_, reject) => 
        setTimeout(() => reject(new Error('Timeout ao fazer logout')), 3000)
      );
      
      const { error } = await Promise.race([signOutPromise, timeoutPromise]) as any;
      
      if (error) {
        console.error('❌ Erro do Supabase no signOut:', error);
        // Continue anyway to clean local state
      }
    } catch (error: any) {
      console.error('❌ Erro no signOut:', error);
      // Continue to force cleanup
    }
    
    // Force cleanup regardless of Supabase response
    console.log('🗑️ Forçando limpeza completa da sessão...');
    
    // Clear localStorage manually
    try {
      localStorage.removeItem('supabase.auth.token');
      
      // Clear all supabase related items
      Object.keys(localStorage).forEach(key => {
        if (key.includes('supabase') || key.includes('sb-')) {
          localStorage.removeItem(key);
          console.log('🧹 Removido:', key);
        }
      });
      console.log('🧹 localStorage limpo');
    } catch (e) {
      console.warn('⚠️ Erro ao limpar localStorage:', e);
    }
    
    // Clear React state
    setUser(null);
    setProfile(null);
    setSession(null);
    
    console.log('🎉 Exibindo toast de logout...');
    toast({
      title: "Logout realizado com sucesso!",
      description: "Até mais!",
    });
    console.log('✅ SignOut concluído com sucesso');
  };

  const value: AuthContextType = {
    user,
    profile,
    session,
    loading,
    signUp,
    signIn,
    signOut,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};