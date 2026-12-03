import type { Product } from '../types';

export const product: Product = {
  slug: 'custom-hot-dog-trays',
  name: 'Custom Hot Dog Trays',
  shortName: 'Hot Dog Trays',
  group: 'tray',

  seo: {
    title: 'Custom Hot Dog Trays | Wholesale & Printed to Order',
    description:
      'Custom hot dog trays printed on food-safe board, sized for standard dogs or footlongs. Wholesale runs from 500, free proof, 6–7 day turnaround. Get a quote.',
  },

  hero: {
    eyebrow: 'Open-top formed trays · Grease-resistant board',
    h1: 'Custom Hot Dog Trays',
    lead: "Paperboard boats cut to the length of your bun, with walls tall enough for chili, slaw and cheese sauce. Printed inside and out for ballparks, carts, drive-ins and concession windows.",
    bullets: ['500 piece minimum', 'Standard and footlong lengths', 'Nests in sleeves of 50 or 100', 'Free digital proof'],
  },

  quickAnswer:
    'A custom hot dog tray is an open paperboard boat, about 7 inches long for a standard dog or 11 inches for a footlong, that carries a dressed hot dog from the window to the seat. The Cone Sleeves cuts it to your bun on white SBS, kraft or recycled board, from 500 pieces per design, with a free proof and 6–7 business day production.',

  images: [
    {
      src: '/media/2025/09/Custom-Hot-Dog-Trays-768x768-1.jpg',
      alt: 'Printed hot dog tray holding a dressed hot dog with toppings',
    },
    {
      src: '/media/2025/09/Hot-Dog-Trays-768x768-1.jpg',
      alt: 'Open paperboard hot dog trays nested in a stack on a counter',
    },
    {
      src: '/media/2025/09/Hot-Dog-Trays-Packaging-768x768-1.jpg',
      alt: 'Branded hot dog tray packaging for a concession stand service window',
    },
  ],

  gallery: [
    {
      src: '/media/lib/custom-hot-dog-trays/custom-hot-dog-trays.jpg',
      alt: 'Three kraft hot dog trays loaded and lined up on a counter',
    },
    {
      src: '/media/lib/custom-hot-dog-trays/custom-hot-dog-trays-packaging.jpg',
      alt: 'Green and red patterned hot dog tray holding a loaded hot dog',
    },
    {
      src: '/media/lib/custom-hot-dog-trays/hot-dog-trays.jpg',
      alt: 'Kraft hot dog trays printed with a character illustration',
    },
    {
      src: '/media/lib/custom-snack-trays/custom-snack-trays-packaging.jpg',
      alt: 'Red striped tray serving a hot dog alongside fries',
    },
  ],


  specs: [
    { label: 'Lengths', value: 'About 7 in for a 6 in bun, about 11 in for a 10–12 in footlong bun; cut to your own bun' },
    { label: 'Combo width', value: 'Wider tray with room for the dog plus a side of fries, tots or chips' },
    { label: 'Walls', value: 'Straight or slightly flared, roughly 1–2 in tall depending on the toppings you serve' },
    { label: 'Board', value: 'White SBS cardstock, natural kraft or recycled board; heavier caliper on footlong lengths' },
    { label: 'Printing', value: 'Inside floor and outside walls; full-color CMYK, single-color logo or Pantone spot colors' },
    { label: 'Finish', value: 'Gloss or matte lamination, spot UV, foil stamping, or uncoated' },
    { label: 'Minimum order', value: '500 pieces per design, with volume pricing from 1,000' },
    { label: 'Turnaround', value: '6–7 business days after proof approval; 3–4 day rush on request' },
    { label: 'Packing', value: 'Nested in sleeves of 50 or 100, packed in flat cartons, shipped worldwide with tracking' },
  ],

  features: [
    {
      title: 'Cut to your bun',
      text: 'A standard dog slides around in a footlong tray and a footlong hangs over a standard one. The die is cut to the bun you actually buy.',
    },
    {
      title: 'Walls set by the menu',
      text: 'A mustard dog needs a shallow lip. A chili-cheese dog with onions needs a wall that keeps the topping in on the walk back to the seat.',
    },
    {
      title: 'Floor that stays flat',
      text: 'Footlong trays get a heavier board so the middle does not sag when a customer lifts the tray by one end.',
    },
    {
      title: 'Pulls one at a time',
      text: 'Nesting depth is checked on the dieline, so a runner can pull a single tray from the stack during a rush instead of two stuck together.',
    },
    {
      title: 'Printed where people look',
      text: 'The inside floor shows in photos of the food and the outside walls face the next seat over. Both print from one dieline.',
    },
  ],

  useCases: [
    'Ballpark and stadium concessions',
    'Hot dog carts and street vendors',
    'Drive-ins and roadside stands',
    'Cinema and arena kiosks',
    'Fairs, carnivals and festivals',
    'Diners serving baskets',
    'Corporate cookouts and catering',
  ],

  sections: [
    {
      h2: 'Sizing a hot dog tray to the bun you buy',
      html: `<p>Tray size comes from your bun, not from a catalog number. Measure the bun you buy (or send us one) and the length almost picks itself.</p>
      <table>
        <thead><tr><th>Tray</th><th>Approx. length</th><th>Bun it suits</th><th>Typical use</th></tr></thead>
        <tbody>
          <tr><td>Standard</td><td>7 in</td><td>6 in bun</td><td>Carts, snack bars, kids menus</td></tr>
          <tr><td>Footlong</td><td>11 in</td><td>10–12 in bun</td><td>Stadiums, fairs, specialty dogs</td></tr>
          <tr><td>Combo / wide</td><td>Set by the side</td><td>Any bun plus a side</td><td>Dog and fries in one tray</td></tr>
        </tbody>
      </table>
      <p>The extra inch over the bun leaves room for fingers at each end. A footlong tray also gets a heavier board, because a long floor bends in the middle once it is loaded. If part of your menu is eaten walking, a <a href="/custom-hot-dog-sleeves/">printed hot dog sleeve for handheld service</a> covers those orders with less board.</p>`,
    },
    {
      h2: 'What goes on the dog decides the wall height',
      html: `<p>Walls are the part of a hot dog tray that most suppliers leave generic, and toppings are where trays fail. Tell us your wettest menu item and we set the wall and board around it.</p>
      <ul>
        <li><strong>Mustard, ketchup, relish:</strong> a low lip is enough. Keep the board light and the cost down.</li>
        <li><strong>Grilled onions or peppers:</strong> a medium wall keeps loose toppings from sliding out when the tray tilts.</li>
        <li><strong>Chili and cheese sauce:</strong> the tallest wall, about 2 in, on a grease-resistant board with lamination.</li>
        <li><strong>Slaw or kraut:</strong> moisture rather than grease is the problem, so a laminated floor matters more than height.</li>
        <li><strong>Dog plus fries:</strong> a wide combo tray, with an optional raised divider so the fries stay dry.</li>
      </ul>
      <p>Trays that match the rest of the counter look better in a photo. Our <a href="/custom-burger-trays/">printed burger trays for combo baskets</a> run on the same boards and finishes, so one artwork file can cover both.</p>`,
    },
    {
      h2: 'Ordering custom hot dog trays, step by step',
      html: `<ol>
        <li>Send the bun length, or a photo of a dressed dog with a ruler beside it.</li>
        <li>List your toppings and the quantity. The minimum is 500 pieces per design, and volume pricing starts at 1,000.</li>
        <li>We build the dieline (length, wall, nesting depth) and send a price.</li>
        <li>You approve a free digital proof showing both the inside floor and the outside walls.</li>
        <li>Production takes 6–7 business days after approval, or 3–4 days on a rush.</li>
        <li>Trays ship nested in sleeves of 50 or 100, packed in flat cartons, with tracking.</li>
      </ol>
      <p>Proofing usually takes a day, so allow about two weeks for a first order. A repeat run on the same die goes faster because nothing has to be measured again. For a full season of games or fairs, our guide to <a href="/blog/bulk-ordering-lead-times-and-moqs/">bulk ordering, lead times and minimums</a> shows how to split one quote into several deliveries.</p>`,
    },
    {
      h2: 'Board and finish for trays that sit under grease',
      html: `<p>A hot dog tray is loaded hot and held for the whole time the food is eaten, so the coating matters as much as the print.</p>
      <p><strong>White SBS</strong> gives the brightest base for photos and strong brand reds and yellows. It is the usual pick for stadium and franchise work. <strong>Natural kraft</strong> reads as retro and roadside, and ink shifts warmer on it, so it suits a one-color logo better than a photo. <strong>Recycled board</strong> has a visible fleck and prints close to white.</p>
      <p>Lamination keeps the floor from going soft and see-through under chili or cheese sauce. Uncoated board is fine for plain dogs and takes a marker if staff write order numbers on the tray. Spot UV on a matte tray picks a logo out under stadium lights. If you serve more than hot dogs, the same choices apply across our <a href="/custom-food-trays/">full range of printed food trays</a>.</p>`,
    },
  ],

  faqs: [
    {
      q: 'What length should a custom hot dog tray be for a 6 inch bun?',
      a: 'About 7 inches. That leaves roughly half an inch at each end for fingers without letting the dog slide around. If your buns run long or short, send one bun or its supplier code and we cut the die to it.',
    },
    {
      q: 'Do footlong hot dog trays need a different board?',
      a: 'Yes. An 11 inch floor bends in the middle when a customer lifts the tray by one end, so we step up the board caliper on footlong lengths. The quote names the exact board, and the proof shows the final dimensions.',
    },
    {
      q: 'How tall should the walls be on a chili dog tray?',
      a: 'Around 2 inches, on a laminated grease-resistant board. That height keeps chili, cheese sauce and onions in the tray on the walk to a seat. A plain mustard dog only needs a low lip, which uses less board.',
    },
    {
      q: 'Can one hot dog tray hold a dog and a side of fries?',
      a: 'Yes. A wide combo tray holds the dog down one side and fries, tots or chips down the other. We can add a raised divider between them so a wet topping does not reach the fries.',
    },
    {
      q: 'How are custom hot dog trays packed when they arrive?',
      a: 'Nested in sleeves of 50 or 100 and packed in flat cartons, shipped with tracking. Nesting depth is checked on the dieline so trays separate cleanly from the stack beside the grill.',
    },
    {
      q: 'Can you print the inside floor of a hot dog tray?',
      a: 'Yes, and most customers do. The inside floor shows in every photo of the food and the outside walls face the people nearby. Both are set up on one dieline and shown on the free digital proof before printing.',
    },
    {
      q: 'How many hot dog trays is the smallest order?',
      a: '500 pieces per design. Volume pricing starts at 1,000, and stadium or franchise quantities can be quoted in tiers. Several designs can share one order, each with its own 500 piece minimum.',
    },
    {
      q: 'How soon can I get printed hot dog trays for an event?',
      a: 'Production is 6–7 business days from proof approval, or 3–4 business days on a rush. Proofing usually takes a day. Add shipping time to your address, which comes with the quote.',
    },
  ],

  related: ['custom-hot-dog-sleeves', 'custom-burger-trays', 'custom-food-trays', 'custom-waffle-trays'],

  keywords: [
    'custom hot dog trays',
    'custom hot dog trays wholesale',
    'custom printed hot dog trays',
    'paper hot dog trays',
    'kraft hot dog tray',
    'cardboard hot dog trays',
    'footlong hot dog trays',
    'hot dog food tray',
  ],
};
