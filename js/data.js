/* =========================================================
   Site content. Edit here to change copy, add a tea, add a
   photo slot or fill in licence numbers. No HTML changes needed.
   ========================================================= */
window.SITE = {
  contact: {
    phoneDisplay: '+91 94749 76987',
    phoneIntl: '919474976987',
    website: 'https://farabaritea.com'
  },

  // Fill these in when ready. Empty values show as "To be added".
  licences: [
    { label: 'Tea Board Licence No.', value: '' },
    { label: 'FSSAI Licence No.', value: '' },
    { label: 'Trade Licence No.', value: '' },
    { label: 'GSTN', value: '' }
  ],

  // The five-step process (a real sequence, so it is numbered).
  craft: [
    {
      title: 'Hand plucked',
      text: 'Only two leaves and a bud, picked by hand from our single estate at the peak of freshness.',
      icon: 'pluck'
    },
    {
      title: 'Withered',
      text: 'The fresh leaf rests and softens slowly, losing moisture so it can be rolled without breaking.',
      icon: 'wither'
    },
    {
      title: 'Rolled by hand',
      text: 'Small batches are rolled by hand to twist the leaf and release its juices and aroma.',
      icon: 'roll'
    },
    {
      title: 'Oxidised or fixed',
      text: 'Black tea is left to oxidise to a deep copper. Green tea is fixed straight away to keep its colour.',
      icon: 'oxidise'
    },
    {
      title: 'Dried and sorted',
      text: 'The leaf is dried, then sorted by hand so every box holds whole, even leaf.',
      icon: 'dry'
    }
  ],

  // Add a new product by adding an object here.
  teas: [
    {
      id: 'black',
      name: 'Black Tea',
      style: 'Handcrafted premium orthodox',
      tagline: 'Enjoy the real muscatel flavour',
      boxImg: 'assets/img/box-black-front.jpg',
      cupImg: 'assets/img/cup-black.jpg',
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
      boxImg: 'assets/img/box-green-front.jpg',
      cupImg: 'assets/img/cup-green.jpg',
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
  ],

  // Same on both boxes (per 100 g).
  nutrition: [
    ['Energy', '104.50 kcal'],
    ['Protein', '21.20 g'],
    ['Carbohydrates', '4.70 g'],
    ['Total fat', '0.10 g'],
    ['Crude fibre', '11.20 g'],
    ['Calcium (Ca)', '245.22 mg'],
    ['Iron (Fe)', '6.24 mg'],
    ['Sodium (Na)', '50.17 mg']
  ],

  // Drop real photos into assets/img/gallery/ with these file names.
  // Until a photo exists, the fallback image is shown.
  gallery: [
    { src: 'assets/img/gallery/garden.jpg', fallback: 'assets/img/sketch-green.jpg', caption: 'Rows of bushes above the Teesta', wide: true },
    { src: 'assets/img/gallery/fresh-leaves.jpg', fallback: 'assets/img/spoon-green.jpg', caption: 'Two leaves and a bud' },
    { src: 'assets/img/gallery/processed-tea.jpg', fallback: 'assets/img/spoon-black.jpg', caption: 'Hand-rolled black leaf' },
    { src: 'assets/img/gallery/brewed-cup.jpg', fallback: 'assets/img/cup-black.jpg', caption: 'Just brewed, still steaming', steam: true }
  ]
};
