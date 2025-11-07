import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from '@/hooks/use-toast';

type Plan = 'free' | 'premium';

interface User {
  id: string;
  email: string;
  name: string;
  plan: Plan;
  simulationsCount: number;
  createdAt: string;
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string) => Promise<void>;
  logout: () => void;
  upgradePlan: () => void;
  incrementSimulations: () => void;
  canSimulate: () => boolean;
  getRemainingSimulations: () => number;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const STORAGE_KEY = 'SolarIQ_users';
const SESSION_KEY = 'SolarIQ_session';
const FREE_PLAN_LIMIT = 3;

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    // Load session on mount
    const sessionId = localStorage.getItem(SESSION_KEY);
    if (sessionId) {
      const users = getStoredUsers();
      const foundUser = users.find(u => u.id === sessionId);
      if (foundUser) {
        setUser(foundUser);
      } else {
        localStorage.removeItem(SESSION_KEY);
      }
    }
  }, []);

  const getStoredUsers = (): User[] => {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  };

  const saveUsers = (users: User[]) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(users));
  };

  const register = async (name: string, email: string, password: string) => {
    const users = getStoredUsers();

    if (users.find(u => u.email === email)) {
      toast({
        title: "Erreur",
        description: "Cet email est déjà utilisé",
        variant: "destructive"
      });
      throw new Error("Email already exists");
    }

    const newUser: User = {
      id: crypto.randomUUID(),
      email,
      name,
      plan: 'free',
      simulationsCount: 0,
      createdAt: new Date().toISOString()
    };

    users.push(newUser);
    saveUsers(users);
    localStorage.setItem(SESSION_KEY, newUser.id);
    setUser(newUser);

    toast({
      title: "Compte créé !",
      description: `Bienvenue ${name} ! Vous avez ${FREE_PLAN_LIMIT} simulations gratuites.`
    });
  };

  const login = async (email: string, password: string) => {
    const users = getStoredUsers();
    const foundUser = users.find(u => u.email === email);

    if (!foundUser) {
      toast({
        title: "Erreur",
        description: "Email ou mot de passe incorrect",
        variant: "destructive"
      });
      throw new Error("Invalid credentials");
    }

    localStorage.setItem(SESSION_KEY, foundUser.id);
    setUser(foundUser);

    toast({
      title: "Connexion réussie",
      description: `Bon retour ${foundUser.name} !`
    });
  };

  const logout = () => {
    localStorage.removeItem(SESSION_KEY);
    setUser(null);
    navigate('/');
    toast({
      title: "Déconnexion",
      description: "À bientôt !"
    });
  };

  const upgradePlan = () => {
    if (!user) return;

    const users = getStoredUsers();
    const updatedUsers = users.map(u =>
      u.id === user.id ? { ...u, plan: 'premium' as Plan } : u
    );
    saveUsers(updatedUsers);

    const updatedUser = { ...user, plan: 'premium' as Plan };
    setUser(updatedUser);

    toast({
      title: "Compte Premium activé !",
      description: "Vous avez maintenant accès à des simulations illimitées."
    });
  };

  const incrementSimulations = () => {
    if (!user) return;

    const users = getStoredUsers();
    const updatedUsers = users.map(u =>
      u.id === user.id ? { ...u, simulationsCount: u.simulationsCount + 1 } : u
    );
    saveUsers(updatedUsers);

    const updatedUser = { ...user, simulationsCount: user.simulationsCount + 1 };
    setUser(updatedUser);
  };

  const canSimulate = () => {
    if (!user) return false;
    if (user.plan === 'premium') return true;
    return user.simulationsCount < FREE_PLAN_LIMIT;
  };

  const getRemainingSimulations = () => {
    if (!user) return 0;
    if (user.plan === 'premium') return Infinity;
    return Math.max(0, FREE_PLAN_LIMIT - user.simulationsCount);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        register,
        logout,
        upgradePlan,
        incrementSimulations,
        canSimulate,
        getRemainingSimulations
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
