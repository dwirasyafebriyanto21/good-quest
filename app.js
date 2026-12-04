const games = [
  {
    id: "behind-master",
    title: "Behind Back of Master Training",
    image: "assets/behind-back-master-training.png",
    imageAlt: "Banner Behind Back of Master Training dengan suasana perampokan gelap.",
    art: "heist",
    mark: "TENANG / 01",
    label: "BEHIND BACK OF<br>MASTER TRAINING",
    genre: "Crime",
    rating: "96%",
    price: 189000,
    tag: "Pilihan GoodQuest",
    studio: "Ammar Muflih",
    release: "2025",
    description:
      "Seorang pemimpin yang ternyata menghianati bawahannya, hanya demi harta yang tak seberapa. Ikuti jejaknya, temukan rahasia yang ia sembunyikan, dan hadapi konsekuensi dari pilihanmu dalam kisah yang penuh intrik ini.",
    tagline:
      "Nikmati simulasi perampokan yang menegangkan, di mana setiap keputusanmu menentukan nasibmu.",
  },
  {
    id: "apex-legends",
    title: "Apex Legends",
    image:
      "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1172470/4219c147f1e094297c726d537518babba7f3ae2d/header.jpg?t=1794958367",
    art: "ember",
    mark: "PENJARINGAN / 02",
    label: "APEX<br>LEGENDS",
    genre: "Shooter",
    rating: "91%",
    price: 0,
    tag: "Top Sellers Steam",
    studio: "Respawn Entertainment",
    release: "2019",
    description:
      "Pilih legenda dengan kemampuan unik, susun tim, dan bertahan dalam pertempuran battle royale tim yang cepat. Taktik, mobilitas, dan koordinasi menjadi kunci untuk menjadi yang terakhir.",
    tagline: "Bentuk tim, gas momentum, bertahan terakhir.",
  },
  {
    id: "counter-strike-2",
    title: "Counter-Strike 2",
    image:
      "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/730/162664aa5da85f418105350c5d67ca565f6c3713/header.jpg?t=1793054556",
    art: "storm",
    mark: "STRATEGI / 03",
    label: "COUNTER-<br>STRIKE 2",
    genre: "Shooter",
    rating: "96%",
    price: 0,
    tag: "Top Sellers Steam",
    studio: "Valve",
    release: "2012",
    description:
      "Game tembak-menembak taktis dengan ronde serangan dan pertahanan yang menuntut ketepatan, kerja sama tim, dan pengambilan keputusan cepat.",
    tagline: "Presisi dan kerja tim menentukan ronde.",
  },
  {
    id: "pubg-battlegrounds",
    title: "PUBG: BATTLEGROUNDS",
    image:
      "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/578080/841ea38bc58cabb70aef65365cf50bc2d79329d9/header.jpg?t=1792718193",
    art: "moss",
    mark: "SURVIVAL / 04",
    label: "PUBG:<br>BATTLEGROUNDS",
    genre: "Shooter",
    rating: "89%",
    price: 0,
    tag: "Top Sellers Steam",
    studio: "PUBG Studios",
    release: "2017",
    description:
      "Turun ke medan luas, cari perlengkapan, dan bertahan saat zona pertempuran semakin menyempit. Hanya satu tim atau pemain yang akan keluar sebagai pemenang.",
    tagline: "Bertahanlah sampai tembakan terakhir.",
  },
  {
    id: "red-dead-redemption-2",
    title: "Red Dead Redemption 2",
    image:
      "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1174180/header.jpg?t=1759502961",
    art: "ember",
    mark: "BARAT / 05",
    label: "RED DEAD<br>REDEMPTION 2",
    genre: "Adventure",
    rating: "98%",
    price: 219750,
    tag: "Top Sellers Steam",
    studio: "Rockstar Games",
    release: "2018",
    description:
      "Ikuti kisah Arthur Morgan dan geng yang berjuang bertahan di akhir era Koboi. Jelajahi dunia terbuka, lakukan misi, berburu, dan hadapi konsekuensi dari pilihanmu.",
    tagline: "Hidup di perbatasan punya harga.",
  },
  {
    id: "grand-theft-auto-v",
    title: "Grand Theft Auto V Enhanced",
    image:
      "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/3240220/header.jpg?t=1781187782",
    art: "velvet",
    mark: "KOTA / 06",
    label: "GRAND THEFT AUTO V<br>ENHANCED",
    genre: "Action",
    rating: "96%",
    price: 289960,
    tag: "Top Sellers Steam",
    studio: "Rockstar Games",
    release: "2025",
    description:
      "Jelajahi Los Santos bersama tiga protagonis dalam kisah perampokan, ambisi, dan ketidakpastian. Versi Enhanced menghadirkan GTA V dan GTA Online dengan peningkatan visual dan performa.",
    tagline: "Setiap jalan membuka peluang baru.",
  },
  {
    id: "deadzone-diner",
    title: "Deadzone Pusdiklat",
    image: "assets/deadzone-pusdiklat.png",
    imageAlt: "Banner Deadzone Pusdiklat menampilkan diner malam dengan neon dan bulan purnama.",
    art: "neon",
    mark: "MALAM / 07",
    label: "DEADZONE<br>PUSDIKLAT",
    genre: "Strategy",
    rating: "87%",
    price: 129900,
    tag: "Permata tersembunyi",
    studio: "Abyan Faturrahman",
    release: "2025",
    description:
      "Satu satunya permainan yang horor, diambil dari kisah nyata dari seorang mahasiswa dari unismuh. Jaga anomali tetap kenyang, kenali kisah para anomali, dan atur kekacauan secukupnya agar semua orang pulang sebelum fajar.",
    tagline: "Buka sepanjang malam. Mungkin sepanjang tahun.",
  },
  {
    id: "baldurs-gate-3",
    title: "Baldur's Gate 3",
    image:
      "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1086940/48a2fcbda8565bb45025e98fd8ebde8a7203f6a0/header.jpg?t=1777363040",
    art: "glass",
    mark: "FANTASI / 08",
    label: "BALDUR'S<br>GATE 3",
    genre: "RPG",
    rating: "97%",
    price: 489990,
    tag: "Top Sellers Steam",
    studio: "Larian Studios",
    release: "2023",
    description:
      "Bangun kelompok, pilih jalur cerita, dan hadapi ancaman misterius di dunia Forgotten Realms. Setiap keputusan membentuk karakter, hubungan, dan akhir petualanganmu.",
    tagline: "Pilihanmu menentukan takdir kelompok.",
  },
];

