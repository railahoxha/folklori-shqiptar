/* =========================================================
   FOLKLORI SHQIPTAR — script.js  (Vanilla JS, pa framework)
   Struktura:
   1) Përkthimet (i18n)
   2) Të dhënat (rajone, gatime, veshje, valle, destinacione, restorante)
   3) State & helpers
   4) Ndërtimi i hartës SVG
   5) Modal i rajonit (tabs)
   6) Renderim kartash (gatime/veshje/valle/destinacione/restorante)
   7) Kërkimi
   8) Tema (dark/light), gjuha, navbar, hamburger, smooth scroll
   ========================================================= */

/* ---------- 1) PËRKTHIMET (UI strings) ---------- */
const I18N = {
  sq: {
    brandName: "Folklori Shqiptar",
    navHome: "Home", navMap: "Harta", navCulture: "Kultura", navDest: "Destinacione", navRest: "Restorante", navAbout: "Rreth Nesh",
    searchPlaceholder: "Kërko qytete, gatime, veshje, valle, vende…",
    heroEyebrow: "Trashëgimi & Traditë",
    heroTitle: "Folklori Shqiptar",
    heroSub: "Zbulo kulturën, traditat, shijet dhe bukuritë e Shqipërisë.",
    heroBtn: "Eksploro Shqipërinë",
    mapEyebrow: "Udhëtim vizual",
    mapTitle: "Harta Interaktive e Shqipërisë",
    mapSub: "Kliko mbi një qark për të zbuluar gatimet, veshjet, vallet dhe vendet e tij.",
    mapHint: "Zonat ndriçohen kur i kalon miun sipër. Kliko ose shtyp Enter për detaje.",
    cultureEyebrow: "Shpirti i vendit",
    cultureTitle: "Kultura & Traditat",
    cultureSub: "Gatimet, veshjet dhe vallet që kalojnë brez pas brezi.",
    tabFood: "Gatime", tabClothes: "Veshje", tabDance: "Valle",
    destEyebrow: "Vende për t'u zbuluar",
    destTitle: "Destinacione Turistike",
    destSub: "Nga kalatë e lashta te lumenjtë smerald dhe fshatrat alpinë.",
    restEyebrow: "Shijo Shqipërinë",
    restTitle: "Restorante & Lokale",
    restSub: "Të dhëna demonstruese — jo informacion real i verifikuar.",
    aboutEyebrow: "Rreth projektit",
    aboutTitle: "Rreth Nesh",
    aboutText: "Folklori Shqiptar është një projekt kulturor dixhital që synon të ruajë dhe të prezantojë pasurinë e trashëgimisë shqiptare — nga gatimet dhe veshjet tradicionale, te vallet dhe destinacionet turistike — për brezat e sotëm dhe të ardhshëm.",
    statRegions: "Qarqe", statFood: "Gatime tradicionale", statDest: "Destinacione",
    footerNote: "Projekt demonstrues — të dhënat e restoranteve dhe disa detaje janë shembuj ilustrues, jo informacion i verifikuar.",
    modalTabFood: "Gatime", modalTabClothes: "Veshje", modalTabDance: "Valle", modalTabTourism: "Turizëm", modalTabRest: "Restorante", modalTabLoc: "Lokacion",
    seeMore: "Shiko më shumë", seeOnMap: "Shiko në hartë",
    emptyTab: "Nuk ka ende informacion për këtë kategori.",
    demoLabel: "Demo",
    location: "Lokacioni", coordinates: "Koordinatat",
    searchNoResults: "Asnjë rezultat për këtë kërkim.",
    searchTypeHint: "Shkruaj për të kërkuar…",
  },
  en: {
    brandName: "Albanian Folklore",
    navHome: "Home", navMap: "Map", navCulture: "Culture", navDest: "Destinations", navRest: "Restaurants", navAbout: "About Us",
    searchPlaceholder: "Search cities, food, costumes, dances, places…",
    heroEyebrow: "Heritage & Tradition",
    heroTitle: "Albanian Folklore",
    heroSub: "Discover the culture, traditions, flavors and beauty of Albania.",
    heroBtn: "Explore Albania",
    mapEyebrow: "A visual journey",
    mapTitle: "Interactive Map of Albania",
    mapSub: "Click on a region to discover its food, costumes, dances and places.",
    mapHint: "Regions light up on hover. Click or press Enter for details.",
    cultureEyebrow: "The spirit of the land",
    cultureTitle: "Culture & Traditions",
    cultureSub: "Food, costumes and dances passed down through generations.",
    tabFood: "Food", tabClothes: "Costumes", tabDance: "Dances",
    destEyebrow: "Places to discover",
    destTitle: "Tourist Destinations",
    destSub: "From ancient castles to emerald rivers and alpine villages.",
    restEyebrow: "Taste Albania",
    restTitle: "Restaurants & Venues",
    restSub: "Demo data — not verified real-world information.",
    aboutEyebrow: "About the project",
    aboutTitle: "About Us",
    aboutText: "Albanian Folklore is a digital cultural project that aims to preserve and showcase the richness of Albanian heritage — from traditional food and costumes to dances and tourist destinations — for today's and future generations.",
    statRegions: "Regions", statFood: "Traditional dishes", statDest: "Destinations",
    footerNote: "Demo project — restaurant data and some details are illustrative examples, not verified information.",
    modalTabFood: "Food", modalTabClothes: "Costumes", modalTabDance: "Dances", modalTabTourism: "Tourism", modalTabRest: "Restaurants", modalTabLoc: "Location",
    seeMore: "See more", seeOnMap: "View on map",
    emptyTab: "No information yet for this category.",
    demoLabel: "Demo",
    location: "Location", coordinates: "Coordinates",
    searchNoResults: "No results for this search.",
    searchTypeHint: "Type to search…",
  }
};

/* ---------- 2) TË DHËNAT ---------- */

// Rajonet (qarqet) — pozicionuar në një rrjet të stilizuar 3 kolona x 4 rreshta
const REGION_META = [
  { id:"shkoder",    col:0, row:0 },
  { id:"kukes",      col:1, row:0 },
  { id:"lezhe",      col:2, row:0 },
  { id:"durres",     col:0, row:1 },
  { id:"tirane",     col:1, row:1 },
  { id:"diber",      col:2, row:1 },
  { id:"fier",       col:0, row:2 },
  { id:"elbasan",    col:1, row:2 },
  { id:"korce",      col:2, row:2 },
  { id:"vlore",      col:0, row:3 },
  { id:"berat",      col:1, row:3 },
  { id:"gjirokaster",col:2, row:3 },
];

