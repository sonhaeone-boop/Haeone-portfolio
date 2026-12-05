// WORKS 01–20: 01–10 AI (2026-11-30): 01–05 AI Workflow & Prototyping (01–02 case studies, 03–05 live tools/demos), 06–10 AI Design & Visualization (06 image series, 07–09 live sites, 10 concept, no url); 11–20 fashion, from 2026-11-29. note: the short text at the top of the work page (2026-11-30, from my resume and portfolio PDF).
// SITE and NOTE below are unused placeholders. About / Contact is a draft from my resume.
const IMG = "images/";
const SITE = { name: "Haeone Son", role: "Fashion designer", email: "email@example.com" };

// show: optional list of image numbers for the work page (others stay in the case study).
// Index groups, in this order. A group shows only once it has works. Numbers follow this order (renumber when a work is added in the middle).
const CATS = ["AI Workflow & Prototyping", "AI Design & Visualization", "Meruert Tolegen", "Arias New York", "Lettonne", "Improv"];

// Index left column: which section each category belongs to (shown on the section's first line)
const SECTION = { "AI Design & Visualization": "AI", "AI Workflow & Prototyping": "AI", "Meruert Tolegen": "Fashion", "Arias New York": "Fashion", "Lettonne": "Fashion", "Improv": "Fashion" };

// Index category line, right end: the years I actually worked on these works (no "Present"). Each work row keeps its own season year.
const CAT_YEARS = { "AI Design & Visualization": "2026", "AI Workflow & Prototyping": "2026", "Meruert Tolegen": "2025–2026", "Arias New York": "2026", "Lettonne": "2026", "Improv": "2025" };