const storageKeys = {
  cart: "goodquest-cart-v1",
};
const genres = [
  "All games",
  "Action",
  "Adventure",
  "Crime",
  "RPG",
  "Shooter",
  "Strategy",
];
const genreLabels = {
  "All games": "Semua game",
  Action: "Aksi",
  Adventure: "Petualangan",
  Crime: "Kriminal",
  RPG: "RPG",
  Shooter: "Tembak-tembakan",
  Strategy: "Strategi",
};
const state = {
  view: "store",
  genre: "All games",
  query: "",
  sort: "featured",
  cart: readSavedList(storageKeys.cart, []),
  library: [],
  user: null,
  authMode: "login",
  authBusy: false,
  selectedGameId: null,
  receipt: null,
};

const gameGrid = document.querySelector("#game-grid");
const cartCount = document.querySelector("#cart-count");
const modal = document.querySelector("#game-modal");
const dialog = document.querySelector(".game-dialog");
const authModal = document.querySelector("#auth-modal");
const authDialog = document.querySelector(".auth-dialog");
const toast = document.querySelector("#toast");
const authConfig = window.GOODQUEST_SUPABASE_CONFIG || {};
let supabaseClient = null;
let supabaseSdkPromise = null;
let authConfigurationError = "";
let toastTimer;

if (!authConfig.url || !authConfig.anonKey) {
  authConfigurationError =
    "Supabase belum dikonfigurasi. Lihat README untuk menyiapkan variabel deployment.";
}

