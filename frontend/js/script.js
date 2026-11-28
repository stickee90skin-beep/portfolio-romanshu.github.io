/* ================= DATA (Supabase tables in production) ================= */
const palettes = [
  ['#0f2027', '#203a43', '#2c5364'], ['#1a1a2e', '#16213e', '#0f3460'],
  ['#232526', '#414345', '#5a5c5e'], ['#2b1055', '#4b2075', '#6b3095'],
  ['#0b3d2e', '#14594a', '#1e7a66'], ['#3a2618', '#5c3d2a', '#7e553c'],
  ['#101820', '#25333f', '#3a4e5e'], ['#2d132c', '#511e42', '#752f58'],
  ['#1f2833', '#2e4057', '#3f5e7a'], ['#33202a', '#5c3a4d', '#7a4d66'],
  ['#12262e', '#1e4450', '#2a6272'], ['#2a2118', '#4a3b2a', '#6a553c']
];
function art(i, label, ratio, anim) {
  const p = palettes[i % palettes.length];
  return `<div class="art${anim ? ' anim' : ''}" style="${ratio ? `aspect-ratio:${ratio};` : ''}background:
    radial-gradient(circle at 20% 20%, ${p[2]}55, transparent 50%),
    linear-gradient(135deg, ${p[1]}, ${p[0]})"><span>${label || ''}</span></div>`;
}

const tools = [
  { n: 'Figma', d: 'Interface design, prototyping, systems', c: '#A259FF', ic: 'F' },
  { n: 'Photoshop', d: 'Image editing & compositing', c: '#31A8FF', ic: 'Ps' },
  { n: 'Illustrator', d: 'Vector craft & logo design', c: '#FF9A00', ic: 'Ai' },
  { n: 'InDesign', d: 'Editorial & print layouts', c: '#FF3366', ic: 'Id' },
  { n: 'After Effects', d: 'Motion design & animation', c: '#9999FF', ic: 'Ae' },
  { n: 'Adobe XD', d: 'Rapid UX prototypes', c: '#FF61F6', ic: 'Xd' },
  { n: 'Canva', d: 'Fast social templates', c: '#00C4CC', ic: 'C' },
  { n: 'CorelDRAW', d: 'Vector & print production', c: '#00A651', ic: 'Cd' },
  { n: 'ChatGPT', d: 'Copy, ideation & research', c: '#74AA9C', ic: 'G' },
  { n: 'Midjourney', d: 'AI concept imagery', c: '#E8E8E8', ic: 'M' },
  { n: 'Google AI Studio', d: 'Gemini-powered workflows', c: '#4285F4', ic: 'AI' },
  { n: 'Cursor AI', d: 'AI pair-programming', c: '#C8C8C8', ic: 'Cu' },
  { n: 'VS Code', d: 'Front-end handoff & builds', c: '#007ACC', ic: 'VS' }
];

/* ===== media engine: type → viewer family. Add a new type here, the right viewer is picked automatically — the same map drives the production CMS. ===== */
const MEDIA = {
  single: { family: 'image', ratio: '4/3' },
  poster: { family: 'image', ratio: '3/4' },
  flyer: { family: 'image', ratio: '3/4' },
  'packaging mockup': { family: 'image', ratio: '4/3' },
  'social post': { family: 'image', ratio: '1/1' },
  story: { family: 'image', ratio: '9/16' },
  'youtube thumbnail': { family: 'image', ratio: '16/9' },
  'key visual': { family: 'image', ratio: '4/5' },
  'vertical banner': { family: 'image', ratio: '9/16' },
  banner: { family: 'zoom', ratio: '21/9' },
  carousel: { family: 'carousel', ratio: '1/1', label: 'Image' },
  'seamless carousel': { family: 'carousel', ratio: '4/5', label: 'Slide' },
  'grid post': { family: 'carousel', ratio: '3/4', label: 'Tile' },
  'packaging range': { family: 'carousel', ratio: '1/1', label: 'Variant' },
  'listing images': { family: 'carousel', ratio: '1/1', label: 'Image' },
  dieline: { family: 'aplus' },
  pdf: { family: 'paged', ratio: '3/4', label: 'Page' },
  brochure: { family: 'paged', ratio: '3/4', label: 'Page' },
  catalog: { family: 'paged', ratio: '3/4', label: 'Page' },
  presentation: { family: 'paged', ratio: '16/9', label: 'Slide' },
  aplus: { family: 'aplus' },
  video: { family: 'video' },
  'ad video': { family: 'video' },
  gif: { family: 'gif', ratio: '1/1' },
  reel: { family: 'reel' },
  'motion poster': { family: 'reel' }
};
const typeLabel = t => t === 'aplus' ? 'Amazon A+' : t;

/* ===== real portfolio files — every path is relative to the /photo folder =====
   image: single file · imgs: multi-image set · strip: one wide seamless-carousel file cut into n slides
   video + poster: reels/ads · preview + pdf: A+ PDFs · also: extra filter tabs the project should appear under */
const PHOTO_DIR = 'photo/';
const media = f => /^(https?:|data:|blob:|\/)/.test(f) ? f : encodeURI(PHOTO_DIR + f);

