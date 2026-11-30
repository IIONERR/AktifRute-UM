import { i as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { n as require_jsx_runtime } from "../_libs/radix-ui__react-context+react.mjs";
import { a as RotateCcw, c as MapPinned, d as EyeOff, i as Search, l as LogOut, n as UserRound, o as Plus, s as Minus, t as X, u as Eye } from "../_libs/lucide-react.mjs";
import { a as DialogOverlay, i as DialogDescription, n as DialogClose, o as DialogPortal, r as DialogContent, s as DialogTitle, t as Dialog } from "../_libs/@radix-ui/react-dialog+[...].mjs";
import { t as clsx } from "../_libs/clsx.mjs";
import { t as twMerge } from "../_libs/tailwind-merge.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-bYKqYhQZ.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var PIN_LABEL = {
	basket: "Hijau",
	voli: "Kuning utara",
	stadion: "Ungu",
	kolam: "Biru",
	pantai: "Pink",
	tenis: "Putih",
	lab: "Merah",
	a2: "Kuning selatan"
};
var FILTERS = [
	"Semua",
	"Futsal / sepak bola",
	"Basket",
	"Bola voli",
	"Voli pantai",
	"Renang",
	"Tenis",
	"Fitness / gym",
	"Bulu tangkis"
];
var GOALS = [
	"Meningkatkan kebugaran",
	"Meningkatkan kekuatan dan otot",
	"Meningkatkan stamina",
	"Menjaga kesehatan",
	"Mengembangkan kemampuan olahraga",
	"Rekreasi dan bersosialisasi"
];
var SPORTS = [
	"Fitness / gym",
	"Futsal / sepak bola",
	"Basket",
	"Bola voli",
	"Voli pantai",
	"Renang",
	"Tenis",
	"Lari / atletik",
	"Bulu tangkis",
	"Beladiri",
	"Yoga / kebugaran umum",
	"Lainnya"
];
/**
* Marker centers measured from the thick X symbols on Letak Koordinat.jpg.
* Gambar Eksekusi is the same sheet (mean pixel difference ~2, shift 0),
* so these percentages land on the identical geographic points.
*/
var FACILITIES = [
	{
		id: "voli",
		name: "Lapangan Voli UM",
		category: "Bola voli",
		filter: "Bola voli",
		sports: ["Bola voli"],
		pin: "voli",
		x: 27.069,
		y: 16.829,
		positionNote: "Kuning utara, di atas lapangan basket hijau",
		summary: "Lapangan voli di ujung utara kawasan, bersebelahan dengan lapangan basket.",
		description: "Lapangan Voli Universitas Negeri Malang merupakan fasilitas olahraga yang mendukung aktivitas latihan rutin, pertandingan internal maupun eksternal, serta penyelenggaraan turnamen mahasiswa. Tempat ini menjadi ruang bagi pecinta bola voli untuk mengembangkan teknik permainan, meningkatkan koordinasi tubuh, melatih kekuatan fisik, dan membangun kekompakan tim.",
		prices: [{
			label: "Harga terendah",
			value: "Rp60.000 / jam"
		}, {
			label: "Harga tertinggi",
			value: "Rp100.000 / jam"
		}],
		tax: "Belum termasuk",
		hours: "Jam operasional belum tercantum pada data sumber.",
		hoursVerified: false,
		mapsUrl: "https://maps.app.goo.gl/oLEyUPD9iww4jSSN6",
		photos: ["/fasilitas/voli/1.jpg"],
		amenities: ["Lapangan bola voli", "Latihan dan turnamen"]
	},
	{
		id: "basket",
		name: "Lapangan Basket UM",
		category: "Bola basket",
		filter: "Basket",
		sports: ["Basket"],
		pin: "basket",
		x: 25.666,
		y: 19.193,
		positionNote: "Hijau, tepat di selatan penanda voli kuning",
		summary: "Lapangan basket di sisi utara kawasan, dekat Lapangan Voli UM.",
		description: "Lapangan Basket Universitas Negeri Malang merupakan fasilitas olahraga yang digunakan untuk kegiatan latihan, kompetisi antarfakultas, serta kejuaraan tingkat regional. Fasilitas ini menjadi tempat untuk mengembangkan dribbling, passing, shooting, serta kecepatan, kelincahan, dan koordinasi.",
		prices: [{
			label: "Harga terendah",
			value: "Rp60.000 / jam"
		}, {
			label: "Harga tertinggi",
			value: "Rp100.000 / jam"
		}],
		tax: "Belum termasuk",
		hours: "Jam operasional belum tercantum pada data sumber.",
		hoursVerified: false,
		mapsUrl: "https://maps.app.goo.gl/avpPLiDhLJ2fDHaL7",
		photos: ["/fasilitas/basket/1.jpg"],
		amenities: ["Lapangan basket", "Latihan dan kompetisi"]
	},
	{
		id: "stadion",
		name: "Stadion Cakrawala UM",
		category: "Sepak bola dan lari",
		filter: "Futsal / sepak bola",
		sports: ["Futsal / sepak bola", "Lari / atletik"],
		pin: "stadion",
		x: 27.472,
		y: 27.271,
		positionNote: "Ungu, di tengah lapangan oval stadion",
		summary: "Stadion di lapangan oval utara kawasan kampus, dengan tribun penonton.",
		description: "Stadion Sepak Bola Universitas Negeri Malang merupakan fasilitas olahraga yang dirancang untuk menunjang kegiatan latihan, pertandingan antarfakultas, hingga kompetisi tingkat regional. Dilengkapi area lapangan yang representatif dan tribun penonton, fasilitas ini menjadi pilihan bagi mahasiswa maupun komunitas olahraga untuk mengembangkan kemampuan sepak bola, meningkatkan kebugaran fisik, serta membangun kerja sama dan sportivitas dalam tim.",
		prices: [{
			label: "Harga terendah",
			value: "Rp832.500 / 2 jam (pagi)"
		}, {
			label: "Harga tertinggi",
			value: "Rp943.500 / 2 jam (malam)"
		}],
		tax: "Sudah termasuk",
		hours: "Ada tarif pagi dan malam. Rentang jam pastinya belum tercantum.",
		hoursVerified: false,
		mapsUrl: "https://maps.app.goo.gl/WdT3F5bNwjfvvMBSA",
		photos: [
			"/fasilitas/stadion/1.jpg",
			"/fasilitas/stadion/2.jpg",
			"/fasilitas/stadion/3.jpg"
		],
		amenities: [
			"Lapangan sepak bola",
			"Tribun penonton",
			"Latihan dan pertandingan"
		]
	},
	{
		id: "kolam",
		name: "Kolam Renang UM",
		category: "Renang",
		filter: "Renang",
		sports: ["Renang"],
		pin: "kolam",
		x: 23.485,
		y: 36.648,
		positionNote: "Biru, di atas bangunan kolam berbentuk persegi",
		summary: "Kolam renang di barat cluster fasilitas, pada bangunan kolam persegi.",
		description: "Kolam Renang Universitas Negeri Malang merupakan fasilitas olahraga air yang mendukung kegiatan latihan renang, pembelajaran pendidikan jasmani, aktivitas kebugaran, serta penyelenggaraan perlombaan. Fasilitas ini dapat dimanfaatkan untuk mengembangkan kemampuan berenang, meningkatkan koordinasi gerak, dan melatih daya tahan tubuh.",
		prices: [{
			label: "Harga terendah",
			value: "Rp15.000 / 2 jam"
		}, {
			label: "Harga tertinggi",
			value: "Rp2.500.000 / event"
		}],
		tax: "Belum termasuk",
		hours: "Jam operasional belum tercantum pada data sumber.",
		hoursVerified: false,
		mapsUrl: "https://maps.app.goo.gl/VRMvzJ5RecfXgz128",
		photos: [
			"/fasilitas/kolam/1.jpg",
			"/fasilitas/kolam/2.jpg",
			"/fasilitas/kolam/3.jpg"
		],
		amenities: ["Kolam renang", "Latihan dan perlombaan"]
	},
	{
		id: "pantai",
		name: "Lapangan Voli Pantai UM",
		category: "Voli pantai",
		filter: "Voli pantai",
		sports: ["Voli pantai", "Bola voli"],
		pin: "pantai",
		x: 27.731,
		y: 35.996,
		positionNote: "Pink, di timur kolam renang",
		summary: "Lapangan pasir di timur kolam, utara gedung Performance Laboratory.",
		description: "Lapangan Voli Pantai Universitas Negeri Malang merupakan fasilitas olahraga dengan permukaan pasir yang diperuntukkan bagi kegiatan latihan, pertandingan persahabatan, dan turnamen voli pantai. Permainan di atas pasir melatih keseimbangan, daya tahan, kelincahan, koordinasi, dan kekuatan tubuh.",
		prices: [{
			label: "Harga terendah",
			value: "Rp80.000 / jam"
		}, {
			label: "Harga tertinggi",
			value: "Rp250.000 / jam"
		}],
		tax: "Belum termasuk",
		hours: "Jam operasional belum tercantum pada data sumber.",
		hoursVerified: false,
		mapsUrl: "https://maps.app.goo.gl/KXpttaxAAVXJLHsD9",
		photos: ["/fasilitas/voli-pantai/2.jpg"],
		amenities: ["Permukaan pasir", "Latihan dan turnamen"]
	},
	{
		id: "tenis",
		name: "Lapangan Tennis Cakrawala UM",
		category: "Tenis",
		filter: "Tenis",
		sports: ["Tenis"],
		pin: "tenis",
		x: 31.759,
		y: 38.683,
		positionNote: "Putih, di timur lapangan voli pantai",
		summary: "Tiga lapangan tenis di sisi timur cluster, dekat Performance Laboratory.",
		description: "Lapangan Tenis Universitas Negeri Malang merupakan fasilitas olahraga yang dirancang untuk menunjang aktivitas latihan rutin, pertandingan antarmahasiswa, hingga kejuaraan kampus. Dengan permukaan lapangan yang terawat, pencahayaan yang memadai, dan lingkungan yang nyaman, fasilitas ini mendukung pengembangan keterampilan bermain tenis. Tersedia tiga lapangan.",
		prices: [
			{
				label: "Siang, 06.00–18.00",
				value: "Rp88.800 / jam"
			},
			{
				label: "Malam, 18.00–23.00",
				value: "Rp99.900 / jam"
			},
			{
				label: "Tarif event",
				value: "Rp1.554.000 / 8 jam"
			}
		],
		tax: "Sudah termasuk",
		hours: "06.00–23.00, mengikuti jendela tarif siang dan malam.",
		hoursVerified: true,
		mapsUrl: "https://maps.app.goo.gl/akFvuyVEZDYt52GNA",
		photos: ["/fasilitas/tenis/1.jpg", "/fasilitas/tenis/3.jpg"],
		amenities: [
			"Tiga lapangan",
			"Pencahayaan",
			"Latihan dan kejuaraan"
		]
	},
	{
		id: "lab",
		name: "Performance Laboratory UM",
		category: "Fitness dan kebugaran",
		filter: "Fitness / gym",
		sports: ["Fitness / gym", "Yoga / kebugaran umum"],
		pin: "lab",
		x: 26.458,
		y: 40.586,
		positionNote: "Merah, pada gedung di selatan voli pantai",
		summary: "Laboratorium performa dan gym di gedung selatan cluster kolam.",
		description: "Performance Laboratory UM adalah fasilitas kebugaran untuk latihan fisik dan pengembangan kondisi tubuh. Aktivitas di sini membantu melatih kekuatan otot, meningkatkan daya tahan, mengembangkan kemampuan fungsional, serta mendukung tujuan kebugaran melalui latihan yang konsisten.",
		prices: [
			{
				label: "Membership",
				value: "Rp50.000"
			},
			{
				label: "Pendaftaran awal",
				value: "Rp70.000"
			},
			{
				label: "Total pembayaran awal",
				value: "Rp120.000"
			}
		],
		tax: "Tidak tercantum pada data sumber",
		hours: "Jam operasional belum tercantum pada data sumber.",
		hoursVerified: false,
		mapsUrl: "https://maps.app.goo.gl/qxiUJMAzMP123out5",
		photos: ["/fasilitas/lab/1.jpg", "/fasilitas/lab/2.jpg"],
		amenities: ["Area fitness", "Latihan kekuatan dan kardio"]
	},
	{
		id: "a2",
		name: "Lapangan Basket A2 UM",
		category: "Bola basket",
		filter: "Basket",
		sports: ["Basket"],
		pin: "a2",
		x: 27.65,
		y: 84.46,
		positionNote: "Kuning selatan, jangan tertukar dengan voli di utara",
		summary: "Lapangan basket terbuka di ujung selatan batas kawasan. Penggunaan gratis.",
		description: "Lapangan Basket A2 Universitas Negeri Malang merupakan fasilitas olahraga yang dapat dimanfaatkan secara gratis untuk aktivitas bermain basket, latihan mandiri, maupun kegiatan olahraga bersama. Tempat ini menjadi alternatif bagi mahasiswa dan komunitas yang ingin berlatih tanpa biaya sewa lapangan.",
		prices: [
			{
				label: "Harga terendah",
				value: "Rp0"
			},
			{
				label: "Harga tertinggi",
				value: "Rp0"
			},
			{
				label: "Biaya penggunaan",
				value: "Gratis"
			}
		],
		tax: "Tidak berlaku",
		hours: "Jam operasional belum tercantum pada data sumber.",
		hoursVerified: false,
		mapsUrl: "https://maps.app.goo.gl/9EckYapvQbCpajsD8",
		photos: ["/fasilitas/basket-a2/1.jpg", "/fasilitas/basket-a2/2.jpg"],
		amenities: ["Lapangan basket terbuka", "Gratis"]
	}
];
function leadPrice(facility) {
	if (facility.prices.some((line) => line.value === "Gratis")) return "Gratis";
	return facility.prices[0]?.value ?? "";
}
function facilityById(id) {
	return FACILITIES.find((item) => item.id === id) ?? null;
}
function facilitiesForSport(sport) {
	if (!sport || sport === "Lainnya") return FACILITIES;
	return FACILITIES.filter((item) => item.sports.includes(sport));
}
var firebaseConfig = {
	apiKey: "AIzaSyBio0Xxd3twrZwUstgIJh_0rRLqRLBdTe4",
	authDomain: "aktifrute-um.firebaseapp.com",
	projectId: "aktifrute-um",
	storageBucket: "aktifrute-um.firebasestorage.app",
	messagingSenderId: "222658593177",
	appId: "1:222658593177:web:35cea3321741da514bd308",
	measurementId: "G-HVSF266KTP"
};
var authPromise = null;
function loadAuth() {
	if (!authPromise) authPromise = (async () => {
		const { initializeApp, getApps } = await import("../_libs/firebase.mjs").then((n) => n.n);
		const { getAuth, browserLocalPersistence, setPersistence } = await import("../_libs/firebase.mjs").then((n) => n.t);
		const auth = getAuth(getApps()[0] ?? initializeApp(firebaseConfig));
		await setPersistence(auth, browserLocalPersistence);
		return auth;
	})();
	return authPromise;
}
function authErrorMessage(code, fallback) {
	return code && {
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
		"auth/invalid-continue-uri": "Tautan lanjut tidak valid."
	}[code] || fallback;
}
var STORAGE_KEY = "aktifrute-demo-v1";
function readSaved() {
	if (typeof window === "undefined") return {};
	try {
		return JSON.parse(localStorage.getItem("aktifrute-demo-v1") || "{}");
	} catch {
		return {};
	}
}
function writeSaved(data) {
	try {
		localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
	} catch {
		throw new Error("Data terlalu besar untuk disimpan. Foto profil mungkin tidak tersimpan.");
	}
}
function profileComplete(profile) {
	return !!(profile && profile.goal && profile.sport && profile.target);
}
function useAccount() {
	const [account, setAccount] = (0, import_react.useState)(null);
	const [profile, setProfile] = (0, import_react.useState)(null);
	const [ready, setReady] = (0, import_react.useState)(false);
	const [busy, setBusy] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		const saved = readSaved();
		if (saved.profile) setProfile(saved.profile);
		let stop = () => {};
		let cancelled = false;
		loadAuth().then(async (auth) => {
			const { onAuthStateChanged } = await import("../_libs/firebase.mjs").then((n) => n.t);
			if (cancelled) return;
			stop = onAuthStateChanged(auth, (user) => {
				const fresh = readSaved();
				if (fresh.profile) setProfile(fresh.profile);
				if (!user) {
					setAccount(null);
					setReady(true);
					return;
				}
				const username = fresh.account?.username || (user.email || "").split("@")[0] || "Pengguna";
				const next = {
					uid: user.uid,
					email: user.email || "",
					username,
					avatar: fresh.avatar || fresh.account?.avatar || ""
				};
				setAccount(next);
				setReady(true);
			});
		}).catch(() => setReady(true));
		return () => {
			cancelled = true;
			stop();
		};
	}, []);
	async function login(email, password, usernameInput, remember) {
		setBusy(true);
		try {
			const auth = await loadAuth();
			const { signInWithEmailAndPassword } = await import("../_libs/firebase.mjs").then((n) => n.t);
			const user = (await signInWithEmailAndPassword(auth, email.trim(), password)).user;
			const saved = readSaved();
			const username = usernameInput.trim() || saved.account?.username || (user.email || email).split("@")[0];
			const next = {
				uid: user.uid,
				email: user.email || email.trim(),
				username,
				avatar: saved.avatar || saved.account?.avatar || ""
			};
			setAccount(next);
			if (remember) writeSaved({
				...saved,
				account: next,
				avatar: next.avatar
			});
			else writeSaved({
				...saved,
				account: null,
				avatar: next.avatar
			});
			return next;
		} catch (error) {
			const code = error.code;
			throw new Error(authErrorMessage(code, "Masuk gagal. Periksa email dan password."));
		} finally {
			setBusy(false);
		}
	}
	async function register(email, password) {
		setBusy(true);
		try {
			const auth = await loadAuth();
			const { createUserWithEmailAndPassword, signOut } = await import("../_libs/firebase.mjs").then((n) => n.t);
			await createUserWithEmailAndPassword(auth, email.trim(), password);
			await signOut(auth);
		} catch (error) {
			const code = error.code;
			throw new Error(authErrorMessage(code, "Pendaftaran gagal. Coba lagi."));
		} finally {
			setBusy(false);
		}
	}
	async function resetPassword(email) {
		setBusy(true);
		try {
			const auth = await loadAuth();
			const { sendPasswordResetEmail } = await import("../_libs/firebase.mjs").then((n) => n.t);
			const settings = typeof location !== "undefined" && (location.protocol === "http:" || location.protocol === "https:") ? {
				url: location.origin + location.pathname,
				handleCodeInApp: false
			} : void 0;
			await sendPasswordResetEmail(auth, email.trim(), settings);
		} catch (error) {
			const code = error.code;
			if (code === "auth/user-not-found") throw new Error("Email tidak terdaftar. Daftar dulu, atau cek Firebase Authentication.");
			throw new Error(authErrorMessage(code, "Gagal mengirim email pengaturan ulang."));
		} finally {
			setBusy(false);
		}
	}
	function saveProfile(nextProfile, avatar, username) {
		const saved = readSaved();
		const nextAccount = account ? {
			...account,
			avatar,
			username: username || account.username
		} : saved.account || null;
		writeSaved({
			account: nextAccount,
			profile: nextProfile,
			avatar
		});
		setProfile(nextProfile);
		if (nextAccount) setAccount(nextAccount);
	}
	async function logout() {
		try {
			const auth = await loadAuth();
			const { signOut } = await import("../_libs/firebase.mjs").then((n) => n.t);
			await signOut(auth);
		} catch {}
		const saved = readSaved();
		writeSaved({
			profile: saved.profile || null,
			account: null,
			avatar: saved.avatar || ""
		});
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
		logout
	};
}
var emptyProfile = {
	campus: "",
	goal: "",
	target: "",
	age: "",
	gender: "",
	height: "",
	weight: "",
	sport: ""
};
function AccountDialog(props) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
		open: props.open,
		onOpenChange: props.onOpenChange,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogPortal, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogOverlay, { className: "fixed inset-0 z-40 bg-ink/45" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
			className: "fixed top-1/2 left-1/2 z-50 max-h-[88vh] w-[min(640px,calc(100%-1.5rem))] -translate-x-1/2 -translate-y-1/2 overflow-auto rounded-card bg-card p-6 shadow-float",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mb-4 flex items-start justify-between gap-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogTitle, {
						className: "font-display text-2xl font-extrabold",
						children: [
							props.mode === "login" && "Masuk ke AktifRute",
							props.mode === "register" && "Buat akun",
							props.mode === "profile" && "Ceritakan sedikit tentang dirimu"
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, {
						className: "mt-1 text-sm text-muted",
						children: props.mode === "profile" ? "Langkah 1 dari 3. Biodata ini menyimpan preferensi olahragamu di perangkat ini." : "Akun memakai Firebase Authentication proyek AktifRute UM."
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogClose, {
						className: "grid size-11 place-items-center rounded-full border border-line text-ink",
						"aria-label": "Tutup",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-4" })
					})]
				}),
				props.mode === "login" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoginForm, { ...props }) : null,
				props.mode === "register" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RegisterForm, { ...props }) : null,
				props.mode === "profile" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProfileForm, { ...props }) : null
			]
		})] })
	});
}
function LoginForm({ busy, onLogin, onReset, onMode }) {
	const [email, setEmail] = (0, import_react.useState)("");
	const [username, setUsername] = (0, import_react.useState)("");
	const [password, setPassword] = (0, import_react.useState)("");
	const [show, setShow] = (0, import_react.useState)(false);
	const [remember, setRemember] = (0, import_react.useState)(true);
	const [error, setError] = (0, import_react.useState)("");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
		className: "grid gap-3",
		onSubmit: async (event) => {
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
		},
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
				label: "Email",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					required: true,
					type: "email",
					autoComplete: "email",
					value: email,
					onChange: (event) => setEmail(event.target.value),
					placeholder: "nama@email.com",
					className: inputClass
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
				label: "Nama akun",
				hint: "opsional",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					value: username,
					autoComplete: "username",
					onChange: (event) => setUsername(event.target.value),
					placeholder: "Nama yang tampil di beranda",
					className: inputClass
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
				label: "Password",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						required: true,
						minLength: 6,
						type: show ? "text" : "password",
						autoComplete: "current-password",
						value: password,
						onChange: (event) => setPassword(event.target.value),
						placeholder: "Minimal 6 karakter",
						className: inputClass
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "absolute top-1/2 right-2 grid size-9 -translate-y-1/2 place-items-center text-muted",
						"aria-label": show ? "Sembunyikan password" : "Tampilkan password",
						onClick: () => setShow((value) => !value),
						children: show ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EyeOff, { className: "size-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "size-4" })
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between gap-3 text-sm",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "flex items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "checkbox",
						checked: remember,
						onChange: (event) => setRemember(event.target.checked)
					}), "Ingat saya"]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "font-semibold text-green",
					disabled: busy,
					onClick: async () => {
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
					},
					children: "Lupa password?"
				})]
			}),
			error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-danger",
				children: error
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "submit",
				disabled: busy,
				className: primaryBtn,
				children: busy ? "Memverifikasi…" : "Masuk"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				className: "text-sm text-muted",
				onClick: () => onMode("register"),
				children: ["Belum punya akun? ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "font-semibold text-green",
					children: "Daftar sekarang"
				})]
			})
		]
	});
}
function RegisterForm({ busy, onRegister, onMode, onToast }) {
	const [email, setEmail] = (0, import_react.useState)("");
	const [password, setPassword] = (0, import_react.useState)("");
	const [confirm, setConfirm] = (0, import_react.useState)("");
	const [error, setError] = (0, import_react.useState)("");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
		className: "grid gap-3",
		onSubmit: async (event) => {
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
		},
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
				label: "Email",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					required: true,
					type: "email",
					value: email,
					onChange: (event) => setEmail(event.target.value),
					className: inputClass
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
				label: "Password",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					required: true,
					minLength: 6,
					type: "password",
					autoComplete: "new-password",
					value: password,
					onChange: (event) => setPassword(event.target.value),
					className: inputClass
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
				label: "Ulangi password",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					required: true,
					type: "password",
					autoComplete: "new-password",
					value: confirm,
					onChange: (event) => setConfirm(event.target.value),
					className: inputClass
				})
			}),
			error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-danger",
				children: error
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "submit",
				disabled: busy,
				className: primaryBtn,
				children: busy ? "Mendaftarkan…" : "Daftar sekarang"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				className: "text-sm text-muted",
				onClick: () => onMode("login"),
				children: ["Sudah punya akun? ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "font-semibold text-green",
					children: "Masuk"
				})]
			})
		]
	});
}
function ProfileForm({ account, profile, onSaveProfile, onOpenChange }) {
	const [form, setForm] = (0, import_react.useState)(profile ?? emptyProfile);
	const [avatar, setAvatar] = (0, import_react.useState)(account?.avatar ?? "");
	const [error, setError] = (0, import_react.useState)("");
	(0, import_react.useEffect)(() => {
		setForm(profile ?? emptyProfile);
		setAvatar(account?.avatar ?? "");
	}, [profile, account]);
	function set(key, value) {
		setForm((current) => ({
			...current,
			[key]: value
		}));
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
		className: "grid gap-3 sm:grid-cols-2",
		onSubmit: (event) => {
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
		},
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-4 sm:col-span-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "grid size-16 cursor-pointer place-items-center overflow-hidden rounded-2xl bg-green-soft text-sm font-semibold text-green",
					children: [avatar ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: avatar,
						alt: "Foto profil",
						className: "size-full object-cover"
					}) : "Foto", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "file",
						accept: "image/*",
						hidden: true,
						onChange: (event) => {
							const file = event.target.files?.[0];
							if (!file) return;
							if (!file.type.startsWith("image/")) {
								setError("Pilih file gambar.");
								return;
							}
							if (file.size > 3145728) {
								setError("Ukuran foto maksimal 3 MB.");
								return;
							}
							const reader = new FileReader();
							reader.onload = () => setAvatar(String(reader.result || ""));
							reader.readAsDataURL(file);
						}
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-display text-lg font-extrabold",
					children: account?.username || "Profil olahragamu"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted",
					children: profileComplete(profile) ? "Perbarui biodata kapan saja." : "Profil baru"
				})] })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
				label: "Asal kampus",
				hint: "jika mahasiswa",
				className: "sm:col-span-2",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					value: form.campus,
					onChange: (event) => set("campus", event.target.value),
					placeholder: "Universitas Negeri Malang",
					className: inputClass
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
				label: "Tujuan berolahraga",
				className: "sm:col-span-2",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
					required: true,
					value: form.goal,
					onChange: (event) => set("goal", event.target.value),
					className: inputClass,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
						value: "",
						children: "Pilih tujuan utama"
					}), GOALS.map((goal) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: goal }, goal))]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
				label: "Target yang ingin dicapai",
				className: "sm:col-span-2",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					required: true,
					value: form.target,
					onChange: (event) => set("target", event.target.value),
					placeholder: "Rutin olahraga 3 kali seminggu",
					className: inputClass
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
				label: "Usia",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					required: true,
					type: "number",
					min: 10,
					max: 100,
					value: form.age,
					onChange: (event) => set("age", event.target.value),
					className: inputClass
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
				label: "Jenis kelamin",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
					required: true,
					value: form.gender,
					onChange: (event) => set("gender", event.target.value),
					className: inputClass,
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: "",
							children: "Pilih"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "Laki-laki" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "Perempuan" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "Tidak ingin menyebutkan" })
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
				label: "Tinggi badan (cm)",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					required: true,
					type: "number",
					min: 80,
					max: 250,
					value: form.height,
					onChange: (event) => set("height", event.target.value),
					className: inputClass
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
				label: "Berat badan (kg)",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					required: true,
					type: "number",
					min: 20,
					max: 300,
					value: form.weight,
					onChange: (event) => set("weight", event.target.value),
					className: inputClass
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
				label: "Olahraga yang diharapkan",
				className: "sm:col-span-2",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
					required: true,
					value: form.sport,
					onChange: (event) => set("sport", event.target.value),
					className: inputClass,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
						value: "",
						children: "Pilih jenis olahraga"
					}), SPORTS.map((sport) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: sport }, sport))]
				})
			}),
			error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-danger sm:col-span-2",
				children: error
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "submit",
				className: `${primaryBtn} sm:col-span-2`,
				children: "Simpan dan jelajahi lokasi"
			})
		]
	});
}
function Field({ label, hint, children, className }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
		className,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
			className: "mb-1 block text-sm font-semibold",
			children: [
				label,
				" ",
				hint ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "font-normal text-muted",
					children: [
						"(",
						hint,
						")"
					]
				}) : null
			]
		}), children]
	});
}
var inputClass = "h-12 w-full rounded-xl border border-line bg-paper px-3 text-sm text-ink outline-none focus:border-green";
var primaryBtn = "inline-flex h-12 items-center justify-center rounded-xl bg-green px-4 text-sm font-bold text-on-green transition hover:bg-green-dark disabled:opacity-60";
function cn(...inputs) {
	return twMerge(clsx(inputs));
}
function PinMark({ pin, className }) {
	const light = pin === "voli" || pin === "a2" || pin === "pantai" || pin === "tenis" || pin === "kolam";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
		viewBox: "0 0 32 32",
		className: cn("size-7 drop-shadow-sm", className),
		"aria-hidden": "true",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			d: "M6 6 L26 26 M26 6 L6 26",
			fill: "none",
			stroke: light ? "#142824" : "#fffcf7",
			strokeWidth: "8",
			strokeLinecap: "square"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			d: "M6 6 L26 26 M26 6 L6 26",
			fill: "none",
			className: strokeClass(pin),
			strokeWidth: "4.5",
			strokeLinecap: "square"
		})]
	});
}
function strokeClass(pin) {
	return {
		basket: "stroke-pin-basket",
		voli: "stroke-pin-voli",
		stadion: "stroke-pin-stadion",
		kolam: "stroke-pin-kolam",
		pantai: "stroke-pin-pantai",
		tenis: "stroke-pin-tenis",
		lab: "stroke-pin-lab",
		a2: "stroke-pin-a2"
	}[pin];
}
var ASPECT = 2200 / 1556;
var HIT_PX = 36;
function CampusMap({ activeId, onSelect, onOpenDetail }) {
	const viewportRef = (0, import_react.useRef)(null);
	const viewRef = (0, import_react.useRef)({
		s: 1,
		x: 0,
		y: 0
	});
	const [view, setView] = (0, import_react.useState)({
		s: 1,
		x: 0,
		y: 0
	});
	const drag = (0, import_react.useRef)(null);
	const pointers = (0, import_react.useRef)(/* @__PURE__ */ new Map());
	const pinch = (0, import_react.useRef)(null);
	const [hoverId, setHoverId] = (0, import_react.useState)(null);
	const [tip, setTip] = (0, import_react.useState)(null);
	function commit(next) {
		const clamped = clampView(next);
		viewRef.current = clamped;
		setView(clamped);
	}
	function metrics() {
		const el = viewportRef.current;
		const vw = el?.clientWidth ?? 1;
		return {
			vw,
			vh: el?.clientHeight ?? 1,
			imgH: vw / ASPECT
		};
	}
	function clampView(next) {
		const { vw, vh, imgH } = metrics();
		const s = Math.min(5, Math.max(1, next.s));
		const sw = vw * s;
		const sh = imgH * s;
		const minX = Math.min(24, vw - sw + 24);
		const maxX = Math.max(vw - sw - 24, -24);
		const minY = Math.min(24, vh - sh + 24);
		const maxY = Math.max(vh - sh - 24, -24);
		const loX = Math.min(minX, maxX);
		const hiX = Math.max(minX, maxX);
		const loY = Math.min(minY, maxY);
		const hiY = Math.max(minY, maxY);
		return {
			s,
			x: Math.min(hiX, Math.max(loX, next.x)),
			y: Math.min(hiY, Math.max(loY, next.y))
		};
	}
	function zoomAt(clientX, clientY, nextScale) {
		const el = viewportRef.current;
		if (!el) return;
		const rect = el.getBoundingClientRect();
		const ox = clientX - rect.left;
		const oy = clientY - rect.top;
		const current = viewRef.current;
		const s = Math.min(5, Math.max(1, nextScale));
		const wx = (ox - current.x) / current.s;
		const wy = (oy - current.y) / current.s;
		commit({
			s,
			x: ox - wx * s,
			y: oy - wy * s
		});
	}
	function screenPoint(facility) {
		const el = viewportRef.current;
		if (!el) return null;
		const rect = el.getBoundingClientRect();
		const { vw, imgH } = metrics();
		const current = viewRef.current;
		return {
			x: current.x + facility.x / 100 * vw * current.s,
			y: current.y + facility.y / 100 * imgH * current.s,
			left: rect.left,
			top: rect.top
		};
	}
	function nearestId(clientX, clientY) {
		if (!viewportRef.current) return null;
		let best = null;
		let bestD = HIT_PX;
		for (const facility of FACILITIES) {
			const point = screenPoint(facility);
			if (!point) continue;
			const dx = clientX - (point.left + point.x);
			const dy = clientY - (point.top + point.y);
			const dist = Math.hypot(dx, dy);
			if (dist <= bestD) {
				bestD = dist;
				best = facility;
			}
		}
		return best?.id ?? null;
	}
	function focus(facility, scale) {
		const { vw, vh, imgH } = metrics();
		const s = scale ?? Math.max(viewRef.current.s, vw < 700 ? 4.2 : 2.7);
		commit({
			s,
			x: vw / 2 - facility.x / 100 * vw * s,
			y: vh / 2 - facility.y / 100 * imgH * s
		});
	}
	(0, import_react.useEffect)(() => {
		const el = viewportRef.current;
		if (!el) return;
		const fit = () => {
			const vw = el.clientWidth;
			const vh = el.clientHeight;
			const imgH = vw / ASPECT;
			const s = vw < 700 ? 4.4 : 2.55;
			const clamped = clampView({
				s,
				x: vw / 2 - .27 * vw * s,
				y: vh / 2 - .3 * imgH * s
			});
			viewRef.current = clamped;
			setView(clamped);
		};
		fit();
		const onWheel = (event) => {
			event.preventDefault();
			const factor = event.deltaY < 0 ? 1.12 : .9;
			zoomAt(event.clientX, event.clientY, viewRef.current.s * factor);
		};
		el.addEventListener("wheel", onWheel, { passive: false });
		return () => el.removeEventListener("wheel", onWheel);
	}, []);
	const focused = (0, import_react.useRef)(false);
	(0, import_react.useEffect)(() => {
		if (!focused.current) {
			focused.current = true;
			return;
		}
		if (!activeId) return;
		const facility = FACILITIES.find((item) => item.id === activeId);
		if (facility) focus(facility);
	}, [activeId]);
	const hovered = FACILITIES.find((item) => item.id === tip?.id);
	const active = FACILITIES.find((item) => item.id === activeId) ?? null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "overflow-hidden rounded-card border border-line bg-card shadow-card",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between gap-3 border-b border-line px-4 py-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs font-semibold tracking-widest text-muted uppercase",
					children: "Peta kawasan"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-display text-sm font-bold",
					children: "Universitas Negeri Malang · 1:5.000"
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-1",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapButton, {
							label: "Perkecil",
							onClick: () => zoomBy(.85),
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Minus, { className: "size-4" })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapButton, {
							label: "Perbesar",
							onClick: () => zoomBy(1.18),
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "size-4" })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapButton, {
							label: "Tampilkan seluruh lembar",
							onClick: () => {
								commit({
									s: 1,
									x: 0,
									y: 0
								});
							},
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "size-4" })
						})
					]
				})]
			}),
			active ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				"data-sheet": true,
				className: "flex flex-col gap-3 border-b border-line px-4 py-3 sm:flex-row sm:items-center",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex min-w-0 flex-1 items-start gap-2.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PinMark, {
						pin: active.pin,
						className: "mt-0.5 size-6 shrink-0"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-display text-base font-extrabold",
								children: active.name
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "line-clamp-2 text-xs leading-relaxed text-muted",
								children: active.description
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-sm font-bold tabular-nums",
								children: leadPrice(active)
							})
						]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "inline-flex h-11 shrink-0 items-center justify-center rounded-xl bg-green px-4 text-sm font-bold text-on-green sm:w-44",
					onClick: () => onOpenDetail(active.id),
					children: "Lihat detail fasilitas"
				})]
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				ref: viewportRef,
				className: "relative h-[68vh] min-h-80 touch-none overflow-hidden bg-green-soft/40 sm:h-[72vh]",
				onPointerDown: (event) => {
					if (event.target.closest("[data-sheet]")) return;
					pointers.current.set(event.pointerId, {
						x: event.clientX,
						y: event.clientY
					});
					if (pointers.current.size === 2) {
						const [a, b] = [...pointers.current.values()];
						pinch.current = {
							dist: Math.max(1, Math.hypot(a.x - b.x, a.y - b.y)),
							scale: viewRef.current.s
						};
						drag.current = null;
						return;
					}
					drag.current = {
						px: event.clientX,
						py: event.clientY,
						x: viewRef.current.x,
						y: viewRef.current.y,
						moved: false
					};
					event.currentTarget.setPointerCapture(event.pointerId);
				},
				onPointerMove: (event) => {
					if (!drag.current?.moved) {
						const hit = nearestId(event.clientX, event.clientY);
						setHoverId((current) => current === hit ? current : hit);
						if (hit && hit !== activeId) {
							const facility = FACILITIES.find((item) => item.id === hit);
							const point = facility ? screenPoint(facility) : null;
							if (point) setTip((current) => current?.id === hit ? current : {
								id: hit,
								x: point.x,
								y: point.y
							});
						} else setTip((current) => current ? null : current);
					}
					if (!pointers.current.has(event.pointerId)) return;
					pointers.current.set(event.pointerId, {
						x: event.clientX,
						y: event.clientY
					});
					if (pointers.current.size >= 2 && pinch.current) {
						const [a, b] = [...pointers.current.values()];
						const dist = Math.max(1, Math.hypot(a.x - b.x, a.y - b.y));
						zoomAt(event.clientX, event.clientY, pinch.current.scale * (dist / pinch.current.dist));
						return;
					}
					if (!drag.current) return;
					const dx = event.clientX - drag.current.px;
					const dy = event.clientY - drag.current.py;
					if (Math.hypot(dx, dy) > 5) drag.current.moved = true;
					if (!drag.current.moved) return;
					commit({
						s: viewRef.current.s,
						x: drag.current.x + dx,
						y: drag.current.y + dy
					});
				},
				onPointerUp: (event) => {
					const wasDrag = drag.current?.moved;
					endPointer(event.pointerId);
					if (wasDrag) return;
					if (event.target.closest("[data-sheet]")) return;
					const hit = nearestId(event.clientX, event.clientY);
					if (hit) onSelect(hit);
				},
				onPointerCancel: (event) => endPointer(event.pointerId),
				onPointerLeave: () => {
					setHoverId(null);
					setTip(null);
				},
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "absolute top-0 left-0 w-full will-change-transform",
						style: {
							transform: `translate(${view.x}px, ${view.y}px) scale(${view.s})`,
							transformOrigin: "0 0"
						},
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: "/peta/kawasan-bertanda.jpg",
							alt: "Peta kawasan Universitas Negeri Malang dengan delapan penanda X fasilitas olahraga",
							width: 2200,
							height: 1556,
							draggable: false,
							className: "block h-auto w-full select-none"
						}), FACILITIES.map((facility) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							"data-pin": facility.id,
							"aria-label": facility.name,
							"aria-pressed": facility.id === activeId,
							className: "pointer-events-none absolute z-10 size-3 -translate-x-1/2 -translate-y-1/2",
							style: {
								left: `${facility.x}%`,
								top: `${facility.y}%`
							},
							onClick: () => onSelect(facility.id)
						}, facility.id))]
					}),
					FACILITIES.map((facility) => {
						if (!(facility.id === activeId || facility.id === hoverId)) return null;
						const vw = viewportRef.current?.clientWidth ?? 0;
						const imgH = vw / ASPECT;
						const x = view.x + facility.x / 100 * vw * view.s;
						const y = view.y + facility.y / 100 * imgH * view.s;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "pointer-events-none absolute z-10 size-8 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-ink bg-paper/20",
							style: {
								left: x,
								top: y
							}
						}, facility.id);
					}),
					hovered && tip && hovered.id !== activeId ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "pointer-events-none absolute z-20 max-w-56 -translate-x-1/2 -translate-y-full rounded-xl bg-ink px-3 py-2 text-on-green shadow-float",
						style: {
							left: tip.x,
							top: Math.max(8, tip.y - 8)
						},
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm font-semibold",
							children: hovered.name
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-lime",
							children: hovered.positionNote
						})]
					}) : null
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "px-4 py-3 text-xs leading-relaxed text-muted",
				children: "Ketuk tanda X untuk melihat fasilitas. Seret untuk menggeser, gulir atau cubit untuk memperbesar. Dua tanda kuning berbeda tempat: utara adalah Lapangan Voli, selatan adalah Lapangan Basket A2."
			})
		]
	});
	function zoomBy(factor) {
		const el = viewportRef.current;
		if (!el) return;
		const rect = el.getBoundingClientRect();
		zoomAt(rect.left + rect.width / 2, rect.top + rect.height / 2, viewRef.current.s * factor);
	}
	function endPointer(id) {
		pointers.current.delete(id);
		if (pointers.current.size < 2) pinch.current = null;
		drag.current = null;
	}
}
function MapButton({ children, label, onClick }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		type: "button",
		"aria-label": label,
		title: label,
		onClick,
		className: "grid size-11 place-items-center rounded-full border border-line bg-card text-green transition hover:bg-green-soft",
		children
	});
}
function DetailDialog({ facility, onOpenChange, onChoose, onShowMap }) {
	const [photo, setPhoto] = (0, import_react.useState)(0);
	(0, import_react.useEffect)(() => setPhoto(0), [facility?.id]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
		open: !!facility,
		onOpenChange,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogPortal, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogOverlay, { className: "fixed inset-0 z-40 bg-ink/45" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogContent, {
			className: "fixed top-1/2 left-1/2 z-50 max-h-[90vh] w-[min(860px,calc(100%-1.5rem))] -translate-x-1/2 -translate-y-1/2 overflow-auto rounded-card bg-card shadow-float",
			children: facility ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid lg:grid-cols-[1.15fr_0.85fr]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "bg-green-soft",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: facility.photos[photo],
						alt: facility.name,
						className: "aspect-[4/3] w-full object-cover"
					}), facility.photos.length > 1 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex gap-2 p-3",
						children: facility.photos.map((src, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							"aria-label": `Foto ${index + 1}`,
							onClick: () => setPhoto(index),
							className: `overflow-hidden rounded-lg border-2 ${index === photo ? "border-green" : "border-transparent"}`,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src,
								alt: "",
								className: "h-14 w-20 object-cover"
							})
						}, src))
					}) : null]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "p-5 sm:p-6",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mb-3 flex items-start justify-between gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "flex items-center gap-2 text-xs font-semibold tracking-widest text-muted uppercase",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PinMark, {
											pin: facility.pin,
											className: "size-4"
										}),
										PIN_LABEL[facility.pin],
										" · ",
										facility.category
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, {
									className: "mt-1 font-display text-2xl font-extrabold",
									children: facility.name
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, {
									className: "mt-1 text-sm text-muted",
									children: facility.positionNote
								})
							] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogClose, {
								className: "grid size-11 shrink-0 place-items-center rounded-full border border-line",
								"aria-label": "Tutup",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-4" })
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm leading-relaxed text-ink",
							children: facility.description
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
							className: "mt-4 grid gap-2",
							children: [
								facility.prices.map((line) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-baseline justify-between gap-3 rounded-xl bg-paper px-3 py-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
										className: "text-xs text-muted",
										children: line.label
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
										className: "text-right text-sm font-bold tabular-nums",
										children: line.value
									})]
								}, line.label)),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-baseline justify-between gap-3 px-3 text-sm",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
										className: "text-muted",
										children: "Pajak"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
										className: "font-semibold",
										children: facility.tax
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "px-3 text-sm",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
										className: "text-muted",
										children: "Jam"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dd", {
										className: "font-semibold",
										children: [
											facility.hours,
											" ",
											!facility.hoursVerified ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-medium text-muted",
												children: "Perlu verifikasi."
											}) : null
										]
									})]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "mt-4 flex flex-wrap gap-2",
							children: facility.amenities.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
								className: "rounded-full bg-green-soft px-3 py-1 text-xs font-semibold text-green-dark",
								children: item
							}, item))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-5 grid gap-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									className: "h-12 rounded-xl bg-green text-sm font-bold text-on-green",
									onClick: () => onChoose(facility),
									children: "Pilih tempat ini"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: facility.mapsUrl,
									target: "_blank",
									rel: "noreferrer",
									className: "inline-flex h-12 items-center justify-center rounded-xl bg-green-soft text-sm font-bold text-green-dark",
									children: "Buka di Maps"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									className: "h-11 text-sm font-semibold text-green",
									onClick: () => onShowMap(facility),
									children: "Lihat penanda di peta"
								})
							]
						})
					]
				})]
			}) : null
		})] })
	});
}
function Home() {
	const accountApi = useAccount();
	const [activeId, setActiveId] = (0, import_react.useState)("stadion");
	const [detailId, setDetailId] = (0, import_react.useState)(null);
	const [confirm, setConfirm] = (0, import_react.useState)(null);
	const [query, setQuery] = (0, import_react.useState)("");
	const [filter, setFilter] = (0, import_react.useState)("Semua");
	const [accountOpen, setAccountOpen] = (0, import_react.useState)(false);
	const [accountMode, setAccountMode] = (0, import_react.useState)("login");
	const [toast, setToast] = (0, import_react.useState)(null);
	const searchRef = (0, import_react.useRef)(null);
	const active = facilityById(activeId) ?? FACILITIES[0];
	const detail = facilityById(detailId);
	(0, import_react.useEffect)(() => {
		if (!toast) return;
		const timer = window.setTimeout(() => setToast(null), 3400);
		return () => window.clearTimeout(timer);
	}, [toast]);
	(0, import_react.useEffect)(() => {
		const onKey = (event) => {
			if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
				event.preventDefault();
				searchRef.current?.focus();
			}
			if (event.key === "Escape") setConfirm(null);
		};
		window.addEventListener("keydown", onKey);
		return () => window.removeEventListener("keydown", onKey);
	}, []);
	const recommended = (0, import_react.useMemo)(() => facilitiesForSport(accountApi.profile?.sport), [accountApi.profile?.sport]);
	const visible = (0, import_react.useMemo)(() => {
		const q = query.trim().toLowerCase();
		return FACILITIES.filter((place) => {
			const matchesFilter = filter === "Semua" || place.filter === filter;
			const hay = `${place.name} ${place.category} ${place.description}`.toLowerCase();
			return matchesFilter && (!q || hay.includes(q));
		});
	}, [filter, query]);
	function showOnMap(facility) {
		setActiveId(facility.id);
		setDetailId(null);
		document.getElementById("peta")?.scrollIntoView({
			behavior: "smooth",
			block: "start"
		});
	}
	function openAccount(mode) {
		setAccountMode(mode);
		setAccountOpen(true);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
				className: "sticky top-0 z-30 border-b border-line/80 bg-paper/90 backdrop-blur-md",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href: "#peta",
							className: "flex items-center gap-2.5 text-ink",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "grid size-10 place-items-center rounded-xl bg-green text-lime",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPinned, { className: "size-5" })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "leading-none",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "font-display block text-lg font-extrabold tracking-tight",
									children: ["Aktif", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-green",
										children: "Rute"
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs font-medium text-muted",
									children: "Universitas Negeri Malang"
								})]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
							className: "hidden items-center gap-5 text-sm font-semibold text-muted sm:flex",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: "#peta",
								className: "hover:text-ink",
								children: "Peta"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: "#fasilitas",
								className: "hover:text-ink",
								children: "Fasilitas"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "grid size-10 place-items-center rounded-full border border-line bg-card text-green",
								"aria-label": "Bantuan",
								onClick: () => setToast("Pilih penanda atau kartu fasilitas. Masuk untuk menyimpan biodata. Ctrl+K fokus ke pencarian."),
								children: "?"
							}), accountApi.account ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => openAccount("profile"),
								className: "inline-flex h-10 items-center gap-2 rounded-full border border-line bg-card pr-3 pl-1 text-sm font-semibold",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "grid size-8 place-items-center overflow-hidden rounded-full bg-green-soft text-green",
									children: accountApi.account.avatar ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
										src: accountApi.account.avatar,
										alt: "",
										className: "size-full object-cover"
									}) : accountApi.account.username.slice(0, 1).toUpperCase()
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "hidden max-w-28 truncate sm:inline",
									children: accountApi.account.username
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								"aria-label": "Keluar",
								className: "grid size-10 place-items-center rounded-full border border-line bg-card text-green",
								onClick: async () => {
									await accountApi.logout();
									setToast("Kamu sudah keluar.");
								},
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogOut, { className: "size-4" })
							})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => openAccount("login"),
								className: "inline-flex h-10 items-center gap-2 rounded-full bg-green px-4 text-sm font-bold text-on-green",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserRound, { className: "size-4" }), "Masuk"]
							})]
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
				className: "mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "mb-6 grid items-end gap-6 lg:grid-cols-[1.3fr_0.7fr]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-bold tracking-widest text-green uppercase",
								children: "Delapan fasilitas terpetakan"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
								className: "mt-2 max-w-xl font-display text-4xl font-extrabold tracking-tight text-ink sm:text-5xl",
								children: "Temukan tempat yang bikin kamu terus bergerak."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-3 max-w-xl text-base text-muted",
								children: "Peta kawasan kampus membawa penanda yang sama dengan lembar koordinat: stadion, dua lapangan basket, voli, voli pantai, tenis, kolam, dan performance laboratory."
							})
						] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
							className: "grid grid-cols-3 gap-3 rounded-card border border-line bg-card p-4 shadow-card",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
									value: "08",
									label: "Fasilitas"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
									value: "1:5.000",
									label: "Skala peta"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
									value: "02",
									label: "Kuning berbeda"
								})
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						id: "peta",
						className: "scroll-mt-20 grid items-start gap-4 lg:grid-cols-[minmax(0,1fr)_320px]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CampusMap, {
							activeId,
							onSelect: setActiveId,
							onOpenDetail: setDetailId
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
							className: "rounded-card border border-line bg-card p-4 shadow-card",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "font-display text-lg font-extrabold",
									children: "Legenda"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-1 text-xs leading-relaxed text-muted",
									children: "Warna mengikuti simbol X pada peta referensi. Kuning utara bukan Basket A2."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
									className: "mt-3 grid gap-1.5",
									children: FACILITIES.map((facility) => {
										const selected = facility.id === activeId;
										return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => setActiveId(facility.id),
											className: cn("flex w-full items-center gap-2 rounded-xl px-2 py-2 text-left transition", selected ? "bg-green-soft" : "hover:bg-paper"),
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PinMark, {
												pin: facility.pin,
												className: "size-5 shrink-0"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "min-w-0",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "block truncate text-sm font-semibold",
													children: facility.name
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "block text-xs text-muted",
													children: PIN_LABEL[facility.pin]
												})]
											})]
										}) }, facility.id);
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-4 border-t border-line pt-4",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs font-bold tracking-widest text-muted uppercase",
											children: "Dipilih"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
											className: "mt-1 font-display text-xl font-extrabold",
											children: active.name
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "mt-1 text-sm text-muted",
											children: active.summary
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "mt-2 text-sm font-bold tabular-nums",
											children: leadPrice(active)
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => setDetailId(active.id),
											className: "mt-3 inline-flex h-11 w-full items-center justify-center rounded-xl bg-green text-sm font-bold text-on-green",
											children: "Lihat detail fasilitas"
										})
									]
								})
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						id: "fasilitas",
						className: "scroll-mt-20 mt-12",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mb-4 flex flex-wrap items-end justify-between gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs font-bold tracking-widest text-green uppercase",
									children: "Kartu fasilitas"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "font-display text-3xl font-extrabold",
									children: "Pilih rute untuk bergerak."
								})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-sm font-semibold text-muted tabular-nums",
									children: [String(visible.length).padStart(2, "0"), " ditampilkan"]
								})]
							}),
							accountApi.account && accountApi.profile ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mb-4 rounded-2xl bg-green px-4 py-3 text-on-green",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-sm",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-bold",
											children: accountApi.account.username
										}),
										" · ",
										accountApi.profile.goal,
										". Olahraga yang kamu pilih: ",
										accountApi.profile.sport,
										"."
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RecommendNote, {
									sport: accountApi.profile.sport,
									matches: recommended
								})]
							}) : null,
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mb-4 flex flex-col gap-3 sm:flex-row sm:items-center",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "relative min-w-0 flex-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										ref: searchRef,
										value: query,
										onChange: (event) => setQuery(event.target.value),
										type: "search",
										placeholder: "Cari nama tempat atau olahraga",
										"aria-label": "Cari lokasi olahraga",
										className: "h-12 w-full rounded-xl border border-line bg-card pr-3 pl-10 text-sm outline-none focus:border-green"
									})]
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mb-5 flex flex-wrap gap-2",
								role: "tablist",
								"aria-label": "Filter kategori",
								children: FILTERS.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									role: "tab",
									"aria-selected": filter === item,
									onClick: () => setFilter(item),
									className: cn("h-10 rounded-full px-3 text-sm font-semibold", filter === item ? "bg-green text-on-green" : "bg-card text-ink ring-1 ring-line"),
									children: item
								}, item))
							}),
							visible.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-card border border-dashed border-line bg-card px-6 py-12 text-center",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "font-display text-xl font-extrabold",
									children: "Tidak ada fasilitas pada filter ini."
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mx-auto mt-2 max-w-md text-sm text-muted",
									children: filter === "Bulu tangkis" ? "Lapangan bulu tangkis belum ada pada peta koordinat, jadi tidak ditampilkan agar lokasinya tidak dikira-kira." : "Coba kata kunci lain, atau kembali ke Semua."
								})]
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid gap-4 sm:grid-cols-2",
								children: visible.map((facility) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("article", {
									className: "overflow-hidden rounded-card border border-line bg-card shadow-card",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => setDetailId(facility.id),
										className: "block w-full text-left",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
											src: facility.photos[0],
											alt: facility.name,
											className: "aspect-[16/10] w-full object-cover"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "p-4",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
													className: "flex items-center gap-2 text-xs font-bold tracking-wide text-green uppercase",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PinMark, {
														pin: facility.pin,
														className: "size-4"
													}), facility.category]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
													className: "mt-1 font-display text-xl font-extrabold",
													children: facility.name
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "mt-1 line-clamp-2 text-sm text-muted",
													children: facility.summary
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "mt-3 flex items-center justify-between gap-3",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-sm font-bold tabular-nums",
														children: leadPrice(facility)
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-sm font-semibold text-green",
														children: "Lihat detail"
													})]
												})
											]
										})]
									})
								}, facility.id))
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", {
						className: "mt-12 border-t border-line py-6 text-xs leading-relaxed text-muted",
						children: "Posisi delapan penanda diambil dari pusat simbol X pada lembar koordinat, lalu dipindahkan ke gambar eksekusi yang skalanya sama. Kuning utara adalah Lapangan Voli, kuning selatan adalah Lapangan Basket A2. Foto kartu memakai berkas fasilitas yang sesuai; gambar desain yang bukan lapangan yang dimaksud tidak ditampilkan. Jam di luar jendela tarif tenis belum ada pada data sumber."
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DetailDialog, {
				facility: detail,
				onOpenChange: (open) => {
					if (!open) setDetailId(null);
				},
				onChoose: (facility) => {
					setDetailId(null);
					setConfirm(facility);
				},
				onShowMap: showOnMap
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AccountDialog, {
				open: accountOpen,
				mode: accountMode,
				busy: accountApi.busy,
				account: accountApi.account,
				profile: accountApi.profile,
				onMode: setAccountMode,
				onOpenChange: setAccountOpen,
				onToast: setToast,
				onLogin: async (email, password, username, remember) => {
					const next = await accountApi.login(email, password, username, remember);
					if (!profileComplete(readSaved().profile ?? accountApi.profile)) {
						setAccountMode("profile");
						setToast(`Masuk berhasil. Lengkapi biodata, ${next.username}.`);
					} else {
						setAccountOpen(false);
						setToast("Masuk berhasil. Selamat datang kembali.");
					}
				},
				onRegister: accountApi.register,
				onReset: async (email) => {
					await accountApi.resetPassword(email);
					setToast("Jika email terdaftar, tautan pengaturan ulang sudah dikirim. Cek inbox dan spam.");
				},
				onSaveProfile: (nextProfile, avatar) => {
					accountApi.saveProfile(nextProfile, avatar);
					setToast("Profil tersimpan. Silakan pilih lokasi. Langkah 2 dari 3.");
				}
			}),
			confirm ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-0 z-50 grid place-items-center bg-ink/45 p-4",
				role: "presentation",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					role: "dialog",
					"aria-modal": "true",
					"aria-labelledby": "confirm-title",
					className: "w-full max-w-md rounded-card bg-card p-6 shadow-float",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							id: "confirm-title",
							className: "font-display text-2xl font-extrabold",
							children: "Siap mulai bergerak?"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-2 text-sm leading-relaxed text-muted",
							children: [
								confirm.name,
								" sudah kamu pilih. Tarif terendah ",
								confirm.prices[0]?.value,
								". Pajak: ",
								confirm.tax,
								". Pastikan ketersediaan langsung kepada pengelola sebelum berkunjung. Langkah 3 dari 3."
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-4 grid gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: confirm.mapsUrl,
								target: "_blank",
								rel: "noreferrer",
								className: "inline-flex h-12 items-center justify-center rounded-xl bg-green text-sm font-bold text-on-green",
								children: "Buka rute di Maps"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "h-11 text-sm font-semibold text-green",
								onClick: () => setConfirm(null),
								children: "Mengerti"
							})]
						})
					]
				})
			}) : null,
			toast ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				role: "status",
				className: "fixed bottom-4 left-1/2 z-50 w-[min(440px,calc(100%-2rem))] -translate-x-1/2 rounded-2xl bg-ink px-4 py-3 text-sm text-on-green shadow-float",
				children: toast
			}) : null
		]
	});
}
function Stat({ value, label }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
		className: "font-display text-lg font-extrabold text-green tabular-nums",
		children: value
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
		className: "text-xs text-muted",
		children: label
	})] });
}
function RecommendNote({ sport, matches }) {
	if (matches.length === 0) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
		className: "mt-1 text-sm text-lime",
		children: [sport, " belum punya fasilitas terverifikasi di peta ini. Lokasinya tidak dikira-kira."]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
		className: "mt-1 text-sm text-lime",
		children: [
			"Cocok untukmu: ",
			matches.map((item) => item.name).join(", "),
			"."
		]
	});
}
//#endregion
export { Home as component };
