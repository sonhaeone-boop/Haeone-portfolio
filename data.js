// WORKS 01–17: real (01–07 AI, 2026-11-30, url = live site except 04 = AI image series; 08–17 fashion, from 2026-11-29). note: the short text at the top of the work page (2026-11-30, from my resume and portfolio PDF).
// SITE and NOTE below are unused placeholders. About / Contact is a draft from my resume.
const IMG = "images/";
const SITE = { name: "Haeone Son", role: "Fashion designer", email: "email@example.com" };

// Index groups, in this order. A group shows only once it has works. Numbers follow this order (renumber when a work is added in the middle).
const CATS = ["AI Design & Visualization", "AI Workflow & Prototyping", "Meruert Tolegen", "Arias New York", "Lettonne", "Improv"];

// Index left column: which section each category belongs to (shown on the section's first line)
const SECTION = { "AI Design & Visualization": "AI", "AI Workflow & Prototyping": "AI", "Meruert Tolegen": "Fashion", "Arias New York": "Fashion", "Lettonne": "Fashion", "Improv": "Fashion" };

// Index category line, right end: the years I actually worked on these works (no "Present"). Each work row keeps its own season year.
const CAT_YEARS = { "AI Design & Visualization": "2026", "AI Workflow & Prototyping": "2026", "Meruert Tolegen": "2025–2026", "Arias New York": "2026", "Lettonne": "2026", "Improv": "2025" };