const REGIONS = {
  shkoder: {
    name:{sq:"Shkodër", en:"Shkodër"},
    desc:{sq:"Qytet liqeni dhe kulle guri, djep i traditës veriore shqiptare.", en:"A lakeside city of stone towers, cradle of northern Albanian tradition."},
    loc:{sq:"Veri i Shqipërisë, pranë Liqenit të Shkodrës", en:"Northern Albania, by Lake Shkodër"}, coords:"42.0683° N, 19.5126° E",
    gatime:["kukurec","japrak"], veshje:["veshja-shkoder"], valle:["valle-veriut"],
    turizem:["theth"], restorante:["rest-shkoder"]
  },
  kukes: {
    name:{sq:"Kukës", en:"Kukës"},
    desc:{sq:"Rajon malor në verilindje, i njohur për natyrën e egër dhe traditat e trashëguara.", en:"A mountainous northeastern region known for wild nature and inherited traditions."},
    loc:{sq:"Verilindje e Shqipërisë, pranë Liqenit të Fierzës", en:"Northeastern Albania, near Lake Fierza"}, coords:"42.0777° N, 20.4229° E",
    gatime:["fli"], veshje:["veshja-kukes"], valle:["valle-tropoja","valle-kuksit"],
    turizem:["valbone"], restorante:["rest-kukes"]
  },
  lezhe: {
    name:{sq:"Lezhë", en:"Lezhë"},
    desc:{sq:"Qytet historik bregdetar, i lidhur me figurën e Skënderbeut.", en:"A historic coastal town linked to the figure of Skanderbeg."},
    loc:{sq:"Veriperëndim i Shqipërisë", en:"Northwestern Albania"}, coords:"41.7836° N, 19.6436° E",
    gatime:["turshi"], veshje:["veshja-lezhe"], valle:["valle-veriut"],
    turizem:[], restorante:["rest-lezhe"]
  },
  durres: {
    name:{sq:"Durrës", en:"Durrës"},
    desc:{sq:"Porti kryesor i vendit, me histori antike dhe plazhe të gjata.", en:"The country's main port city, with ancient history and long beaches."},
    loc:{sq:"Bregdeti perëndimor i Shqipërisë", en:"Western coast of Albania"}, coords:"41.3246° N, 19.4565° E",
    gatime:["midhje"], veshje:["veshja-durres"], valle:[],
    turizem:["kruje"], restorante:["rest-durres"]
  },
  tirane: {
    name:{sq:"Tiranë", en:"Tirana"},
    desc:{sq:"Kryeqyteti, qendër moderne me histori e kulturë të pasur.", en:"The capital, a modern hub with rich history and culture."},
    loc:{sq:"Qendër Shqipërie", en:"Central Albania"}, coords:"41.3275° N, 19.8187° E",
    gatime:["fergese"], veshje:["veshja-tirane"], valle:[],
    turizem:["kruje"], restorante:["rest-tirane"]
  },
  diber: {
    name:{sq:"Dibër", en:"Dibër"},
    desc:{sq:"Rajon malor lindor, i njohur për zejtarinë prej druri dhe traditat popullore.", en:"An eastern mountainous region known for woodcraft and folk traditions."},
    loc:{sq:"Lindje e Shqipërisë, kufi me Maqedoninë e Veriut", en:"Eastern Albania, bordering North Macedonia"}, coords:"41.5236° N, 20.5097° E",
    gatime:["pispili"], veshje:["veshja-diber"], valle:[],
    turizem:[], restorante:[]
  },
  fier: {
    name:{sq:"Fier", en:"Fier"},
    desc:{sq:"Rajon i rrafshinës së Myzeqesë, i pasur në bujqësi dhe traditë kulinare.", en:"A region of the Myzeqe plain, rich in agriculture and culinary tradition."},
    loc:{sq:"Jugperëndim i Shqipërisë", en:"Southwestern Albania"}, coords:"40.7239° N, 19.5567° E",
    gatime:["speca-mbushur"], veshje:["veshja-myzeqe"], valle:[],
    turizem:["butrint"], restorante:["rest-fier"]
  },
  elbasan: {
    name:{sq:"Elbasan", en:"Elbasan"},
    desc:{sq:"Qytet historik në zemër të vendit, i njohur për gatimin tradicional.", en:"A historic city at the heart of the country, known for traditional cooking."},
    loc:{sq:"Qendër Shqipërie", en:"Central Albania"}, coords:"41.1125° N, 20.0822° E",
    gatime:["tave-kosi"], veshje:["veshja-elbasan"], valle:["valle-shpatit"],
    turizem:[], restorante:["rest-elbasan"]
  },
  korce: {
    name:{sq:"Korçë", en:"Korçë"},
    desc:{sq:"Qytet i artit dhe kulturës në juglindje, pranë Liqenit të Ohrit.", en:"A city of art and culture in the southeast, near Lake Ohrid."},
    loc:{sq:"Juglindje e Shqipërisë", en:"Southeastern Albania"}, coords:"40.6186° N, 20.7808° E",
    gatime:["lakror-korce"], veshje:["veshja-korce"], valle:["valle-devollit"],
    turizem:["ohrid"], restorante:["rest-korce"]
  },
  vlore: {
    name:{sq:"Vlorë", en:"Vlorë"},
    desc:{sq:"Qytet bregdetar jugor, djep i pavarësisë dhe portë drejt Rivierës.", en:"A southern coastal city, cradle of independence and gateway to the Riviera."},
    loc:{sq:"Jug i Shqipërisë, Riviera Shqiptare", en:"Southern Albania, the Albanian Riviera"}, coords:"40.4660° N, 19.4914° E",
    gatime:["peshk-ne-hell"], veshje:["veshja-vlore"], valle:["valle-jugut"],
    turizem:["llogara","butrint"], restorante:["rest-vlore"]
  },
  berat: {
    name:{sq:"Berat", en:"Berat"},
    desc:{sq:"\"Qyteti i një mbi një dritareve\", trashëgimi botërore UNESCO.", en:"The \"City of a Thousand Windows\", a UNESCO World Heritage site."},
    loc:{sq:"Qendër-jug i Shqipërisë, buzë lumit Osum", en:"South-central Albania, on the Osum river"}, coords:"40.7058° N, 19.9522° E",
    gatime:["tave-dheu"], veshje:["veshja-berat"], valle:[],
    turizem:["berat"], restorante:["rest-berat"]
  },
  gjirokaster: {
    name:{sq:"Gjirokastër", en:"Gjirokastër"},
    desc:{sq:"\"Qyteti i gurtë\", trashëgimi UNESCO me arkitekturë unike osmane.", en:"The \"Stone City\", a UNESCO heritage site with unique Ottoman architecture."},
    loc:{sq:"Jug i Shqipërisë", en:"Southern Albania"}, coords:"40.0758° N, 20.1389° E",
    gatime:["qifqi"], veshje:["veshja-gjirokaster"], valle:["valle-jugut"],
    turizem:["gjirokaster","syri-kalter"], restorante:["rest-gjirokaster"]
  },
};