const WORKS = [
  { no: "01", cat: "AI Workflow & Prototyping", title: "FLORA Desk to Dinner capsule workflow", year: 2026, type: "AI", role: "Design, Image Direction, and Review", url: "desk-to-dinner/", linkLabel: "Read the case study", note: "Two-piece capsule for men’s Fall/Holiday 2027, a shirt-jacket and a double-pleated trouser, taken from trend research to a lookbook. Claude wrote the brief and prompts and reviewed each result; FLORA made every image, from fabric and flats to colorways, product shots, and the lookbook. 38 generated images for $1.17, with the misses and fixes kept in.", show: [1,2,3,26,28,34,35], imgs: [[2180,1030],[2010,1000],[1350,1125],[900,900],[900,900],[900,900],[900,900],[900,900],[900,900],[1400,1400],[1400,1400],[1400,1400],[1400,1400],[1400,1400],[1400,1400],[1400,1400],[1400,1400],[1400,1400],[1400,1400],[1400,1400],[1400,1400],[1400,1400],[1400,1400],[1400,1400],[1400,1400],[1400,1400],[1400,1400],[1400,1400],[1400,1400],[1400,1400],[1400,1400],[1400,1400],[1400,1400],[1050,1400],[1050,1400]] },
  { no: "02", cat: "AI Workflow & Prototyping", title: "FLORA Classic Sport Shirt workflow", year: 2026, type: "AI", role: "Design, Technical Design, and Image Direction", url: "classic-sport-shirt/", linkLabel: "Read the case study", note: "Image workflow in FLORA for the Classic Sport Shirt from Winter Break: line flats and a plaid built in Heritage Pattern Lab, through to product shots, three colorways, on-model images, and a four-image lookbook. 12 generated images for $0.29. Review found the bias placket lost on the body and the dropped shoulder ignored.", show: [1,2,3,12,14,17,20,23], imgs: [[2400,1005],[1340,370],[2400,1000],[1020,1360],[1021,1361],[2400,1165],[1019,1358],[1019,1358],[885,494],[884,494],[881,494],[864,1152],[864,1152],[864,1152],[864,1152],[864,1152],[864,1152],[864,1152],[864,1152],[864,1152],[864,1152],[864,1152],[864,1152]] },
  { no: "03", cat: "AI Workflow & Prototyping", title: "Heritage Pattern Lab", year: 2026, type: "AI", role: "Concept, Design, and Development", url: "https://spectacular-begonia-b1f7c0.netlify.app/", note: "Studio tool that turns a design brief into woven patterns: tartans, madras, tweeds, and stripes, drawn thread by thread. Reads the season, fabric, and colors from the brief, then builds a range from 47 heritage patterns.", imgs: [[2400,1500],[2400,1500],[780,1688]] },
  { no: "04", cat: "AI Workflow & Prototyping", title: "Patternmaking Inch Calculator", year: 2026, type: "AI", role: "Concept, Design, and Development", url: "https://calc.reunitedone.com/", note: "Calculator for patternmaking. Works in inches and fractions, with the centimeter equivalent beside each measurement. Installs on a phone as an app.", imgs: [[1080,1440],[2400,1500]] },
  { no: "05", cat: "AI Workflow & Prototyping", title: "Freelance Tax Ledger", year: 2026, type: "AI", role: "Concept, Design, and Development", url: "https://sunny-granita-d74db9.netlify.app/", note: "Bookkeeping tool for freelance work. Income by client, expenses by category, receipt reading, and federal and New York tax estimates. The demo runs on sample data.", imgs: [[2400,1500],[2400,1500],[2400,1500],[2400,1500],[2400,1500],[780,1688]] },
  { no: "06", cat: "AI Design & Visualization", title: "AI fashion editorial and photography", year: 2026, type: "AI", role: "Concept, Image Direction, and Retouching", note: "AI fashion editorial and photography, made with AI tools and Adobe Photoshop.", imgs: [[960,1200],[928,1232],[960,1200],[960,1200],[912,1296],[1232,928],[896,1344],[896,1344],[960,1200],[928,1232],[1344,896],[960,1200],[896,1344]] },
  { no: "07", cat: "AI Design & Visualization", title: "Jil Sander, concept website", year: 2026, type: "AI", role: "Concept, Design, and Development", url: "https://jade-bublanina-01219e.netlify.app/", note: "Concept online store for Jil Sander, made as an independent study. Home page, women’s and men’s shop, product pages, and an about page. Not affiliated with the brand.", imgs: [[2400,1500],[2400,1500],[2400,1500],[2400,1500],[780,1688]] },
  { no: "08", cat: "AI Design & Visualization", title: "Meruert Tolegen, concept website", year: 2026, type: "AI", role: "Concept, Design, and Development", url: "https://incredible-pony-d3de10.netlify.app/", note: "Concept online store for Meruert Tolegen. The home page moves from the new season to new arrivals, the collection, and the made-to-order atelier. Shop sorted by category; product pages with sizes and details. Not affiliated with the brand.", imgs: [[2400,1500],[2400,1500],[2400,1500],[2400,1500],[2400,1500],[2400,1500],[2400,1500],[780,1688]] },
  { no: "09", cat: "AI Design & Visualization", title: "Reunited One, website", year: 2026, type: "AI", role: "Concept, Design, and Development", url: "https://reunitedone.com/", note: "Online store for Reunited One, my own label. Opens with the logo in puzzle pieces, then leads to Lately, Shop, Archives, Projects, and About. All products made to order.", imgs: [[1976,930],[1976,930],[1976,930]] },
  { no: "10", cat: "AI Design & Visualization", title: "Winter Break, Polo menswear concept", year: 2026, type: "AI", role: "Concept, Design, and Technical Design", note: "Self-directed menswear concept for Polo’s Next Gen customer: men’s wovens and swim for Fall/Holiday 2027. Story, palette, three yarn-dyed plaids, and four garments with flats and specs. Two pages document where AI helped and where it fell short. Not affiliated with the brand.", imgs: [[2400,1553],[2400,1553],[2400,1553],[2400,1553],[2400,1553],[2400,1553],[2400,1553],[2400,1553],[2400,1553],[2400,1553]] },
  { no: "11", cat: "Meruert Tolegen", title: "Meruert Tolegen, Spring/Summer 2026", year: 2026, type: "Brand", role: "Design and Patternmaking", note: "Draping and patterns for key runway and ready-to-wear pieces. Most of the work: controlling light fabrics like georgette and chiffon. Smocked georgette pieces patterned around the fabric’s stretch.", imgs: [[1280,1921],[1280,1921],[1280,1921],[1280,1921],[800,1201],[800,1201],[800,1201],[1280,1921],[800,1201],[800,1201],[800,1201],[800,1201],[800,1201],[800,1201],[800,1201],[1280,1921],[800,1201]] },
  { no: "12", cat: "Meruert Tolegen", title: "Meruert Tolegen, CFDA/Vogue Fashion Fund look", year: 2025, type: "Brand", role: "Design and Patternmaking", note: "Corseted smock dress for a wheelchair user, for the 2025 CFDA/Vogue Fashion Fund Challenge. The corset supports the lower back; the smocking lets the body move. Fabric, pattern, sewing, and fittings.", imgs: [[1600,2000]] },
  { no: "13", cat: "Meruert Tolegen", title: "Meruert Tolegen, Fall/Winter 2026", year: 2026, type: "Brand", role: "Design and Patternmaking", note: "Technical development of woven and knit pieces. Hand-knitted ribs tensioned to fall naturally; interlinings tested to hold the shape of heavy coats.", imgs: [[1600,2400],[1600,2400],[1600,2400],[1600,2400],[1600,2400],[1600,2400],[1600,2400],[1600,2400],[1600,2400],[1600,2400],[1600,2400],[1600,2400],[1600,2400]] },
  { no: "14", cat: "Meruert Tolegen", title: "Meruert Tolegen, Spring/Summer 2027", year: 2027, type: "Brand", role: "Design and Patternmaking", note: "Show pieces developed, sampled, and fit-corrected as a freelance patternmaker and technical designer: a couture corset, a dress, and a skirt.", imgs: [[1600,2400],[1600,2400],[1600,2400],[1600,2400]] },
  { no: "15", cat: "Arias New York", title: "Arias New York, Fall/Winter 2026", year: 2026, type: "Brand", role: "Patternmaking and Technical Design", note: "Pattern alterations and technical revisions for production, so each garment fit correctly and was ready to manufacture.", imgs: [[1080,1440],[720,953]] },
  { no: "16", cat: "Arias New York", title: "Arias New York, Spring/Summer 2027", year: 2027, type: "Brand", role: "Patternmaking and Technical Design", note: "New styles for the collection, with patterns refined through sample fittings.", imgs: [[1080,1350],[1080,1350],[1080,1350],[1080,1350],[1080,1341],[1456,1808],[1800,2250]] },
  { no: "17", cat: "Lettonne", title: "Lettonne, Spring/Summer 2027", year: 2027, type: "Brand", role: "Patternmaking and Technical Design", note: "Patternmaking, prototyping, and fit corrections for the runway coat, dress, and shorts, from the first muslin fitting to a production-ready garment.", imgs: [[1800,2400],[1800,2400],[1365,1820],[1365,1820],[1365,1820],[1365,1820]] },
  { no: "18", cat: "Improv", title: "Improv, editorial", year: 2025, type: "Graduate", role: "Design, Patternmaking, Technical Design, and Directing", note: "Graduate collection, Pratt Institute, 2025. Shown as Spring/Summer 2025 under my own label, Reunited One. Patterning, draping, cutting, sewing, and dyeing: all my own. Christopher Hunte “On Point” Award; Gold, 2025 International Design Awards.", imgs: [[1601,2400],[1601,2400],[1601,2400],[1601,2400],[1601,2400],[1601,2400],[1601,2400],[1601,2400],[1601,2400],[1601,2400],[2400,1601]] },
  { no: "19", cat: "Improv", title: "Improv, lookbook", year: 2025, type: "Graduate", role: "Design, Patternmaking, Technical Design, and Directing", note: "Lookbook direction: seven looks, each shown from the front and back. Pieces from the collection sold at LRC (Lydia Rodrigues Collection).", imgs: [[1920,2400],[1920,2400],[1920,2400],[1920,2400],[1920,2400],[1920,2400],[1920,2400],[1920,2400],[1920,2400],[1920,2400],[1920,2400],[1920,2400],[1920,2400],[1920,2400]] },
  { no: "20", cat: "Improv", title: "Improv, fabrics, dyes, and fittings", year: 2025, type: "Graduate", role: "Design, Patternmaking, Technical Design, and Directing", note: "Fabric samples, garment-dye tests, design drawings, and fittings for Improv.", imgs: [[2400,1551],[2400,1307],[2400,1074],[2400,936],[2400,1557],[2400,1552],[2400,927],[2400,1185],[2400,1160],[1855,2400],[2400,1553],[2400,1552],[2400,1553],[2400,1553],[2400,1553],[2400,1552],[2400,1552],[2400,927],[2400,927],[2400,927],[2400,1808],[2400,1471],[1553,2400],[2400,1854],[2400,1553],[2400,1553],[2400,1552],[2400,1166],[2400,1669],[2400,1247],[2400,1553],[2400,1553],[2400,1855],[2400,1553],[2400,1553],[2400,1553],[2400,1855],[2400,1553],[2400,1553],[2400,1553],[2400,1224],[2400,1855],[2400,1855],[2400,1855],[2400,1855],[2400,1629],[2400,1629],[2400,1629],[2400,1629],[2400,1629],[2400,1630],[2400,1630],[2400,1629]] },
];