const WORKS = [
  { no: "01", cat: "AI Design & Visualization", title: "Reunited One, website", year: 2026, type: "AI", role: "Concept, Design, and Development", url: "https://reunitedone.com/", note: "I built the online store for Reunited One, my own label. It opens with the logo in puzzle pieces, then leads to Lately, Shop, Archives, Projects, and About. Products are made to order.", imgs: [[1976,930],[1976,930],[1976,930]] },
  { no: "02", cat: "AI Design & Visualization", title: "Meruert Tolegen, concept website", year: 2026, type: "AI", role: "Concept, Design, and Development", url: "https://incredible-pony-d3de10.netlify.app/", note: "I built this concept online store for Meruert Tolegen. The home page leads from the new season to new arrivals, the collection, and the made-to-order atelier. The shop sorts by category, and product pages show sizes and details. It is not the brand’s official site.", imgs: [[2400,1500],[2400,1500],[2400,1500],[2400,1500],[2400,1500],[2400,1500],[2400,1500],[780,1688]] },
  { no: "03", cat: "AI Design & Visualization", title: "Jil Sander, concept website", year: 2026, type: "AI", role: "Concept, Design, and Development", url: "https://jade-bublanina-01219e.netlify.app/", note: "I built this concept online store for Jil Sander as an independent study. It has a home page, a shop for women and men, product pages, and an about page. It is not affiliated with the brand.", imgs: [[2400,1500],[2400,1500],[2400,1500],[2400,1500],[780,1688]] },
  { no: "04", cat: "AI Design & Visualization", title: "AI fashion editorial and photography", year: 2026, type: "AI", role: "Concept, Image Direction, and Retouching", note: "AI fashion editorial and photography, made with AI tools and Adobe Photoshop.", imgs: [[960,1200],[928,1232],[960,1200],[960,1200],[912,1296],[1232,928],[896,1344],[896,1344],[960,1200],[928,1232],[1344,896],[960,1200],[896,1344]] },
  { no: "05", cat: "AI Workflow & Prototyping", title: "Patternmaking Inch Calculator", year: 2026, type: "AI", role: "Concept, Design, and Development", url: "https://calc.reunitedone.com/", note: "I built this calculator for patternmaking. It works in inches and fractions, shows the centimeter equivalent alongside each measurement, and installs on a phone as an app.", imgs: [[1080,1440],[2400,1500]] },
  { no: "06", cat: "AI Workflow & Prototyping", title: "Freelance Tax Ledger", year: 2026, type: "AI", role: "Concept, Design, and Development", url: "https://sunny-granita-d74db9.netlify.app/", note: "I built this bookkeeping tool for freelance work. It tracks income by client and expenses by category, reads receipts, and estimates federal and New York taxes. The demo runs on sample data.", imgs: [[2400,1500],[2400,1500],[2400,1500],[2400,1500],[2400,1500],[780,1688]] },
  { no: "07", cat: "AI Workflow & Prototyping", title: "Heritage Pattern Lab", year: 2026, type: "AI", role: "Concept, Design, and Development", url: "https://spectacular-begonia-b1f7c0.netlify.app/", note: "I built this studio tool to turn a design brief into woven patterns: tartans, madras, tweeds, and stripes, drawn thread by thread. It reads the season, fabric, and colors from the brief and builds a range from 47 heritage patterns.", imgs: [[2400,1500],[2400,1500],[780,1688]] },
  { no: "08", cat: "Meruert Tolegen", title: "Meruert Tolegen, Spring/Summer 2026", year: 2026, type: "Brand", role: "Design and Patternmaking", note: "I draped and patterned key runway and ready-to-wear pieces for this collection. Most of the work was controlling light fabrics like georgette and chiffon. For the smocked georgette pieces, I drafted patterns around the fabric’s stretch.", imgs: [[1280,1921],[1280,1921],[1280,1921],[1280,1921],[800,1201],[800,1201],[800,1201],[1280,1921],[800,1201],[800,1201],[800,1201],[800,1201],[800,1201],[800,1201],[800,1201],[1280,1921],[800,1201]] },
  { no: "09", cat: "Meruert Tolegen", title: "Meruert Tolegen, CFDA/Vogue Fashion Fund look", year: 2025, type: "Brand", role: "Design and Patternmaking", note: "For the 2025 CFDA/Vogue Fashion Fund Challenge, I designed and made a corseted smock dress for a wheelchair user. The corset supports the lower back, and the smocking lets the body move. I chose the fabric, made the pattern, sewed the dress, and led the fittings.", imgs: [[1600,2000]] },
  { no: "10", cat: "Meruert Tolegen", title: "Meruert Tolegen, Fall/Winter 2026", year: 2026, type: "Brand", role: "Design and Patternmaking", note: "I led the technical development of woven and knit pieces for this collection. For the knits, I worked out the tension of hand-knitted ribs so they would fall naturally. For the heavy coats, I tested interlinings to hold the shape.", imgs: [[1600,2400],[1600,2400],[1600,2400],[1600,2400],[1600,2400],[1600,2400],[1600,2400],[1600,2400],[1600,2400],[1600,2400],[1600,2400],[1600,2400],[1600,2400]] },
  { no: "11", cat: "Meruert Tolegen", title: "Meruert Tolegen, Spring/Summer 2027", year: 2027, type: "Brand", role: "Design and Patternmaking", note: "As a freelance patternmaker and technical designer, I developed, sampled, and fit-corrected show pieces for this season. They included a couture corset, a dress, and a skirt.", imgs: [[1600,2400],[1600,2400],[1600,2400],[1600,2400]] },
  { no: "12", cat: "Arias New York", title: "Arias New York, Fall/Winter 2026", year: 2026, type: "Brand", role: "Patternmaking and Technical Design", note: "I made pattern alterations and technical revisions for this season’s production, so each garment fit correctly and was ready to manufacture.", imgs: [[1080,1440],[720,953]] },
  { no: "13", cat: "Arias New York", title: "Arias New York, Spring/Summer 2027", year: 2027, type: "Brand", role: "Patternmaking and Technical Design", note: "I created new styles for this collection and refined their patterns through sample fittings.", imgs: [[1080,1350],[1080,1350],[1080,1350],[1080,1350],[1080,1341],[1456,1808],[1800,2250]] },
  { no: "14", cat: "Lettonne", title: "Lettonne, Spring/Summer 2027", year: 2027, type: "Brand", role: "Patternmaking and Technical Design", note: "I led patternmaking, prototyping, and fit corrections for the runway pieces: a coat, a dress, and shorts. I took each one from the first muslin fitting to a production-ready garment.", imgs: [[1800,2400],[1800,2400],[1365,1820],[1365,1820],[1365,1820],[1365,1820]] },
  { no: "15", cat: "Improv", title: "Improv, editorial", year: 2025, type: "Graduate", role: "Design, Patternmaking, Technical Design, and Directing", note: "Improv is my 2025 graduate collection from Pratt Institute, shown as Spring/Summer 2025 under my own label, Reunited One. I patterned, draped, cut, sewed, and dyed it myself. It received the Christopher Hunte “On Point” Award and won Gold at the 2025 International Design Awards.", imgs: [[1601,2400],[1601,2400],[1601,2400],[1601,2400],[1601,2400],[1601,2400],[1601,2400],[1601,2400],[1601,2400],[1601,2400],[2400,1601]] },
  { no: "16", cat: "Improv", title: "Improv, lookbook", year: 2025, type: "Graduate", role: "Design, Patternmaking, Technical Design, and Directing", note: "I directed the Improv lookbook: seven looks, each shown from the front and back. Pieces from the collection were sold at LRC (Lydia Rodrigues Collection).", imgs: [[1920,2400],[1920,2400],[1920,2400],[1920,2400],[1920,2400],[1920,2400],[1920,2400],[1920,2400],[1920,2400],[1920,2400],[1920,2400],[1920,2400],[1920,2400],[1920,2400]] },
  { no: "17", cat: "Improv", title: "Improv, fabrics, dyes, and fittings", year: 2025, type: "Graduate", role: "Design, Patternmaking, Technical Design, and Directing", note: "I sampled fabrics, tested garment dyes, drew the designs, and fitted each look for Improv.", imgs: [[2400,1551],[2400,1307],[2400,1074],[2400,936],[2400,1557],[2400,1552],[2400,927],[2400,1185],[2400,1160],[1855,2400],[2400,1553],[2400,1552],[2400,1553],[2400,1553],[2400,1553],[2400,1552],[2400,1552],[2400,927],[2400,927],[2400,927],[2400,1808],[2400,1471],[1553,2400],[2400,1854],[2400,1553],[2400,1553],[2400,1552],[2400,1166],[2400,1669],[2400,1247],[2400,1553],[2400,1553],[2400,1855],[2400,1553],[2400,1553],[2400,1553],[2400,1855],[2400,1553],[2400,1553],[2400,1553],[2400,1224],[2400,1855],[2400,1855],[2400,1855],[2400,1855],[2400,1629],[2400,1629],[2400,1629],[2400,1629],[2400,1629],[2400,1630],[2400,1630],[2400,1629]] },
];

