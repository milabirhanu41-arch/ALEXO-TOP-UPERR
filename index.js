const API_CONFIG = {
  baseUrl: "https://YOUR-RENDER-SERVICE.onrender.com",
  verifyIdPath: "/api/verify-id",
  orderTopupPath: "/api/order-and-topup"
};

const tg = window.Telegram?.WebApp;
if (tg) { tg.ready(); tg.expand(); }

const IMAGES = {
  logo: "544174b0a537a6d008009bea19c4300ae9bb6eb83a2248ddeba3290b1f221db5_2.png",
  pubg: "d700358872ea04fd5639226cd072d148.jpg",
  uc: "b0f92b68b7b143701d69c4a64fc31088.jpg",
  prime: "dba54ef63784faf071be9f6ff540c3e6.jpg",
  mythic: "b0f92b68b7b143701d69c4a64fc31088.jpg",
  freefire: "35bb5af231507e04fa472687d360b560.jpg",
  codm: "1be7801dfa5923d71cd1a15ce2684999.jpg",
  tiktok: "5d63c857404bab94c94a3f5b719628f2.jpg",
  bloodstrike: "9476bb2a4d3910f6c63819d27abd24ef_3.jpg",
  tg_star: "d765e4c2263a1f00085e53514c433f08_3.jpg",
  tg_premium: "0a24f8905da84ddb368c1938c586509d_2.jpg",
  cbe: "c34c9dbe2c4399ae7b16e460bde00818.jpg",
  telebirr: "c20328f3256d20e28b13dc2429e53d23.jpg"
};

const PAYMENTS = [
  { id: "cbe", title: "CBE", account: "1000670104994", holder: "MELAKU MESAY", img: IMAGES.cbe },
  { id: "telebirr", title: "Telebirr", account: "0907981883", holder: "MASAMO", img: IMAGES.telebirr }
];

