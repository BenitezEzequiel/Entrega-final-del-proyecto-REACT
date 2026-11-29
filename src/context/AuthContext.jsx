import { createContext, useContext, useEffect, useMemo, useState } from "react";
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
} from "firebase/auth";
import { auth, requireFirebase } from "../firebase/config";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!auth) {
      setLoading(false);
      return undefined;
    }
    return onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });
  }, []);

  const value = useMemo(() => {
    const login = (email, password) => {
      requireFirebase();
      return signInWithEmailAndPassword(auth, email, password);
    };
    const logout = () => {
      requireFirebase();
      return signOut(auth);
    };

    return {
      user,
      loading,
      isAdmin: Boolean(user?.email && user.email === import.meta.env.VITE_ADMIN_EMAIL),
      login,
      logout,
      signIn: login,
      signOut: logout,
      register: async (name, email, password) => {
        requireFirebase();
        const credential = await createUserWithEmailAndPassword(auth, email, password);
        await updateProfile(credential.user, { displayName: name });
        setUser(credential.user);
        return credential;
      },
    };
  }, [user, loading]);

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth debe usarse dentro de AuthProvider.");
  return context;
}
