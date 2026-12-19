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
  website: 'https://farabaritea.com',
  websiteLabel: 'farabaritea.com',
  youtubeId: '3WjXWRvLaNw'
};

export const address = [
  'Farabari Tea Co',
  '147, Suryashikha Sarani',
  'PO Rabindra Sarani, Siliguri 734006',
  'Dist. Darjeeling, West Bengal'
];

// Fill these in when ready. Empty values show as "To be added".
export const licences: { label: string; value: string }[] = [
  { label: 'Tea Board Licence No.', value: '' },
  { label: 'FSSAI Licence No.', value: '' },
  { label: 'Trade Licence No.', value: '' },
  { label: 'GSTN', value: '' }
];

export const nav = [
  { href: '#origin', label: 'The estate' },
  { href: '#craft', label: 'By hand' },
  { href: '#teas', label: 'Our teas' },
  { href: '#brew', label: 'Brew' },
  { href: '#garden', label: 'The garden' }
];

export const highlights = [
  { title: 'Hand plucked', text: 'Two leaves and a bud, picked by hand' },
  { title: 'Single estate', text: 'Every leaf from Farabari Tea Garden' },
  { title: 'Small batches', text: 'Processed slowly, the traditional way' },
  { title: '100% vegetarian', text: 'Best within 24 months of packing' }
];

// The five-step process (a real sequence, so it is numbered).
export const craft: CraftStep[] = [
  { title: 'Hand plucked', text: 'Only two leaves and a bud, picked by hand from our single estate at the peak of freshness.', icon: 'pluck' },
  { title: 'Withered', text: 'The fresh leaf rests and softens slowly, losing moisture so it can be rolled without breaking.', icon: 'wither' },
  { title: 'Rolled by hand', text: 'Small batches are rolled by hand to twist the leaf and release its juices and aroma.', icon: 'roll' },
  { title: 'Oxidised or fixed', text: 'Black tea is left to oxidise to a deep copper. Green tea is fixed straight away to keep its colour.', icon: 'oxidise' },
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
