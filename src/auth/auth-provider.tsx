import {
  createContext,
  useContext,
  useEffect,
  useState,
  type PropsWithChildren,
} from "react";

export type Provider = "apple" | "google";

export type User = {
  name: string;
  initials: string;
  memberSince: string;
  provider: Provider;
};

type Ctx = {
  user: User | null;
  signIn: (provider: Provider) => Promise<void>;
  signOut: () => void;
};

const AuthContext = createContext<Ctx | null>(null);
const STORAGE_KEY = "pushup.user";

function readInitial(): User | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as User) : null;
  } catch {
    return null;
  }
}

export function AuthProvider({ children }: PropsWithChildren) {
  const [user, setUser] = useState<User | null>(readInitial);

  useEffect(() => {
    if (user) localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
    else localStorage.removeItem(STORAGE_KEY);
  }, [user]);

  const signIn = async (provider: Provider) => {
    // stub — replace with firebase/supabase later
    await new Promise((response) => setTimeout(response, 200));
    setUser({
      name: "Oleh",
      initials: "OL",
      memberSince: "May 2026",
      provider,
    });
  };

  const signOut = () => setUser(null);

  return (
    <AuthContext.Provider value={{ user, signIn, signOut }}>
      {children}
    </AuthContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
}
