import { useEffect, useState, type ReactNode } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { Eye, EyeOff, X } from "lucide-react";
import { GOALS, SPORTS } from "@/data/facilities";
import type { Account, Profile } from "@/lib/account";
import { profileComplete } from "@/lib/account";

type Mode = "login" | "register" | "profile";

type Props = {
  open: boolean;
  mode: Mode;
  busy: boolean;
  account: Account | null;
  profile: Profile | null;
  onMode: (mode: Mode) => void;
  onOpenChange: (open: boolean) => void;
  onLogin: (email: string, password: string, username: string, remember: boolean) => Promise<void>;
  onRegister: (email: string, password: string) => Promise<void>;
  onReset: (email: string) => Promise<void>;
  onSaveProfile: (profile: Profile, avatar: string) => void;
  onToast: (message: string) => void;
};

const emptyProfile: Profile = {
  campus: "",
  goal: "",
  target: "",
  age: "",
  gender: "",
  height: "",
  weight: "",
  sport: "",
};

export function AccountDialog(props: Props) {
  return (
    <Dialog.Root open={props.open} onOpenChange={props.onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-40 bg-ink/45" />
        <Dialog.Content className="fixed top-1/2 left-1/2 z-50 max-h-[88vh] w-[min(640px,calc(100%-1.5rem))] -translate-x-1/2 -translate-y-1/2 overflow-auto rounded-card bg-card p-6 shadow-float">
          <div className="mb-4 flex items-start justify-between gap-4">
            <div>
              <Dialog.Title className="font-display text-2xl font-extrabold">
                {props.mode === "login" && "Masuk ke AktifRute"}
                {props.mode === "register" && "Buat akun"}
                {props.mode === "profile" && "Ceritakan sedikit tentang dirimu"}
              </Dialog.Title>
              <Dialog.Description className="mt-1 text-sm text-muted">
                {props.mode === "profile"
                  ? "Langkah 1 dari 3. Biodata ini menyimpan preferensi olahragamu di perangkat ini."
                  : "Akun memakai Firebase Authentication proyek AktifRute UM."}
              </Dialog.Description>
            </div>
            <Dialog.Close className="grid size-11 place-items-center rounded-full border border-line text-ink" aria-label="Tutup">
              <X className="size-4" />
            </Dialog.Close>
          </div>
          {props.mode === "login" ? <LoginForm {...props} /> : null}
          {props.mode === "register" ? <RegisterForm {...props} /> : null}
          {props.mode === "profile" ? <ProfileForm {...props} /> : null}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

function LoginForm({ busy, onLogin, onReset, onMode }: Props) {
  const [email, setEmail] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [remember, setRemember] = useState(true);
  const [error, setError] = useState("");

  return (
    <form
      className="grid gap-3"
      onSubmit={async (event) => {
        event.preventDefault();
        setError("");
        if (password.length < 6) {
          setError("Password minimal 6 karakter.");
          return;
        }
        try {
          await onLogin(email, password, username, remember);
        } catch (err) {
          setError(err instanceof Error ? err.message : "Masuk gagal.");
        }
      }}
    >
      <Field label="Email">
        <input
          required
          type="email"
          autoComplete="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="nama@email.com"
          className={inputClass}
        />
      </Field>
      <Field label="Nama akun" hint="opsional">
        <input
          value={username}
          autoComplete="username"
          onChange={(event) => setUsername(event.target.value)}
          placeholder="Nama yang tampil di beranda"
          className={inputClass}
        />
      </Field>
      <Field label="Password">
        <div className="relative">
          <input
            required
            minLength={6}
            type={show ? "text" : "password"}
            autoComplete="current-password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            placeholder="Minimal 6 karakter"
            className={inputClass}
          />
          <button
            type="button"
            className="absolute top-1/2 right-2 grid size-9 -translate-y-1/2 place-items-center text-muted"
            aria-label={show ? "Sembunyikan password" : "Tampilkan password"}
            onClick={() => setShow((value) => !value)}
          >
            {show ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
          </button>
        </div>
      </Field>
      <div className="flex items-center justify-between gap-3 text-sm">
        <label className="flex items-center gap-2">
          <input type="checkbox" checked={remember} onChange={(event) => setRemember(event.target.checked)} />
          Ingat saya
        </label>
        <button
          type="button"
          className="font-semibold text-green"
          disabled={busy}
          onClick={async () => {
            setError("");
            if (!email.trim()) {
              setError("Masukkan email dulu, lalu pilih lupa password.");
              return;
            }
            try {
              await onReset(email);
            } catch (err) {
              setError(err instanceof Error ? err.message : "Gagal mengirim email.");
            }
          }}
        >
          Lupa password?
        </button>
      </div>
      {error ? <p className="text-sm text-danger">{error}</p> : null}
      <button type="submit" disabled={busy} className={primaryBtn}>
        {busy ? "Memverifikasi…" : "Masuk"}
      </button>
      <button type="button" className="text-sm text-muted" onClick={() => onMode("register")}>
        Belum punya akun? <span className="font-semibold text-green">Daftar sekarang</span>
      </button>
    </form>
  );
}

function RegisterForm({ busy, onRegister, onMode, onToast }: Props) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");

  return (
    <form
      className="grid gap-3"
      onSubmit={async (event) => {
        event.preventDefault();
        setError("");
        if (password.length < 6) {
          setError("Password minimal 6 karakter.");
          return;
        }
        if (password !== confirm) {
          setError("Konfirmasi password tidak cocok.");
          return;
        }
        try {
          await onRegister(email, password);
          onToast("Pendaftaran berhasil. Silakan masuk.");
          onMode("login");
        } catch (err) {
          setError(err instanceof Error ? err.message : "Pendaftaran gagal.");
        }
      }}
    >
      <Field label="Email">
        <input required type="email" value={email} onChange={(event) => setEmail(event.target.value)} className={inputClass} />
      </Field>
      <Field label="Password">
        <input
          required
          minLength={6}
          type="password"
          autoComplete="new-password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          className={inputClass}
        />
      </Field>
      <Field label="Ulangi password">
        <input
          required
          type="password"
          autoComplete="new-password"
          value={confirm}
          onChange={(event) => setConfirm(event.target.value)}
          className={inputClass}
        />
      </Field>
      {error ? <p className="text-sm text-danger">{error}</p> : null}
      <button type="submit" disabled={busy} className={primaryBtn}>
        {busy ? "Mendaftarkan…" : "Daftar sekarang"}
      </button>
      <button type="button" className="text-sm text-muted" onClick={() => onMode("login")}>
        Sudah punya akun? <span className="font-semibold text-green">Masuk</span>
      </button>
    </form>
  );
}

function ProfileForm({ account, profile, onSaveProfile, onOpenChange }: Props) {
  const [form, setForm] = useState<Profile>(profile ?? emptyProfile);
  const [avatar, setAvatar] = useState(account?.avatar ?? "");
  const [error, setError] = useState("");

  useEffect(() => {
    setForm(profile ?? emptyProfile);
    setAvatar(account?.avatar ?? "");
  }, [profile, account]);

  function set<K extends keyof Profile>(key: K, value: Profile[K]) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  return (
    <form
      className="grid gap-3 sm:grid-cols-2"
      onSubmit={(event) => {
        event.preventDefault();
        const age = Number(form.age);
        const height = Number(form.height);
        const weight = Number(form.weight);
        if (age < 10 || age > 100 || height < 80 || height > 250 || weight < 20 || weight > 300) {
          setError("Periksa kembali usia, tinggi, atau berat badan.");
          return;
        }
        onSaveProfile(form, avatar);
        onOpenChange(false);
      }}
    >
      <div className="flex items-center gap-4 sm:col-span-2">
        <label className="grid size-16 cursor-pointer place-items-center overflow-hidden rounded-2xl bg-green-soft text-sm font-semibold text-green">
          {avatar ? <img src={avatar} alt="Foto profil" className="size-full object-cover" /> : "Foto"}
          <input
            type="file"
            accept="image/*"
            hidden
            onChange={(event) => {
              const file = event.target.files?.[0];
              if (!file) return;
              if (!file.type.startsWith("image/")) {
                setError("Pilih file gambar.");
                return;
              }
              if (file.size > 3 * 1024 * 1024) {
                setError("Ukuran foto maksimal 3 MB.");
                return;
              }
              const reader = new FileReader();
              reader.onload = () => setAvatar(String(reader.result || ""));
              reader.readAsDataURL(file);
            }}
          />
        </label>
        <div>
          <p className="font-display text-lg font-extrabold">{account?.username || "Profil olahragamu"}</p>
          <p className="text-sm text-muted">{profileComplete(profile) ? "Perbarui biodata kapan saja." : "Profil baru"}</p>
        </div>
      </div>
      <Field label="Asal kampus" hint="jika mahasiswa" className="sm:col-span-2">
        <input value={form.campus} onChange={(event) => set("campus", event.target.value)} placeholder="Universitas Negeri Malang" className={inputClass} />
      </Field>
      <Field label="Tujuan berolahraga" className="sm:col-span-2">
        <select required value={form.goal} onChange={(event) => set("goal", event.target.value)} className={inputClass}>
          <option value="">Pilih tujuan utama</option>
          {GOALS.map((goal) => (
            <option key={goal}>{goal}</option>
          ))}
        </select>
      </Field>
      <Field label="Target yang ingin dicapai" className="sm:col-span-2">
        <input required value={form.target} onChange={(event) => set("target", event.target.value)} placeholder="Rutin olahraga 3 kali seminggu" className={inputClass} />
      </Field>
      <Field label="Usia">
        <input required type="number" min={10} max={100} value={form.age} onChange={(event) => set("age", event.target.value)} className={inputClass} />
      </Field>
      <Field label="Jenis kelamin">
        <select required value={form.gender} onChange={(event) => set("gender", event.target.value)} className={inputClass}>
          <option value="">Pilih</option>
          <option>Laki-laki</option>
          <option>Perempuan</option>
          <option>Tidak ingin menyebutkan</option>
        </select>
      </Field>
      <Field label="Tinggi badan (cm)">
        <input required type="number" min={80} max={250} value={form.height} onChange={(event) => set("height", event.target.value)} className={inputClass} />
      </Field>
      <Field label="Berat badan (kg)">
        <input required type="number" min={20} max={300} value={form.weight} onChange={(event) => set("weight", event.target.value)} className={inputClass} />
      </Field>
      <Field label="Olahraga yang diharapkan" className="sm:col-span-2">
        <select required value={form.sport} onChange={(event) => set("sport", event.target.value)} className={inputClass}>
          <option value="">Pilih jenis olahraga</option>
          {SPORTS.map((sport) => (
            <option key={sport}>{sport}</option>
          ))}
        </select>
      </Field>
      {error ? <p className="text-sm text-danger sm:col-span-2">{error}</p> : null}
      <button type="submit" className={`${primaryBtn} sm:col-span-2`}>
        Simpan dan jelajahi lokasi
      </button>
    </form>
  );
}

function Field({
  label,
  hint,
  children,
  className,
}: {
  label: string;
  hint?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <label className={className}>
      <span className="mb-1 block text-sm font-semibold">
        {label} {hint ? <span className="font-normal text-muted">({hint})</span> : null}
      </span>
      {children}
    </label>
  );
}

const inputClass =
  "h-12 w-full rounded-xl border border-line bg-paper px-3 text-sm text-ink outline-none focus:border-green";

const primaryBtn =
  "inline-flex h-12 items-center justify-center rounded-xl bg-green px-4 text-sm font-bold text-on-green transition hover:bg-green-dark disabled:opacity-60";