const graphicProjects = [
  { t: "Venky's Xprs — Smoky Spiced", client: "Venky's Xprs", cat: 'Social Media', type: 'social post', date: 'Sep 2026', tags: ['social-post', 'food', 'qsr'], tools: ['Photoshop'], d: "Appetite-first social post for Venky's Xprs — a tandoori grilled chicken hero with a bold, finger-licking headline.", image: '20 SEPT 2026.jpg' },
  { t: 'Gomangal Dhoop Sticks', client: 'Gomangal', cat: 'Packaging', type: 'packaging range', ratio: '1/1', tags: ['packaging', 'dhoop', 'fragrance'], tools: ['Illustrator', 'Photoshop'], d: 'Four-variant dhoop stick box range — Kasturi, Lavender, Rose and Sandalwood — one heritage layout with a colour-coded scent band per variant.', imgs: ['Kasturi Slide 4.png', 'Lavender Slide 3.png', 'Rose Slide 3.png', 'Sandalwood Slide 3.png'] },
  { t: 'Eshopbox Shipping Carousel', client: 'Eshopbox', cat: 'Social Media', type: 'carousel', ratio: '4/5', tags: ['carousel', 'logistics', 'd2c'], tools: ['Photoshop', 'Illustrator'], d: '5-slide carousel selling Eshopbox shipping — faster deliveries, pan-India reach and end-to-end shipment tracking.', imgs: ['Eshopbox/Eshopbox-01.png', 'Eshopbox/Eshopbox-02.png', 'Eshopbox/Eshopbox-03.png', 'Eshopbox/Eshopbox-04.png', 'Eshopbox/Eshopbox-05.png'] },

  /* ---- Reels ---- */
  { t: 'Eshopbox Plus Launch Reel', client: 'Eshopbox', cat: 'Motion Graphics', type: 'reel', ratio: '9/16', date: 'Jan 2026', tags: ['reel', 'launch', 'logistics'], tools: ['After Effects', 'Illustrator'], d: 'Vertical launch reel introducing Eshopbox Plus warehousing, animated from flat illustrated scenes.', video: 'Eshopbox Reel 03-1-26.mp4', poster: 'Eshopbox/Eshopbox-01.png' },
  { t: "Venky's Intense Mass Ad", client: "Venky's Nutrition", cat: 'Advertising', type: 'reel', ratio: '9/16', date: 'Sep 2026', tags: ['ad-video', 'sports-nutrition'], tools: ['Premiere Pro', 'After Effects'], d: "Vertical performance ad film for Venky's Nutrition Intense Mass gainer.", video: 'SNT - AD Video - Intense Mass 08-09-26.mp4', poster: '21 SEPT 2026.jpg' },
  { t: "Venky's BCAA Reel", client: "Venky's Nutrition", cat: 'Motion Graphics', type: 'reel', ratio: '9/16', date: 'Sep 2026', tags: ['reel', 'sports-nutrition'], tools: ['Premiere Pro', 'After Effects'], d: "Product reel for Venky's Nutrition Assert BCAA — high-energy powder pours and macro product shots.", video: 'SNT - Reel 3 - BCAA 09-09-26.mp4', poster: '21 SEPT 2026.jpg' },
  { t: "Venky's Xprs Wrap Reel", client: "Venky's Xprs", cat: 'Motion Graphics', type: 'reel', ratio: '9/16', date: 'Sep 2026', tags: ['reel', 'food', 'qsr'], tools: ['Premiere Pro', 'After Effects'], d: "Punchy short-form reel for Venky's Xprs wraps — \"wrap your hunger in extra joy\".", video: "Venky's Xprs - Wrap Reel 28-09-26.mp4", poster: '20 SEPT 2026.jpg' },
  { t: 'LoveChild Lip Shades Reel', client: 'LoveChild', cat: 'Motion Graphics', type: 'reel', ratio: '1/1', date: 'Apr 2025', tags: ['reel', 'beauty'], tools: ['Premiere Pro', 'After Effects'], d: 'Square launch reel for LoveChild lip colours — "6 versatile shades" told through warm close-up beauty shots.', video: 'LC reel 01-04-25.mp4', poster: 'option LIP Liner-2.jpg' },

  /* ---- Posts ---- */
  { t: 'Business International × Xerox', client: 'Business International Group', cat: 'Social Media', type: 'seamless carousel', ratio: '4/5', date: 'Oct 2026', tags: ['seamless-carousel', 'b2b', 'printers'], tools: ['Photoshop', 'Illustrator'], d: '6-slide seamless carousel — A4, A3 and production printers explained as one continuous story for a Xerox authorised distributor.', strip: { src: '09-10-26.png', n: 6 } },
  { t: 'Fed & Fuel — Tested. Certified.', client: 'Fed & Fuel', cat: 'Social Media', type: 'social post', ratio: '4/5', date: 'Jun 2026', tags: ['social-post', 'sports-nutrition'], tools: ['Photoshop'], d: 'Trust-led post for Fed & Fuel ISO Matrix whey — "Tested. Certified. Transparent."', image: 'Post 11-06-26.png' },
  { t: 'PET AID — Pickup Lines', client: 'PET AID Small Animal Clinic', cat: 'Social Media', type: 'seamless carousel', ratio: '4/5', date: 'Jun 2026', tags: ['seamless-carousel', 'pet-care', 'humour'], tools: ['Photoshop', 'Illustrator'], d: '5-slide seamless carousel — "If your pets had pickup lines for you at PET-AID", a playful engagement piece for a vet clinic.', strip: { src: 'Preview Post 28-06-26.png', n: 5 } },
  { t: "Venky's — Built to Build", client: "Venky's Nutrition", cat: 'Social Media', type: 'social post', ratio: '4/5', date: 'Sep 2026', tags: ['social-post', 'sports-nutrition'], tools: ['Photoshop'], d: "Bold product post for Venky's Nutrition Assert Mass Gainer.", image: '21 SEPT 2026.jpg' },
  { t: 'Giggle Grass Carousel', client: 'Giggle Grass', cat: 'Social Media', type: 'carousel', ratio: '4/5', date: 'Jun 2026', tags: ['carousel', 'product'], tools: ['Photoshop'], d: '3-slide product carousel set in a dreamlike forest — "Not mass-made. Made to stand out."', imgs: ['slide 06-06-26 (1).jpg', 'slide 06-06-26 (2).jpg', 'slide 06-06-26 (3).jpg'] },
  { t: 'HP DesignJet T230 Launch', client: 'Business International Group', cat: 'Social Media', type: 'seamless carousel', ratio: '4/5', date: 'Jun 2026', tags: ['seamless-carousel', 'b2b', 'hp'], tools: ['Photoshop', 'Illustrator'], d: '4-slide seamless carousel introducing the HP DesignJet T230 — built for smarter, faster printing.', strip: { src: 'Post 20-06-26.png', n: 4 } },
  { t: 'Venus Automation Carousel', client: 'Venus Automation', cat: 'Social Media', type: 'carousel', ratio: '4/5', tags: ['carousel', 'industrial', 'b2b'], tools: ['Photoshop', 'Illustrator'], d: '5-slide carousel for custom automotive automation machines — process, precision and efficiency.', imgs: ['Venus/Slide1.png', 'Venus/Slide2.png', 'Venus/Slide3.png', 'Venus/Slide4.png', 'Venus/Slide5.png'] },
  { t: 'Fed & Fuel — Discipline Compounds', client: 'Fed & Fuel', cat: 'Social Media', type: 'social post', ratio: '4/5', date: 'Jun 2026', tags: ['social-post', 'fitness'], tools: ['Photoshop'], d: 'Athlete-led motivation post for Fed & Fuel ISO Matrix.', image: 'post 10-06-26.jpg' },
  { t: 'Xerox — Modern Printers', client: 'Business International Group', cat: 'Social Media', type: 'seamless carousel', ratio: '4/5', date: 'Aug 2026', tags: ['seamless-carousel', 'b2b', 'printers'], tools: ['Photoshop', 'Illustrator'], d: '5-slide seamless carousel — "Modern printers do more than print", walking through Xerox production features.', strip: { src: 'Post 25-08-26.png', n: 5 } },
  { t: 'Fed & Fuel Grid Post', client: 'Fed & Fuel', cat: 'Social Media', type: 'grid post', ratio: '3/4', tags: ['grid-post', 'sports-nutrition'], tools: ['Photoshop'], d: '3-tile Instagram grid that reads as one image on the profile — "Nothing unnecessary. Everything essential."', strip: { src: 'Grid post copy.jpg', n: 3 } },
  { t: 'Ahilya Goshala — Janmashtami', client: 'Ahilya Goshala', cat: 'Social Media', type: 'social post', ratio: '4/5', date: 'Aug 2025', tags: ['festival-post', 'marathi'], tools: ['Photoshop'], d: 'Janmashtami festival greeting post with Marathi typography for a goshala brand.', image: '14-08-25.png' },
  { t: 'EASE AI — AI Is a Skill', client: 'EASE AI', cat: 'Social Media', type: 'social post', ratio: '4/5', date: 'Sep 2026', tags: ['social-post', 'edtech'], tools: ['Photoshop'], d: 'Education post positioning AI as a skill to learn, not just a tool to use.', image: 'Post 29-09-26 EASE AI 1.png' },
  { t: 'Xerox Multifunction Printers', client: 'Business International Group', cat: 'Social Media', type: 'seamless carousel', ratio: '4/5', date: 'Jun 2026', tags: ['seamless-carousel', 'b2b', 'xerox'], tools: ['Photoshop', 'Illustrator'], d: '4-slide seamless carousel matching Xerox multifunction printers to business needs.', strip: { src: 'new Post 11-06-26.png', n: 4 } },
  { t: 'Kapse Paithani Story', client: 'Kapse Paithani', cat: 'Social Media', type: 'story', ratio: '9/16', date: 'May 2026', tags: ['story', 'saree', 'heritage'], tools: ['Photoshop'], d: 'Instagram story for a hand-painted Irkal Paithani — "Own real karigari".', image: 'Story 22-05-26.jpg' },
  { t: 'Asymmetrical — Mindful Screens', client: 'Asymmetrical Learning', cat: 'Social Media', type: 'seamless carousel', ratio: '4/5', date: 'Aug 2025', tags: ['seamless-carousel', 'edtech', 'illustration'], tools: ['Illustrator', 'Photoshop'], d: '3-slide illustrated carousel — from mindless scrolling to mindful learning.', strip: { src: '20-08-25.png', n: 3 } },
  { t: 'E.A.S.E Math Olympiad', client: 'E.A.S.E', cat: 'Social Media', type: 'social post', ratio: '4/5', date: 'Oct 2026', tags: ['event', 'education'], tools: ['Photoshop'], d: 'Announcement post for the International Digital Mental Math Olympiad 2026, Vadodara.', image: 'Post1 01-10-26.png' },
  { t: 'Cannavedic Canna Relax Story', client: 'Cannavedic', cat: 'Social Media', type: 'story', ratio: '9/16', date: 'Jun 2026', tags: ['story', 'wellness'], tools: ['Photoshop'], d: 'Product story for Canna Relax — "Taste the juicy Mango Kush".', image: 'story 8-06-26.jpg' },
  { t: 'Goshti ani Gappa — Thumbnail', client: 'Asymmetrical Learning', cat: 'Social Media', type: 'youtube thumbnail', ratio: '16/9', date: 'Jun 2026', tags: ['youtube', 'podcast'], tools: ['Photoshop'], d: 'YouTube thumbnail for episode 01 of the Goshti ani Gappa podcast.', image: 'YT 03-06-26 2.png' },

  /* ---- Packaging ---- */
  { t: 'Gir Cow Ghee Box', client: 'Ahilya Goshala', cat: 'Packaging', type: 'packaging mockup', ratio: '13/10', date: 'Jun 2026', tags: ['packaging', 'ghee', 'heritage'], tools: ['Illustrator', 'Photoshop'], d: 'Carry-box packaging for Gir cow ghee — royal purple with traditional illustration.', image: 'ChatGPT Image Jun 13, 2026, 12_55_08 AM.png' },
  { t: 'Cow Dung Diya Box', client: 'Ahilya Goshala', cat: 'Packaging', type: 'packaging mockup', ratio: '2/3', date: 'May 2026', tags: ['packaging', 'festive'], tools: ['Illustrator', 'Photoshop'], d: 'Festive box for handmade cow-dung diyas, with rich folk-art patterning.', image: 'ChatGPT Image May 26, 2026, 06_13_17 PM.png' },
  { t: 'Agasti Millet Cookies — Jeera', client: 'KPKP · Agasti', cat: 'Packaging', type: 'dieline', also: ['print'], tags: ['packaging', 'dieline', 'millet'], tools: ['Illustrator'], d: 'Print-ready box dieline for Agasti Jeera Millet Namkeen cookies.', image: 'Jeera Millet Namkeen-01 (4).jpg' },
  { t: 'The Frame — Gift Box', client: 'Ahilya Goshala', cat: 'Packaging', type: 'packaging mockup', ratio: '3/2', date: 'May 2026', tags: ['packaging', 'gifting'], tools: ['Illustrator', 'Photoshop'], d: 'Kraft gift box for a frame made from cow dung — lotus and temple line art.', image: 'ChatGPT Image May 13, 2026, 12_02_53 PM (1).png' },
  { t: 'Orange Nankhatai Sleeve', client: 'Kapse Foods', cat: 'Packaging', type: 'packaging mockup', ratio: '3/2', tags: ['packaging', 'bakery'], tools: ['Illustrator', 'Photoshop'], d: 'Tray sleeve for Kapse Foods Orange Nankhatai.', image: 'mockup 3.jpg' },
  { t: 'Cow Dung Cake Box', client: 'Ahilya Goshala', cat: 'Packaging', type: 'packaging mockup', ratio: '3/2', date: 'May 2026', tags: ['packaging', 'puja'], tools: ['Illustrator', 'Photoshop'], d: 'Rose-fragrance cow dung cake box in soft pink and maroon.', image: 'ChatGPT Image May 29, 2026, 08_25_33 PM (1).png' },
  { t: 'Lassi Tetra Pack', client: 'Ahilya Goshala', cat: 'Packaging', type: 'packaging mockup', ratio: '2/3', tags: ['packaging', 'dairy'], tools: ['Illustrator', 'Photoshop'], d: 'Tetra pack for a traditional Indian lassi made with Gir cow milk.', image: 'New folder/mockup 5.png' },
  { t: 'Agasti Gond Ladoo Box', client: 'KPKP · Agasti', cat: 'Packaging', type: 'packaging mockup', ratio: '10/7', tags: ['packaging', 'sweets'], tools: ['Illustrator', 'Photoshop'], d: 'Teal and gold sweet box for Agasti Gond Ladoo.', image: 'New folder/GOND LADOO 3.jpg' },
  { t: 'Adapt GrowMax Label', client: 'Adaptagro', cat: 'Packaging', type: 'packaging mockup', ratio: '4/5', tags: ['packaging', 'label', 'agri'], tools: ['Illustrator'], d: 'Bottle label for Adapt GrowMax liquid bio-stimulant.', image: 'Grow max.png' },
  { t: 'ALFA Sandalwood Perfume Box', client: 'ALFA', cat: 'Packaging', type: 'packaging mockup', ratio: '13/10', tags: ['packaging', 'fragrance', 'luxury'], tools: ['Illustrator', 'Photoshop'], d: 'Minimal blush-pink rigid box for ALFA Sandalwood eau de parfum.', image: 'New folder/ChatGPT Image Jun 30, 2026, 09_09_49 PM.png' },
  { t: 'Agasti Millet Cookies — Oats', client: 'KPKP · Agasti', cat: 'Packaging', type: 'dieline', also: ['print'], tags: ['packaging', 'dieline', 'millet'], tools: ['Illustrator'], d: 'Print-ready box dieline for Agasti Oats Millet cookies.', image: 'OATS MILLET 3-01.jpg' },

  /* ---- Branding / Print ---- */
  { t: 'Enverra LLP Business Card', client: 'Enverra LLP', cat: 'Brand Identity', type: 'single', ratio: '3/2', also: ['print'], tags: ['branding', 'stationery'], tools: ['Illustrator'], d: 'Business card design for Enverra LLP — deep green with a bold monogram.', image: 'Card Mockup 4.jpg' },
  { t: 'Mesh — Shopping Buzzzz Powai', client: 'Mesh', cat: 'Print', type: 'poster', ratio: '4/5', date: 'Jan 2026', also: ['post'], tags: ['event', 'exhibition'], tools: ['Illustrator', 'Photoshop'], d: 'Poster for a lifestyle shopping exhibition in Powai, Mumbai — bright folk-art frame and festive type.', image: '29-01-26.jpg' },

  /* ---- Advertising ---- */
  { t: 'Soulicious Keri Achar Ad', client: 'Soulicious', cat: 'Advertising', type: 'social post', ratio: '1/1', date: 'Jun 2025', tags: ['ad', 'food'], tools: ['Photoshop'], d: 'Performance ad for Soulicious spicy mango pickle — ingredient call-outs and a clear ₹399 price hook.', image: 'Ad 10-06-25.jpg' },
  { t: 'Boom Flower Key Visual', client: 'Boom Flower', cat: 'Advertising', type: 'key visual', ratio: '4/5', date: 'Jun 2026', tags: ['ad', 'agri', 'key-visual'], tools: ['Photoshop'], d: 'Key visual for a crop-yield product — a farmer reaching into a box overflowing with oranges.', image: 'ChatGPT Image Jun 12 2026 11_47_43 PM.png' },
  { t: 'Booktern Subscription Ads', client: 'Asymmetrical Learning', cat: 'Advertising', type: 'carousel', ratio: '1/1', tags: ['ad', 'carousel', 'kids'], tools: ['Photoshop', 'Illustrator'], d: '4 ad creatives selling a ₹1,800/year kids magazine subscription — comics, puzzles and stories delivered home.', imgs: ['ASY/Slide ads 1.jpg', 'ASY/Slide ads 2.jpg', 'ASY/Slide ads 3.jpg', 'ASY/Slide ads 4.jpg'] },

  /* ---- Amazon ---- */
  { t: 'Dive Daily Healthy Heart A+', client: 'Dive Daily', cat: 'Amazon', type: 'aplus', date: 'Jul 2026', tags: ['amazon', 'a-plus', 'supplements'], tools: ['Photoshop', 'Illustrator'], d: 'Full Amazon A+ module stack for Dive Daily Healthy Heart — ingredients, science and benefits.', pdf: 'A+ Banner 27-07-26.pdf' },
  { t: 'Dive Daily Women’s Wellness A+', client: 'Dive Daily', cat: 'Amazon', type: 'aplus', date: 'Jul 2026', tags: ['amazon', 'a-plus', 'supplements'], tools: ['Photoshop', 'Illustrator'], d: 'Amazon A+ module stack for Dive Daily women’s supplement — "Everyday nutrition made for her".', pdf: 'A+ Banners 18-07-26.pdf' },
  { t: 'LoveChild Lip Liner A+', client: 'LoveChild', cat: 'Amazon', type: 'aplus', tags: ['amazon', 'a-plus', 'beauty'], tools: ['Photoshop', 'Illustrator'], d: 'Long-form A+ product page for LoveChild 2-in-1 lip liner — "Lips don’t lie!"', image: 'option LIP Liner-2.jpg' }
];

