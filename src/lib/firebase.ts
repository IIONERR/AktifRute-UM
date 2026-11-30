const firebaseConfig = {
  apiKey: "AIzaSyBio0Xxd3twrZwUstgIJh_0rRLqRLBdTe4",
  authDomain: "aktifrute-um.firebaseapp.com",
  projectId: "aktifrute-um",
  storageBucket: "aktifrute-um.firebasestorage.app",
  messagingSenderId: "222658593177",
  appId: "1:222658593177:web:35cea3321741da514bd308",
  measurementId: "G-HVSF266KTP",
};

type AuthHandle = import("firebase/auth").Auth;

let authPromise: Promise<AuthHandle> | null = null;

export function loadAuth() {
  if (!authPromise) {
    authPromise = (async () => {
      const { initializeApp, getApps } = await import("firebase/app");
      const { getAuth, browserLocalPersistence, setPersistence } = await import("firebase/auth");
      const app = getApps()[0] ?? initializeApp(firebaseConfig);
      const auth = getAuth(app);
      await setPersistence(auth, browserLocalPersistence);
      return auth;
    })();
  }
  return authPromise;
}

export function authErrorMessage(code: string | undefined, fallback: string) {
  const messages: Record<string, string> = {
    "auth/invalid-credential": "Email atau password salah.",
    "auth/wrong-password": "Email atau password salah.",
    "auth/user-not-found": "Email atau password salah.",
    "auth/invalid-email": "Format email tidak valid.",
    "auth/too-many-requests": "Terlalu banyak percobaan. Coba lagi nanti.",
    "auth/network-request-failed": "Koneksi bermasalah. Periksa internet lalu coba lagi.",
    "auth/user-disabled": "Akun ini dinonaktifkan.",
    "auth/email-already-in-use": "Email sudah terdaftar. Silakan masuk atau atur ulang password.",
    "auth/weak-password": "Password terlalu lemah. Gunakan minimal 6 karakter.",
    "auth/unauthorized-continue-uri": "Domain ini belum diizinkan di Firebase Console.",
    "auth/invalid-continue-uri": "Tautan lanjut tidak valid.",
  };
  return (code && messages[code]) || fallback;
}