async function ensureSupabaseClient() {
  if (supabaseClient) return supabaseClient;
  if (!authConfig.url || !authConfig.anonKey)
    throw new Error(authConfigurationError);

  const projectUrl = new URL(authConfig.url);
  if (
    projectUrl.protocol !== "https:" &&
    projectUrl.hostname !== "localhost" &&
    projectUrl.hostname !== "127.0.0.1"
  ) {
    throw new Error("Konfigurasi Supabase harus menggunakan HTTPS.");
  }

  if (!window.supabase?.createClient) {
    if (!supabaseSdkPromise) {
      supabaseSdkPromise = new Promise((resolve, reject) => {
        const script = document.createElement("script");
        script.src = "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2";
        script.async = true;
        script.onload = resolve;
        script.onerror = () =>
          reject(
            new Error(
              "Pustaka Supabase tidak dapat dimuat. Periksa koneksi atau CDN.",
            ),
          );
        document.head.append(script);
      }).catch((error) => {
        supabaseSdkPromise = null;
        throw error;
      });
    }
    await supabaseSdkPromise;
  }
  if (!window.supabase?.createClient)
    throw new Error("Pustaka Supabase tidak dapat dimuat.");

  try {
    supabaseClient = window.supabase.createClient(
      projectUrl.toString(),
      authConfig.anonKey,
    );
    authConfigurationError = "";
    return supabaseClient;
  } catch (error) {
    console.error("Could not initialize Supabase.", error);
    throw new Error("Konfigurasi Supabase tidak valid. Periksa URL dan anon key.");
  }
}

function readSavedList(key, fallback) {
  try {
    const saved = localStorage.getItem(key);
    if (saved === null) return [...fallback];
    const parsed = JSON.parse(saved);
    if (!Array.isArray(parsed))
      throw new TypeError("Saved value is not a list");
    return [
      ...new Set(parsed.filter((id) => games.some((game) => game.id === id))),
    ];
  } catch (error) {
    console.warn(`Could not read ${key}; using demo defaults.`, error);
    return [...fallback];
  }
}

function saveList(key, list) {
  try {
    localStorage.setItem(key, JSON.stringify(list));
  } catch (error) {
    console.warn(`Could not save ${key}.`, error);
    showToast(
      "Perubahan ini tidak dapat disimpan di browser dan mungkin hilang saat halaman ditutup.",
    );
  }
}

function formatPrice(price) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(price);
}

function escapeHtml(value) {
  return String(value).replace(
    /[&<>"']/g,
    (character) =>
      ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;",
      })[character],
  );
}

function getGame(id) {
  return games.find((game) => game.id === id);
}

function artMarkup(game, large = false) {
  const image = game.image
    ? `<img class="game-art-image" src="${escapeHtml(game.image)}" alt="${escapeHtml(game.imageAlt || "")}" loading="lazy" decoding="async">`
    : "";
  return `<div class="game-art art-${game.art}${large ? " art-large" : ""}" aria-label="Ilustrasi game ${escapeHtml(game.title)}">
    ${image}
    <span class="art-mark">${escapeHtml(game.mark)}</span>
    <span class="art-title">${game.label}<small>${escapeHtml(game.studio.toUpperCase())}</small></span>
  </div>`;
}

function renderFilters() {
  document.querySelector("#genre-filters").innerHTML = genres
    .map(
      (genre) => `
    <button class="filter-chip${state.genre === genre ? " is-active" : ""}" type="button"
      data-genre="${escapeHtml(genre)}" aria-pressed="${state.genre === genre}">${escapeHtml(genreLabels[genre])}</button>
  `,
    )
    .join("");
}

function filteredGames() {
  const search = state.query.trim().toLowerCase();
  const result = games.filter((game) => {
    const matchesGenre =
      state.genre === "All games" || game.genre === state.genre;
    const searchableText =
      `${game.title} ${game.genre} ${genreLabels[game.genre]} ${game.studio} ${game.description}`.toLowerCase();
    return matchesGenre && (!search || searchableText.includes(search));
  });
  if (state.sort === "rating")
    result.sort(
      (a, b) => Number.parseInt(b.rating, 10) - Number.parseInt(a.rating, 10),
    );
  if (state.sort === "price-low") result.sort((a, b) => a.price - b.price);
  if (state.sort === "price-high") result.sort((a, b) => b.price - a.price);
  return result;
}