// Gatimet tradicionale
const GATIME = {
  "tave-kosi":      { name:{sq:"Tavë Kosi", en:"Tavë Kosi"}, desc:{sq:"Mish qengji i pjekur me oriz e salcë kosi, gatimi kombëtar i Shqipërisë.", en:"Baked lamb with rice in a yogurt sauce — Albania's national dish."}, origin:{sq:"Elbasan", en:"Elbasan"}, region:"elbasan" },
  "fergese":        { name:{sq:"Fërgesë Tirane", en:"Fërgesë Tirana-style"}, desc:{sq:"Speca, domate dhe djathë i shkrirë, gatuar në tigan balte.", en:"Peppers, tomatoes and melted cheese, cooked in a clay pan."}, origin:{sq:"Tiranë", en:"Tirana"}, region:"tirane" },
  "kukurec":        { name:{sq:"Kukurec", en:"Kukurec"}, desc:{sq:"Të brendshme qengji të mbështjella dhe të pjekura mbi zjarr.", en:"Lamb offal wrapped and grilled over open fire."}, origin:{sq:"Shkodër", en:"Shkodër"}, region:"shkoder" },
  "japrak":         { name:{sq:"Japrak", en:"Japrak"}, desc:{sq:"Gjethe rrushi ose lakre të mbushura me oriz e mish.", en:"Grape or cabbage leaves stuffed with rice and meat."}, origin:{sq:"Shkodër", en:"Shkodër"}, region:"shkoder" },
  "fli":            { name:{sq:"Fli", en:"Fli"}, desc:{sq:"Petë të holla të pjekura shtresë mbi shtresë, specialitet malor.", en:"Thin layered crepes baked one over another, a mountain specialty."}, origin:{sq:"Kukës / Tropojë", en:"Kukës / Tropojë"}, region:"kukes" },
  "turshi":         { name:{sq:"Turshi", en:"Turshi (Pickles)"}, desc:{sq:"Perime të turshira, shoqërues klasik i tryezës dimërore.", en:"Pickled vegetables, a classic winter table companion."}, origin:{sq:"Lezhë", en:"Lezhë"}, region:"lezhe" },
  "midhje":         { name:{sq:"Midhje të Detit", en:"Sea Mussels"}, desc:{sq:"Midhje të freskëta të gatuara me limon e erëza deti.", en:"Fresh mussels cooked with lemon and sea herbs."}, origin:{sq:"Durrës", en:"Durrës"}, region:"durres" },
  "pispili":        { name:{sq:"Pispili", en:"Pispili"}, desc:{sq:"Byrek misri me spinaq apo bishtajore, i pjekur në saç.", en:"Corn-based pie with spinach or greens, baked under a saç."}, origin:{sq:"Dibër / Korçë", en:"Dibër / Korçë"}, region:"diber" },
  "speca-mbushur":  { name:{sq:"Speca të Mbushur", en:"Stuffed Peppers"}, desc:{sq:"Speca të mbushur me oriz, mish dhe erëza të rrafshinës.", en:"Peppers stuffed with rice, meat and plain-grown herbs."}, origin:{sq:"Fier / Myzeqe", en:"Fier / Myzeqe"}, region:"fier" },
  "lakror-korce":   { name:{sq:"Lakror Korçe", en:"Korçë-style Lakror"}, desc:{sq:"Byrek me shtresa të holla me presh, lakër ose spinaq.", en:"A pie with thin layers of leek, cabbage or spinach."}, origin:{sq:"Korçë", en:"Korçë"}, region:"korce" },
  "peshk-ne-hell":  { name:{sq:"Peshk në Hell", en:"Grilled Fish Skewer"}, desc:{sq:"Peshk deti i freskët i pjekur në hell, specialitet bregdetar.", en:"Fresh sea fish grilled on a skewer, a coastal specialty."}, origin:{sq:"Vlorë", en:"Vlorë"}, region:"vlore" },
  "tave-dheu":      { name:{sq:"Tavë Dheu", en:"Clay-Pot Bake"}, desc:{sq:"Mish e perime të pjekura ngadalë në enë balte tradicionale.", en:"Meat and vegetables slow-baked in a traditional clay pot."}, origin:{sq:"Berat", en:"Berat"}, region:"berat" },
  "qifqi":          { name:{sq:"Qifqi", en:"Qifqi"}, desc:{sq:"Topa orizi me mendër, specialitet unik i Gjirokastrës.", en:"Rice balls with mint, a unique Gjirokastër specialty."}, origin:{sq:"Gjirokastër", en:"Gjirokastër"}, region:"gjirokaster" },
};

