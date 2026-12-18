import {
  createContext,
  ReactNode,
  useCallback,
  useContext,
  useEffect,
  useState,
} from 'react';
import { onAuthStateChanged, User } from 'firebase/auth';
import {
  auth,
  signInWithGooglePopup,
  signOutFirebase,
} from '../firebase';
import { checkIsAdminUser } from '../services/ordersService';

interface FirebaseAuthContextValue {
  user: User | null;
  authReady: boolean;
  isAdmin: boolean;
  isAuthLoading: boolean;
  authError: string;
  signIn: () => Promise<User | null>;
  signOut: () => Promise<void>;
  clearAuthError: () => void;
}

const FirebaseAuthContext = createContext<FirebaseAuthContextValue | null>(null);

export function FirebaseProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [isAuthLoading, setIsAuthLoading] = useState(false);
  const [authError, setAuthError] = useState('');

  useEffect(() => {
    let active = true;
    const unsubscribe = onAuthStateChanged(auth, async (nextUser) => {
      if (!active) return;
      setUser(nextUser);
      if (!nextUser) {
        setIsAdmin(false);
        setAuthReady(true);
        return;
      }
      try {
        const adminStatus = await checkIsAdminUser(
          nextUser.uid,
          nextUser.email,
          nextUser.emailVerified,
        );
        if (active) {
          setIsAdmin(adminStatus);
        }
      } catch {
        if (active) {
          setIsAdmin(false);
        }
      } finally {
        if (active) {
          setAuthReady(true);
        }
      }
    });

    return () => {
      active = false;
      unsubscribe();
    };
  }, []);

  const signIn = useCallback(async (): Promise<User | null> => {
    setIsAuthLoading(true);
    setAuthError('');
    try {
      const cred = await signInWithGooglePopup();
      return cred.user;
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      if (msg.includes('popup-closed-by-user')) {
        setAuthError('Connexion Google annulée.');
      } else if (msg.includes('popup-blocked')) {
        setAuthError(
          'La fenêtre de connexion Google a été bloquée par votre navigateur. Autorisez les popups pour ce site.',
        );
      } else {
        setAuthError('Impossible de vous connecter avec Google pour le moment.');
      }
      return null;
    } finally {
      setIsAuthLoading(false);
    }
  }, []);

  const signOut = useCallback(async () => {
    setIsAuthLoading(true);
    setAuthError('');
    try {
      await signOutFirebase();
      setIsAdmin(false);
    } catch {
      setAuthError('Erreur lors de la déconnexion.');
    } finally {
      setIsAuthLoading(false);
    }
  }, []);

  const clearAuthError = useCallback(() => setAuthError(''), []);

  return (
    <FirebaseAuthContext.Provider
      value={{
        user,
        authReady,
        isAdmin,
        isAuthLoading,
        authError,
        signIn,
        signOut,
        clearAuthError,
      }}
    >
      {children}
    </FirebaseAuthContext.Provider>
  );
}

export function useFirebaseAuth(): FirebaseAuthContextValue {
  const ctx = useContext(FirebaseAuthContext);
  if (!ctx) {
    throw new Error('useFirebaseAuth must be used inside FirebaseProvider');
  }
  return ctx;
}
