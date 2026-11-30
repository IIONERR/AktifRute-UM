import { useEffect, useState } from "react";
import { authErrorMessage, loadAuth } from "@/lib/firebase";

export const STORAGE_KEY = "aktifrute-demo-v1";

export type Account = {
  uid: string;
  email: string;
  username: string;
  avatar: string;
};

export type Profile = {
  campus: string;
  goal: string;
  target: string;
  age: string;
  gender: string;
  height: string;
  weight: string;
  sport: string;
};

type Saved = {
  account?: Account | null;
  profile?: Profile | null;
  avatar?: string;
};

export function readSaved(): Saved {
  if (typeof window === "undefined") return {};
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}") as Saved;
  } catch {
    return {};
  }
}

export function writeSaved(data: Saved) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    throw new Error("Data terlalu besar untuk disimpan. Foto profil mungkin tidak tersimpan.");
  }
}

export function profileComplete(profile: Profile | null | undefined) {
  return !!(profile && profile.goal && profile.sport && profile.target);
}

export function useAccount() {
  const [account, setAccount] = useState<Account | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [ready, setReady] = useState(false);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    const saved = readSaved();
    if (saved.profile) setProfile(saved.profile);
    let stop = () => {};
    let cancelled = false;
    loadAuth()
      .then(async (auth) => {
        const { onAuthStateChanged } = await import("firebase/auth");
        if (cancelled) return;
        stop = onAuthStateChanged(auth, (user) => {
          const fresh = readSaved();
          if (fresh.profile) setProfile(fresh.profile);
          if (!user) {
            setAccount(null);
            setReady(true);
            return;
          }
          const username =
            fresh.account?.username || (user.email || "").split("@")[0] || "Pengguna";
          const next: Account = {
            uid: user.uid,
            email: user.email || "",
            username,
            avatar: fresh.avatar || fresh.account?.avatar || "",
          };
          setAccount(next);
          setReady(true);
        });
      })
      .catch(() => setReady(true));
    return () => {
      cancelled = true;
      stop();
    };
  }, []);

  async function login(email: string, password: string, usernameInput: string, remember: boolean) {
    setBusy(true);
    try {
      const auth = await loadAuth();
      const { signInWithEmailAndPassword } = await import("firebase/auth");
      const credential = await signInWithEmailAndPassword(auth, email.trim(), password);
      const user = credential.user;
      const saved = readSaved();
      const username =
        usernameInput.trim() || saved.account?.username || (user.email || email).split("@")[0];
      const next: Account = {
        uid: user.uid,
        email: user.email || email.trim(),
        username,
        avatar: saved.avatar || saved.account?.avatar || "",
      };
      setAccount(next);
      if (remember) writeSaved({ ...saved, account: next, avatar: next.avatar });
      else writeSaved({ ...saved, account: null, avatar: next.avatar });
      return next;
    } catch (error) {
      const code = (error as { code?: string }).code;
      throw new Error(authErrorMessage(code, "Masuk gagal. Periksa email dan password."));
    } finally {
      setBusy(false);
    }
  }

  async function register(email: string, password: string) {
    setBusy(true);
    try {
      const auth = await loadAuth();
      const { createUserWithEmailAndPassword, signOut } = await import("firebase/auth");
      await createUserWithEmailAndPassword(auth, email.trim(), password);
      await signOut(auth);
    } catch (error) {
      const code = (error as { code?: string }).code;
      throw new Error(authErrorMessage(code, "Pendaftaran gagal. Coba lagi."));
    } finally {
      setBusy(false);
    }
  }

  async function resetPassword(email: string) {
    setBusy(true);
    try {
      const auth = await loadAuth();
      const { sendPasswordResetEmail } = await import("firebase/auth");
      const settings =
        typeof location !== "undefined" && (location.protocol === "http:" || location.protocol === "https:")
          ? { url: location.origin + location.pathname, handleCodeInApp: false }
          : undefined;
      await sendPasswordResetEmail(auth, email.trim(), settings);
    } catch (error) {
      const code = (error as { code?: string }).code;
      if (code === "auth/user-not-found") {
        throw new Error("Email tidak terdaftar. Daftar dulu, atau cek Firebase Authentication.");
      }
      throw new Error(authErrorMessage(code, "Gagal mengirim email pengaturan ulang."));
    } finally {
      setBusy(false);
    }
  }

  function saveProfile(nextProfile: Profile, avatar: string, username?: string) {
    const saved = readSaved();
    const nextAccount = account
      ? { ...account, avatar, username: username || account.username }
      : saved.account || null;
    writeSaved({
      account: nextAccount,
      profile: nextProfile,
      avatar,
    });
    setProfile(nextProfile);
    if (nextAccount) setAccount(nextAccount);
  }

  async function logout() {
    try {
      const auth = await loadAuth();
      const { signOut } = await import("firebase/auth");
      await signOut(auth);
    } catch {
      /* session lokal tetap dibersihkan */
    }
    const saved = readSaved();
    writeSaved({ profile: saved.profile || null, account: null, avatar: saved.avatar || "" });
    setAccount(null);
  }

  return {
    account,
    profile,
    ready,
    busy,
    login,
    register,
    resetPassword,
    saveProfile,
    logout,
  };
}