function renderGames() {
  const visibleGames = filteredGames();
  gameGrid.innerHTML = visibleGames
    .map((game) => {
      const inCart = state.cart.includes(game.id);
      const owned = state.library.includes(game.id);
      return `<article class="game-card" data-game-card="${game.id}" tabindex="0" aria-label="Lihat detail ${escapeHtml(game.title)}">
      ${artMarkup(game)}
      <div class="game-card-body">
        <div class="game-card-title-row"><h3>${escapeHtml(game.title)}</h3><span class="game-rating">★ ${game.rating}</span></div>
        <div class="game-meta"><span class="game-genre">${escapeHtml(genreLabels[game.genre])} · ${escapeHtml(game.studio)}</span><span class="game-price">${formatPrice(game.price)}</span></div>
        <div class="game-card-footer">
          <span class="game-tag">${owned ? "Sudah di pustaka" : escapeHtml(game.tag)}</span>
          ${
            owned
              ? `<button class="quick-add is-added" type="button" aria-label="${escapeHtml(game.title)} sudah ada di pustaka" disabled>✓</button>`
              : `<button class="quick-add${inCart ? " is-added" : ""}" type="button" data-add="${game.id}" aria-label="${inCart ? "Hapus" : "Tambahkan"} ${escapeHtml(game.title)} ${inCart ? "dari" : "ke"} keranjang">${inCart ? "✓" : "+"}</button>`
          }
        </div>
      </div>
    </article>`;
    })
    .join("");
  document.querySelector("#results-count").textContent =
    `${visibleGames.length} game untuk dijelajahi`;
  document
    .querySelector("#store-empty")
    .classList.toggle("hidden", visibleGames.length > 0);
  gameGrid.classList.toggle("hidden", visibleGames.length === 0);
  renderFilters();
}

function renderLibrary() {
  const ownedGames = state.library.map(getGame).filter(Boolean);
  document.querySelector("#library-summary").innerHTML =
    state.user
      ? `<span><strong>${ownedGames.length}</strong> game di koleksimu</span><span>·</span><span>Data tersimpan di akun Supabase</span>`
      : "<span>Masuk untuk melihat pustaka yang tersimpan di akunmu.</span>";
  document.querySelector("#library-grid").innerHTML = ownedGames
    .map(
      (game) => `
    <article class="library-card">
      ${artMarkup(game)}
      <div class="library-card-copy">
        <h3>${escapeHtml(game.title)}</h3>
        <p>${escapeHtml(genreLabels[game.genre])} · ${escapeHtml(game.studio)}</p>
        <button class="button button-secondary" type="button" data-launch="${game.id}">Lihat di koleksi <span aria-hidden="true">↗</span></button>
      </div>
    </article>
  `,
    )
    .join("");
  document
    .querySelector("#library-empty")
    .classList.toggle("hidden", ownedGames.length > 0);
  const emptyTitle = document.querySelector("#library-empty h3");
  const emptyDescription = document.querySelector("#library-empty p");
  const emptyButton = document.querySelector("#library-empty button");
  if (!state.user) {
    emptyTitle.textContent = "Pustakamu menunggu setelah masuk.";
    emptyDescription.textContent =
      "Masuk atau buat akun untuk menyimpan koleksi lintas perangkat.";
    emptyButton.textContent = "Masuk / Daftar";
    emptyButton.dataset.openAuth = "";
    delete emptyButton.dataset.view;
  } else {
    emptyTitle.textContent = "Game favoritmu berikutnya sudah menanti.";
    emptyDescription.textContent =
      "Jelajahi koleksi dan tambahkan game ke pustakamu.";
    emptyButton.textContent = "Jelajahi game";
    delete emptyButton.dataset.openAuth;
    emptyButton.dataset.view = "store";
  }
  document
    .querySelector("#library-grid")
    .classList.toggle("hidden", ownedGames.length === 0);
}