const GAMES = [
  {
    id: "pubg", name: "PUBG Mobile", sub: "UC • Prime • Mythic", img: IMAGES.pubg, ph: "Player ID",
    categories: {
      uc: [
        { name: "60 UC", price: 200, img: IMAGES.uc },
        { name: "120 UC", price: 380, img: IMAGES.uc },
        { name: "180 UC", price: 550, img: IMAGES.uc },
        { name: "325 UC", price: 930, img: IMAGES.uc },
        { name: "385 UC", price: 1100, img: IMAGES.uc },
        { name: "660 UC", price: 1800, img: IMAGES.uc },
        { name: "720 UC", price: 2000, img: IMAGES.uc },
        { name: "780 UC", price: 2150, img: IMAGES.uc },
        { name: "985 UC", price: 2750, img: IMAGES.uc },
        { name: "1800 UC", price: 4450, img: IMAGES.uc },
        { name: "2125 UC", price: 5400, img: IMAGES.uc },
        { name: "3850 UC", price: 9000, img: IMAGES.uc }
      ],
      prime: [
        { name: "Prime (1M)", price: 200, img: IMAGES.prime },
        { name: "Prime (3M)", price: 650, img: IMAGES.prime },
        { name: "Prime Plus (1M)", price: 1800, img: IMAGES.prime },
        { name: "Prime (12M)", price: 2250, img: IMAGES.prime },
        { name: "Prime Plus (6M)", price: 10800, img: IMAGES.prime },
        { name: "Prime Plus (12M)", price: 21500, img: IMAGES.prime }
      ],
      mythic: [
        { name: "Mythic Emblem Pack", price: 770, img: IMAGES.mythic }
      ]
    }
  },
  {
    id: "bloodstrike", name: "BLOOD STRIKE", sub: "Gold • Strike Pass • Level Up", img: IMAGES.bloodstrike, ph: "Player ID",
    defaultTab: "gold",
    categories: {
      gold: [
        { name: "50+1 GOLD", price: 130, img: IMAGES.bloodstrike },
        { name: "100+5 GOLD", price: 200, img: IMAGES.bloodstrike },
        { name: "300+20 GOLD", price: 500, img: IMAGES.bloodstrike },
        { name: "500+40 GOLD", price: 800, img: IMAGES.bloodstrike },
        { name: "1000+100 GOLD", price: 1800, img: IMAGES.bloodstrike },
        { name: "2000+260 GOLD", price: 3500, img: IMAGES.bloodstrike },
        { name: "5000+800 GOLD", price: 8000, img: IMAGES.bloodstrike }
      ],
      pass: [
        { name: "Level Up Pass", price: 500, img: IMAGES.bloodstrike },
        { name: "Strike Pass Elite", price: 700, img: IMAGES.bloodstrike },
        { name: "Strike Pass Premium", price: 1500, img: IMAGES.bloodstrike }
      ]
    }
  },
  {
    id: "tg_store", name: "TELEGRAM PREMIUM & STAR", sub: "Premium • Stars", img: IMAGES.tg_star, ph: "@username",
    defaultTab: "premium",
    categories: {
      premium: [
        { name: "3 months premium", price: 2500, img: IMAGES.tg_premium },
        { name: "6 months premium", price: 3300, img: IMAGES.tg_premium },
        { name: "12 months premium", price: 6000, img: IMAGES.tg_premium }
      ],
      stars: [
        { name: "50 Stars", price: 250, img: IMAGES.tg_star },
        { name: "75 Stars", price: 300, img: IMAGES.tg_star },
        { name: "100 Stars", price: 400, img: IMAGES.tg_star },
        { name: "150 Stars", price: 600, img: IMAGES.tg_star },
        { name: "250 Stars", price: 900, img: IMAGES.tg_star },
        { name: "350 Stars", price: 1200, img: IMAGES.tg_star },
        { name: "500 Stars", price: 1650, img: IMAGES.tg_star },
        { name: "750 Stars", price: 2500, img: IMAGES.tg_star },
        { name: "1000 Stars", price: 3300, img: IMAGES.tg_star },
        { name: "1500 Stars", price: 4800, img: IMAGES.tg_star },
        { name: "2500 Stars", price: 8000, img: IMAGES.tg_star }
      ]
    }
  },
  {
    id: "freefire", name: "Free Fire", sub: "Diamonds", img: IMAGES.freefire, ph: "Player ID",
    packages: [
      { name: "110 Diamonds", price: 250 },
      { name: "231 Diamonds", price: 500 },
      { name: "583 Diamonds", price: 1000 },
      { name: "1188 Diamonds", price: 2000 },
      { name: "2420 Diamonds", price: 3900 }
    ]
  },
  {
    id: "codm", name: "COD Mobile", sub: "CP Top-Up", img: IMAGES.codm, ph: "Player ID",
    packages: [
      { name: "420 CP", price: 1000 },
      { name: "880 CP", price: 2000 },
      { name: "2,400 CP", price: 5000 },
      { name: "5,000 CP", price: 10000 },
      { name: "10,800 CP", price: 20000 }
    ]
  },
  {
    id: "tiktok", name: "TikTok Coins", sub: "Username", img: IMAGES.tiktok, ph: "@username",
    packages: [
      { name: "100 Coins", price: 300 },
      { name: "200 Coins", price: 500 },
      { name: "250 Coins", price: 620 },
      { name: "300 Coins", price: 750 },
      { name: "500 Coins", price: 1200 },
      { name: "800 Coins", price: 1800 },
      { name: "1,000 Coins", price: 2250 },
      { name: "1,500 Coins", price: 3400 },
      { name: "2,000 Coins", price: 4500 },
      { name: "2,500 Coins", price: 5700 },
      { name: "3,000 Coins", price: 6900 },
      { name: "4,000 Coins", price: 8950 }
    ]
  }
];

let lang = "am", game = null, tab = "uc", pkg = null;
let pay = PAYMENTS[0], verified = false, nick = "";

const el = id => document.getElementById(id);

function toast(message) {
  const t = el("toast");
  t.textContent = message;
  t.classList.add("show");
  clearTimeout(window.__t);
  window.__t = setTimeout(() => t.classList.remove("show"), 2200);
}

function copyAcc(acc, title) {
  if (navigator.clipboard) {
    navigator.clipboard.writeText(acc).then(
      () => toast("Copied: " + acc),
      () => toast(title + ": " + acc)
    );
  } else {
    toast(title + ": " + acc);
  }
}

