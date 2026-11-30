import { useEffect, useMemo, useRef, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { LogOut, MapPinned, Search, UserRound } from "lucide-react";
import { AccountDialog } from "@/components/account-dialog";
import { CampusMap } from "@/components/campus-map";
import { DetailDialog } from "@/components/detail-dialog";
import { PinMark } from "@/components/pin-swatch";
import {
  FACILITIES,
  FILTERS,
  PIN_LABEL,
  facilitiesForSport,
  facilityById,
  leadPrice,
  type Facility,
} from "@/data/facilities";
import { profileComplete, readSaved, useAccount, type Profile } from "@/lib/account";
import { cn } from "@/lib/cn";

export const Route = createFileRoute("/")({
  component: Home,
});

function Home() {
  const accountApi = useAccount();
  const [activeId, setActiveId] = useState<string>("stadion");
  const [detailId, setDetailId] = useState<string | null>(null);
  const [confirm, setConfirm] = useState<Facility | null>(null);
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("Semua");
  const [accountOpen, setAccountOpen] = useState(false);
  const [accountMode, setAccountMode] = useState<"login" | "register" | "profile">("login");
  const [toast, setToast] = useState<string | null>(null);
  const searchRef = useRef<HTMLInputElement>(null);
  const active = facilityById(activeId) ?? FACILITIES[0];
  const detail = facilityById(detailId);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 3400);
    return () => window.clearTimeout(timer);
  }, [toast]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        searchRef.current?.focus();
      }
      if (event.key === "Escape") setConfirm(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const recommended = useMemo(
    () => facilitiesForSport(accountApi.profile?.sport),
    [accountApi.profile?.sport],
  );

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return FACILITIES.filter((place) => {
      const matchesFilter = filter === "Semua" || place.filter === filter;
      const hay = `${place.name} ${place.category} ${place.description}`.toLowerCase();
      return matchesFilter && (!q || hay.includes(q));
    });
  }, [filter, query]);

  function showOnMap(facility: Facility) {
    setActiveId(facility.id);
    setDetailId(null);
    document.getElementById("peta")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function openAccount(mode: "login" | "register" | "profile") {
    setAccountMode(mode);
    setAccountOpen(true);
  }

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-30 border-b border-line/80 bg-paper/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
          <a href="#peta" className="flex items-center gap-2.5 text-ink">
            <span className="grid size-10 place-items-center rounded-xl bg-green text-lime">
              <MapPinned className="size-5" />
            </span>
            <span className="leading-none">
              <span className="font-display block text-lg font-extrabold tracking-tight">
                Aktif<span className="text-green">Rute</span>
              </span>
              <span className="text-xs font-medium text-muted">Universitas Negeri Malang</span>
            </span>
          </a>
          <nav className="hidden items-center gap-5 text-sm font-semibold text-muted sm:flex">
            <a href="#peta" className="hover:text-ink">Peta</a>
            <a href="#fasilitas" className="hover:text-ink">Fasilitas</a>
          </nav>
          <div className="flex items-center gap-2">
            <button
              type="button"
              className="grid size-10 place-items-center rounded-full border border-line bg-card text-green"
              aria-label="Bantuan"
              onClick={() =>
                setToast("Pilih penanda atau kartu fasilitas. Masuk untuk menyimpan biodata. Ctrl+K fokus ke pencarian.")
              }
            >
              ?
            </button>
            {accountApi.account ? (
              <>
                <button
                  type="button"
                  onClick={() => openAccount("profile")}
                  className="inline-flex h-10 items-center gap-2 rounded-full border border-line bg-card pr-3 pl-1 text-sm font-semibold"
                >
                  <span className="grid size-8 place-items-center overflow-hidden rounded-full bg-green-soft text-green">
                    {accountApi.account.avatar ? (
                      <img src={accountApi.account.avatar} alt="" className="size-full object-cover" />
                    ) : (
                      accountApi.account.username.slice(0, 1).toUpperCase()
                    )}
                  </span>
                  <span className="hidden max-w-28 truncate sm:inline">{accountApi.account.username}</span>
                </button>
                <button
                  type="button"
                  aria-label="Keluar"
                  className="grid size-10 place-items-center rounded-full border border-line bg-card text-green"
                  onClick={async () => {
                    await accountApi.logout();
                    setToast("Kamu sudah keluar.");
                  }}
                >
                  <LogOut className="size-4" />
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={() => openAccount("login")}
                className="inline-flex h-10 items-center gap-2 rounded-full bg-green px-4 text-sm font-bold text-on-green"
              >
                <UserRound className="size-4" />
                Masuk
              </button>
            )}
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
        <section className="mb-6 grid items-end gap-6 lg:grid-cols-[1.3fr_0.7fr]">
          <div>
            <p className="text-xs font-bold tracking-widest text-green uppercase">Delapan fasilitas terpetakan</p>
            <h1 className="mt-2 max-w-xl font-display text-4xl font-extrabold tracking-tight text-ink sm:text-5xl">
              Temukan tempat yang bikin kamu terus bergerak.
            </h1>
            <p className="mt-3 max-w-xl text-base text-muted">
              Peta kawasan kampus membawa penanda yang sama dengan lembar koordinat: stadion, dua lapangan
              basket, voli, voli pantai, tenis, kolam, dan performance laboratory.
            </p>
          </div>
          <dl className="grid grid-cols-3 gap-3 rounded-card border border-line bg-card p-4 shadow-card">
            <Stat value="08" label="Fasilitas" />
            <Stat value="1:5.000" label="Skala peta" />
            <Stat value="02" label="Kuning berbeda" />
          </dl>
        </section>

        <section id="peta" className="scroll-mt-20 grid items-start gap-4 lg:grid-cols-[minmax(0,1fr)_320px]">
          <CampusMap activeId={activeId} onSelect={setActiveId} onOpenDetail={setDetailId} />
          <aside className="rounded-card border border-line bg-card p-4 shadow-card">
            <h2 className="font-display text-lg font-extrabold">Legenda</h2>
            <p className="mt-1 text-xs leading-relaxed text-muted">
              Warna mengikuti simbol X pada peta referensi. Kuning utara bukan Basket A2.
            </p>
            <ul className="mt-3 grid gap-1.5">
              {FACILITIES.map((facility) => {
                const selected = facility.id === activeId;
                return (
                  <li key={facility.id}>
                    <button
                      type="button"
                      onClick={() => setActiveId(facility.id)}
                      className={cn(
                        "flex w-full items-center gap-2 rounded-xl px-2 py-2 text-left transition",
                        selected ? "bg-green-soft" : "hover:bg-paper",
                      )}
                    >
                      <PinMark pin={facility.pin} className="size-5 shrink-0" />
                      <span className="min-w-0">
                        <span className="block truncate text-sm font-semibold">{facility.name}</span>
                        <span className="block text-xs text-muted">{PIN_LABEL[facility.pin]}</span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
            <div className="mt-4 border-t border-line pt-4">
              <p className="text-xs font-bold tracking-widest text-muted uppercase">Dipilih</p>
              <h3 className="mt-1 font-display text-xl font-extrabold">{active.name}</h3>
              <p className="mt-1 text-sm text-muted">{active.summary}</p>
              <p className="mt-2 text-sm font-bold tabular-nums">{leadPrice(active)}</p>
              <button
                type="button"
                onClick={() => setDetailId(active.id)}
                className="mt-3 inline-flex h-11 w-full items-center justify-center rounded-xl bg-green text-sm font-bold text-on-green"
              >
                Lihat detail fasilitas
              </button>
            </div>
          </aside>
        </section>

        <section id="fasilitas" className="scroll-mt-20 mt-12">
          <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-xs font-bold tracking-widest text-green uppercase">Kartu fasilitas</p>
              <h2 className="font-display text-3xl font-extrabold">Pilih rute untuk bergerak.</h2>
            </div>
            <p className="text-sm font-semibold text-muted tabular-nums">
              {String(visible.length).padStart(2, "0")} ditampilkan
            </p>
          </div>

          {accountApi.account && accountApi.profile ? (
            <div className="mb-4 rounded-2xl bg-green px-4 py-3 text-on-green">
              <p className="text-sm">
                <span className="font-bold">{accountApi.account.username}</span>
                {" · "}
                {accountApi.profile.goal}. Olahraga yang kamu pilih: {accountApi.profile.sport}.
              </p>
              <RecommendNote sport={accountApi.profile.sport} matches={recommended} />
            </div>
          ) : null}

          <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center">
            <label className="relative min-w-0 flex-1">
              <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted" />
              <input
                ref={searchRef}
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                type="search"
                placeholder="Cari nama tempat atau olahraga"
                aria-label="Cari lokasi olahraga"
                className="h-12 w-full rounded-xl border border-line bg-card pr-3 pl-10 text-sm outline-none focus:border-green"
              />
            </label>
          </div>
          <div className="mb-5 flex flex-wrap gap-2" role="tablist" aria-label="Filter kategori">
            {FILTERS.map((item) => (
              <button
                key={item}
                type="button"
                role="tab"
                aria-selected={filter === item}
                onClick={() => setFilter(item)}
                className={cn(
                  "h-10 rounded-full px-3 text-sm font-semibold",
                  filter === item ? "bg-green text-on-green" : "bg-card text-ink ring-1 ring-line",
                )}
              >
                {item}
              </button>
            ))}
          </div>

          {visible.length === 0 ? (
            <div className="rounded-card border border-dashed border-line bg-card px-6 py-12 text-center">
              <p className="font-display text-xl font-extrabold">Tidak ada fasilitas pada filter ini.</p>
              <p className="mx-auto mt-2 max-w-md text-sm text-muted">
                {filter === "Bulu tangkis"
                  ? "Lapangan bulu tangkis belum ada pada peta koordinat, jadi tidak ditampilkan agar lokasinya tidak dikira-kira."
                  : "Coba kata kunci lain, atau kembali ke Semua."}
              </p>
            </div>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2">
              {visible.map((facility) => (
                <article key={facility.id} className="overflow-hidden rounded-card border border-line bg-card shadow-card">
                  <button type="button" onClick={() => setDetailId(facility.id)} className="block w-full text-left">
                    <img src={facility.photos[0]} alt={facility.name} className="aspect-[16/10] w-full object-cover" />
                    <div className="p-4">
                      <p className="flex items-center gap-2 text-xs font-bold tracking-wide text-green uppercase">
                        <PinMark pin={facility.pin} className="size-4" />
                        {facility.category}
                      </p>
                      <h3 className="mt-1 font-display text-xl font-extrabold">{facility.name}</h3>
                      <p className="mt-1 line-clamp-2 text-sm text-muted">{facility.summary}</p>
                      <div className="mt-3 flex items-center justify-between gap-3">
                        <span className="text-sm font-bold tabular-nums">{leadPrice(facility)}</span>
                        <span className="text-sm font-semibold text-green">Lihat detail</span>
                      </div>
                    </div>
                  </button>
                </article>
              ))}
            </div>
          )}
        </section>

        <footer className="mt-12 border-t border-line py-6 text-xs leading-relaxed text-muted">
          Posisi delapan penanda diambil dari pusat simbol X pada lembar koordinat, lalu dipindahkan ke gambar
          eksekusi yang skalanya sama. Kuning utara adalah Lapangan Voli, kuning selatan adalah Lapangan Basket
          A2. Foto kartu memakai berkas fasilitas yang sesuai; gambar desain yang bukan lapangan yang dimaksud
          tidak ditampilkan. Jam di luar jendela tarif tenis belum ada pada data sumber.
        </footer>
      </main>

      <DetailDialog
        facility={detail}
        onOpenChange={(open) => {
          if (!open) setDetailId(null);
        }}
        onChoose={(facility) => {
          setDetailId(null);
          setConfirm(facility);
        }}
        onShowMap={showOnMap}
      />

      <AccountDialog
        open={accountOpen}
        mode={accountMode}
        busy={accountApi.busy}
        account={accountApi.account}
        profile={accountApi.profile}
        onMode={setAccountMode}
        onOpenChange={setAccountOpen}
        onToast={setToast}
        onLogin={async (email, password, username, remember) => {
          const next = await accountApi.login(email, password, username, remember);
          const savedProfile = readSaved().profile ?? accountApi.profile;
          if (!profileComplete(savedProfile)) {
            setAccountMode("profile");
            setToast(`Masuk berhasil. Lengkapi biodata, ${next.username}.`);
          } else {
            setAccountOpen(false);
            setToast("Masuk berhasil. Selamat datang kembali.");
          }
        }}
        onRegister={accountApi.register}
        onReset={async (email) => {
          await accountApi.resetPassword(email);
          setToast("Jika email terdaftar, tautan pengaturan ulang sudah dikirim. Cek inbox dan spam.");
        }}
        onSaveProfile={(nextProfile: Profile, avatar: string) => {
          accountApi.saveProfile(nextProfile, avatar);
          setToast("Profil tersimpan. Silakan pilih lokasi. Langkah 2 dari 3.");
        }}
      />

      {confirm ? (
        <div className="fixed inset-0 z-50 grid place-items-center bg-ink/45 p-4" role="presentation">
          <div role="dialog" aria-modal="true" aria-labelledby="confirm-title" className="w-full max-w-md rounded-card bg-card p-6 shadow-float">
            <h2 id="confirm-title" className="font-display text-2xl font-extrabold">Siap mulai bergerak?</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              {confirm.name} sudah kamu pilih. Tarif terendah {confirm.prices[0]?.value}. Pajak: {confirm.tax}.
              Pastikan ketersediaan langsung kepada pengelola sebelum berkunjung. Langkah 3 dari 3.
            </p>
            <div className="mt-4 grid gap-2">
              <a
                href={confirm.mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-12 items-center justify-center rounded-xl bg-green text-sm font-bold text-on-green"
              >
                Buka rute di Maps
              </a>
              <button type="button" className="h-11 text-sm font-semibold text-green" onClick={() => setConfirm(null)}>
                Mengerti
              </button>
            </div>
          </div>
        </div>
      ) : null}

      {toast ? (
        <div role="status" className="fixed bottom-4 left-1/2 z-50 w-[min(440px,calc(100%-2rem))] -translate-x-1/2 rounded-2xl bg-ink px-4 py-3 text-sm text-on-green shadow-float">
          {toast}
        </div>
      ) : null}
    </div>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div>
      <dt className="font-display text-lg font-extrabold text-green tabular-nums">{value}</dt>
      <dd className="text-xs text-muted">{label}</dd>
    </div>
  );
}

function RecommendNote({ sport, matches }: { sport: string; matches: Facility[] }) {
  if (matches.length === 0) {
    return (
      <p className="mt-1 text-sm text-lime">
        {sport} belum punya fasilitas terverifikasi di peta ini. Lokasinya tidak dikira-kira.
      </p>
    );
  }
  return (
    <p className="mt-1 text-sm text-lime">
      Cocok untukmu: {matches.map((item) => item.name).join(", ")}.
    </p>
  );
}