function renderCart() {
  const items = state.cart.map(getGame).filter(Boolean);
  const content = document.querySelector("#cart-content");
  if (state.receipt) {
    content.innerHTML = `<div class="receipt">
      <span class="receipt-mark" aria-hidden="true">✓</span>
      <h2>Pesanan demo berhasil!</h2>
      <p>${state.receipt.count} game telah ditambahkan ke pustakamu. Ini hanya simulasi checkout—tidak ada pembayaran atau unduhan game.</p>
      <button class="button button-primary" type="button" data-view="library">Buka pustaka <span aria-hidden="true">→</span></button>
    </div>`;
    return;
  }
  if (items.length === 0) {
    content.innerHTML = `<div class="cart-empty">
      <h2>Keranjangmu masih kosong.</h2>
      <p>Ada banyak game seru yang bisa kamu jelajahi.</p>
      <button class="button button-primary" type="button" data-view="store">Cari game <span aria-hidden="true">→</span></button>
    </div>`;
    return;
  }
  const total = items.reduce((sum, game) => sum + game.price, 0);
  content.innerHTML = `<div class="cart-items">${items
    .map(
      (game) => `
    <article class="cart-item">
      ${artMarkup(game)}
      <div class="cart-item-copy"><h3>${escapeHtml(game.title)}</h3><p>${escapeHtml(genreLabels[game.genre])} · ${escapeHtml(game.studio)}</p></div>
      <div class="cart-item-price"><strong>${formatPrice(game.price)}</strong><button class="remove-item" type="button" data-remove="${game.id}">Hapus</button></div>
    </article>
  `,
    )
    .join("")}</div>
  <aside class="cart-summary">
    <h2>Ringkasan pesanan</h2>
    <div class="summary-row"><span>Game (${items.length})</span><span>${formatPrice(total)}</span></div>
    <div class="summary-row"><span>Pajak</span><span>Termasuk</span></div>
    <div class="summary-row total"><span>Total</span><span>${formatPrice(total)}</span></div>
    <button class="button button-primary" type="button" data-checkout>Selesaikan pembayaran demo <span aria-hidden="true">→</span></button>
    <p class="cart-note">Ini hanya demo. Data pembayaran tidak dikumpulkan dan tidak ada pembelian sungguhan.</p>
  </aside>`;
}

function updateCartCount() {
  cartCount.textContent = String(state.cart.length);
  cartCount.setAttribute(
    "aria-label",
    `${state.cart.length} game di keranjang`,
  );
}

function render() {
  renderGames();
  renderLibrary();
  renderCart();
  updateCartCount();
}