/* ===== real-media helpers: fall back to the gradient art() when a project has no file ===== */
const isVideo = p => !!p.video;
function coverSrc(p) {
  if (p.poster) return media(p.poster);
  if (p.preview) return media(p.preview);
  if (p.image) return media(p.image);
  if (p.imgs && p.imgs.length) return media(p.imgs[0]);
  return '';
}
function stripSlide(p, n, extra = '') {
  const s = p.strip, ratio = p.ratio || (MEDIA[p.type] || {}).ratio || '4/5';
  const x = s.n > 1 ? (n / (s.n - 1)) * 100 : 0;
  return `<div class="art" role="img" aria-label="${p.t} — slide ${n + 1}" style="aspect-ratio:${ratio};background:#111 url('${media(s.src)}') ${x}% 0 / ${s.n * 100}% 100% no-repeat;${extra}"></div>`;
}
const countChip = (n, label) => `<span style="position:absolute;top:14px;right:14px;z-index:2;font-size:10px;letter-spacing:.08em;text-transform:uppercase;background:rgba(5,5,5,.7);backdrop-filter:blur(8px);border:1px solid var(--line);border-radius:100px;padding:5px 10px;color:#ddd;font-weight:600">${n} ${label}${n === 1 ? '' : 's'}</span>`;
const playChip = '<span aria-hidden="true" style="position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);z-index:2;width:58px;height:58px;border-radius:50%;background:rgba(5,5,5,.55);backdrop-filter:blur(6px);border:1px solid rgba(255,255,255,.25);display:flex;align-items:center;justify-content:center;pointer-events:none"><span style="border-left:16px solid #fff;border-top:10px solid transparent;border-bottom:10px solid transparent;margin-left:4px"></span></span>';