// Veshjet tradicionale
const VESHJE = {
  "veshja-shkoder":     { name:{sq:"Veshja e Shkodrës", en:"Shkodër Costume"}, zone:{sq:"Shkodër", en:"Shkodër"}, desc:{sq:"Xhamadan i qëndisur me fill argjendi mbi këmishë të bardhë liri.", en:"A vest embroidered with silver thread over a white linen shirt."}, region:"shkoder" },
  "veshja-kukes":       { name:{sq:"Veshja e Kukësit", en:"Kukës Costume"}, zone:{sq:"Kukës", en:"Kukës"}, desc:{sq:"Veshje e rëndë malore me gjerdanë dhe brez leshi të thurur.", en:"A heavy mountain outfit with beadwork and a woven wool belt."}, region:"kukes" },
  "veshja-lezhe":       { name:{sq:"Veshja e Lezhës", en:"Lezhë Costume"}, zone:{sq:"Lezhë", en:"Lezhë"}, desc:{sq:"Fund i thurur me motive gjeometrike dhe jelek të zi.", en:"A woven skirt with geometric motifs and a black vest."}, region:"lezhe" },
  "veshja-durres":      { name:{sq:"Veshja e Durrësit", en:"Durrës Costume"}, zone:{sq:"Durrës", en:"Durrës"}, desc:{sq:"Ndikime bregdetare, me pëlhura të lehta e ngjyra të gëzuara.", en:"Coastal influences, light fabrics and cheerful colors."}, region:"durres" },
  "veshja-tirane":      { name:{sq:"Veshja e Tiranës", en:"Tirana Costume"}, zone:{sq:"Tiranë", en:"Tirana"}, desc:{sq:"Xhubleta apo xhamadan qytetar, me qëndisje delikate.", en:"An urban vest or dress with delicate embroidery."}, region:"tirane" },
  "veshja-diber":       { name:{sq:"Veshja e Dibrës", en:"Dibër Costume"}, zone:{sq:"Dibër", en:"Dibër"}, desc:{sq:"Motive të gjeometrike të thurura me dorë, trashëguar brez pas brezi.", en:"Hand-woven geometric motifs, passed down through generations."}, region:"diber" },
  "veshja-myzeqe":      { name:{sq:"Veshja e Myzeqesë", en:"Myzeqe Costume"}, zone:{sq:"Fier", en:"Fier"}, desc:{sq:"Fustan i gjatë prej liri me qëndisje të kuqe në cepa.", en:"A long linen dress with red embroidery at the edges."}, region:"fier" },
  "veshja-elbasan":     { name:{sq:"Veshja e Elbasanit", en:"Elbasan Costume"}, zone:{sq:"Elbasan", en:"Elbasan"}, desc:{sq:"Xhubletë e stolisur me fjongo dhe rrip të gjerë.", en:"An adorned dress with ribbons and a wide belt."}, region:"elbasan" },
  "veshja-korce":       { name:{sq:"Veshja e Korçës", en:"Korçë Costume"}, zone:{sq:"Korçë", en:"Korçë"}, desc:{sq:"Opinga lëkure dhe jelek i zi me kopsa argjendi.", en:"Leather opinga shoes and a black vest with silver buttons."}, region:"korce" },
  "veshja-vlore":       { name:{sq:"Veshja e Vlorës", en:"Vlorë Costume"}, zone:{sq:"Vlorë", en:"Vlorë"}, desc:{sq:"Ngjyra të gjalla bregdetare dhe shami koke e qëndisur.", en:"Vivid coastal colors and an embroidered headscarf."}, region:"vlore" },
  "veshja-berat":       { name:{sq:"Veshja e Beratit", en:"Berat Costume"}, zone:{sq:"Berat", en:"Berat"}, desc:{sq:"Fustan i plisur me jelek kadife të qëndisur me ar.", en:"A pleated dress with a velvet vest embroidered in gold."}, region:"berat" },
  "veshja-gjirokaster": { name:{sq:"Veshja e Gjirokastrës", en:"Gjirokastër Costume"}, zone:{sq:"Gjirokastër", en:"Gjirokastër"}, desc:{sq:"Poture të zeza dhe këmishë e bardhë, veshje tipike jugore.", en:"Black poture trousers and a white shirt, typical of the south."}, region:"gjirokaster" },
};

// Vallet tradicionale
const VALLE = {
  "valle-tropoja":  { name:{sq:"Vallja e Tropojës", en:"Dance of Tropojë"}, desc:{sq:"Vallëzim luftarak me hap të fortë, simbol krenarie malore.", en:"A warrior-style dance with strong steps, a symbol of mountain pride."}, region:"kukes" },
  "valle-kuksit":   { name:{sq:"Vallja e Kukësit", en:"Dance of Kukës"}, desc:{sq:"Rreth valle e shoqëruar nga daulle e curle.", en:"A circle dance accompanied by drums and reed flute."}, region:"kukes" },
  "valle-shpatit":  { name:{sq:"Vallja e Shpatit", en:"Dance of Shpat"}, desc:{sq:"Valle qendrore me ritëm të moderuar dhe hapa të koordinuar.", en:"A central-region dance with moderate rhythm and coordinated steps."}, region:"elbasan" },
  "valle-devollit": { name:{sq:"Vallja e Devollit", en:"Dance of Devoll"}, desc:{sq:"Valle juglindore me lëvizje të lehta dhe muzikë polifonike.", en:"A southeastern dance with light movements and polyphonic music."}, region:"korce" },
  "valle-jugut":    { name:{sq:"Valle të Jugut", en:"Southern Dances"}, desc:{sq:"Vallëzime të ndikuara nga polifonia jugore shqiptare.", en:"Dances influenced by southern Albanian polyphonic singing."}, region:"vlore" },
  "valle-veriut":   { name:{sq:"Valle të Veriut", en:"Northern Dances"}, desc:{sq:"Vallëzime malore me hapa të fuqishëm dhe brez të lidhur.", en:"Mountain dances with powerful steps and linked belts."}, region:"shkoder" },
};

// Destinacionet turistike
const DESTINACIONE = {
  "gjirokaster": { name:{sq:"Gjirokastër", en:"Gjirokastër"}, desc:{sq:"Qyteti muze me shtëpi guri e kalanë madhështore mbi qytet.", en:"A museum-city of stone houses with a majestic castle above."}, loc:{sq:"Jug i Shqipërisë", en:"Southern Albania"}, region:"gjirokaster" },
  "berat":       { name:{sq:"Berat", en:"Berat"}, desc:{sq:"\"Qyteti i një mbi një dritareve\", Trashëgimi Botërore UNESCO.", en:"The \"City of a Thousand Windows\", a UNESCO World Heritage site."}, loc:{sq:"Qendër-jug i Shqipërisë", en:"South-central Albania"}, region:"berat" },
  "butrint":     { name:{sq:"Butrint", en:"Butrint"}, desc:{sq:"Park arkeologjik antik i rrethuar nga liqene e laguna.", en:"An ancient archaeological park surrounded by lakes and lagoons."}, loc:{sq:"Jug i Shqipërisë", en:"Southern Albania"}, region:"vlore" },
  "theth":       { name:{sq:"Theth", en:"Theth"}, desc:{sq:"Fshat alpin në Alpet Shqiptare, portë hyrëse në natyrën e egër.", en:"An alpine village in the Albanian Alps, gateway to wild nature."}, loc:{sq:"Veri i Shqipërisë", en:"Northern Albania"}, region:"shkoder" },
  "valbone":     { name:{sq:"Valbonë", en:"Valbonë"}, desc:{sq:"Luginë madhështore mes maleve, e njohur për shtigje ecjeje.", en:"A stunning valley amid mountains, known for its hiking trails."}, loc:{sq:"Verilindje e Shqipërisë", en:"Northeastern Albania"}, region:"kukes" },
  "syri-kalter": { name:{sq:"Syri i Kaltër", en:"The Blue Eye"}, desc:{sq:"Burim natyror me ujë kristal e blu të thellë mahnitës.", en:"A natural spring with crystal-clear, mesmerizing deep-blue water."}, loc:{sq:"Jug i Shqipërisë", en:"Southern Albania"}, region:"gjirokaster" },
  "ohrid":       { name:{sq:"Liqeni i Ohrit", en:"Lake Ohrid"}, desc:{sq:"Një ndër liqenet më të vjetra në botë, me plazhe të qeta.", en:"One of the oldest lakes in the world, with calm beaches."}, loc:{sq:"Juglindje e Shqipërisë", en:"Southeastern Albania"}, region:"korce" },
  "llogara":     { name:{sq:"Parku Kombëtar i Llogarasë", en:"Llogara National Park"}, desc:{sq:"Pyje pishe mbi qafëmal, me pamje mahnitëse drejt bregdetit.", en:"Pine forests on a mountain pass, with stunning views of the coast."}, loc:{sq:"Jug i Shqipërisë, Riviera", en:"Southern Albania, the Riviera"}, region:"vlore" },
  "kruje":       { name:{sq:"Krujë", en:"Krujë"}, desc:{sq:"Qyteti i Skënderbeut, me kala historike dhe pazar tradicional.", en:"The city of Skanderbeg, with a historic castle and traditional bazaar."}, loc:{sq:"Qendër-veri i Shqipërisë", en:"North-central Albania"}, region:"durres" },
};