function renderGames() {
  const logoImg = el("brandLogo");
  if (logoImg) logoImg.src = IMAGES.logo;

  el("gameGrid").innerHTML = GAMES.map(g => `
    <button class="game-card" onclick="openGame('${g.id}')">
      <div class="game-img-wrap">
        <img src="${g.img}" alt="${g.name}">
      </div>
      <div class="game-name">${g.name}</div>
      <div class="game-sub">${g.sub}</div>
      <span class="game-open">OPEN &gt;</span>
    </button>
  `).join("");
}

function hasCategories(g) {
  return Boolean(g && g.categories);
}

function pkgs() {
  return hasCategories(game) ? game.categories[tab] : game.packages;
}

function renderPkgs() {
  el("pkgList").innerHTML = pkgs().map((p, i) => `
    <div class="pkg ${pkg === p ? "sel" : ""}" onclick="pickPkg(${i})">
      <div class="pkg-left">
        <img class="pkg-img" src="${p.img || game.img}">
        <b>${p.name}</b>
      </div>
      <div class="price">${p.price.toLocaleString()} ETB</div>
    </div>
  `).join("");
}

function renderPays() {
  el("payList").innerHTML = PAYMENTS.map(x => `
    <div class="pay-card ${pay.id === x.id ? "sel" : ""}" onclick="pickPay('${x.id}')">
      <div class="pay-left">
        <img class="pay-img" src="${x.img}">
        <div>
          <b>${x.title}</b><br>
          <span style="color:var(--cyan)">${x.account}</span><br>
          <small>${x.holder}</small>
        </div>
      </div>
      <button class="btn btn-cyan" onclick="event.stopPropagation();copyAcc('${x.account}','${x.title}')">Copy</button>
    </div>
  `).join("");
}

function syncOrder() {
  const hasPkg = Boolean(pkg);
  el("p1").className = "pill " + (hasPkg ? "done" : "active");
  el("p2").className = "pill " + (verified ? "done" : hasPkg ? "active" : "");
  el("p3").className = "pill " + (verified ? "active" : "");
  el("idPanel").classList.toggle("hidden", !hasPkg);
  el("payPanel").classList.toggle("hidden", !(hasPkg && verified));
  el("submitBtn").disabled = !(game && pkg && verified && el("txInp").value.trim().length >= 4);
}

function setActiveTab(tabsId, activeTab) {
  const wrap = el(tabsId);
  wrap.querySelectorAll(".tab").forEach(b => b.classList.toggle("active", b.dataset.tab === activeTab));
}

window.openGame = function(id) {
  game = GAMES.find(g => g.id === id);
  tab = game.defaultTab || (hasCategories(game) ? "uc" : "default");
  pkg = null; verified = false; nick = "";
  el("gameTitle").textContent = game.name;
  el("idLbl").textContent = game.id === "tg_store" ? "Telegram Username" : "Username / Player ID";
  el("idInp").value = "";
  el("idInp").placeholder = game.ph;
  el("txInp").value = "";
  el("receipt").classList.remove("show");

  el("pubgTabs").classList.toggle("hidden", game.id !== "pubg");
  el("bloodTabs").classList.toggle("hidden", game.id !== "bloodstrike");
  el("tgTabs").classList.toggle("hidden", game.id !== "tg_store");

  if (game.id === "pubg") setActiveTab("pubgTabs", tab);
  if (game.id === "bloodstrike") setActiveTab("bloodTabs", tab);
  if (game.id === "tg_store") setActiveTab("tgTabs", tab);

  renderPkgs(); renderPays(); syncOrder();
  el("gamesSec").classList.add("hidden");
  el("storeSec").classList.remove("hidden");
};

window.pickPkg = function(i) {
  pkg = pkgs()[i];
  verified = false; nick = "";
  el("idInp").value = "";
  el("txInp").value = "";
  el("verifyMsg").textContent = game.id === "tg_store" ? "Package selected. Enter your @username." : "Package selected. Enter your ID.";
  el("receipt").classList.remove("show");
  renderPkgs(); syncOrder();
};

window.pickPay = function(id) {
  pay = PAYMENTS.find(x => x.id === id);
  renderPays(); syncOrder();
};

