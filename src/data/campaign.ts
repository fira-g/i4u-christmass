// Edit this file to update the campaign. No UI changes needed.
export const campaign = {
  accountNumber: "1000822335377",
  accountHolder: "Firaol Gula and/or Amanuel Zeleke",
  bankName: "", // shown when filled in
  siteUrl: "", // deployed URL; empty = current page address
  heroImage: "", // e.g. '/images/hero.jpg'
  targetETB: null as number | null,
  raisedETB: null as number | null,
  familiesSupported: null as number | null,
  wishesFulfilled: null as number | null,
  contacts: [] as { label: string; url: string }[],
};
export const familyItems = [
  { am: "ቅመም", en: "Spices", amount: 600 },
  { am: "እንቁላል", en: "Egg", amount: 1000 },
  { am: "ዶሮ", en: "Chicken", amount: 1800 },
  { am: "ዘይት", en: "Oil", amount: 1700 },
  { am: "ሽንኩርት", en: "Onion", amount: 1300 },
];
// photo: '/images/eyoba.jpg'. Paste Amharic wishes exactly as written into `am`.
type Child = {
  id: string;
  name: string;
  age: number;
  photo?: string;
  wish?: "jeans" | "shirt" | "hoodie" | "shoes" | undefined;
  am?: string;
  byMother?: boolean;
};
export const children: Child[] = [
  {
    id: "tsion-a",
    name: "Tsion",
    age: 9,
    wish: "shoes",
    am: "",
    photo: "/images/tsion.png",
  },
  {
    id: "musa",
    name: "Musa",
    age: 12,
    wish: "shoes",
    photo: "/images/musa.png",
  },
  {
    id: "eyoba2",
    name: "Eyoba",
    age: 5,
    wish: "shoes",
    photo: "/images/eyoba2.png",
  },
  {
    id: "yoni",
    name: "Yoni",
    age: 15,
    wish: "jeans",
    photo: "/images/yoni.jpg",
  },

  {
    id: "tsion-b",
    name: "Rozi",
    wish: "shoes",
    age: 9,
    am: "",
    photo: "/images/rozi.png",
  },
  { id: "sadam", name: "Sadam", age: 17, wish: "shirt" },

  {
    id: "eyoba",
    name: "Eyoba",
    age: 5,
    wish: "shoes",
    photo: "/images/eyoba.png",
  },
  {
    id: "dere",
    name: "Dere",
    age: 14,
    wish: "hoodie",
    photo: "/images/dere.png",
  },
  { id: "kal", name: "Kal", age: 2, wish: "shoes", am: "", byMother: true },
];