// Restorante/lokale — TË DHËNA DEMO, jo reale
const RESTORANTE = {
  "rest-shkoder":     { name:{sq:"Tradita Shkodrane", en:"Shkodran Tradition"}, city:{sq:"Shkodër", en:"Shkodër"}, cuisine:{sq:"Kuzhinë veriore", en:"Northern cuisine"}, desc:{sq:"Lokal familjar me gatime tradicionale veriore.", en:"A family venue with traditional northern dishes."}, address:{sq:"Rr. Demo Nr.12, Shkodër", en:"Demo St. 12, Shkodër"}, coords:"42.068° N, 19.512° E", region:"shkoder" },
  "rest-kukes":       { name:{sq:"Bujtina e Malit", en:"Mountain Inn"}, city:{sq:"Kukës", en:"Kukës"}, cuisine:{sq:"Kuzhinë malore", en:"Mountain cuisine"}, desc:{sq:"Bujtinë demo me specialitete si Fli.", en:"Demo inn featuring specialties like Fli."}, address:{sq:"Rr. Demo Nr.3, Kukës", en:"Demo St. 3, Kukës"}, coords:"42.077° N, 20.422° E", region:"kukes" },
  "rest-lezhe":       { name:{sq:"Kuzhina e Lezhës", en:"Lezhë Kitchen"}, city:{sq:"Lezhë", en:"Lezhë"}, cuisine:{sq:"Kuzhinë tradicionale", en:"Traditional cuisine"}, desc:{sq:"Lokal demo me turshi shtëpie dhe gatime dimërore.", en:"Demo venue with homemade pickles and winter dishes."}, address:{sq:"Rr. Demo Nr.7, Lezhë", en:"Demo St. 7, Lezhë"}, coords:"41.783° N, 19.643° E", region:"lezhe" },
  "rest-durres":      { name:{sq:"Porti i Shijeve", en:"Port of Flavors"}, city:{sq:"Durrës", en:"Durrës"}, cuisine:{sq:"Kuzhinë deti", en:"Seafood"}, desc:{sq:"Restorant demo bregdetar me specialitete deti.", en:"Demo coastal restaurant with seafood specialties."}, address:{sq:"Plazhi Demo, Durrës", en:"Demo Beach, Durrës"}, coords:"41.324° N, 19.456° E", region:"durres" },
  "rest-tirane":      { name:{sq:"Fërgesa e Tiranës", en:"Tirana Fërgesë House"}, city:{sq:"Tiranë", en:"Tirana"}, cuisine:{sq:"Kuzhinë kombëtare", en:"National cuisine"}, desc:{sq:"Restorant demo në qendër, i njohur për fërgesën.", en:"Demo restaurant downtown, known for its fërgesë."}, address:{sq:"Bulevardi Demo, Tiranë", en:"Demo Boulevard, Tirana"}, coords:"41.327° N, 19.818° E", region:"tirane" },
  "rest-fier":        { name:{sq:"Myzeqeja Tradicionale", en:"Traditional Myzeqe"}, city:{sq:"Fier", en:"Fier"}, cuisine:{sq:"Kuzhinë bujqësore", en:"Farm cuisine"}, desc:{sq:"Lokal demo me perime dhe djathëra vendase.", en:"Demo venue with local vegetables and cheeses."}, address:{sq:"Rr. Demo Nr.5, Fier", en:"Demo St. 5, Fier"}, coords:"40.724° N, 19.557° E", region:"fier" },
  "rest-elbasan":     { name:{sq:"Tava e Vjetër", en:"The Old Tavë"}, city:{sq:"Elbasan", en:"Elbasan"}, cuisine:{sq:"Kuzhinë kombëtare", en:"National cuisine"}, desc:{sq:"Restorant demo i njohur për Tavë Kosin origjinal.", en:"Demo restaurant known for original Tavë Kosi."}, address:{sq:"Rr. Demo Nr.9, Elbasan", en:"Demo St. 9, Elbasan"}, coords:"41.112° N, 20.082° E", region:"elbasan" },
  "rest-korce":       { name:{sq:"Lokali i Korçës", en:"Korçë House"}, city:{sq:"Korçë", en:"Korçë"}, cuisine:{sq:"Kuzhinë juglindore", en:"Southeastern cuisine"}, desc:{sq:"Lokal demo në stilin e vjetër korçar.", en:"Demo venue in old Korçë style."}, address:{sq:"Rr. Demo Nr.2, Korçë", en:"Demo St. 2, Korçë"}, coords:"40.619° N, 20.781° E", region:"korce" },
  "rest-vlore":       { name:{sq:"Peshkatari i Vlorës", en:"The Vlorë Fisherman"}, city:{sq:"Vlorë", en:"Vlorë"}, cuisine:{sq:"Kuzhinë deti", en:"Seafood"}, desc:{sq:"Restorant demo buzë detit me peshk të freskët.", en:"Demo seaside restaurant with fresh fish."}, address:{sq:"Lungomare Demo, Vlorë", en:"Demo Lungomare, Vlorë"}, coords:"40.466° N, 19.491° E", region:"vlore" },
  "rest-berat":       { name:{sq:"Dritaret e Beratit", en:"Windows of Berat"}, city:{sq:"Berat", en:"Berat"}, cuisine:{sq:"Kuzhinë tradicionale", en:"Traditional cuisine"}, desc:{sq:"Lokal demo me pamje nga kalaja.", en:"Demo venue with castle views."}, address:{sq:"Mangalem Demo, Berat", en:"Demo Mangalem, Berat"}, coords:"40.706° N, 19.952° E", region:"berat" },
  "rest-gjirokaster": { name:{sq:"Guri i Vjetër", en:"The Old Stone"}, city:{sq:"Gjirokastër", en:"Gjirokastër"}, cuisine:{sq:"Kuzhinë jugore", en:"Southern cuisine"}, desc:{sq:"Restorant demo në një shtëpi tradicionale guri.", en:"Demo restaurant in a traditional stone house."}, address:{sq:"Qendra Demo, Gjirokastër", en:"Demo Center, Gjirokastër"}, coords:"40.076° N, 20.139° E", region:"gjirokaster" },
};