/* tile media — keeps each piece at its real proportions */
function tileMedia(p, i) {
  const ratio = p.ratio || (MEDIA[p.type] || {}).ratio;
  if (p.strip) return stripSlide(p, 0) + countChip(p.strip.n, (MEDIA[p.type] || {}).label || 'Slide');
  if (isVideo(p)) return `<div class="reel-tile-media" style="position:relative;aspect-ratio:${ratio || '9/16'};overflow:hidden"><img class="art reel-poster" loading="lazy" src="${media(p.poster)}" alt="${p.t}" style="display:block;width:100%;height:100%;object-fit:cover"><video class="art tile-video" muted loop playsinline preload="none" data-src="${media(p.video)}" style="display:none;width:100%;height:100%;object-fit:cover"></video>${playChip}</div>`;
  if (p.imgs && p.imgs.length) return `<img class="art" loading="lazy" src="${media(p.imgs[0])}" alt="${p.t}" style="display:block;height:auto;object-fit:cover;aspect-ratio:${ratio || 'auto'}">` + countChip(p.imgs.length, (MEDIA[p.type] || {}).label || 'Image');
  if (p.type === 'aplus' || p.type === 'dieline') return `<img class="art" loading="lazy" src="${coverSrc(p)}" alt="${p.t}" style="display:block;object-fit:cover;object-position:top;aspect-ratio:3/4">`;
  const src = coverSrc(p);
  if (src) return `<img class="art" loading="lazy" src="${src}" alt="${p.t}" style="display:block;height:auto">`;
  return art(i, p.t.split(' ')[0], ratio, p.type === 'gif');
}
/* fixed-ratio cover (featured grid + drawer) */
function coverMedia(p, i, ratio, label) {
  if (p.strip) return stripSlide(p, 0, `aspect-ratio:${ratio};background-size:auto 100%`);
  const src = coverSrc(p);
  if (src) return `<img class="art" loading="lazy" src="${src}" alt="${p.t}" style="display:block;object-fit:cover;object-position:${p.cat === 'Packaging' && p.type !== 'dieline' ? 'center' : 'top'};aspect-ratio:${ratio}">`;
  return art(i, label, ratio);
}

const uiProjects = [
  {
    t: 'Ledgerly — Finance App', cat: 'Mobile App', tag: 'Fintech', dur: '8 weeks', role: 'Product Designer (end-to-end)', tools: 'Figma · Maze', d: 'Personal finance app that makes saving feel like progress, not punishment.',
    ov: 'A ground-up personal finance app for young earners, designed from research to shipped prototype.', ps: 'Young earners abandon budgeting apps within 2 weeks because they feel like homework.', flow: 'Onboarding → auto-categorization → weekly "wins" digest → goal rooms.', wf: 'Low-fi flows for onboarding and goal creation tested with 6 users before hi-fi.', screens: ['Onboarding', 'Dashboard', 'Goal Room', 'Insights', 'Weekly Wins'], fig: 'https://figma.com'
  },
  {
    t: 'Shipmint — Logistics SaaS', cat: 'Web App', tag: 'B2B SaaS', dur: '12 weeks', role: 'Lead UX Designer', tools: 'Figma · FigJam', d: 'Dashboard redesign for a freight platform drowning in tables.',
    ov: 'Redesign of the ops dashboard for a freight platform, focused on exception resolution speed.', ps: 'Ops teams took 40+ clicks to resolve a single delayed shipment.', flow: 'Exception inbox → context panel → one-click actions → audit trail.', wf: 'Mapped the current 40-click journey, then wireframed a 6-click target flow.', screens: ['Exception Inbox', 'Shipment Detail', 'Bulk Actions', 'Analytics'], fig: 'https://figma.com'
  },
  {
    t: 'Habitat — Smart Home', cat: 'Mobile App', tag: 'IoT', dur: '6 weeks', role: 'UI Designer', tools: 'Figma · Protopie', d: 'Control interface for a smart home hub — calm by default.',
    ov: 'A calm-by-default control app that surfaces only what each household actually uses.', ps: 'Existing apps front-load every device; users only touch 4 controls daily.', flow: 'Adaptive home screen → scene builder → automation timeline.', wf: 'Card-sort study drove the adaptive home screen wireframes.', screens: ['Adaptive Home', 'Scenes', 'Automations', 'Device Detail'], fig: 'https://figma.com'
  },
  {
    t: 'Coursa — Learning Platform', cat: 'Web App', tag: 'EdTech', dur: '10 weeks', role: 'Product Designer', tools: 'Figma · Hotjar', d: 'Course platform redesign focused on completion, not enrollment.',
    ov: 'Redesign targeting the 9% completion rate — rebuilt navigation around momentum.', ps: 'Completion rate was 9% — students got lost between lessons.', flow: 'Course map → focused lesson view → checkpoint recaps → streaks.', wf: 'Funnel analysis pinpointed module transitions; wireframes rebuilt that seam first.', screens: ['Course Map', 'Lesson View', 'Checkpoint', 'Profile', 'Certificates'], fig: 'https://figma.com'
  }
];

