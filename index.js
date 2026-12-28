const API_CONFIG = {
  baseUrl: "https://YOUR-RENDER-SERVICE.onrender.com",
  verifyIdPath: "/api/verify-id",
  orderTopupPath: "/api/order-and-topup"
};

const tg = window.Telegram?.WebApp;
if (tg) { tg.ready(); tg.expand(); }

const IMAGES = {
  logo: "544174b0a537a6d008009bea19c4300ae9bb6eb83a2248ddeba3290b1f221db5_3.png",
  pubg: "d700358872ea04fd5639226cd072d148.jpg",
  uc: "b0f92b68b7b143701d69c4a64fc31088.jpg",
  prime: "dba54ef63784faf071be9f6ff540c3e6.jpg",
  mythic: "b0f92b68b7b143701d69c4a64fc31088.jpg",
  freefire: "35bb5af231507e04fa472687d360b560.jpg",
  codm: "1be7801dfa5923d71cd1a15ce2684999.jpg",
  tiktok: "5d63c857404bab94c94a3f5b719628f2.jpg",
  bloodstrike: "9476bb2a4d3910f6c63819d27abd24ef_4.jpg",
  tg_logo: "0a24f8905da84ddb368c1938c586509d_3.jpg",
  tg_star: "5167e17dced4798e09dc799f09ceaf89_4.jpg",
  tg_premium: "d765e4c2263a1f00085e53514c433f08_4.jpg",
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
    id: "tg_store", name: "TELEGRAM PREMIUM & STAR", sub: "Premium • Stars", img: IMAGES.tg_logo, ph: "@username",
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
      { name: "4,000 Coins", price: 89