/* ---------- 3) STATE ---------- */
let currentLang = "sq";
let activeRegionId = null;
let activeModalTab = "gatime";

const $ = (sel, ctx=document) => ctx.querySelector(sel);
const $all = (sel, ctx=document) => Array.from(ctx.querySelectorAll(sel));
const t = (key) => I18N[currentLang][key] ?? key;
const bi = (obj) => obj ? (obj[currentLang] ?? obj.sq ?? "") : "";

/* Emoji fallback sipas kategorisë — shfaqet VETËM nëse foto përkatëse mungon ose s'ngarkohet dot */
const EMOJI = {
  gatime:"🍽️", veshje:"🧵", valle:"💃", turizem:"🏰", restorante:"🍴", hero:"🦅"
};
function imgOrFallback(path, emoji, cls="card-img"){
  return `<div class="${cls}" data-img-path="${path}" style="background-image:url('${path}')">
    <div class="img-fallback" data-fallback="1">${emoji}</div>
  </div>`;
}
function attachImgFallbacks(container=document){
  // Kontrollon çdo element me data-img-path: nëse foto s'ngarkohet dot, shfaq fallback-in emoji.
  $all("[data-img-path]", container).forEach(el => {
    const path = el.dataset.imgPath;
    if(!path || el.dataset.checked === "1") return;
    el.dataset.checked = "1";
    const test = new Image();
    test.onload = () => el.classList.remove("img-error");
    test.onerror = () => el.classList.add("img-error");
    test.src = path;
  });
}

/* ---------- 4) HARTA SVG ---------- */
function buildMap(){
  const holder = $("#mapHolder");
  const cols = 3, rows = 4;
  const cellW = 96, cellH = 90, gap = 10, margin = 12;
  const vbW = margin*2 + cellW*cols + gap*(cols-1);
  const vbH = margin*2 + cellH*rows + gap*(rows-1);

  let shapes = "";
  REGION_META.forEach(meta => {
    const region = REGIONS[meta.id];
    const x = margin + meta.col * (cellW + gap);
    const y = margin + meta.row * (cellH + gap);
    const cx = x + cellW/2;
    const cy = y + cellH/2;
    shapes += `
      <g class="region-group" data-region="${meta.id}" tabindex="0" role="button" aria-label="${bi(region.name)}">
        <rect class="region-shape" x="${x}" y="${y}" width="${cellW}" height="${cellH}" rx="16"></rect>
        <text class="region-label" x="${cx}" y="${cy+3}">${bi(region.name)}</text>
      </g>`;
  });

  holder.innerHTML = `<svg viewBox="0 0 ${vbW} ${vbH}" xmlns="http://www.w3.org/2000/svg" aria-label="Harta e qarqeve të Shqipërisë">${shapes}</svg>`;

  $all(".region-group", holder).forEach(g => {
    g.addEventListener("click", () => openRegionModal(g.dataset.region));
    g.addEventListener("keydown", (e) => {
      if(e.key === "Enter" || e.key === " "){ e.preventDefault(); openRegionModal(g.dataset.region); }
    });
  });
}
function refreshMapLabels(){
  $all(".region-group").forEach(g => {
    const region = REGIONS[g.dataset.region];
    $(".region-label", g).textContent = bi(region.name);
    g.setAttribute("aria-label", bi(region.name));
  });
}

/* ---------- 5) MODALI I RAJONIT ---------- */
const MODAL_TABS = [
  { id:"gatime", key:"modalTabFood" },
  { id:"veshje", key:"modalTabClothes" },
  { id:"valle", key:"modalTabDance" },
  { id:"turizem", key:"modalTabTourism" },
  { id:"restorante", key:"modalTabRest" },
  { id:"lokacion", key:"modalTabLoc" },
];