function switchView(view) {
  if (!["store", "library", "cart"].includes(view)) return;
  state.view = view;
  document.querySelectorAll(".view-panel").forEach((panel) => {
    const visible = panel.id === `${view}-view`;
    panel.hidden = !visible;
    panel.classList.toggle("is-visible", visible);
  });
  document.querySelectorAll(".nav-link").forEach((link) => {
    const active = link.dataset.view === view;
    link.classList.toggle("is-active", active);
    if (active) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });
  document
    .querySelector("#search-input")
    .closest(".search-box")
    .classList.toggle("hidden", view !== "store");
  if (view === "cart") state.receipt = null;
  render();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function toggleCart(id) {
  if (state.library.includes(id)) {
    showToast("Game ini sudah ada di pustakamu.");
    return;
  }
  if (state.cart.includes(id)) {
    state.cart = state.cart.filter((cartId) => cartId !== id);
    showToast(`${getGame(id).title} dihapus dari keranjang.`);
  } else {
    state.cart = [...state.cart, id];
    showToast(`${getGame(id).title} ditambahkan ke keranjang.`);
  }
  saveList(storageKeys.cart, state.cart);
  render();
}

function openDetails(id) {
  const game = getGame(id);
  if (!game) return;
  state.selectedGameId = id;
  const art = document.querySelector("#detail-art");
  art.innerHTML = artMarkup(game, true);
  const owned = state.library.includes(id);
  const inCart = state.cart.includes(id);
  document.querySelector("#detail-copy").innerHTML = `
    <p class="detail-kicker">${escapeHtml(genreLabels[game.genre])} · ${escapeHtml(game.tag)}</p>
    <h2 id="detail-title">${escapeHtml(game.title)}</h2>
    <p class="detail-description">${escapeHtml(game.description)}</p>
    <div class="detail-facts">
      <span><strong>Penilaian pemain</strong>★ ${game.rating}</span>
      <span><strong>Dibuat oleh</strong>${escapeHtml(game.studio)}</span>
      <span><strong>Dirilis</strong>${escapeHtml(game.release)}</span>
      <span><strong>Cocok untuk</strong>${escapeHtml(game.tagline)}</span>
    </div>
    <div class="detail-footer"><span class="detail-price">${formatPrice(game.price)}</span>
      ${
        owned
          ? `<button class="button button-secondary" type="button" disabled>Sudah ada di pustaka</button>`
          : `<button class="button button-primary" type="button" data-add="${game.id}">${inCart ? "Hapus dari keranjang" : "Tambahkan ke keranjang"} <span aria-hidden="true">${inCart ? "✓" : "→"}</span></button>`
      }
    </div>`;
  modal.classList.remove("hidden");
  document.body.style.overflow = "hidden";
  dialog.focus();
}

function closeDetails() {
  modal.classList.add("hidden");
  document.body.style.overflow = "";
  state.selectedGameId = null;
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("is-visible");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(
    () => toast.classList.remove("is-visible"),
    2800,
  );
}

document.addEventListener(
  "error",
  (event) => {
    const target = event.target;
    if (target instanceof HTMLImageElement && target.matches(".game-art-image"))
      target.remove();
  },
  true,
);

function renderAuthControls() {
  const trigger = document.querySelector("#auth-trigger");
  const logoutButton = document.querySelector("#logout-button");
  const name = trigger.querySelector(".profile-name");
  const avatar = trigger.querySelector(".avatar");
  if (state.user) {
    const email = state.user.email || "Pemain GoodQuest";
    name.textContent = email;
    avatar.textContent = email.charAt(0).toUpperCase();
    trigger.setAttribute("aria-label", `Akun ${email}`);
    logoutButton.classList.remove("hidden");
  } else {
    name.textContent = "Masuk / Daftar";
    avatar.textContent = "Q";
    trigger.setAttribute("aria-label", "Masuk atau daftar akun GoodQuest");
    logoutButton.classList.add("hidden");
  }
}

function setAuthMode(mode) {
  state.authMode = mode === "signup" ? "signup" : "login";
  const isSignup = state.authMode === "signup";
  document.querySelector("#auth-title").textContent = isSignup
    ? "Buat akun GoodQuest."
    : "Selamat datang kembali.";
  document.querySelector("#auth-submit").textContent = isSignup
    ? "Buat akun"
    : "Masuk";
  document.querySelector("#auth-password").autocomplete = isSignup
    ? "new-password"
    : "current-password";
  document.querySelectorAll("[data-auth-mode]").forEach((button) => {
    button.classList.toggle(
      "is-active",
      button.dataset.authMode === state.authMode,
    );
  });
  document.querySelector("#auth-submit").disabled =
    !supabaseClient || state.authBusy;
  document.querySelector("#auth-config-note").textContent =
    authConfigurationError;
  document.querySelector("#auth-feedback").textContent = "";
  document.querySelector("#auth-feedback").classList.remove("is-error");
}

function openAuthModal(mode = state.authMode) {
  setAuthMode(mode);
  authModal.classList.remove("hidden");
  document.body.style.overflow = "hidden";
  authDialog.focus();
}

function closeAuthModal() {
  authModal.classList.add("hidden");
  document.body.style.overflow = "";
}

function setAuthFeedback(message, isError = false) {
  const feedback = document.querySelector("#auth-feedback");
  feedback.textContent = message;
  feedback.classList.toggle("is-error", isError);
}

async function refreshLibrary() {
  if (!supabaseClient || !state.user) return;
  const userId = state.user.id;
  try {
    const { data, error } = await supabaseClient
      .from("user_library")
      .select("game_id")
      .eq("user_id", userId);
    if (error) throw error;
    if (state.user?.id !== userId) return;
    state.library = [
      ...new Set(
        data
          .map((row) => row.game_id)
          .filter((id) => games.some((game) => game.id === id)),
      ),
    ];
    render();
  } catch (error) {
    if (state.user?.id !== userId) return;
    state.library = [];
    render();
    console.error("Could not load the user's library.", error);
    showToast("Pustaka tidak dapat dimuat. Coba lagi setelah koneksi pulih.");
  }
}

async function applyAuthSession(session) {
  const previousUserId = state.user?.id;
  state.user = session?.user || null;
  renderAuthControls();
  if (!state.user) {
    state.library = [];
    render();
    return;
  }
  if (state.user.id !== previousUserId) await refreshLibrary();
  else render();
}

async function initializeAuth() {
  renderAuthControls();
  setAuthMode("login");
  if (!authConfig.url || !authConfig.anonKey) return;
  authConfigurationError = "Memuat layanan akun...";
  setAuthMode(state.authMode);
  try {
    const client = await ensureSupabaseClient();
    setAuthMode(state.authMode);
    client.auth.onAuthStateChange((_event, session) => {
      window.setTimeout(() => {
        applyAuthSession(session);
      }, 0);
    });
    const { data, error } = await client.auth.getSession();
    if (error) throw error;
    await applyAuthSession(data.session);
  } catch (error) {
    authConfigurationError =
      error.message || "Supabase tidak dapat dihubungi.";
    setAuthMode(state.authMode);
    console.error("Could not restore the Supabase session.", error);
    showToast("Sesi akun tidak dapat dipulihkan. Coba masuk kembali.");
  }
}

async function handleAuthSubmit(event) {
  event.preventDefault();
  if (!supabaseClient) {
    setAuthFeedback(authConfigurationError, true);
    return;
  }
  const form = event.currentTarget;
  const submitButton = document.querySelector("#auth-submit");
  const formData = new FormData(form);
  const authMode = state.authMode;
  const credentials = {
    email: String(formData.get("email")).trim(),
    password: String(formData.get("password")),
  };
  state.authBusy = true;
  submitButton.disabled = true;
  setAuthFeedback(
    authMode === "signup" ? "Membuat akun..." : "Memeriksa akun...",
  );
  try {
    const result =
      authMode === "signup"
        ? await supabaseClient.auth.signUp(credentials)
        : await supabaseClient.auth.signInWithPassword(credentials);
    if (result.error) throw result.error;
    if (authMode === "signup" && !result.data.session) {
      setAuthFeedback(
        "Akun dibuat. Periksa email untuk konfirmasi sebelum masuk.",
      );
      return;
    }
    await applyAuthSession(result.data.session);
    closeAuthModal();
    form.reset();
    showToast(
      authMode === "signup"
        ? "Akun berhasil dibuat."
        : "Berhasil masuk ke GoodQuest.",
    );
  } catch (error) {
    console.error("Supabase authentication failed.", error);
    setAuthFeedback(
      error.message || "Autentikasi gagal. Silakan coba kembali.",
      true,
    );
  } finally {
    state.authBusy = false;
    submitButton.disabled = !supabaseClient;
  }
}

async function handleLogout() {
  if (!supabaseClient) return;
  try {
    const { error } = await supabaseClient.auth.signOut();
    if (error) throw error;
    showToast("Kamu sudah keluar dari GoodQuest.");
  } catch (error) {
    console.error("Could not sign out.", error);
    showToast("Tidak dapat keluar. Silakan coba kembali.");
  }
}

async function checkout() {
  const items = state.cart.map(getGame).filter(Boolean);
  if (!items.length) return;
  if (!state.user) {
    openAuthModal("login");
    setAuthFeedback("Masuk untuk menyimpan item demo ke pustakamu.");
    return;
  }
  if (!supabaseClient) {
    openAuthModal("login");
    setAuthFeedback(authConfigurationError, true);
    return;
  }
  const checkoutButton = document.querySelector("[data-checkout]");
  const ownerId = state.user.id;
  checkoutButton.disabled = true;
  try {
    const { error } = await supabaseClient.from("user_library").upsert(
      items.map((game) => ({
        user_id: ownerId,
        game_id: game.id,
      })),
      { onConflict: "user_id,game_id", ignoreDuplicates: true },
    );
    if (error) throw error;
  } catch (error) {
    console.error("Could not save demo ownership.", error);
    showToast(
      "Pustaka demo tidak dapat disimpan. Keranjangmu tetap tersimpan.",
    );
    checkoutButton.disabled = false;
    return;
  }
  if (state.user?.id !== ownerId) {
    showToast("Sesi akun berubah. Masuk kembali untuk memeriksa pustaka.");
    return;
  }
  state.library = [
    ...new Set([...state.library, ...items.map((game) => game.id)]),
  ];
  state.receipt = { count: items.length };
  state.cart = [];
  saveList(storageKeys.cart, state.cart);
  render();
}

document.addEventListener("click", (event) => {
  const target = event.target instanceof Element ? event.target : null;
  if (!target) return;

  if (target.closest("#auth-trigger")) {
    if (state.user) switchView("library");
    else openAuthModal("login");
    return;
  }
  if (target.closest("#logout-button")) {
    handleLogout();
    return;
  }
  if (target.closest("[data-auth-mode]")) {
    setAuthMode(target.closest("[data-auth-mode]").dataset.authMode);
    return;
  }
  if (
    target.closest("[data-close-auth]") ||
    target === authModal
  ) {
    closeAuthModal();
    return;
  }
  if (target.closest("[data-open-auth]")) {
    openAuthModal("login");
    return;
  }
  const addButton = target.closest("[data-add]");
  if (addButton) {
    event.stopPropagation();
    toggleCart(addButton.dataset.add);
    if (!modal.classList.contains("hidden") && state.selectedGameId)
      openDetails(state.selectedGameId);
    return;
  }
  const genreButton = target.closest("[data-genre]");
  if (genreButton) {
    state.genre = genreButton.dataset.genre;
    renderGames();
    return;
  }
  const removeButton = target.closest("[data-remove]");
  if (removeButton) {
    toggleCart(removeButton.dataset.remove);
    return;
  }
  const viewButton = target.closest("[data-view]");
  if (viewButton) {
    switchView(viewButton.dataset.view);
    return;
  }
  const viewLink = target.closest("[data-view-link]");
  if (viewLink) {
    event.preventDefault();
    switchView(viewLink.dataset.viewLink);
    return;
  }
  const card = target.closest("[data-game-card]");
  if (card) {
    openDetails(card.dataset.gameCard);
    return;
  }
  const featured = target.closest("[data-featured-game]");
  if (featured) {
    openDetails(featured.dataset.featuredGame);
    return;
  }
  if (target.closest("[data-close-modal]") || target === modal) {
    closeDetails();
    return;
  }
  if (target.closest("[data-checkout]")) {
    checkout();
    return;
  }
  if (target.closest("[data-reset-filters]")) {
    state.genre = "All games";
    state.query = "";
    document.querySelector("#search-input").value = "";
    renderGames();
    return;
  }
  if (target.closest("[data-scroll-catalog]")) {
    document.querySelector("#catalog").scrollIntoView({ behavior: "smooth" });
    return;
  }
  if (target.closest("[data-launch]")) {
    showToast("Game belum bisa dijalankan melalui demo toko ini.");
    return;
  }
  if (target.closest("[data-newsletter]")) {
    showToast("Terima kasih! Pendaftaran buletin ini hanya simulasi.");
  }
});

document.addEventListener("keydown", (event) => {
  const target = event.target instanceof Element ? event.target : null;
  if (event.key === "Escape" && !modal.classList.contains("hidden"))
    closeDetails();
  if (
    event.key === "/" &&
    modal.classList.contains("hidden") &&
    target?.tagName !== "INPUT" &&
    !target?.isContentEditable
  ) {
    event.preventDefault();
    document.querySelector("#search-input").focus();
  }
  if (
    (event.key === "Enter" || event.key === " ") &&
    target?.matches("[data-game-card]")
  ) {
    event.preventDefault();
    openDetails(target.dataset.gameCard);
  }
});

document.querySelector("#search-input").addEventListener("input", (event) => {
  state.query = event.target.value;
  renderGames();
});

document.querySelector("#sort-select").addEventListener("change", (event) => {
  state.sort = event.target.value;
  renderGames();
});

document
  .querySelector("#auth-form")
  .addEventListener("submit", handleAuthSubmit);

render();
initializeAuth();