const services = [
  { n: 'Brand Identity', cat: 'Branding', p: '₹75,000', d: 'Logo, system, guidelines, launch assets.', feat: true },
  { n: 'Packaging Design', cat: 'Branding', p: '₹45,000', d: 'Dielines, mockups, print-ready files.' },
  { n: 'Social Media Design', cat: 'Marketing', p: '₹25,000/mo', d: 'Monthly creative kit — posts, stories, reels covers.' },
  { n: 'Amazon Listing Design', cat: 'E-commerce', p: '₹18,000/SKU', d: 'Main images, infographics, A+ content modules.', feat: true },
  { n: 'UI Design', cat: 'Product', p: '₹1,20,000', d: 'Flows, wireframes, hi-fi screens, prototype.', feat: true },
  { n: 'Website Design', cat: 'Product', p: '₹60,000', d: 'Landing or full marketing site, dev-ready in Figma.' },
  { n: 'Presentation Design', cat: 'Business', p: '₹30,000', d: 'Investor decks and sales presentations.' },
  { n: 'Motion Graphics', cat: 'Motion', p: '₹40,000', d: 'Logo reveals, brand motion, animated creatives.' },
  { n: 'Video Editing', cat: 'Motion', p: '₹20,000', d: 'Short-form edits for social and ads.' },
  { n: 'Advertising Creatives', cat: 'Marketing', p: '₹35,000', d: 'Performance ad sets — statics and motion.' }
];

/* ================= reveal observer ================= */
let io;
function observeRv() {
  if (io) io.disconnect();
  io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .1 });
  document.querySelectorAll('.rv:not(.in)').forEach(el => io.observe(el));
}

/* ================= backend API integration ================= */
const API_BASE = window.PORTFOLIO_API_BASE || '';
async function loadProjectsFromBackend() {
  if (!API_BASE) return null;
  try {
    const r = await fetch(`${API_BASE}/api/projects`);
    if (!r.ok) return null;
    const data = await r.json();
    return Array.isArray(data) ? data : null;
  } catch (e) { return null; }
}
async function hydratePortfolioFromBackend() {
  const data = await loadProjectsFromBackend();
  if (!data) return;
  const graphic = data.filter(p => p.section === 'graphic');
  const ui = data.filter(p => p.section === 'uiux');
  if (graphic.length) {
    graphicProjects.splice(0, graphicProjects.length, ...graphic);
    renderGraphicProjects();
    document.getElementById('featuredGrid').innerHTML = graphicProjects.slice(0, 3).map((p, i) => `
      <article class="tile rv zoom" data-i="${i}" tabindex="0" style="margin-bottom:0;transition-delay:${i * 140}ms">
        <div class="tile-media"><span class="type-badge">${typeLabel(p.type || 'single')}</span>${p.image ? `<img class="art" src="${media(p.image)}" alt="${p.t || 'Project'}">` : art(i, p.t?.split(' ')[0], '16/10')}</div>
        <div class="tile-cap"><b>${p.t}</b><span>${p.cat || ''}</span></div>
      </article>`).join('');
  }
  if (ui.length) {
    uiProjects.splice(0, uiProjects.length, ...ui);
    document.getElementById('uiGrid').innerHTML = uiProjects.map((p, i) => `
      <article class="ui-card rv" onclick="openUI(${i})" tabindex="0" onkeydown="if(event.key==='Enter')openUI(${i})">
        <div class="thumb">${p.image ? `<img class="art" src="${media(p.image)}" alt="${p.t || 'Project'}">` : art(i + 3, p.t?.split(' ')[0])}</div>
        <span class="ui-tag">${p.tag || ''}</span><h3>${p.t}</h3>
        <div class="sub"><i>${p.cat || ''}</i><i>${p.dur || ''}</i><i>${p.tools || ''}</i></div>
        <p class="grey" style="font-size:14px;margin-top:8px">${p.d || ''}</p>
      </article>`).join('');
  }
  observeRv();
}

/* ================= render ================= */
document.getElementById('toolGrid').innerHTML = tools.map(t => `
  <div class="tool rv"><div class="tool-ic" style="background:${t.c}">${t.ic}</div>
  <div><b>${t.n}</b><span>${t.d}</span></div></div>`).join('');

const filterNames = { reel: 'reel', post: 'post', branding: 'branding', packaging: 'packaging', print: 'print', motion: 'motion', amazon: 'Amazon', advertising: 'advertising', presentation: 'presentation', gif: 'GIF' };
function renderGraphicProjects(filter = 'all') {
  const grid = document.getElementById('gMasonry');
  grid.innerHTML = graphicProjects.map((p, i) => {
    const filterKeys = [...new Set([
      p.type === 'reel' ? 'reel' : '',
      ['carousel', 'social post', 'seamless carousel', 'grid post', 'story', 'youtube thumbnail'].includes(p.type) ? 'post' : '',
      p.cat === 'Brand Identity' ? 'branding' : '',
      p.cat === 'Packaging' ? 'packaging' : '',
      p.cat === 'Print' ? 'print' : '',
      p.cat === 'Motion Graphics' || ['video', 'gif', 'reel', 'motion poster'].includes(p.type) ? 'motion' : '',
      p.cat === 'Amazon' || ['aplus', 'listing images'].includes(p.type) ? 'amazon' : '',
      p.cat === 'Advertising' ? 'advertising' : '',
      p.cat === 'Presentation' ? 'presentation' : '',
      p.type === 'gif' ? 'gif' : '',
      ...(p.also || [])
    ].filter(Boolean))];
    const visible = filter === 'all' || filterKeys.includes(filter);
    return `<article class="tile rv${visible ? '' : ' filter-hidden'}" data-i="${i}" tabindex="0" data-filters="${filterKeys.join(' ')}">
      <div class="tile-media"><span class="type-badge">${typeLabel(p.type)}</span>${tileMedia(p, i)}</div>
      <div class="tile-cap"><b>${p.t}</b><span>${p.cat}</span></div>
    </article>`;
  }).join('');
  const count = grid.querySelectorAll('.tile:not(.filter-hidden)').length;
  const name = filterNames[filter] || filter;
  document.getElementById('filterStatus').textContent = filter === 'all' ? `${count} projects`
    : count ? `${count} ${name} project${count === 1 ? '' : 's'}` : `No ${name} projects yet — coming soon.`;
  observeRv();
}
renderGraphicProjects();

document.getElementById('graphicFilters').addEventListener('click', e => {
  const btn = e.target.closest('.filter-btn'); if (!btn) return;
  const filter = btn.dataset.filter;
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.toggle('active', b === btn));
  renderGraphicProjects(filter);
});

