/* THAW seed data — all artisans, listings, reviews and requests are SAMPLE data for the class demo. */
window.THAW_DATA = (() => {
  const ALL = ['winter', 'spring', 'summer', 'fall'];

  const sources = [
    { id: 'puffer', name: 'Puffer jacket', img: 'puffer-blue' },
    { id: 'parka', name: 'Parka / ski jacket', img: 'ski-red' },
    { id: 'wool', name: 'Wool coat or flannel', img: 'coat-sailor' },
    { id: 'denim', name: 'Denim jacket', img: 'denim-jacket' },
    { id: 'leather', name: 'Leather jacket', img: 'biker-black' },
    { id: 'comforter', name: 'Comforter / duvet', img: 'before-duvet-floral' },
    { id: 'knit', name: 'Sweater / knit', img: 'sweater-camel' },
    { id: 'fleece', name: 'Hoodie / fleece', img: 'hoodie-tiedye' }
  ];
  const S = sources.map(s => s.id);

  const outcomes = [
    { id: 'vest', name: 'Vest / gilet', from: ['puffer', 'parka', 'denim', 'leather', 'fleece'], base: 65, img: 'vest-red', seasons: ['spring', 'fall'] },
    { id: 'crop', name: 'Cropped jacket', from: ['puffer', 'parka', 'wool', 'denim', 'leather'], base: 85, img: 'remade-crop-puffer', seasons: ['spring', 'fall'] },
    { id: 'skirt', name: 'Skirt', from: ['denim', 'leather', 'wool', 'comforter'], base: 80, img: 'skirt-denim-mini', seasons: ['spring', 'summer'] },
    { id: 'tote', name: 'Tote bag', from: S, base: 45, img: 'remade-puffer-tote', seasons: ALL },
    { id: 'hat', name: 'Beanie or bucket hat', from: ['puffer', 'parka', 'knit', 'fleece', 'wool'], base: 38, img: 'remade-puffer-beanie', seasons: ['winter', 'fall'] },
    { id: 'quiltcoat', name: 'Quilted chore coat', from: ['comforter'], base: 195, img: 'remade-duvet-coat', seasons: ['spring', 'fall'] },
    { id: 'pillow', name: 'Cushion', from: ['puffer', 'comforter', 'knit', 'fleece'], base: 48, img: 'remade-snow-pillow', seasons: ALL },
    { id: 'top', name: 'Crop top / tank', from: ['knit', 'fleece', 'comforter'], base: 45, img: 'top-stripe', seasons: ['summer'] },
    { id: 'patch', name: 'Patchwork jacket', from: ['puffer', 'parka', 'denim', 'fleece'], base: 175, img: 'remade-patchwork-jacket', seasons: ['fall', 'spring'] },
    { id: 'art', name: 'Wall art / quilt hanging', from: S, base: 140, img: 'art-snowmelt-quilt', seasons: ALL },
    { id: 'surprise', name: "Artist's choice", from: S, base: 120, img: 'art-melt-rings', seasons: ALL }
  ];

  const artisans = [
    { id: 'a-juno', name: 'Juno Okafor', studio: 'Cold Front Studio', city: 'Brooklyn, NY', takes: ['puffer', 'parka', 'fleece'], offers: ['vest', 'crop', 'hat', 'tote', 'patch'], mod: 1, rating: 4.9, jobs: 212, days: '7–10', colors: ['#ff6a1a', '#2340ff', '#ffffff'], pics: ['vest-red', 'remade-crop-puffer'],
      bio: 'Former outerwear sample-room sewist. I take the sleeves off puffers, re-baffle down and re-cut long coats into crops. Puffers are my whole personality.' },
    { id: 'a-mei', name: 'Mei Tanaka-Ruiz', studio: 'Slow Stitch Lab', city: 'Oakland, CA', takes: ['knit', 'wool', 'denim'], offers: ['hat', 'top', 'pillow', 'crop', 'art'], mod: 1.1, rating: 4.8, jobs: 154, days: '10–14', colors: ['#11b36b', '#fff27a', '#111326'], pics: ['hat-cable', 'top-stripe'],
      bio: 'Visible mending, sashiko and re-knitting. Old sweaters become berets, tanks and cushions — the darns stay visible on purpose.' },
    { id: 'a-dev', name: 'Dev Arora', studio: 'Second Season', city: 'Jersey City, NJ', takes: ['denim', 'leather'], offers: ['vest', 'skirt', 'crop', 'tote'], mod: 0.95, rating: 4.9, jobs: 301, days: '5–8', colors: ['#2b4a8b', '#cfe9ff', '#ff6a1a'], pics: ['denim-vest', 'skirt-denim-mini'],
      bio: 'Denim and leather re-cuts. Trucker jackets into vests and minis, bikers into skirts. Fast turnaround, heavy-duty machines.' },
    { id: 'a-rosa', name: 'Rosa Lindqvist', studio: 'Duvet Club', city: 'Minneapolis, MN', takes: ['comforter', 'knit'], offers: ['quiltcoat', 'pillow', 'tote', 'art', 'top', 'skirt'], mod: 1.05, rating: 4.7, jobs: 98, days: '14–21', colors: ['#ff4fa3', '#b9f5d2', '#ffffff'], pics: ['remade-duvet-coat', 'skirt-green-floral'],
      bio: 'Comforters and duvets are just very large fabric. I cut them into quilted chore coats, cushions and the occasional garden-party skirt.' },
    { id: 'a-kofi', name: 'Kofi Mensah', studio: 'Loud Patch', city: 'Atlanta, GA', takes: ['puffer', 'denim', 'fleece', 'parka'], offers: ['patch', 'art', 'tote', 'surprise', 'vest'], mod: 1.15, rating: 5.0, jobs: 77, days: '12–18', colors: ['#ffbf00', '#5b2a86', '#ff6b6b'], pics: ['remade-patchwork-jacket', 'art-melt-rings'],
      bio: 'Maximalist patchwork. Send me three tired jackets and get back one very loud one. Also: textile art for walls that need it.' },
    { id: 'a-ines', name: 'Ines Ferreira', studio: 'Hat Trick Atelier', city: 'Providence, RI', takes: ['parka', 'knit', 'fleece', 'wool', 'puffer'], offers: ['hat', 'tote', 'pillow'], mod: 0.9, rating: 4.8, jobs: 260, days: '5–7', colors: ['#0090ff', '#ffbf00', '#111326'], pics: ['remade-puffer-beanie', 'remade-puffer-tote'],
      bio: 'Small goods from big coats: beanies, bucket hats and totes. One parka makes about four hats, so bring friends.' },
    { id: 'a-sam', name: 'Sam Park', studio: 'Snowmelt Textiles', city: 'Chicago, IL', takes: ['comforter', 'puffer', 'denim', 'parka'], offers: ['art', 'pillow', 'surprise'], mod: 1.2, rating: 4.9, jobs: 64, days: '14–20', colors: ['#7fe3ff', '#2340ff', '#ffffff'], pics: ['art-snowmelt-quilt', 'art-denim-quilt'],
      bio: 'Quilt hangings and framed textile pieces made from coats that carried someone through ten winters. Your jacket, on the wall.' },
    { id: 'a-lola', name: 'Lola Brennan', studio: 'Off-Season Tailoring', city: 'Philadelphia, PA', takes: ['wool', 'leather', 'denim'], offers: ['skirt', 'crop', 'vest', 'top'], mod: 1, rating: 4.8, jobs: 189, days: '7–12', colors: ['#5b2a86', '#ffe1b8', '#ff8a00'], pics: ['remade-flannel-skirt', 'skirt-navy'],
      bio: 'Classic tailoring for unclassic requests. Wool coats into skater skirts, flannels into patchwork minis, peacoats into cropped jackets.' }
  ];

  // kind: piece = ready-made, buy now · service = send-in remake
  const listings = [
    { id: 'l-lava-vest', kind: 'piece', title: 'Lava puffer vest', artisan: 'a-juno', img: 'vest-red', before: 'ski-red', from: 'parka', fromLabel: 'Red ski jacket', cat: 'Apparel', seasons: ['spring', 'fall'], price: 78, size: 'M', desc: 'Sleeves off, armholes re-bound in black grosgrain, original zip and pockets kept. Light enough for March, warm enough for October.' },
    { id: 'l-denim-vest', kind: 'piece', title: 'Sleeveless trucker vest', artisan: 'a-dev', img: 'denim-vest', before: 'denim-jacket-2', from: 'denim', fromLabel: 'Faded trucker jacket', cat: 'Apparel', seasons: ['spring', 'summer'], price: 64, size: 'L', desc: 'Classic denim jacket with the sleeves removed and the armholes double-stitched. Raw edge left on the inside seam for character.' },
    { id: 'l-crop-puffer', kind: 'piece', title: 'Glacier crop puffer', artisan: 'a-juno', img: 'remade-crop-puffer', before: 'puffer-long-black', from: 'puffer', fromLabel: 'Knee-length down coat', cat: 'Apparel', seasons: ['fall', 'winter'], price: 96, size: 'S', desc: 'A knee-length down coat cut to the waist, re-baffled and finished with a matte black hem band. All the warmth, none of the sleeping-bag energy.' },
    { id: 'l-patch-jacket', kind: 'piece', title: 'Six-jacket patchwork shacket', artisan: 'a-kofi', img: 'remade-patchwork-jacket', before: null, from: 'puffer', fromLabel: 'Six retired puffers & shells', cat: 'Apparel', seasons: ['fall', 'spring'], price: 210, size: 'M/L', desc: 'Panels from six different jackets pieced onto a denim base with contrast top-stitching. Every panel is a different winter.' },
    { id: 'l-duvet-coat', kind: 'piece', title: 'Duvet day chore coat', artisan: 'a-rosa', img: 'remade-duvet-coat', before: 'before-duvet-floral', from: 'comforter', fromLabel: 'Floral queen comforter', cat: 'Apparel', seasons: ['spring', 'fall'], price: 238, size: 'One size', desc: 'A floral comforter cut into a boxy, quilted chore coat with patch pockets. Batting kept, so it is warm but not bulky.' },
    { id: 'l-puffer-tote', kind: 'piece', title: 'Cobalt puffer tote', artisan: 'a-ines', img: 'remade-puffer-tote', before: 'puffer-blue', from: 'puffer', fromLabel: 'Cobalt ski puffer', cat: 'Accessories', seasons: ['winter', 'spring', 'summer', 'fall'], price: 52, size: '16 × 18 in', desc: 'Quilted channels from the jacket body, handles from a black down coat. Padded enough for a laptop.' },
    { id: 'l-pink-tote', kind: 'piece', title: 'Bubblegum gilet tote', artisan: 'a-juno', img: 'remade-pink-tote', before: 'vest-hotpink', from: 'puffer', fromLabel: 'Hot-pink puffer vest', cat: 'Accessories', seasons: ['spring', 'summer'], price: 48, size: '15 × 16 in', desc: 'A puffer vest that wanted to be a beach bag. Wipe-clean shell, inner zip pocket from the original chest pocket.' },
    { id: 'l-quilt', kind: 'piece', title: 'Snowmelt quilt hanging', artisan: 'a-sam', img: 'art-snowmelt-quilt', before: null, from: 'puffer', fromLabel: 'Ten retired winter jackets', cat: 'Art', seasons: ['winter', 'spring', 'summer', 'fall'], price: 280, size: '36 × 44 in', desc: 'A wall quilt pieced from ten winter jackets, hung on a walnut dowel. Each square keeps a detail — a zip pull, a logo, a pocket flap.' },
    { id: 'l-denim-quilt', kind: 'piece', title: 'Indigo grid hanging', artisan: 'a-sam', img: 'art-denim-quilt', before: null, from: 'denim', fromLabel: 'Six denim jackets', cat: 'Art', seasons: ['winter', 'spring', 'summer', 'fall'], price: 240, size: '30 × 40 in', desc: 'Six shades of denim in a loose grid with hand-stitched sashiko seams. Fringe hem from the jacket waistbands.' },
    { id: 'l-rings', kind: 'piece', title: 'Melt rings textile target', artisan: 'a-kofi', img: 'art-melt-rings', before: null, from: 'puffer', fromLabel: 'Nine puffer offcuts', cat: 'Art', seasons: ['winter', 'spring', 'summer', 'fall'], price: 165, size: '24 in round', desc: 'Concentric rings cut from nine puffers, appliquéd onto canvas. Hangs flat; looks like a weather map from far away.' },
    { id: 'l-snow-pillow', kind: 'piece', title: 'Snowdrift cushion', artisan: 'a-rosa', img: 'remade-snow-pillow', before: 'puffer-white', from: 'puffer', fromLabel: 'White puffer jacket', cat: 'Home', seasons: ['winter', 'fall'], price: 58, size: '18 × 14 in', desc: 'The quilted back panel of a white puffer, stuffed with its own down. Removable cover, machine-washable cold.' },
    { id: 'l-mustard-pillow', kind: 'piece', title: 'Mustard dot cushion', artisan: 'a-ines', img: 'remade-mustard-pillow', before: 'puffer-mustard', from: 'puffer', fromLabel: 'Polka-dot puffer', cat: 'Home', seasons: ['fall'], price: 54, size: '18 × 14 in', desc: 'A polka-dot puffer, now a lumbar cushion. Zipper kept as the closure.' },
    { id: 'l-flannel-skirt', kind: 'piece', title: 'Flannel patch skater skirt', artisan: 'a-lola', img: 'remade-flannel-skirt', before: 'shirt-flannel', from: 'wool', fromLabel: 'Flannel shirt + plaid blazer', cat: 'Apparel', seasons: ['fall', 'spring'], price: 88, size: 'S/M', desc: 'Plaid flannel and gingham panels on a full skater cut, lined in cotton. Pockets, obviously.' },
    { id: 'l-puffer-beanie', kind: 'piece', title: 'Ski-shell beanie', artisan: 'a-ines', img: 'remade-puffer-beanie', before: 'ski-red', from: 'parka', fromLabel: 'Red ski jacket', cat: 'Accessories', seasons: ['winter', 'fall'], price: 38, size: 'One size', desc: 'Patchwork beanie from a ski shell, fleece-lined with the jacket\'s own lining.' },
    { id: 'l-denim-mini', kind: 'piece', title: 'Trucker mini skirt', artisan: 'a-dev', img: 'skirt-denim-mini', before: 'denim-jacket', from: 'denim', fromLabel: 'Stonewash trucker jacket', cat: 'Apparel', seasons: ['spring', 'summer'], price: 72, size: 'W28', desc: 'Jacket back panel becomes the front, chest pockets become back pockets. Light wash, raw hem.' },
    { id: 'l-denim-skirt', kind: 'piece', title: 'Light-wash A-line', artisan: 'a-dev', img: 'skirt-denim', before: 'denim-crop', from: 'denim', fromLabel: 'Cropped denim jacket', cat: 'Apparel', seasons: ['summer'], price: 84, size: 'W30', desc: 'A-line knee skirt pieced from a cropped jacket and its sleeves. Paper-tag detail kept on the waistband.' },
    { id: 'l-pink-gilet', kind: 'piece', title: 'Rose long-to-gilet', artisan: 'a-juno', img: 'vest-pink', before: 'puffer-long-rose', from: 'puffer', fromLabel: 'Long rose puffer coat', cat: 'Apparel', seasons: ['spring', 'fall'], price: 70, size: 'M', desc: 'A long rose puffer, shortened and sleeveless. Hood removed and turned into a matching zip pouch.' },
    { id: 'l-cream-vest', kind: 'piece', title: 'Patch-badge cream gilet', artisan: 'a-juno', img: 'vest-cream', before: 'coat-cream', from: 'puffer', fromLabel: 'Cream fur-trim coat', cat: 'Apparel', seasons: ['fall', 'spring'], price: 76, size: 'L', desc: 'Sleeves and faux-fur trim removed; vintage patches added on the chest. Corduroy collar kept.' },
    { id: 'l-knit-beret', kind: 'piece', title: 'Cable knit beret', artisan: 'a-mei', img: 'hat-cable', before: 'sweater-soccer', from: 'knit', fromLabel: 'Pale blue crew sweater', cat: 'Accessories', seasons: ['winter', 'fall'], price: 42, size: 'One size', desc: 'Unravelled and re-knit into a slouchy cable beret. The graphic front became a lining patch.' },
    { id: 'l-stripe-top', kind: 'piece', title: 'Nautical knit tank', artisan: 'a-mei', img: 'top-stripe', before: null, from: 'knit', fromLabel: 'Striped winter sweater', cat: 'Apparel', seasons: ['summer'], price: 46, size: 'S', desc: 'A heavy striped sweater cut into a boxy summer tank, edges bound in navy rib from the cuffs.' },
    { id: 'l-blue-top', kind: 'piece', title: 'Off-shoulder fleece crop', artisan: 'a-mei', img: 'top-blue', before: 'hoodie-blue', from: 'fleece', fromLabel: 'Cobalt hoodie', cat: 'Apparel', seasons: ['summer'], price: 44, size: 'M', desc: 'Hoodie body cut into an off-shoulder crop with elastic straps and sequin trim.' },
    { id: 'l-floral-skirt', kind: 'piece', title: 'Duvet bloom pencil skirt', artisan: 'a-rosa', img: 'skirt-floral-pencil', before: 'before-duvet-blue', from: 'comforter', fromLabel: 'Blue floral duvet cover', cat: 'Apparel', seasons: ['spring', 'summer'], price: 92, size: 'M', desc: 'Duvet cover cotton, lined, with an invisible side zip. The floral repeat is centred on the front panel.' },
    { id: 'l-green-skirt', kind: 'piece', title: 'Garden-party mini', artisan: 'a-rosa', img: 'skirt-green-floral', before: 'before-duvet-floral', from: 'comforter', fromLabel: 'Green floral comforter', cat: 'Apparel', seasons: ['summer'], price: 86, size: 'S', desc: 'Quilted comforter top layer, de-batted for summer and cut into a mini with an elastic back waist.' },
    { id: 'l-mustard-vest', kind: 'piece', title: 'Two-tone ranch vest', artisan: 'a-kofi', img: 'vest-mustard', before: null, from: 'puffer', fromLabel: 'Navy puffer + mustard canvas', cat: 'Apparel', seasons: ['fall'], price: 74, size: 'L', desc: 'Navy puffer body with a mustard canvas yoke from a worn work jacket.' },
    { id: 'l-cobalt-vest', kind: 'piece', title: 'Cobalt block vest', artisan: 'a-kofi', img: 'vest-cobalt', before: null, from: 'parka', fromLabel: 'Two ski jackets', cat: 'Apparel', seasons: ['fall', 'winter'], price: 82, size: 'XL', desc: 'Colour-blocked from two ski jackets; reflective piping from the cuffs.' },

    // remake services (send-in)
    { id: 's-juno-vest', kind: 'service', outcome: 'vest', title: 'Sleeve chop: puffer → vest', artisan: 'a-juno', img: 'vest-purple', before: 'puffer-navy', from: 'puffer', fromLabel: 'Your puffer or parka', cat: 'Apparel', seasons: ['spring', 'fall'], price: 65, desc: 'Send any puffer or shell. Sleeves come off, armholes are bound, and the sleeves come back as a pouch or mittens if you want.' },
    { id: 's-juno-crop', kind: 'service', outcome: 'crop', title: 'Long coat → crop', artisan: 'a-juno', img: 'remade-crop-puffer', before: 'puffer-long-white', from: 'puffer', fromLabel: 'Your long puffer', cat: 'Apparel', seasons: ['fall', 'spring'], price: 85, desc: 'Knee or mid-length down coats cut to the waist. Down is re-distributed and baffles re-sewn.' },
    { id: 's-dev-skirt', kind: 'service', outcome: 'skirt', title: 'Jean jacket → mini skirt', artisan: 'a-dev', img: 'skirt-denim-mini', before: 'denim-jacket', from: 'denim', fromLabel: 'Your denim jacket', cat: 'Apparel', seasons: ['spring', 'summer'], price: 75, desc: 'Send a denim jacket and your waist measurement. Back panel becomes the front, pockets move to the back.' },
    { id: 's-dev-vest', kind: 'service', outcome: 'vest', title: 'Denim or leather → vest', artisan: 'a-dev', img: 'denim-vest', before: 'biker-black', from: 'leather', fromLabel: 'Your jacket', cat: 'Apparel', seasons: ['spring', 'summer'], price: 55, desc: 'Sleeveless conversion with bound armholes. Leather gets hand-finished edges.' },
    { id: 's-rosa-coat', kind: 'service', outcome: 'quiltcoat', title: 'Comforter → quilted chore coat', artisan: 'a-rosa', img: 'remade-duvet-coat', before: 'before-duvet-floral', from: 'comforter', fromLabel: 'Your comforter', cat: 'Apparel', seasons: ['spring', 'fall'], price: 205, desc: 'Queen or king comforters only. Send your measurements; we cut a boxy chore coat and return the leftover fabric as a pouch.' },
    { id: 's-rosa-pillow', kind: 'service', outcome: 'pillow', title: 'Duvet → cushion pair', artisan: 'a-rosa', img: 'remade-snow-pillow', before: 'before-duvet-blue', from: 'comforter', fromLabel: 'Your duvet', cat: 'Home', seasons: ['winter', 'spring', 'summer', 'fall'], price: 50, desc: 'Two cushion covers with inserts made from your duvet\'s own fill.' },
    { id: 's-kofi-patch', kind: 'service', outcome: 'patch', title: '3+ jackets → patchwork shacket', artisan: 'a-kofi', img: 'remade-patchwork-jacket', before: 'shell-print', from: 'puffer', fromLabel: 'Three or more of your jackets', cat: 'Apparel', seasons: ['fall', 'spring'], price: 200, desc: 'Send three or more jackets (they can be from different people — family pieces welcome). One loud shacket comes back.' },
    { id: 's-kofi-surprise', kind: 'service', outcome: 'surprise', title: "Artist's choice remake", artisan: 'a-kofi', img: 'art-melt-rings', before: 'anorak-camo', from: 'fleece', fromLabel: 'Anything warm', cat: 'Art', seasons: ['winter', 'spring', 'summer', 'fall'], price: 138, desc: 'No brief. Send it, tell me one thing you love about it, and trust the process.' },
    { id: 's-ines-hat', kind: 'service', outcome: 'hat', title: 'Any coat → beanie or bucket hat', artisan: 'a-ines', img: 'remade-puffer-beanie', before: 'parka-red', from: 'parka', fromLabel: 'Your parka or coat', cat: 'Accessories', seasons: ['winter', 'fall'], price: 34, desc: 'One coat makes up to four hats. Add extras at checkout for the whole family.' },
    { id: 's-ines-tote', kind: 'service', outcome: 'tote', title: 'Coat → padded tote', artisan: 'a-ines', img: 'remade-puffer-tote', before: 'puffer-blue', from: 'puffer', fromLabel: 'Your coat', cat: 'Accessories', seasons: ['winter', 'spring', 'summer', 'fall'], price: 40, desc: 'Quilted tote with handles from the coat\'s hem. Laptop sleeve optional.' },
    { id: 's-sam-art', kind: 'service', outcome: 'art', title: 'Your coat as wall art', artisan: 'a-sam', img: 'art-snowmelt-quilt', before: 'parka-blue', from: 'parka', fromLabel: 'One or more coats', cat: 'Art', seasons: ['winter', 'spring', 'summer', 'fall'], price: 168, desc: 'A quilt hanging or framed piece built from coats with history — a parent\'s parka, a first ski jacket.' },
    { id: 's-mei-knit', kind: 'service', outcome: 'hat', title: 'Old sweater → re-knit beret', artisan: 'a-mei', img: 'hat-cable', before: 'sweater-camel', from: 'knit', fromLabel: 'Your sweater', cat: 'Accessories', seasons: ['winter', 'fall'], price: 42, desc: 'Wool and wool-blend sweaters are unravelled and re-knit. Acrylic gets cut-and-sewn instead.' },
    { id: 's-mei-top', kind: 'service', outcome: 'top', title: 'Winter knit → summer tank', artisan: 'a-mei', img: 'top-stripe', before: 'sweater-orange', from: 'knit', fromLabel: 'Your sweater', cat: 'Apparel', seasons: ['summer'], price: 50, desc: 'Boxy tank cut from the sweater body, cuffs re-used as binding.' },
    { id: 's-lola-skirt', kind: 'service', outcome: 'skirt', title: 'Wool coat → skater skirt', artisan: 'a-lola', img: 'skirt-navy', before: 'coat-sailor', from: 'wool', fromLabel: 'Your wool coat', cat: 'Apparel', seasons: ['fall', 'spring'], price: 90, desc: 'Full skater or straight pencil, lined. Buttons from the coat move to the waistband.' }
  ];

  const reviews = {
    'a-juno': [['Priya S.', 5, 'My mum\'s old ski jacket is now my favourite vest. Juno sent progress photos twice.'], ['Theo M.', 5, 'Crop puffer came back better than anything I could buy.']],
    'a-mei': [['Ana L.', 5, 'The visible darn on my beret is the best part.'], ['Chris O.', 4, 'Took two weeks, worth it.']],
    'a-dev': [['Jordan K.', 5, 'Denim vest in six days. Stitching is bulletproof.'], ['Sam W.', 5, 'Turned my dad\'s leather into a skirt. He approves.']],
    'a-rosa': [['Hana B.', 5, 'I cried a bit. My grandmother\'s comforter is a coat now.'], ['Eli R.', 4, 'Cushions are lovely; shipping took a few extra days.']],
    'a-kofi': [['Mina T.', 5, 'Sent three family jackets, got one masterpiece.'], ['Dre P.', 5, 'People stop me on the street.']],
    'a-ines': [['Lou F.', 5, 'Four beanies from one parka — matching family photo done.'], ['Kai N.', 5, 'Tote is weirdly perfect.']],
    'a-sam': [['Rae D.', 5, 'Dad\'s parka is on our wall now. Perfect.'], ['Omar Q.', 5, 'Framing was museum-level.']],
    'a-lola': [['June A.', 5, 'Peacoat to skirt, fits like it was made for me (it was).'], ['Bea C.', 4, 'Great tailoring, slightly over the quoted time.']]
  };

  const seasons = {
    winter: { name: 'Winter', months: 'Dec – Feb', verb: 'Wear it', line: 'Wear your coat. Notice which pieces you never reach for.', drop: 'Cozy commissions', img: 'remade-crop-puffer', alt: 'remade-puffer-beanie' },
    spring: { name: 'Spring', months: 'Mar – May', verb: 'Send it in', line: 'Thaw season is remake season. Ship the coat you didn\'t wear.', drop: 'Thaw drop: vests & crops', img: 'vest-red', alt: 'remade-duvet-coat' },
    summer: { name: 'Summer', months: 'Jun – Aug', verb: 'Carry it', line: 'Your parka, but as a tote. Your comforter, but as a mini skirt.', drop: 'Heatwave drop: totes, tanks, minis', img: 'remade-puffer-tote', alt: 'skirt-green-floral' },
    fall: { name: 'Fall', months: 'Sep – Nov', verb: 'Layer it', line: 'Cropped, patched and layered — back in rotation before it gets cold.', drop: 'Layer-up drop: patchwork & gilets', img: 'remade-patchwork-jacket', alt: 'remade-flannel-skirt' }
  };

  const statusRemake = ['Requested', 'Accepted', 'Shipped to artisan', 'In the studio', 'On its way back', 'Delivered'];
  const statusBuy = ['Ordered', 'Packed', 'Shipped', 'Delivered'];

  const autoReplies = [
    'Love this piece. Can you send one more photo of the inside label?',
    'Totally doable. I\'d keep the original zip — it\'s in great shape.',
    'Quick question: do you want the sleeves back as a pouch?',
    'Got it! I\'ll send progress photos once it lands in the studio.',
    'That colour is going to look amazing as a vest.'
  ];

  const studioSeed = [
    { id: 'r-101', from: 'Maya R.', item: 'Navy duffle coat', img: 'anorak-navy', want: 'Cropped jacket', budget: 90, note: 'It was my brother\'s. Want to keep the toggles.', status: 'new' },
    { id: 'r-102', from: 'Leo T.', item: 'Camo anorak', img: 'anorak-camo', want: 'Bucket hat ×2', budget: 70, note: 'Matching hats for me and my kid.', status: 'new' },
    { id: 'r-103', from: 'Ari P.', item: 'Plaid blazer', img: 'plaid-blazer', want: 'Patchwork skirt', budget: 110, note: 'Size 8, knee length please.', status: 'active' }
  ];

  return { sources, outcomes, artisans, listings, reviews, seasons, statusRemake, statusBuy, autoReplies, studioSeed };
})();