function openRegionModal(regionId){
  activeRegionId = regionId;
  activeModalTab = "gatime";
  $all(".region-shape").forEach(r => r.classList.remove("is-active"));
  const group = document.querySelector(`.region-group[data-region="${regionId}"] .region-shape`);
  if(group) group.classList.add("is-active");

  renderModal();
  const overlay = $("#regionModal");
  overlay.classList.add("is-open");
  overlay.setAttribute("aria-hidden","false");
  $("#modalClose").focus();
  document.body.style.overflow = "hidden";
}
function closeRegionModal(){
  const overlay = $("#regionModal");
  overlay.classList.remove("is-open");
  overlay.setAttribute("aria-hidden","true");
  document.body.style.overflow = "";
}
function renderModal(){
  if(!activeRegionId) return;
  const region = REGIONS[activeRegionId];
  $("#modalRegionName").textContent = bi(region.name);
  $("#modalRegionDesc").textContent = bi(region.desc);
  $("#modalRegionLoc").textContent = `📍 ${bi(region.loc)} · ${region.coords}`;

  const tabsEl = $("#modalTabs");
  tabsEl.innerHTML = MODAL_TABS.map(tab => `
    <button class="modal-tab ${tab.id===activeModalTab?"is-active":""}" data-tab="${tab.id}" role="tab" aria-selected="${tab.id===activeModalTab}">${t(tab.key)}</button>
  `).join("");
  $all(".modal-tab", tabsEl).forEach(btn => {
    btn.addEventListener("click", () => { activeModalTab = btn.dataset.tab; renderModal(); });
  });

  const body = $("#modalBody");
  body.innerHTML = renderModalTabContent(region);
  attachImgFallbacks(body);
}
function renderModalTabContent(region){

  if(activeModalTab === "lokacion"){
    const gmaps = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(bi(region.name) + ' Albania')}`;
    return `
      <div class="mini-card">
        <div class="mini-info">
          <h4>${t("location")}</h4>
          <p>${bi(region.loc)}</p>
          <p class="origin">${t("coordinates")}: ${region.coords}</p>
          <a class="map-link" href="${gmaps}" target="_blank" rel="noopener">${t("seeOnMap")} ↗</a>
        </div>
      </div>`;
  }

  const idsWithItems = (ids, dict) => (ids||[]).map(id => [id, dict[id]]).filter(([,v]) => v);

  let entries = [];
  let emoji = EMOJI.gatime;
  let folder = "gatime";
  if(activeModalTab === "gatime"){ entries = idsWithItems(region.gatime, GATIME); emoji = EMOJI.gatime; folder = "gatime"; }
  if(activeModalTab === "veshje"){ entries = idsWithItems(region.veshje, VESHJE); emoji = EMOJI.veshje; folder = "veshje"; }
  if(activeModalTab === "valle"){ entries = idsWithItems(region.valle, VALLE); emoji = EMOJI.valle; folder = "valle"; }
  if(activeModalTab === "turizem"){ entries = idsWithItems(region.turizem, DESTINACIONE); emoji = EMOJI.turizem; folder = "vende"; }
  if(activeModalTab === "restorante"){ entries = idsWithItems(region.restorante, RESTORANTE); emoji = EMOJI.restorante; folder = "restorante"; }

  if(entries.length === 0){
    return `<p class="modal-empty">${t("emptyTab")}</p>`;
  }

  return entries.map(([id, item]) => `
    <div class="mini-card">
      ${imgOrFallback(`images/${folder}/${id}.jpg`, emoji, "mini-thumb")}
      <div class="mini-info">
        <h4>${bi(item.name)}</h4>
        <p>${bi(item.desc)}</p>
        ${item.origin ? `<p class="origin">${bi(item.origin)}</p>` : ""}
        ${item.zone ? `<p class="origin">${bi(item.zone)}</p>` : ""}
        ${item.cuisine ? `<p class="origin">${bi(item.cuisine)} · ${bi(item.city)}</p>` : ""}
      </div>
    </div>
  `).join("");
}

/* ---------- 6) RENDERIM KARTASH (seksionet globale) ---------- */
function renderGatimeGrid(){
  const el = $("#gatimeGrid");
  el.innerHTML = Object.entries(GATIME).map(([id,item]) => `
    <div class="card">
      ${imgOrFallback(`images/gatime/${id}.jpg`, EMOJI.gatime)}
      <div class="card-body">
        <span class="card-tag">${bi(item.origin)}</span>
        <h3>${bi(item.name)}</h3>
        <p>${bi(item.desc)}</p>
      </div>
    </div>
  `).join("");
}
function renderVeshjeGrid(){
  const el = $("#veshjeGrid");
  el.innerHTML = Object.entries(VESHJE).map(([id,item]) => `
    <div class="card">
      ${imgOrFallback(`images/veshje/${id}.jpg`, EMOJI.veshje)}
      <div class="card-body">
        <span class="card-tag">${bi(item.zone)}</span>
        <h3>${bi(item.name)}</h3>
        <p>${bi(item.desc)}</p>
      </div>
    </div>
  `).join("");
}
function renderValleGrid(){
  const el = $("#valleGrid");
  el.innerHTML = Object.entries(VALLE).map(([id,item]) => `
    <div class="card">
      ${imgOrFallback(`images/valle/${id}.jpg`, EMOJI.valle)}
      <div class="card-body">
        <span class="card-tag">${bi(REGIONS[item.region].name)}</span>
        <h3>${bi(item.name)}</h3>
        <p>${bi(item.desc)}</p>
      </div>
    </div>
  `).join("");
}
function renderDestGrid(){
  const el = $("#destGrid");
  el.innerHTML = Object.entries(DESTINACIONE).map(([id,item]) => `
    <div class="card dest-card">
      ${imgOrFallback(`images/vende/${id}.jpg`, EMOJI.turizem)}
      <div class="card-body">
        <h3>${bi(item.name)}</h3>
        <p>${bi(item.desc)}</p>
        <div class="card-foot">
          <span class="card-tag" style="font-weight:600;color:var(--text-soft);text-transform:none;letter-spacing:0;">📍 ${bi(item.loc)}</span>
        </div>
        <button class="btn btn-outline dest-more" data-region="${item.region}" style="margin-top:.4rem;width:fit-content;">${t("seeMore")}</button>
      </div>
    </div>
  `).join("");
  $all(".dest-more", el).forEach(btn => btn.addEventListener("click", () => openRegionModal(btn.dataset.region)));
}
function renderRestGrid(){
  const el = $("#restGrid");
  el.innerHTML = Object.entries(RESTORANTE).map(([id,item]) => {
    const gmaps = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(bi(item.name) + ' ' + bi(item.city) + ' Albania')}`;
    return `
    <div class="card">
      ${imgOrFallback(`images/restorante/${id}.jpg`, EMOJI.restorante)}
      <div class="card-body">
        <span class="demo-badge">${t("demoLabel")}</span>
        <h3>${bi(item.name)}</h3>
        <p>${bi(item.cuisine)} · ${bi(item.city)}</p>
        <p>${bi(item.desc)}</p>
        <p style="font-size:.78rem;color:var(--text-soft);">${bi(item.address)}</p>
        <div class="card-foot">
          <a class="map-link" href="${gmaps}" target="_blank" rel="noopener">${t("seeOnMap")} ↗</a>
        </div>
      </div>
    </div>`;
  }).join("");
}
function renderAll(){
  buildMap();
  renderGatimeGrid();
  renderVeshjeGrid();
  renderValleGrid();
  renderDestGrid();
  renderRestGrid();
  if(activeRegionId) renderModal();
  attachImgFallbacks();
}