/* reel tiles: play muted preview on hover (desktop), poster otherwise */
const gMasonry = document.getElementById('gMasonry');
gMasonry.addEventListener('mouseover', e => {
  const v = e.target.closest('.tile')?.querySelector('video.tile-video');
  if (!v || !matchMedia('(hover:hover)').matches || reduceMotion) return;
  if (!v.src) v.src = v.dataset.src;
  const poster = v.parentElement.querySelector('.reel-poster');
  if (poster) poster.style.display = 'none';
  v.style.display = 'block';
  v.play().catch(() => { });
});
gMasonry.addEventListener('mouseout', e => {
  const tile = e.target.closest('.tile'); if (!tile || tile.contains(e.relatedTarget)) return;
  const v = tile.querySelector('video.tile-video');
  if (v) {
    v.pause();
    v.style.display = 'none';
    const poster = v.parentElement.querySelector('.reel-poster');
    if (poster) poster.style.display = 'block';
  }
});

/* featured: one-by-one zoom+fade stagger */
document.getElementById('featuredGrid').innerHTML = graphicProjects.slice(0, 3).map((p, i) => `
  <article class="tile rv zoom" data-i="${i}" tabindex="0" style="margin-bottom:0;transition-delay:${i * 140}ms">
    <div class="tile-media"><span class="type-badge">${typeLabel(p.type)}</span>${coverMedia(p, i, '16/10', p.t.split(' ')[0])}</div>
    <div class="tile-cap"><b>${p.t}</b><span>${p.cat}</span></div>
  </article>`).join('');

document.getElementById('uiGrid').innerHTML = uiProjects.map((p, i) => `
  <article class="ui-card rv" onclick="openUI(${i})" tabindex="0" onkeydown="if(event.key==='Enter')openUI(${i})">
    <div class="thumb">${art(i + 3, p.t.split(' ')[0])}</div>
    <span class="ui-tag">${p.tag}</span>
    <h3>${p.t}</h3>
    <div class="sub"><i>${p.cat}</i><i>${p.dur}</i><i>${p.tools}</i></div>
    <p class="grey" style="font-size:14px;margin-top:8px">${p.d}</p>
  </article>`).join('');

/* ================= scroll storytelling ================= */
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* about pinned phrase morph */
const phrases = ['I create…', 'Graphic Design', 'Brand Identity', 'Packaging', 'UI Design', 'UX Design', 'Digital Experiences'];
const morphStage = document.getElementById('morphStage'), morphProg = document.getElementById('morphProg');
morphStage.innerHTML = phrases.map((p, i) => `<div class="morph${i === 0 ? ' on' : ''}" data-m="${i}">${i === phrases.length - 1 ? `<span class="acc-word">${p}</span>` : p}</div>`).join('');
morphProg.innerHTML = phrases.map((_, i) => `<i class="${i === 0 ? 'on' : ''}"></i>`).join('');
const aboutPin = document.getElementById('aboutPin');
aboutPin.style.height = (phrases.length * 55 + 100) + 'vh';
let curPhrase = 0;
function setPhrase(n) {
  if (n === curPhrase) return;
  morphStage.querySelectorAll('.morph').forEach(m => {
    const i = +m.dataset.m;
    m.classList.toggle('on', i === n);
    m.classList.toggle('out', i < n);
  });
  morphProg.querySelectorAll('i').forEach((b, i) => b.classList.toggle('on', i <= n));
  curPhrase = n;
}

/* skills pinned words */
const skillWords = [
  { w: 'Branding', anim: 'from-left' },
  { w: 'Packaging', anim: 'from-right' },
  { w: 'UI Design', anim: 'blur-in' },
  { w: 'UX Research', anim: 'chars' },
  { w: 'Motion', anim: 'scale-in' },
  { w: 'Systems', anim: 'from-left', u: true }
];
const wordsStage = document.getElementById('wordsStage');
wordsStage.innerHTML = skillWords.map((s, i) => {
  const inner = s.anim === 'chars'
    ? s.w.split('').map((c, ci) => `<span style="transition-delay:${ci * 45}ms">${c === ' ' ? '&nbsp;' : c}</span>`).join('')
    : (s.u ? `<span class="u">${s.w}</span>` : s.w);
  return `<div class="wd ${s.anim}" data-w="${i}">${inner}</div>`;
}).join('');
const skillsPin = document.getElementById('skillsPin');
skillsPin.style.height = (skillWords.length * 45 + 100) + 'vh';
let curWord = -1;
function setWord(n) {
  if (n === curWord) return;
  wordsStage.querySelectorAll('.wd').forEach(w => {
    const i = +w.dataset.w;
    w.classList.toggle('on', i <= n);
    w.classList.toggle('dim', i < n);
  });
  curWord = n;
}

/* hero fade upward */
const heroInner = document.getElementById('heroInner');

function pinProgress(wrap) {
  const r = wrap.getBoundingClientRect();
  const total = wrap.offsetHeight - innerHeight;
  return Math.min(1, Math.max(0, -r.top / total));
}
let ticking = false;
function onScroll() {
  if (reduceMotion) return;
  if (ticking) return; ticking = true;
  requestAnimationFrame(() => {
    /* hero */
    if (document.getElementById('page-home').classList.contains('active')) {
      const y = scrollY;
      const h = innerHeight * .9;
      const p = Math.min(1, y / h);
      heroInner.style.transform = `translateY(${-p * 70}px)`;
      heroInner.style.opacity = 1 - p * .9;
      /* about morph */
      const ap = pinProgress(aboutPin);
      setPhrase(Math.min(phrases.length - 1, Math.floor(ap * phrases.length)));
      /* skills words */
      const sp = pinProgress(skillsPin);
      setWord(Math.min(skillWords.length - 1, Math.floor(sp * (skillWords.length + 1)) - 0));
    }
    ticking = false;
  });
}
addEventListener('scroll', onScroll, { passive: true });
if (reduceMotion) {
  setPhrase(phrases.length - 1);
  wordsStage.querySelectorAll('.wd').forEach(w => w.classList.add('on'));
  aboutPin.style.height = 'auto'; skillsPin.style.height = 'auto';
}

/* ================= single vs double click on tiles ================= */
let clickTimer = null;
document.addEventListener('click', e => {
  const tile = e.target.closest('.tile'); if (!tile) return;
  const i = +tile.dataset.i;
  clearTimeout(clickTimer);
  clickTimer = setTimeout(() => openDrawer(i), 260);
});
document.addEventListener('dblclick', e => {
  const tile = e.target.closest('.tile'); if (!tile) return;
  clearTimeout(clickTimer);
  openFsv(+tile.dataset.i);
});
document.addEventListener('keydown', e => {
  const tile = e.target.closest?.('.tile');
  if (tile && e.key === 'Enter') openDrawer(+tile.dataset.i);
});