const NOTE = "One or two plain sentences, in my own words, about what this work is.";

// About / Contact page: draft from my resume (2026-11-30). Phone number and home address are left out on purpose.
const BIO = "Haeone Son is a fashion designer and patternmaker based in New York. He works across design, technical design, and production: drafting patterns, running fittings, and preparing garments for manufacture, for labels such as Meruert Tolegen, Arias New York, and Lettonne. At Madewell, he worked on menswear design. His experience covers both corporate men’s wovens and women’s runway development. He studied fashion design at Pratt Institute, where his graduate collection, Improv, won the Christopher Hunte “On Point” Award and Gold at the 2025 International Design Awards. He also runs his own label, Reunited One, and builds websites and tools with AI.";
// [section, [[brand or school, location, title, years], ...]]  (Skills rows: [text]). Rows of the same company sit together; the name shows once.
const CV = [
  ["Experience", [
    ["Independent Practice", "New York", "AI Design & Workflow Specialist", "2026–"],
    ["Meruert Tolegen", "New York", "Freelance Patternmaker and Technical Designer", "2026–"],
    ["Meruert Tolegen", "New York", "Design and Development Associate", "2025–2026"],
    ["Arias New York", "New York", "Freelance Patternmaker", "2026–"],
    ["Lettonne", "New York", "Freelance Patternmaker and Technical Designer", "2026–"],
    ["Madewell", "New York", "Men’s Assistant Designer", "2026"],
    ["ASHLYN", "New York", "Design and Development Intern", "2023–2024"],
    ["Mirror Palais", "New York", "Design and Development Intern", "2023"],
  ]],
  ["Education", [
    ["Pratt Institute", "Brooklyn", "BFA Fashion Design, minor in Photography", "2025"],
  ]],
  ["Awards", [
    ["International Design Awards", "New York", "Gold Winner, Men’s Casual Fashion", "2025"],
    ["Pratt Fashion", "New York", "Christopher Hunte “On Point” Award", "2025"],
    ["The Metropolitan Museum of Art", "New York", "Second Place, The MET Fashion Design Competition", "2023"],
  ]],
  ["Skills", [
    ["Patternmaking and draping, industrial and hand sewing, CLO 3D"],
    ["AI design and workflow tools: Claude, FLORA, Gemini, Midjourney, Nano Banana, Adobe Firefly"],
    ["Studio photography, Adobe Creative Suite"],
    ["English, Korean"],
  ]],
];
// column labels for each career section (Skills has none)
const CV_HEAD = { Experience: ["Company, Location", "Role", "Year"], Education: ["School, Location", "Degree", "Year"], Awards: ["Award, Location", "Organization", "Year"] };
const CONTACT = [["Email", '<a href="mailto:sonhaeone@gmail.com">sonhaeone@gmail.com</a>'], ["Instagram", '<a href="https://www.instagram.com/reunited.one/" target="_blank" rel="noopener">@reunited.one</a>']];

// caption format (principle 3): number · title · year · role
function caption(w, i) { return `${w.no}.${i + 1} — ${w.title} · ${w.year} · ${w.role}`; }
function route() { const h = location.hash.replace(/^#\/?/, ""); const [view, id] = h.split("/"); return { view: view || "index", id }; }
// Index title without the group name: "Meruert Tolegen, Fall/Winter 2026" -> "Fall/Winter 2026"
function shortTitle(w) { const t = w.title.startsWith(w.cat + ", ") ? w.title.slice(w.cat.length + 2) : w.title; return t[0].toUpperCase() + t.slice(1); }
function byNo(no) { return WORKS.find(w => w.no === no); }
