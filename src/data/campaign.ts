// Edit this file to update the campaign. No UI changes needed.
export const campaign = {
  accountNumber: '1000822335377',
  accountHolder: 'Amanuel Zeleke and/or Firaol Gula',
  bankName: '',            // shown when filled in
  siteUrl: '',             // deployed URL; empty = current page address
  heroImage: '',           // e.g. '/images/hero.jpg'
  targetETB: null as number | null,
  raisedETB: null as number | null,
  familiesSupported: null as number | null,
  wishesFulfilled: null as number | null,
  contacts: [] as { label: string; url: string }[],
}
export const familyItems = [
  { am: 'እንቁላል', en: 'Egg', amount: 1000 },
  { am: 'ዶሮ', en: 'Chicken', amount: 1800 },
  { am: 'ዘይት', en: 'Oil', amount: 1700 },
  { am: 'ሽንኩርት', en: 'Onion', amount: 1300 },
  { am: 'ቅመም', en: 'Spices', amount: 600 },
]
// photo: '/images/eyoba.jpg'. Paste Amharic wishes exactly as written into `am`.
type Child = { id: string; name: string; age: number; photo?: string; wish?: 'shoes' | 'jeans' | 'shirt' | 'hoodie'; am?: string; byMother?: boolean }
export const children: Child[] = [
  { id: 'eyoba', name: 'Eyoba', age: 5, wish: 'shoes' },
  { id: 'tsion-a', name: 'Tsion', age: 9, am: '' },
  { id: 'yoni', name: 'Yoni', age: 15, wish: 'jeans' },
  { id: 'tsion-b', name: 'Tsion', age: 9, am: '' },
  { id: 'sadam', name: 'Sadam', age: 17, wish: 'shirt' },
  { id: 'musa', name: 'Musa', age: 12, wish: 'shoes' },
  { id: 'dere', name: 'Dere', age: 14, wish: 'hoodie' },
  { id: 'kal', name: 'Kal', age: 1, am: '', byMother: true },
]