/* ================= drawer ================= */
const drawer = document.getElementById('drawer'), scrim = document.getElementById('scrim');
function openDrawer(i) {
  const p = graphicProjects[i];
  const pieces = p.imgs ? p.imgs.length : p.strip ? p.strip.n : 0;
  document.getElementById('drawerBody').innerHTML = `
    <div class="d-cover">${coverMedia(p, i, '16/10', p.t)}</div>
    <div class="case-cat">${p.cat}</div><h3>${p.t}</h3>
    <p class="grey" style="font-size:14px;margin:10px 0 20px">${p.d}</p>
    <div class="d-row"><span class="k">Client</span><span class="v">${p.client}</span></div>
    <div class="d-row"><span class="k">Category</span><span class="v">${p.cat}</span></div>
    <div class="d-row"><span class="k">Media Type</span><span class="v">${typeLabel(p.type)}</span></div>
    ${pieces ? `<div class="d-row"><span class="k">${(MEDIA[p.type] || {}).label || 'Image'}s</span><span class="v">${pieces}</span></div>` : ''}
    ${p.date ? `<div class="d-row"><span class="k">Date</span><span class="v">${p.date}</span></div>` : ''}
    <div class="d-row"><span class="k">Tools</span><span class="v">${p.tools.join(', ')}</span></div>
    <div class="d-tags">${p.tags.map(t => `<span>#${t}</span>`).join('')}</div>
    <div style="margin-top:28px"><button class="btn solid magnetic" onclick="closeDrawer();openFsv(${i})" style="width:100%;justify-content:center">${isVideo(p) ? 'Play Video' : 'Open Full Preview'}</button></div>
    ${p.pdf ? `<div style="margin-top:12px"><a class="btn magnetic" href="${media(p.pdf)}" target="_blank" rel="noopener" style="width:100%;justify-content:center">Open Original PDF ↗</a></div>` : ''}`;
  drawer.classList.add('open'); scrim.classList.add('on');
}
function closeDrawer() { drawer.classList.remove('open'); scrim.classList.remove('on'); }

/* ================= fullscreen viewer — driven by MEDIA map ================= */
const fsv = document.getElementById('fsv'), fsvStage = document.getElementById('fsvStage');
let carIdx = 0, carN = 0, carBase = 0, vidTimer = null;
const fitImg = (src, alt) => `<img src="${src}" alt="${alt}" style="display:block;width:auto;height:auto;max-width:min(92vw,1200px);max-height:calc(100vh - 170px)">`;
function openFsv(i) {
  const p = graphicProjects[i];
  const m = MEDIA[p.type] || MEDIA.single;
  document.getElementById('fsvTitle').textContent = p.t;
  document.getElementById('fsvType').textContent = typeLabel(p.type);
  fsvStage.className = 'fsv-stage'; fsvStage.innerHTML = ''; clearInterval(vidTimer);

  if (m.family === 'image' || (m.family === 'gif' && p.image)) {
    const w = m.ratio === '3/4' || m.ratio === '9/16' ? '480px' : '900px';
    fsvStage.innerHTML = p.image
      ? `<div class="fsv-frame zoomable" id="zoomFrame" title="Click to zoom">${fitImg(media(p.image), p.t)}</div>`
      : `<div class="fsv-frame zoomable" id="zoomFrame" style="width:min(${w},92vw)" title="Click to zoom">${art(i, p.t, m.ratio)}</div>`;
    document.getElementById('zoomFrame').onclick = function () { this.classList.toggle('zoomed'); };
  }
  else if (m.family === 'zoom') {
    fsvStage.innerHTML = `<div class="fsv-frame zoomable" id="zoomFrame" style="width:min(1100px,94vw)" title="Click to zoom">${p.image ? fitImg(media(p.image), p.t) : art(i, p.t, m.ratio)}</div>`;
    document.getElementById('zoomFrame').onclick = function () { this.classList.toggle('zoomed'); };
  }
  else if (m.family === 'carousel' || m.family === 'paged') {
    carIdx = 0; carN = p.imgs ? p.imgs.length : p.strip ? p.strip.n : (p.imgs || 4); carBase = i;
    const ratio = p.ratio || m.ratio;
    fsvStage.innerHTML = `
      <div class="fsv-frame" id="carFrame" style="${p.imgs ? '' : `width:min(${p.strip ? `calc((100vh - 170px) * ${ratio.replace('/', ' / ')})` : m.ratio === '3/4' ? '560px' : '860px'},92vw)`}"></div>
      <button class="fsv-nav prev" onclick="carMove(-1)" aria-label="Previous">‹</button>
      <button class="fsv-nav next" onclick="carMove(1)" aria-label="Next">›</button>
      <div class="fsv-count" id="carCount"></div>
      ${p.strip ? `<button class="fsv-count" id="stripToggle" onclick="toggleStrip()" style="bottom:auto;top:16px;cursor:pointer;color:var(--white)">View full strip</button>` : ''}`;
    fsvStage.dataset.ratio = ratio; fsvStage.dataset.label = m.label || 'Image';
    renderCar();
    let sx = null;
    fsvStage.ontouchstart = e => sx = e.touches[0].clientX;
    fsvStage.ontouchend = e => { if (sx === null) return; const dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 50) carMove(dx < 0 ? 1 : -1); sx = null; };
  }
  else if (m.family === 'aplus') {
    fsvStage.className = 'fsv-stage scrolly';
    const tall = p.preview || p.image;
    fsvStage.innerHTML = tall
      ? `<div class="aplus-stack">${p.pdf ? `<a class="btn magnetic" href="${media(p.pdf)}" target="_blank" rel="noopener" style="justify-self:center;margin-bottom:16px">Open Original PDF ↗</a>` : ''}<div class="ap" style="border-radius:16px;overflow:hidden"><img src="${media(tall)}" alt="${p.t}" style="display:block;width:100%;height:auto"></div></div>`
      : `<div class="aplus-stack">${Array.from({ length: p.imgs || 5 }, (_, n) => `<div class="ap">${art(i + n, `Module ${n + 1}`, n % 2 ? '16/9' : '4/3')}</div>`).join('')}</div>`;
  }
  else if (m.family === 'video' || m.family === 'reel') {
    if (p.video) {
      const r = (p.ratio || (m.family === 'reel' ? '9/16' : '16/9')).split('/').map(Number);
      const h = `min(calc(100vh - 170px), calc(92vw * ${r[1]} / ${r[0]}))`;
      fsvStage.innerHTML = `<video src="${media(p.video)}" poster="${p.poster ? media(p.poster) : ''}" controls autoplay ${m.family === 'reel' ? 'muted loop' : ''} playsinline style="display:block;height:${h};aspect-ratio:${r[0]}/${r[1]};max-width:92vw;border-radius:16px;border:1px solid var(--line);background:#000"></video>`;
    } else if (m.family === 'video') {
      fsvStage.innerHTML = videoSim('wide', 'Video preview — real file streams from CMS storage', false);
      wireVideo(false);
    } else {
      fsvStage.innerHTML = videoSim('reel', 'Reel preview — autoplays muted in production', true);
      wireVideo(true); /* autoplay muted */
    }
  }
  else if (m.family === 'gif') {
    fsvStage.innerHTML = `<div class="fsv-frame" style="width:min(560px,92vw)">${art(i, p.t, m.ratio, true)}</div>`;
  }
  fsv.classList.add('open'); document.body.style.overflow = 'hidden';
}
function videoSim(kind, note, muted) {
  return `<div class="video-sim ${kind}"><div class="vs-bg"></div>
    ${muted ? '<div class="mute-chip">Muted</div>' : ''}
    <div class="vs-play"><button class="vs-btn" id="vsBtn" aria-label="Play"></button><span class="vs-note">${note}</span></div>
    <div class="vs-bar"><i id="vsBar"></i></div></div>`;
}
function wireVideo(autoplay) {
  const btn = document.getElementById('vsBtn'), bar = document.getElementById('vsBar');
  let playing = false, prog = 0;
  const toggle = () => {
    playing = !playing; btn.classList.toggle('playing', playing);
    clearInterval(vidTimer);
    if (playing) vidTimer = setInterval(() => { prog = (prog + 1) % 101; bar.style.width = prog + '%'; }, 80);
  };
  btn.onclick = toggle;
  if (autoplay && !reduceMotion) toggle();
}
function renderCar() {
  const p = graphicProjects[carBase];
  document.getElementById('carFrame').innerHTML = p.imgs ? fitImg(media(p.imgs[carIdx]), `${p.t} — ${carIdx + 1}`)
    : p.strip ? stripSlide(p, carIdx, 'width:100%')
      : art(carBase + carIdx, '', fsvStage.dataset.ratio);
  document.getElementById('carCount').textContent = `${fsvStage.dataset.label} ${carIdx + 1} / ${carN}`;
  if (p.imgs) [1, -1].forEach(d => { new Image().src = media(p.imgs[(carIdx + d + carN) % carN]); }); /* preload neighbours */
}
function carMove(d) {
  if (!document.getElementById('carFrame')) return;
  if (document.getElementById('stripView')) toggleStrip();
  carIdx = (carIdx + d + carN) % carN; renderCar();
}
/* seamless carousels: switch between slide-by-slide and the full continuous strip */
function toggleStrip() {
  const p = graphicProjects[carBase], frame = document.getElementById('carFrame'), btn = document.getElementById('stripToggle');
  const on = !document.getElementById('stripView');
  if (on) {
    frame.dataset.w = frame.style.width;
    frame.style.width = 'min(96vw,1600px)';
    frame.innerHTML = `<div id="stripView" style="overflow-x:auto"><img src="${media(p.strip.src)}" alt="${p.t} — full strip" style="display:block;height:min(calc(100vh - 190px),70vh);width:auto;max-width:none"></div>`;
    btn.textContent = 'View slide by slide';
  } else {
    frame.style.width = frame.dataset.w; renderCar();
    btn.textContent = 'View full strip';
  }
}
function closeFsv() { fsv.classList.remove('open'); document.body.style.overflow = ''; clearInterval(vidTimer); fsvStage.querySelectorAll('video').forEach(v => v.pause()); }
document.addEventListener('keydown', e => {
  if (!fsv.classList.contains('open')) return;
  if (e.key === 'Escape') closeFsv();
  if (e.key === 'ArrowRight' && document.getElementById('carFrame')) carMove(1);
  if (e.key === 'ArrowLeft' && document.getElementById('carFrame')) carMove(-1);
});

/* ================= UI details ================= */
const overlay = document.getElementById('overlay'), caseBox = document.getElementById('caseBox');
function openUI(i) {
  const p = uiProjects[i];
  caseBox.innerHTML = `
    <div class="case-hero">${art(i + 3, p.t)}</div>
    <div class="case-body">
      <div class="case-cat">${p.cat} · ${p.tag}</div><h2>${p.t}</h2>
      <div class="case-sec"><h4>Overview</h4><p>${p.ov}</p></div>
      <div class="case-sec"><h4>Problem Statement</h4><p>${p.ps}</p></div>
      <div class="case-sec"><h4>My Role</h4><p>${p.role}</p></div>
      <div class="case-sec"><h4>Tools Used</h4><div class="tools">${p.tools.split(' · ').map(t => `<span>${t}</span>`).join('')}</div></div>
      <div class="case-sec"><h4>Duration</h4><p>${p.dur}</p></div>
      <div class="case-sec"><h4>User Flow</h4><p>${p.flow}</p></div>
      <div class="case-sec"><h4>Wireframes</h4><p>${p.wf}</p></div>
      <div class="case-sec"><h4>Final Screens</h4><div class="gallery">${p.screens.map((s, n) => `<div class="g-item">${art(i + n, s)}</div>`).join('')}</div></div>
      <div class="figma-btn"><a class="btn solid magnetic" href="${p.fig}" target="_blank" rel="noopener" style="font-size:16px;padding:18px 40px">Open Full Prototype in Figma ↗</a></div>
    </div>`;
  overlay.classList.add('open'); document.body.style.overflow = 'hidden';
}

/* ================= pricing ================= */
function openPricing() {
  caseBox.innerHTML = `
    <div class="case-body">
      <div class="case-cat">Freelance</div><h2>Services & Pricing</h2>
      <p class="grey" style="margin-top:12px;max-width:560px">Every project is unique. Pricing below is a transparent starting point — final quotes depend on scope. Managed entirely from the admin dashboard in production.</p>
      <div class="price-list" style="margin-top:36px">
        ${services.map(s => `
          <div class="price-row">
            <div><div class="pcat">${s.cat}</div><b>${s.n}${s.feat ? '<span class="feat-badge">Featured</span>' : ''}</b><p>${s.d}</p></div>
            <div class="pr">From ${s.p}</div>
          </div>`).join('')}
      </div>
      <div class="figma-btn"><a class="btn solid magnetic" href="#/contact" onclick="closeOverlay()" style="font-size:16px;padding:18px 40px">Let's Build Your Project</a></div>
    </div>`;
  overlay.classList.add('open'); document.body.style.overflow = 'hidden';
}
function closeOverlay() { overlay.classList.remove('open'); document.body.style.overflow = ''; }
overlay.addEventListener('click', e => { if (e.target === overlay) closeOverlay(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') { closeOverlay(); closeDrawer(); } });

/* ================= routing ================= */
const routes = { '': 'home', '#/': 'home', '#/graphic': 'graphic', '#/uiux': 'uiux', '#/freelance': 'freelance', '#/contact': 'contact' };
function route() {
  const r = routes[location.hash] || 'home';
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.getElementById('page-' + r).classList.add('active');
  document.querySelectorAll('[data-route]').forEach(a => a.classList.toggle('active', a.dataset.route === r));
  document.getElementById('navLinks').classList.remove('open');
  window.scrollTo({ top: 0, behavior: 'instant' });
  heroInner.style.transform = ''; heroInner.style.opacity = '';
  observeRv();
}
window.addEventListener('hashchange', route); route();

/* ================= cursor / magnetic / parallax ================= */
const cur = document.getElementById('cursor');
let cx = 0, cy = 0, tx = 0, ty = 0;
document.addEventListener('mousemove', e => { tx = e.clientX; ty = e.clientY; cur.classList.add('on'); });
(function loop() { cx += (tx - cx) * .18; cy += (ty - cy) * .18; cur.style.transform = `translate(${cx - 5}px,${cy - 5}px)`; requestAnimationFrame(loop); })();
document.addEventListener('mouseover', e => { cur.classList.toggle('big', !!e.target.closest('a,button,.tile,.ui-card,.tool,.price-row')); });
document.addEventListener('mousemove', e => {
  document.querySelectorAll('.magnetic').forEach(b => {
    const r = b.getBoundingClientRect(), mx = e.clientX - (r.left + r.width / 2), my = e.clientY - (r.top + r.height / 2);
    b.style.transform = Math.hypot(mx, my) < 110 ? `translate(${mx * .18}px,${my * .18}px)` : '';
  });
  const dx = (e.clientX / innerWidth - .5), dy = (e.clientY / innerHeight - .5);
  document.querySelectorAll('.parallax').forEach(el => {
    const d = +el.dataset.depth; el.style.transform = `translate(${dx * d}px,${dy * d}px)`;
  });
});

/* ================= toast / forms ================= */
function toast(msg) {
  const t = document.getElementById('toast'); t.textContent = msg; t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 2800);
}
async function sendInquiry(e) {
  e.preventDefault();
  const form = e.target;
  const btn = form.querySelector('button[type="submit"]');
  const originalText = btn.textContent;

  // Collect form data
  const data = Object.fromEntries(new FormData(form));

  // Disable button and show loading state
  btn.disabled = true;
  btn.textContent = 'Sending…';

  try {
    const res = await fetch(`${API_BASE}/api/inquiry`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    const result = await res.json();

    if (res.ok && result.success) {
      toast('✅ Inquiry sent successfully! We\'ll get back to you soon.');
      form.reset();
    } else {
      toast('❌ ' + (result.error || 'Something went wrong. Please try again.'));
    }
  } catch (err) {
    console.error('Inquiry error:', err);
    toast('❌ Network error — please check your connection and try again.');
  } finally {
    btn.disabled = false;
    btn.textContent = originalText;
  }
}
observeRv();
hydratePortfolioFromBackend();

