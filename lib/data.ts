/* =========================================================
   Site content. Edit here to change copy, add a tea, add a
   photo slot or fill in licence numbers.
   ========================================================= */

export type Tea = {
  id: string;
  name: string;
  style: string;
  tagline: string;
  boxImg: string;
  cupImg: string;
  liquor: string;
  liquorName: string;
  description: string;
  notes: string[];
  benefits: [string, string][];
  steep: number;
  panel: string;
  short: string;
};

export type CraftStep = {
  title: string;
  text: string;
  icon: 'pluck' | 'wither' | 'roll' | 'oxidise' | 'dry';
};

export type GalleryItem = {
  src: string;
  fallback: string;
  caption: string;
  wide?: boolean;
  steam?: boolean;
};

export const contact = {
  phoneDisplay: '+91 94749 76987',
  phoneTel: '+919474976987',
  phoneIntl: '919474976987',
  youtubeId: '3WjXWRvLaNw'
};

export const address = [
  'Farabari Tea Co',
  '147, Suryashikha Sarani',
  'PO Rabindra Sarani, Siliguri 734006',
  'Dist. Darjeeling, West Bengal'
];

export const certificates = [
  { id: 'tea-board', title: 'Tea Board licence', detail: 'Issued 29 September 2026' },
  { id: 'fssai', title: 'FSSAI state licence', detail: 'Valid until 23 January 2027' },
  { id: 'trade', title: 'Trade licence', detail: 'Shown copy expired 14 September 2026' },
  { id: 'gst', title: 'GST registration', detail: 'Effective from 27 February 2026' }
];

export const nav = [
  { href: '#collection', label: 'Our teas' },
  { href: '#origin', label: 'The estate' },
  { href: '#craft', label: 'How it is made' },
  { href: '#brew', label: 'Brewing' },
  { href: '#garden', label: 'Film' }
];

export const highlights = [
  { title: 'Hand plucked', text: 'Two leaves and a bud, picked by hand' },
  { title: 'Single estate', text: 'Every leaf from Farabari Tea Garden' },
  { title: 'Small batches', text: 'Processed slowly, the traditional way' },
  { title: 'Orthodox method', text: 'Whole leaf, never cut, torn or curled' }
];

// The five-step process (a real sequence, so it is numbered).
export const craft: CraftStep[] = [
  { title: 'Hand plucked', text: 'Only two leaves and a bud, picked by hand from our single estate at the peak of freshness.', icon: 'pluck' },
  { title: 'Withered', text: 'The fresh leaf rests and softens slowly, losing moisture so it can be rolled without breaking.', icon: 'wither' },
  { title: 'Rolled by hand', text: 'Small batches are rolled by hand to twist the leaf and release its juices and aroma.', icon: 'roll' },
  { title: 'Oxidised or fixed', text: 'For black tea, the hand-rolled leaves are left to oxidise until they turn a deep copper colour.\nFor green tea, we fix the leaves by pan-frying them before hand-rolling to preserve their green colour and texture.', icon: 'oxidise' },
  { title: 'Dried and sorted', text: 'The leaf is dried, then sorted by hand so every box holds whole, even leaf.', icon: 'dry' }
];

// Add a new product by adding an object here.
export const teas: Tea[] = [
  {
    id: 'black',
    name: 'Black Tea',
    style: 'Handcrafted premium orthodox',
    tagline: 'Enjoy the real muscatel flavour',
    boxImg: '/images/box-black-front.jpg',
    cupImg: '/images/cup-black.jpg',
    liquor: '#B4521C',
    liquorName: 'Bright copper',
    description:
      'Fresh leaf processed by hand in the traditional orthodox method, which draws out ' +
      'theaflavins, thearubigins and the amino acid L-theanine. A full, strong cup with the ' +
      'muscatel note our garden is known for.',
    notes: ['Muscatel', 'Malty', 'Strong aroma'],
    panel: '#F5E4D2',
    short: 'A full, bright copper cup with the muscatel note our garden is known for.',
    benefits: [
      ['Theaflavins', 'unique antioxidants that support heart health'],
      ['Polyphenols', 'help reduce inflammation and support gut health'],
      ['Metabolism support', 'aids calorie burning and weight management'],
      ['Oral health', 'helps reduce plaque and bacteria'],
      ['Alertness and focus', 'a steady energy boost and better concentration']
    ],
    steep: 5
  },
  {
    id: 'green',
    name: 'Green Tea',
    style: 'Handcrafted premium orthodox',
    tagline: 'Taste the real essence of the leaf',
    boxImg: '/images/box-green-front.jpg',
    cupImg: '/images/cup-green.jpg',
    liquor: '#C9C24A',
    liquorName: 'Pale gold-green',
    description:
      "Nature's gentle wake-up call. Harvested at the peak of freshness and handled to keep " +
      'its vibrant colour and delicate, earthy flavour. High in antioxidants and low in ' +
      'caffeine, it focuses the mind and soothes the soul.',
    notes: ['Fresh', 'Earthy', 'Delicate'],
    panel: '#E9EFD3',
    short: 'Light, fresh and gently earthy, with a pale gold-green liquor and low caffeine.',
    benefits: [
      ['Antioxidants', 'protect cells from damage'],
      ['Catechins', 'support metabolism and immunity'],
      ['EGCG', 'helps with fat burning and heart health'],
      ['Flavonoids', 'support skin, brain and heart health'],
      ['Low caffeine', 'gentle energy without restlessness']
    ],
    steep: 5
  }
];

// Same on both boxes (per 100 g).
export const nutrition: [string, string][] = [
  ['Energy', '104.50 kcal'],
  ['Protein', '21.20 g'],
  ['Carbohydrates', '4.70 g'],
  ['Total fat', '0.10 g'],
  ['Crude fibre', '11.20 g'],
  ['Calcium (Ca)', '245.22 mg'],
  ['Iron (Fe)', '6.24 mg'],
  ['Sodium (Na)', '50.17 mg']
];

// Drop real photos into public/images/gallery/ with these file names.
// Until a photo exists, the fallback image is shown.
export const gallery: GalleryItem[] = [
  { src: '/images/gallery/garden.jpg', fallback: '/images/sketch-green.jpg', caption: 'Rows of bushes above the Teesta', wide: true },
  { src: '/images/gallery/fresh-leaves.jpg', fallback: '/images/spoon-green.jpg', caption: 'Two leaves and a bud' },
  { src: '/images/gallery/processed-tea.jpg', fallback: '/images/spoon-black.jpg', caption: 'Hand-rolled black leaf' },
  { src: '/images/gallery/brewed-cup.jpg', fallback: '/images/cup-black.jpg', caption: 'Just brewed, still steaming', steam: true }
];