function bindCategoryTabs(tabsId) {
  el(tabsId).addEventListener("click", e => {
    const b = e.target.closest(".tab");
    if (!b) return;
    tab = b.dataset.tab; pkg = null; verified = false; nick = "";
    el("idInp").value = "";
    el("txInp").value = "";
    el("receipt").classList.remove("show");
    setActiveTab(tabsId, tab);
    renderPkgs(); syncOrder();
  });
}

bindCategoryTabs("pubgTabs");
bindCategoryTabs("bloodTabs");
bindCategoryTabs("tgTabs");

el("backBtn").addEventListener("click", () => {
  el("storeSec").classList.add("hidden");
  el("gamesSec").classList.remove("hidden");
});

el("idInp").addEventListener("input", () => {
  verified = false; nick = "";
  el("verifyMsg").textContent = "ID changed. Check again.";
  syncOrder();
});

el("txInp").addEventListener("input", syncOrder);

el("verifyBtn").addEventListener("click", async () => {
  if (!pkg) return toast("Select a package first");
  const pid = el("idInp").value.trim();
  if (pid.length < 2) return toast("Enter your ID / @username");

  el("verifyMsg").textContent = "Checking ID...";

  try {
    if (API_CONFIG.baseUrl.includes("YOUR-RENDER-SERVICE")) {
      return toast("Connect your ID verification API first");
    }

    const r = await fetch(API_CONFIG.baseUrl + API_CONFIG.verifyIdPath, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ game: game.id, category: hasCategories(game) ? tab : "default", playerId: pid })
    });

    const d = await r.json();

    if (!r.ok || !d.valid) {
      verified = false;
      el("verifyMsg").textContent = "ID not verified";
      return syncOrder();
    }

    nick = d.nickname || pid;
    verified = true;
    el("verifyMsg").textContent = "Verified: " + nick;
    syncOrder();
  } catch (e) {
    verified = false;
    el("verifyMsg").textContent = "Verification API error";
    syncOrder();
  }
});

el("submitBtn").addEventListener("click", async () => {
  if (!game || !pkg || !verified) return;

  const code = "ALX-" + Math.floor(100000 + Math.random() * 900000);

  const payload = {
    orderCode: code,
    game: game.id,
    category: hasCategories(game) ? tab : "default",
    package: pkg.name,
    price: pkg.price,
    playerId: el("idInp").value.trim(),
    nickname: nick,
    paymentMethod: pay.id,
    txRef: el("txInp").value.trim()
  };

  if (API_CONFIG.baseUrl.includes("YOUR-RENDER-SERVICE")) {
    return toast("Connect your order API first");
  }

  el("submitBtn").disabled = true;
  el("submitBtn").textContent = "Submitting...";

  try {
    const r = await fetch(API_CONFIG.baseUrl + API_CONFIG.orderTopupPath, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });

    const d = await r.json();
    if (!r.ok) throw new Error(d.message || "Order failed");

    el("receipt").innerHTML = `
      <b>Order: ${code}</b><br>
      Status: ${d.status || "Submitted"}<br>
      ${game.name} - ${pkg.name}<br>
      Price: ${pkg.price} ETB<br>
      Player ID / Username: ${payload.playerId}<br>
      Payment: ${pay.title}<br>
      TXN: ${payload.txRef}
    `;
    el("receipt").classList.add("show");

    if (tg && tg.sendData) {
      tg.sendData(JSON.stringify(payload));
    }
  } catch (e) {
    toast("Order error: " + e.message);
  } finally {
    el("submitBtn").disabled = false;
    el("submitBtn").textContent = lang === "am" ? "ትዕዛዝ ያረጋግጡ" : "Confirm Order";
    syncOrder();
  }
});

el("langBtn").addEventListener("click", () => {
  lang = lang === "am" ? "en" : "am";
  el("submitBtn").textContent = lang === "am" ? "ትዕዛዝ ያረጋግጡ" : "Confirm Order";
});

renderGames();
```[cite: 19, 20, 21, 22, 23]

በ`IMAGES` ውስጥ ያሉትን ፋይሎች በአዲሶቹ ስሞች አዘምኛለሁ (`logo`, `bloodstrike`, `tg_star`, `tg_premium`)፣ እንዲሁም በ`renderGames()` ውስጥ `id="brandLogo"` ካለ በራስ-ሰር `IMAGES.logo` እንዲያነብ አድርጌያለሁ[cite: 19, 20, 21, 22, 23]።
