import type { Product } from '../types';

export const product: Product = {
  slug: 'custom-fries-sleeves',
  name: 'Custom Fries Sleeves',
  shortName: 'Fries Sleeves',
  group: 'food',

  seo: {
    title: 'Custom Fries Sleeves & Scoops | Printed Wholesale',
    description:
      'Printed fries sleeves, scoops and fry cones in grease-resistant board. Any portion size, from 500 pieces with a free dieline, digital proof and 6–7 day turnaround.',
  },

  hero: {
    eyebrow: 'Scoops, cones and cartons · Grease-resistant',
    h1: 'Custom Fries Sleeves',
    lead: 'The open holder that fries actually get served in: a scoop, a cone or a squared carton, printed to your artwork and cut to the portion you sell rather than to whatever the wholesaler had in stock.',
    bullets: ['500 piece minimum', 'Grease-resistant board', 'Any portion size', 'Free digital proof'],
  },

  quickAnswer:
    'Fries sleeves are open board holders — scoops, cones or cartons — that hold a portion of fries upright and keep grease off the hand. The Cone Sleeves prints them on grease-resistant white or kraft board, cut to your portion size, from 500 pieces per design with a free proof and 6–7 business day production.',

  images: [
    {
      src: '/media/lib/custom-fries-sleeves/custom-fries-sleeves.jpg',
      alt: 'White and red printed fries scoop filled with fries beside chilies',
    },
    {
      src: '/media/lib/custom-fries-sleeves/fries-sleeves.jpg',
      alt: 'Red and white striped party pack fry carton filled with fries',
    },
    {
      src: '/media/lib/custom-fries-sleeves/fries-sleeves-packaging.jpg',
      alt: 'Green printed fry carton holding a full portion of fries',
    },
  ],

  gallery: [
    {
      src: '/media/lib/custom-fries-sleeves/custom-fries-sleeves-packaging.jpg',
      alt: 'Fry scoop printed with a photograph of fries on a gray backdrop',
    },
    {
      src: '/media/lib/french-fries-holder-paper/custom-french-fries-holder-paper.jpg',
      alt: 'Plain red board fry scoop shown empty from the front',
    },
    {
      src: '/media/lib/french-fries-holder-paper/french-fries-holder-paper-packaging.jpg',
      alt: 'Green printed fry scoop carrying a cartoon potato character',
    },
    {
      src: '/media/lib/french-fries-holder-paper/french-fries-holder-paper.jpg',
      alt: 'Plain white fry scoop filled to the rim with fries',
    },
    {
      src: '/media/lib/cone-fries-packaging/cone-fries-packaging.jpg',
      alt: 'Kraft board cone holding a portion of churros',
    },
    {
      src: '/media/lib/cone-fries-packaging/cone-packaging.jpg',
      alt: 'White fry cone printed with a red and yellow zigzag pattern',
    },
    {
      src: '/media/lib/cone-fries-packaging/custom-cone-fries-packaging.jpg',
      alt: 'Patterned fry cone printed edge to edge with a repeating wordmark',
    },
  ],

  specs: [
    { label: 'Shapes', value: 'Scoop, squared carton, or rolled fry cone' },
    { label: 'Board', value: 'Grease-resistant white board or natural kraft, 280–350 gsm' },
    { label: 'Portions', value: 'Regular, large and sharing sizes; cut to your own portion weight' },
    { label: 'Printing', value: 'Full-color CMYK, single-color logo or Pantone spot colors' },
    { label: 'Finish', value: 'Uncoated or matte varnish; gloss where the artwork is photographic' },
    { label: 'Minimum order', value: '500 pieces per design; volume pricing from 1,000 pieces' },
    { label: 'Turnaround', value: '6–7 business days after proof approval; 3–4 day rush on request' },
    { label: 'Packing', value: 'Nested flat or pre-formed, depending on the shape; stated on the quote' },
  ],

  features: [
    {
      title: 'Portion, not guesswork',
      text: 'Cut to hold your actual serving weight, so staff fill to the rim instead of eyeballing a half-empty stock carton.',
    },
    {
      title: 'Grease stays off hands',
      text: 'Treated board keeps oil in the holder rather than soaking through onto fingers within a minute of service.',
    },
    {
      title: 'Stands up in a bag',
      text: 'A squared base keeps the holder upright inside a takeout bag, which is what stops fries arriving at the bottom of it.',
    },
    {
      title: 'Big printing area',
      text: 'The front face of a scoop is one of the largest flat surfaces in fast-food packaging, and it is at eye level while the customer eats.',
    },
    {
      title: 'Three shapes, one price band',
      text: 'Scoops, cartons and cones all quote within the same range, so the decision can be about service rather than cost.',
    },
    {
      title: 'MOQ 500 for specials',
      text: 'Five hundred pieces covers a loaded-fries special or a match-day print without a pallet of leftovers.',
    },
  ],

  useCases: [
    'Burger bars and diners',
    'Fried chicken counters',
    'Loaded fries and poutine stalls',
    'Stadium and cinema concessions',
    'Food trucks and markets',
    'Pubs serving fries at the bar',
  ],

  sections: [
    {
      h2: 'Scoop, carton or cone: three ways to serve fries',
      html: `<p>The shape changes how fast staff can fill it, how the portion looks and whether it survives a delivery bag. Pick it from how your fries leave the counter.</p>
      <table>
        <thead><tr><th>Shape</th><th>Fill speed</th><th>In a takeout bag</th><th>Suits</th></tr></thead>
        <tbody>
          <tr><td>Scoop</td><td>Fastest, open front</td><td>Tips if the bag tilts</td><td>Burger bars, counters, eat-in</td></tr>
          <tr><td>Squared carton</td><td>Slightly slower</td><td>Stands upright, keeps heat longer</td><td>Delivery, loaded fries, larger portions</td></tr>
          <tr><td>Rolled cone</td><td>Fast, ships pre-rolled</td><td>Hard to set down</td><td>Street food, markets, walking crowds</td></tr>
        </tbody>
      </table>
      <p>All three quote within the same price band, so the choice can be about service rather than cost. Kitchens that also fry churros or snacks often reuse one cone dieline for both menus.</p>`,
    },
    {
      h2: 'Sizing a fries sleeve to the portion you serve',
      html: `<p>Regular, large and jumbo mean different things at every supplier. The figure that matters is the weight of cooked fries you put in the holder.</p>
      <ol>
        <li>Weigh one cooked portion exactly as staff serve it, in grams or ounces.</li>
        <li>Do the same for each size on your menu.</li>
        <li>Send the weights with your quantity. The minimum is 500 pieces per design, with volume pricing from 1,000.</li>
        <li>We size each holder so a correct portion reaches the rim, and show it on a free digital proof.</li>
        <li>Production runs 6–7 business days after approval, or 3–4 days on a rush.</li>
      </ol>
      <p>A holder that is too big makes every serving look small, and one that is too tight has staff overfilling and dropping fries on the counter. Two sizes run together in one order cost less than two separate orders, and both dielines stay on file for reprints.</p>`,
    },
    {
      h2: 'Loaded fries, sauce and grease',
      html: `<p>Plain fries are easy. Loaded fries, poutine and cheese fries are where a cheap holder gives up, so tell us what goes on top when you ask for a quote.</p>
      <ul>
        <li><strong>Plain or seasoned fries:</strong> a scoop on grease-resistant white or kraft board, 280–350 gsm.</li>
        <li><strong>Cheese sauce or gravy:</strong> a squared carton, because the higher sides hold wet toppings.</li>
        <li><strong>Delivery orders:</strong> a carton with a flat base that stays upright in the bag.</li>
        <li><strong>Kraft versus white:</strong> both resist grease when specified correctly. Kraft hides the oil shadow, so it often looks cleaner late in service.</li>
      </ul>
      <p>Very wet loaded fries can outgrow any sleeve. If that is most of your menu, an open tray from our <a href="/custom-food-trays/">range of printed food trays</a> may serve you better than a scoop.</p>`,
    },
    {
      h2: 'Artwork that reads across a counter',
      html: `<p>The front face of a scoop is one of the biggest flat print areas in fast-food packaging, and it sits at eye level while the customer eats. Use it for the brand rather than for a picture of the food.</p>
      <p>Photos of fries on a holder already full of fries add little at this size. Flat brand color, a strong logo and one short line of text read better from across a room. A single-color logo on kraft is the lowest-cost print, and Pantone spot colors keep a brand red the same on every reprint.</p>
      <p>Fries are rarely sold alone. Laying the holder out on the same colors as <a href="/custom-burger-sleeves/">printed wraps for burgers and sliders</a> makes the meal on the tray look like one set rather than three unrelated pieces.</p>`,
    },
  ],

  faqs: [
    {
      q: 'Do fries sleeves arrive flat or already formed?',
      a: 'Scoops and cartons usually ship flat and pop into shape in one motion, which saves storage space. Cones normally ship pre-rolled because forming them by hand is slower than it looks. The quote states which you are getting.',
    },
    {
      q: 'How do I know what portion size to order?',
      a: 'Weigh a cooked portion as you actually serve it and send us that figure in grams or ounces. We size the holder so that weight reaches the rim. Guessing from a competitor size is the most common reason a first order looks wrong.',
    },
    {
      q: 'Will the printing hold up to loaded fries with sauce?',
      a: 'The outside print will. Sauce sits inside the holder, and the grease-resistant board holds up long enough for the portion to be eaten. For very wet loaded fries a squared carton is better than a scoop, because the sides are higher.',
    },
    {
      q: 'Can you match my burger packaging?',
      a: 'Yes. Send the artwork from your existing wraps or boxes and we lay the fry holder out on the same brand colors, so a meal on a tray reads as a set rather than as three unrelated items.',
    },
    {
      q: 'Are kraft fry holders as grease-resistant as white ones?',
      a: 'Yes when specified correctly. Kraft simply hides the grease shadow better, which is why it often looks cleaner at the end of service even though the performance is the same.',
    },
    {
      q: 'What is the cheapest option for a high-volume site?',
      a: 'A cone, then a scoop, then a carton. The difference per piece is small, but across a stadium weekend it adds up. Volume pricing starts at 1,000 pieces per design and steps again at higher quantities.',
    },
    {
      q: 'What board weight do custom fries sleeves use?',
      a: 'Grease-resistant white board or natural kraft in the 280–350 gsm range. Lighter weights suit a small scoop, and heavier ones suit a large carton that has to hold its shape in a delivery bag. The quote names one specific board.',
    },
    {
      q: 'How quickly can printed fries sleeves be made for a game day?',
      a: 'Production takes 6–7 business days after you approve the free digital proof, or 3–4 business days on a rush. Allow a day for proofing and add delivery time to your address, which comes with the quote.',
    },
  ],

  related: ['custom-burger-sleeves', 'custom-food-trays', 'custom-pizza-slice-sleeves', 'custom-snack-trays'],

  keywords: [
    'custom fries sleeves',
    'printed french fry scoop',
    'fry cone packaging custom',
    'fries packaging wholesale',
    'branded chip scoop',
  ],
};