/* ---------- 7) KËRKIMI ---------- */
function buildSearchIndex(){
  const idx = [];
  Object.entries(REGIONS).forEach(([id,r]) => idx.push({ type:"region", tag:"Qark", label:bi(r.name), action:()=>openRegionModal(id) }));
  Object.entries(GATIME).forEach(([id,r]) => idx.push({ type:"food", tag:t("tabFood"), label:bi(r.name), action:()=>{ scrollToId("kultura"); switchSubtab("gatimeGrid"); } }));
  Object.entries(VESHJE).forEach(([id,r]) => idx.push({ type:"clothes", tag:t("tabClothes"), label:bi(r.name), action:()=>{ scrollToId("kultura"); switchSubtab("veshjeGrid"); } }));
  Object.entries(VALLE).forEach(([id,r]) => idx.push({ type:"dance", tag:t("tabDance"), label:bi(r.name), action:()=>{ scrollToId("kultura"); switchSubtab("valleGrid"); } }));
  Object.entries(DESTINACIONE).forEach(([id,r]) => idx.push({ type:"dest", tag:t("navDest"), label:bi(r.name), action:()=>scrollToId("destinacione") }));
  Object.entries(RESTORANTE).forEach(([id,r]) => idx.push({ type:"rest", tag:t("navRest"), label:bi(r.name)+" — "+bi(r.city), action:()=>scrollToId("restorante") }));
  return idx;
}
function runSearch(query){
  const resultsEl = $("#searchResults");
  const q = query.trim().toLowerCase();
  if(!q){ resultsEl.innerHTML = `<p class="search-empty">${t("searchTypeHint")}</p>`; return; }
  const idx = buildSearchIndex();
  const matches = idx.filter(item => item.label.toLowerCase().includes(q)).slice(0, 30);
  if(matches.length === 0){ resultsEl.innerHTML = `<p class="search-empty">${t("searchNoResults")}</p>`; return; }
  resultsEl.innerHTML = matches.map((m,i) => `<div class="search-item" data-idx="${i}"><span>${m.label}</span><span class="tag">${m.tag}</span></div>`).join("");
  $all(".search-item", resultsEl).forEach((el,i) => {
    el.addEventListener("click", () => { matches[i].action(); closeSearch(); });
  });
}
function scrollToId(id){
  const el = document.getElementById(id);
  if(el) el.scrollIntoView({ behavior:"smooth" });
}
function switchSubtab(targetId){
  $all(".subtab").forEach(b => b.classList.toggle("is-active", b.dataset.target===targetId));
  $all(".cards-grid").forEach(g => g.style.display = (g.id===targetId ? "grid" : "none"));
}
function openSearch(){
  $("#searchPanel").classList.add("is-open");
  $("#searchToggle").setAttribute("aria-expanded","true");
  runSearch("");
  setTimeout(() => $("#searchInput").focus(), 300);
}
function closeSearch(){
  $("#searchPanel").classList.remove("is-open");
  $("#searchToggle").setAttribute("aria-expanded","false");
  $("#searchInput").value = "";
}

/* ---------- 8) TEMA, GJUHA, NAVBAR, HAMBURGER, SCROLL ---------- */
function applyTheme(theme){
  document.documentElement.setAttribute("data-theme", theme);
  $("#themeIconSun").style.display = theme === "dark" ? "none" : "block";
  $("#themeIconMoon").style.display = theme === "dark" ? "block" : "none";
  try{ localStorage.setItem("folklori-theme", theme); }catch(e){}
}
function initTheme(){
  let saved = "light";
  try{ saved = localStorage.getItem("folklori-theme") || (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"); }catch(e){}
  applyTheme(saved);
  $("#themeToggle").addEventListener("click", () => {
    const cur = document.documentElement.getAttribute("data-theme");
    applyTheme(cur === "dark" ? "light" : "dark");
  });
}

function applyLangToDOM(){
  $all("[data-i18n]").forEach(el => { el.textContent = t(el.dataset.i18n); });
  $all("[data-i18n-placeholder]").forEach(el => { el.setAttribute("placeholder", t(el.dataset.i18nPlaceholder)); });
  document.documentElement.lang = currentLang;
  $all(".lang-opt").forEach(el => el.classList.toggle("is-active", el.dataset.lang === currentLang));
}
function setLang(lang){
  currentLang = lang;
  try{ localStorage.setItem("folklori-lang", lang); }catch(e){}
  applyLangToDOM();
  refreshMapLabels();
  renderAll();
  if($("#searchInput").value) runSearch($("#searchInput").value);
}
function initLang(){
  let saved = "sq";
  try{ saved = localStorage.getItem("folklori-lang") || "sq"; }catch(e){}
  currentLang = saved;
  applyLangToDOM();
  $("#langSwitch").addEventListener("click", () => setLang(currentLang === "sq" ? "en" : "sq"));
}

function initNav(){
  const header = $("#siteHeader");
  const navLinks = $("#navLinks");
  const hamburger = $("#hamburger");

  hamburger.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("is-open");
    hamburger.classList.toggle("is-open", isOpen);
    hamburger.setAttribute("aria-expanded", isOpen);
  });

  $all("[data-scroll]").forEach(link => {
    link.addEventListener("click", (e) => {
      const href = link.getAttribute("href");
      if(href && href.startsWith("#")){
        e.preventDefault();
        scrollToId(href.slice(1));
        navLinks.classList.remove("is-open");
        hamburger.classList.remove("is-open");
        hamburger.setAttribute("aria-expanded","false");
      }
    });
  });

  window.addEventListener("scroll", () => {
    header.style.boxShadow = window.scrollY > 12 ? "0 6px 20px rgba(0,0,0,0.06)" : "none";
  });
}

function initSearch(){
  $("#searchToggle").addEventListener("click", () => {
    $("#searchPanel").classList.contains("is-open") ? closeSearch() : openSearch();
  });
  $("#searchClose").addEventListener("click", closeSearch);
  $("#searchInput").addEventListener("input", (e) => runSearch(e.target.value));
  document.addEventListener("keydown", (e) => { if(e.key === "Escape") closeSearch(); });
}

function initModal(){
  $("#modalClose").addEventListener("click", closeRegionModal);
  $("#regionModal").addEventListener("click", (e) => { if(e.target.id === "regionModal") closeRegionModal(); });
  document.addEventListener("keydown", (e) => { if(e.key === "Escape") closeRegionModal(); });
}

function initSubtabs(){
  $all(".subtab").forEach(btn => {
    btn.addEventListener("click", () => switchSubtab(btn.dataset.target));
  });
}

function initReveal(){
  const targets = $all(".section, .map-wrap");
  targets.forEach(el => el.classList.add("reveal"));
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => { if(entry.isIntersecting){ entry.target.classList.add("is-visible"); io.unobserve(entry.target); } });
  }, { threshold:0.12 });
  targets.forEach(el => io.observe(el));
}

/* ---------- INIT ---------- */
document.addEventListener("DOMContentLoaded", () => {
  $("#year").textContent = new Date().getFullYear();
  initTheme();
  initLang();
  initNav();
  initSearch();
  initModal();
  initSubtabs();
  renderAll();
  initReveal();
});