const NOTE = "One or two plain sentences, in my own words, about what this work is.";

// About / Contact page: draft from my resume (2026-11-30). Phone number and home address are left out on purpose.
const BIO = "I am a fashion designer and patternmaker based in New York. I work across design, technical design, and production: drafting patterns, running fittings, and preparing garments for manufacture for labels including Meruert Tolegen, Arias New York, and Lettonne. At Madewell, I worked on menswear design. My experience covers both corporate men’s wovens and women’s runway development. I studied fashion design at Pratt Institute, where my graduate collection, Improv, won the Christopher Hunte “On Point” Award and Gold at the 2025 International Design Awards. I also run my own label, Reunited One, and build websites and tools with AI.";
// [section, [[brand or school, location, title, years], ...]]  (Skills rows: [text]). Rows of the same company sit together; the name shows once.
const CV = [
  ["Experience", [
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
    ["The Metropolitan Museum of Art", "New York", "Second Place, Fashion Design Competition", "2023"],
  ]],
  ["Skills", [
    ["Patternmaking and draping, industrial and hand sewing, CLO 3D"],
    ["AI design and workflow tools: Claude, Gemini, Midjourney, Nano Banana, Adobe Firefly"],
    ["Studio photography, Adobe Creative Suite"],
    ["English, Korean"],
  ]],
];
// column labels for each career section (Skills has none)
const CV_HEAD = { Experience: ["Company, Location", "Role", "Year"], Education: ["School, Location", "Degree", "Year"], Awards: ["Organization, Location", "Award", "Year"] };
const CONTACT = [["Email", '<a href="mailto:sonhaeone@gmail.com">sonhaeone@gmail.com</a>'], ["Instagram", '<a href="https://www.instagram.com/reunited.one/" target="_blank" rel="noopener">@reunited.one</a>']];

// caption format (principle 3): number · title · year · role
function caption(w, i) { return `${w.no}.${i + 1} — ${w.title} · ${w.year} · ${w.role}`; }
function route() { const h = location.hash.replace(/^#\/?/, ""); const [view, id] = h.split("/"); return { view: view || "index", id }; }
// Index title without the group name: "Meruert Tolegen, Fall/Winter 2026" -> "Fall/Winter 2026"
function shortTitle(w) { const t = w.title.startsWith(w.cat + ", ") ? w.title.slice(w.cat.length + 2) : w.title; return t[0].toUpperCase() + t.slice(1); }
function byNo(no) { return WORKS.find(w => w.no === no); }
