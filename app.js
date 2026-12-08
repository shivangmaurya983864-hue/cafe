/* ==========================================================================
   TWO SOULS CAFÉ — CHRISTMAS WONDERLAND (ORADEA, ROMÂNIA)
   Full Interactive Application:
   - Light / Dark Theme Persistence
   - Bilingual RO (Default) / EN Localization
   - Configurable Menu, Specials, Combos, Allergens & Availability
   - Custom Product Modal, Cart Drawer & Order Simulation
   - Customer Reviews with Owner Moderation
   - Interactive FAQ, Lightbox Gallery & Snowfall Controller
   ========================================================================== */

(function () {
  "use strict";

  const STORAGE_KEY = "two_souls_cafe_state_v1";

  const I18N = {
    ro: {
      nav_christmas: "Crăciun",
      nav_menu: "Meniu ▾",
      nav_combo: "Combo",
      nav_about: "Despre Noi",
      nav_gallery: "Galerie",
      nav_contact: "Contact",
      hero_location: "ORADEA • ROMÂNIA",
      hero_title_1: "MAGIA CRĂCIUNULUI,",
      hero_title_2: "SERVITĂ CU DRAGOSTE",
      hero_subtitle:
        "Cafea de specialitate, preparate artizanale și deserturi europene, într-o atmosferă caldă de sărbătoare, creată de Shiva & Kimmy.",
      hero_cta_menu: "DESCOPERĂ MENIUL →",
      hero_cta_specials: "VEZI SPECIALITĂȚILE",
      hero_badge_founders: "Fondat de Shiva ❤️ Kimmy",
      hl_1_title: "Cafea de Specialitate",
      hl_1_sub: "Origine selectată",
      hl_2_title: "Burgeri Artizanali",
      hl_2_sub: "Rețete proprii",
      hl_3_title: "Vafe Belgiene",
      hl_3_sub: "Autentice",
      hl_4_title: "Patiserie Europeană",
      hl_4_sub: "Proaspătă zilnic",
      specials_heading: "Specialități de Crăciun",
      specials_note:
        "Prezentări festive de sezon • Prețuri orientative în Lei (RON), editabile din panoul de administrare",
      menu_eyebrow: "SELECȚIE COMPLETĂ DE SEZON",
      menu_heading: "Meniul Complet de Crăciun",
      menu_subtitle:
        "Explorează toate categoriile noastre — personalizabile și afișate în Lei (RON).",
      menu_search_ph: "Caută cafea, vafe, burgeri, deserturi...",
      combo_eyebrow: "MOMENTE DE ÎMPĂRȚIT ÎN DOI",
      combo_heading: "Experiențe Combo de Crăciun",
      combo_subtitle:
        "Combinații festive create pentru dimineți liniștite și seri de iarnă în Oradea. Prețurile și ofertele sunt configurate de proprietarii cafenelei.",
      about_kicker: "Despre Noi",
      about_title_1: "DOUĂ SUFLETE,",
      about_title_2: "O SINGURĂ CAFENEA",
      about_desc:
        "Two Souls Café este visul nostru comun, fondat de Shiva & Kimmy, în inima orașului Oradea. Un loc unde cafeaua bună, mâncarea delicioasă și atmosfera caldă aduc oamenii mai aproape.",
      about_pillar_1: "Fondatori & Gazde",
      about_pillar_2: "Atmosferă Europeană",
      about_cta: "AFLĂ POVESTEA NOASTRĂ →",
      gallery_eyebrow: "ATMOSFERĂ DE POVESTE",
      gallery_heading: "Galeria de Crăciun",
      gal_1: "Interior festiv & lumini calde",
      gal_2: "Strada de iarnă în Oradea",
      gal_3: "Vafe Belgiene artizanale",
      gal_4: "Cafea de specialitate",
      gal_5: "Arome de turtă dulce",
      gal_6: "Ciocolată caldă cu scorțișoară",
      rev_eyebrow: "GÂNDURI DIN PARTEA OASPEȚILOR",
      rev_heading: "Recenzii & Impresii",
      rev_form_title: "Lasă o impresie",
      rev_form_hint: "Recenziile sunt verificate și aprobate înainte de publicare.",
      rev_name_label: "Numele tău",
      rev_rating_label: "Evaluare",
      rev_msg_label: "Mesajul tău",
      rev_submit: "TRIMITE RECENZIA",
      rev_submitted_ok:
        "Mulțumim! Recenzia ta a fost trimisă spre aprobare și va apărea după moderare.",
      contact_eyebrow: "NE GĂSEȘTI ÎN ORADEA",
      contact_heading: "Contact & Locație",
      contact_addr_lbl: "Adresă",
      contact_hours_lbl: "Program de Crăciun",
      contact_phone_lbl: "Telefon & Email",
      map_unconfigured:
        "Harta Google Maps se activează automat după configurarea adresei exacte din Oradea în panoul Admin.",
      faq_eyebrow: "ÎNTREBĂRI FRECVENTE",
      faq_heading: "Tot ce trebuie să știi",
      bb_tagline: "DOUĂ SUFLETE. UN SINGUR VIS. O SINGURĂ CAFENEA.",
      bb_closing: "Created with Love in Oradea, Romania.",
      footer_rights: "Toate drepturile rezervate.",
      opt_milk: "Preferință lapte / preparare:",
      opt_notes: "Notă specială (opțional):",
      add_to_cart: "ADAUGĂ ÎN COȘ",
      details_btn: "Detalii",
      sold_out: "Indisponibil momentan",
      story_modal_h: "Povestea Two Souls Café — Oradea",
      story_modal_p1:
        "Totul a început dintr-o dorință simplă și sinceră: să creăm în Oradea un loc care să păstreze magia serilor de Crăciun pe tot parcursul iernii.",
      story_modal_p2:
        "Pentru Shiva și Kimmy, fiecare ceașcă de cafea de specialitate, fiecare vafă belgiană aburindă și fiecare lumină caldă din fereastră sunt o invitație de a încetini pasul și de a împărtăși bucuria cu cei dragi.",
      cart_title: "Coșul Tău de Crăciun",
      cart_total: "Total estimat:",
      cart_checkout: "TRIMITE COMANDA LA MASĂ / RIDICARE",
      cart_empty: "Coșul tău este gol. Alege o specialitate de Crăciun!",
      cart_ordered:
        "Mulțumim! Comanda ta orientativă a fost înregistrată. Echipa Two Souls Café te așteaptă cu drag!",
      admin_title: "Administrare Two Souls Café (Configurare Locală)",
      admin_notice:
        "Notă: Modificările sunt salvate local în browserul curent pentru previzualizare și configurare rapidă.",
      admin_tab_prod: "Prețuri & Disponibilitate",
      admin_tab_loc: "Locație & Program",
      admin_tab_rev: "Moderare Recenzii",
      admin_addr: "Adresă exactă în Oradea (activează Google Maps):",
      admin_hours: "Program de funcționare:",
      admin_contact: "Telefon & Email:",
      admin_save: "SALVEAZĂ CONFIGURAREA",
      all_categories: "Toate",
      allergen_prefix: "Informații alergeni: ",
      allergen_unconfirmed:
        "Informațiile exacte privind alergenii se confirmă direct la bar cu echipa noastră.",
      price_unconfigured: "Preț configurabil în Admin",
    },
    en: {
      nav_christmas: "Christmas",
      nav_menu: "Menu ▾",
      nav_combo: "Combo",
      nav_about: "About",
      nav_gallery: "Gallery",
      nav_contact: "Contact",
      hero_location: "ORADEA • ROMANIA",
      hero_title_1: "THE MAGIC OF CHRISTMAS,",
      hero_title_2: "SERVED WITH LOVE",
      hero_subtitle:
        "Specialty coffee, artisanal dishes and European desserts in a warm Christmas atmosphere, created by Shiva & Kimmy.",
      hero_cta_menu: "DISCOVER THE MENU →",
      hero_cta_specials: "VIEW SPECIALS",
      hero_badge_founders: "Founded by Shiva ❤️ Kimmy",
      hl_1_title: "Specialty Coffee",
      hl_1_sub: "Selected origin",
      hl_2_title: "Artisanal Burgers",
      hl_2_sub: "House recipes",
      hl_3_title: "Belgian Waffles",
      hl_3_sub: "Authentic",
      hl_4_title: "European Pastry",
      hl_4_sub: "Fresh daily",
      specials_heading: "Christmas Specials",
      specials_note:
        "Seasonal festive presentations • Proposed display prices in Romanian Lei (RON), editable in Admin",
      menu_eyebrow: "COMPLETE SEASONAL SELECTION",
      menu_heading: "Complete Christmas Menu",
      menu_subtitle:
        "Explore all our categories — customizable and displayed in Romanian Lei (RON).",
      menu_search_ph: "Search coffee, waffles, burgers, desserts...",
      combo_eyebrow: "MOMENTS TO SHARE TOGETHER",
      combo_heading: "Christmas Combo Experiences",
      combo_subtitle:
        "Festive pairings crafted for cozy winter mornings and evenings in Oradea. Prices and offers are configured by the café owners.",
      about_kicker: "About Us",
      about_title_1: "TWO SOULS,",
      about_title_2: "ONE CAFÉ",
      about_desc:
        "Two Souls Café is our shared dream, founded by Shiva & Kimmy in the heart of Oradea. A place where fine coffee, delicious food and a warm festive atmosphere bring people closer.",
      about_pillar_1: "Founders & Hosts",
      about_pillar_2: "European Atmosphere",
      about_cta: "DISCOVER OUR STORY →",
      gallery_eyebrow: "FAIRYTALE ATMOSPHERE",
      gallery_heading: "Christmas Gallery",
      gal_1: "Festive interior & warm lights",
      gal_2: "Winter street in Oradea",
      gal_3: "Artisanal Belgian waffles",
      gal_4: "Specialty coffee",
      gal_5: "Gingerbread notes",
      gal_6: "Cinnamon hot chocolate",
      rev_eyebrow: "WORDS FROM OUR GUESTS",
      rev_heading: "Customer Reviews",
      rev_form_title: "Leave a review",
      rev_form_hint: "Submissions are reviewed and approved before publication.",
      rev_name_label: "Your name",
      rev_rating_label: "Rating",
      rev_msg_label: "Your message",
      rev_submit: "SUBMIT REVIEW",
      rev_submitted_ok:
        "Thank you! Your review has been submitted for moderation and will appear once approved.",
      contact_eyebrow: "VISIT US IN ORADEA",
      contact_heading: "Contact & Location",
      contact_addr_lbl: "Address",
      contact_hours_lbl: "Christmas Hours",
      contact_phone_lbl: "Phone & Email",
      map_unconfigured:
        "Google Maps integration activates automatically once the exact Oradea street address is configured in Admin.",
      faq_eyebrow: "FREQUENTLY ASKED QUESTIONS",
      faq_heading: "Everything You Need to Know",
      bb_tagline: "TWO SOULS. ONE DREAM. ONE CAFÉ.",
      bb_closing: "Created with Love in Oradea, Romania.",
      footer_rights: "All rights reserved.",
      opt_milk: "Milk / preparation preference:",
      opt_notes: "Special note (optional):",
      add_to_cart: "ADD TO CART",
      details_btn: "Details",
      sold_out: "Currently unavailable",
      story_modal_h: "The Story of Two Souls Café — Oradea",
      story_modal_p1:
        "It all began with a simple, heartfelt dream: to create a place in Oradea that preserves the warmth of Christmas evenings all winter long.",
      story_modal_p2:
        "For Shiva and Kimmy, every cup of specialty coffee, every warm Belgian waffle and every glowing window light is an invitation to slow down and share joy with loved ones.",
      cart_title: "Your Christmas Cart",
      cart_total: "Estimated total:",
      cart_checkout: "SEND ORDER FOR TABLE / PICKUP",
      cart_empty: "Your cart is empty. Pick a Christmas special!",
      cart_ordered:
        "Thank you! Your order request has been recorded. The Two Souls Café team welcomes you warmly!",
      admin_title: "Two Souls Café Admin (Local Configuration)",
      admin_notice:
        "Note: Changes are saved locally in this browser for live preview and rapid configuration.",
      admin_tab_prod: "Prices & Availability",
      admin_tab_loc: "Location & Hours",
      admin_tab_rev: "Review Moderation",
      admin_addr: "Exact street address in Oradea (enables Google Maps):",
      admin_hours: "Opening hours:",
      admin_contact: "Phone & Email:",
      admin_save: "SAVE CONFIGURATION",
      all_categories: "All",
      allergen_prefix: "Allergen information: ",
      allergen_unconfirmed:
        "Exact allergen details are confirmed directly at the counter with our staff.",
      price_unconfigured: "Configurable in Admin",
    },
  };

  const CATEGORIES = [
    { id: "Specialty Coffee", ro: "Cafea de Specialitate", en: "Specialty Coffee" },
    { id: "Hot Drinks", ro: "Băuturi Calde", en: "Hot Drinks" },
    { id: "Cold Drinks", ro: "Băuturi Reci", en: "Cold Drinks" },
    { id: "Burgers & Sandwiches", ro: "Burgeri & Sandvișuri", en: "Burgers & Sandwiches" },
    { id: "Breakfast", ro: "Mic Dejun", en: "Breakfast" },
    { id: "Belgian Waffles", ro: "Vafe Belgiene", en: "Belgian Waffles" },
    { id: "Pancakes", ro: "Clătite / Pancakes", en: "Pancakes" },
    { id: "Cakes & Desserts", ro: "Torturi & Deserturi", en: "Cakes & Desserts" },
  ];

  const DEFAULT_PRODUCTS = [
    // 4 Featured Christmas Specials (Exact reference prices & concepts)
    {
      id: "sp-cappuccino",
      featured: true,
      category: "Specialty Coffee",
      nameRo: "Christmas Cappuccino",
      nameEn: "Christmas Cappuccino",
      descRo: "Prezentare festivă caldă de cappuccino cu aromă de iarnă.",
      descEn: "A warm festive cappuccino presentation.",
      price: 16.0,
      available: true,
      allergensRo: "",
      allergensEn: "",
      image: "assets/special-cappuccino.png",
    },
    {
      id: "sp-gingerbread",
      featured: true,
      category: "Specialty Coffee",
      nameRo: "Gingerbread Latte",
      nameEn: "Gingerbread Latte",
      descRo: "Prezentare de latte inspirată de Crăciun și turtă dulce.",
      descEn: "A Christmas-inspired latte presentation.",
      price: 18.0,
      available: true,
      allergensRo: "",
      allergensEn: "",
      image: "assets/special-gingerbread.png",
    },
    {
      id: "sp-hotchoc",
      featured: true,
      category: "Hot Drinks",
      nameRo: "Cinnamon Hot Chocolate",
      nameEn: "Cinnamon Hot Chocolate",
      descRo: "Concept bogat de ciocolată caldă de iarnă cu scorțișoară.",
      descEn: "A rich winter hot chocolate concept.",
      price: 20.0,
      available: true,
      allergensRo: "",
      allergensEn: "",
      image: "assets/special-hotchocolate.png",
    },
    {
      id: "sp-waffles",
      featured: true,
      category: "Belgian Waffles",
      nameRo: "Belgian Christmas Waffles",
      nameEn: "Belgian Christmas Waffles",
      descRo: "Vafe belgiene prezentate cu o estetică festivă de iarnă.",
      descEn: "Belgian waffles presented with a festive winter aesthetic.",
      price: 24.0,
      available: true,
      allergensRo: "",
      allergensEn: "",
      image: "assets/special-waffles.png",
    },
    // Complete Menu Items across all 8 required categories
    {
      id: "m-flatwhite",
      featured: false,
      category: "Specialty Coffee",
      nameRo: "Flat White de Origine",
      nameEn: "Single-Origin Flat White",
      descRo: "Espresso dublu echilibrat cu micro-spumă catifelată.",
      descEn: "Balanced double espresso with velvety micro-foam.",
      price: 15.0,
      available: true,
      allergensRo: "",
      allergensEn: "",
      image: "assets/special-cappuccino.png",
    },
    {
      id: "m-chai",
      featured: false,
      category: "Hot Drinks",
      nameRo: "Spiced Winter Chai Latte",
      nameEn: "Spiced Winter Chai Latte",
      descRo: "Infuzie aromată de ceai condimentat cu lapte cald.",
      descEn: "Aromatic spiced tea infusion with steamed milk.",
      price: 17.0,
      available: true,
      allergensRo: "",
      allergensEn: "",
      image: "assets/special-hotchocolate.png",
    },
    {
      id: "m-iced-caramel",
      featured: false,
      category: "Cold Drinks",
      nameRo: "Iced Winter Caramel Latte",
      nameEn: "Iced Winter Caramel Latte",
      descRo: "Espresso rece servit cu gheață și note fine de caramel.",
      descEn: "Chilled espresso served over ice with subtle caramel notes.",
      price: 18.0,
      available: true,
      allergensRo: "",
      allergensEn: "",
      image: "assets/special-gingerbread.png",
    },
    {
      id: "m-burger",
      featured: false,
      category: "Burgers & Sandwiches",
      nameRo: "Two Souls Signature Burger",
      nameEn: "Two Souls Signature Burger",
      descRo: "Burger artizanal pregătit după rețeta casei, servit cald.",
      descEn: "Artisanal burger crafted with our house recipe, served warm.",
      price: 38.0,
      available: true,
      allergensRo: "",
      allergensEn: "",
      image: "assets/gallery-interior.png",
    },
    {
      id: "m-breakfast",
      featured: false,
      category: "Breakfast",
      nameRo: "Mic Dejun Vienez de Iarnă",
      nameEn: "Viennese Winter Breakfast",
      descRo: "Selecție caldă de dimineață alături de patiserie proaspătă.",
      descEn: "Warm morning selection paired with fresh pastry.",
      price: 32.0,
      available: true,
      allergensRo: "",
      allergensEn: "",
      image: "assets/gallery-interior.png",
    },
    {
      id: "m-waffle-classic",
      featured: false,
      category: "Belgian Waffles",
      nameRo: "Vafă Belgiană Clasică",
      nameEn: "Classic Belgian Waffle",
      descRo: "Vafă crocantă la exterior și pufoasă la interior.",
      descEn: "Crisp on the outside and fluffy on the inside.",
      price: 21.0,
      available: true,
      allergensRo: "",
      allergensEn: "",
      image: "assets/special-waffles.png",
    },
    {
      id: "m-pancakes",
      featured: false,
      category: "Pancakes",
      nameRo: "Clătite Pufoase de Crăciun",
      nameEn: "Fluffy Christmas Pancakes",
      descRo: "Turnuleț de clătite calde cu prezentare festivă.",
      descEn: "Stack of warm pancakes with a festive presentation.",
      price: 25.0,
      available: true,
      allergensRo: "",
      allergensEn: "",
      image: "assets/special-waffles.png",
    },
    {
      id: "m-cake",
      featured: false,
      category: "Cakes & Desserts",
      nameRo: "Tort Festiv al Casei",
      nameEn: "House Festive Cake Slice",
      descRo: "Desert european proaspăt pregătit în vitrina noastră.",
      descEn: "Fresh European dessert from our daily showcase.",
      price: 22.0,
      available: true,
      allergensRo: "",
      allergensEn: "",
      image: "assets/gallery-interior.png",
    },
  ];

  // Note: Combos only display prices/discounts explicitly configured by the café owner
  const DEFAULT_COMBOS = [
    {
      id: "cb-1",
      nameRo: "Coffee + Christmas Dessert",
      nameEn: "Coffee + Christmas Dessert",
      descRo: "O cafea de specialitate la alegere alături de un desert festiv din vitrină.",
      descEn: "Any specialty coffee paired with a festive showcase dessert.",
      price: null,
      discountLabelRo: "",
      discountLabelEn: "",
      image: "assets/special-cappuccino.png",
    },
    {
      id: "cb-2",
      nameRo: "Hot Chocolate + Belgian Waffles",
      nameEn: "Hot Chocolate + Belgian Waffles",
      descRo: "Ciocolată caldă aromată cu scorțișoară și vafe belgiene proaspăt coapte.",
      descEn: "Aromatic cinnamon hot chocolate paired with freshly baked Belgian waffles.",
      price: null,
      discountLabelRo: "",
      discountLabelEn: "",
      image: "assets/special-waffles.png",
    },
    {
      id: "cb-3",
      nameRo: "Winter Breakfast Combo",
      nameEn: "Winter Breakfast Combo",
      descRo: "Mic dejun cald de sezon și băutură fierbinte pentru dimineți în Oradea.",
      descEn: "Warm seasonal breakfast and hot beverage for Oradea mornings.",
      price: null,
      discountLabelRo: "",
      discountLabelEn: "",
      image: "assets/gallery-interior.png",
    },
    {
      id: "cb-4",
      nameRo: "Christmas Sharing Box",
      nameEn: "Christmas Sharing Box",
      descRo: "Cutie festivă de împărțit în doi, pregătită de echipa Shiva & Kimmy.",
      descEn: "Festive sharing box for two, curated by Shiva & Kimmy's team.",
      price: null,
      discountLabelRo: "",
      discountLabelEn: "",
      image: "assets/special-gingerbread.png",
    },
  ];

  const DEFAULT_REVIEWS = [
    {
      id: "r-1",
      author: "Andreea & Mihai",
      rating: 5,
      text: "Atmosferă de poveste în Oradea! Luminițele calde, muzica liniștită și vafele belgiene ne-au făcut seara de decembrie memorabilă.",
      approved: true,
    },
    {
      id: "r-2",
      author: "Radu P.",
      rating: 5,
      text: "Un loc creat cu suflet de Shiva & Kimmy. Cappuccino-ul de Crăciun arată și miroase spectaculos.",
      approved: true,
    },
  ];

  const FAQS = [
    {
      qRo: "Unde este situată Two Souls Café?",
      qEn: "Where is Two Souls Café located?",
      aRo: "Two Souls Café se află în Oradea, România. Adresa exactă și harta interactivă se actualizează direct în secțiunea Contact.",
      aEn: "Two Souls Café is located in Oradea, Romania. The exact street address and interactive map update directly in the Contact section.",
    },
    {
      qRo: "Pot personaliza laptele sau ingredientele băuturilor?",
      qEn: "Can I customize the milk or preparation of my drinks?",
      aRo: "Da! Apasă pe orice produs din meniu pentru a alege varianta de lapte (standard, ovăz, migdale, fără lactoză) și a adăuga o notă pentru barista.",
      aEn: "Yes! Click on any menu item to select your milk preference (standard, oat, almond, lactose-free) and add a note for our barista.",
    },
    {
      qRo: "Prețurile afișate sunt în Lei (RON)?",
      qEn: "Are all displayed prices in Romanian Lei (RON)?",
      aRo: "Da, întregul meniu folosește Lei (RON), iar prețurile și disponibilitatea pot fi actualizate în timp real de către echipa cafenelei.",
      aEn: "Yes, the entire menu uses Romanian Lei (RON), and prices and availability can be updated in real time by the café team.",
    },
    {
      qRo: "Cum pot lăsa o recenzie pe site?",
      qEn: "How can I submit a customer review?",
      aRo: "Poți completa formularul din secțiunea Recenzii. Fiecare mesaj este moderat înainte de publicare pentru a păstra autenticitatea comunității noastre.",
      aEn: "You can fill out the form in the Customer Reviews section. Every submission is moderated prior to publication to keep our community authentic.",
    },
  ];

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        return {
          lang: parsed.lang || "ro",
          theme: parsed.theme || "light",
          snow: typeof parsed.snow === "boolean" ? parsed.snow : true,
          products: Array.isArray(parsed.products) ? parsed.products : DEFAULT_PRODUCTS,
          combos: Array.isArray(parsed.combos) ? parsed.combos : DEFAULT_COMBOS,
          reviews: Array.isArray(parsed.reviews) ? parsed.reviews : DEFAULT_REVIEWS,
          location: parsed.location || {
            address: "",
            hours: "Luni – Duminică: 08:00 – 22:00",
            contact: "+40 700 000 000 • contact@twosoulscafe.ro",
          },
          cart: Array.isArray(parsed.cart) ? parsed.cart : [],
        };
      }
    } catch (e) {
      // Fallback to defaults if storage is unavailable
    }
    return {
      lang: "ro",
      theme: "light",
      snow: true,
      products: DEFAULT_PRODUCTS,
      combos: DEFAULT_COMBOS,
      reviews: DEFAULT_REVIEWS,
      location: {
        address: "",
        hours: "Luni – Duminică: 08:00 – 22:00",
        contact: "+40 700 000 000 • contact@twosoulscafe.ro",
      },
      cart: [],
    };
  }

  let state = loadState();
  let activeCategory = "ALL";
  let searchQuery = "";
  let modalProduct = null;
  let modalQty = 1;

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      // Ignore quota errors
    }
  }

  function formatLei(val) {
    if (typeof val !== "number" || Number.isNaN(val)) {
      return I18N[state.lang].price_unconfigured;
    }
    return val.toFixed(2).replace(".", ",") + " Lei";
  }

  function t(key) {
    return (I18N[state.lang] && I18N[state.lang][key]) || I18N.ro[key] || key;
  }

  // Escape HTML safely for user-submitted reviews/notes
  function createEl(tag, className, text) {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (typeof text === "string") el.textContent = text;
    return el;
  }

  /* ========================================================================
     THEME & LANGUAGE APPLICATION
     ======================================================================== */
  function applyTheme() {
    document.documentElement.setAttribute("data-theme", state.theme);
  }

  function applyLanguage() {
    document.documentElement.lang = state.lang;
    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.lang === state.lang);
    });

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      el.textContent = t(key);
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.getAttribute("data-i18n-placeholder");
      el.setAttribute("placeholder", t(key));
    });

    renderSpecials();
    renderCategoryFilters();
    renderMenuGrid();
    renderCombos();
    renderReviews();
    renderFAQ();
    renderLocation();
    renderCart();
  }

  /* ========================================================================
     RENDERING SECTIONS
     ======================================================================== */
  function buildProductCard(prod) {
    const card = createEl("article", "product-card");
    const thumbWrap = createEl("div", "product-thumb-wrap");
    const img = createEl("img");
    img.src = prod.image;
    img.alt = state.lang === "ro" ? prod.nameRo : prod.nameEn;
    img.loading = "lazy";
    thumbWrap.appendChild(img);

    if (!prod.available) {
      thumbWrap.appendChild(createEl("span", "sold-out-ribbon", t("sold_out")));
    }

    const body = createEl("div", "product-body");
    const title = createEl(
      "h3",
      "product-title",
      state.lang === "ro" ? prod.nameRo : prod.nameEn
    );
    const desc = createEl(
      "p",
      "product-desc",
      state.lang === "ro" ? prod.descRo : prod.descEn
    );
    const priceBadge = createEl("div", "price-badge", formatLei(prod.price));

    const actions = createEl("div", "card-actions");
    const detailsBtn = createEl("button", "btn-card", t("details_btn"));
    detailsBtn.type = "button";
    detailsBtn.addEventListener("click", () => openProductModal(prod));

    const addBtn = createEl("button", "btn-card", "+ " + t("add_to_cart"));
    addBtn.type = "button";
    addBtn.disabled = !prod.available;
    addBtn.addEventListener("click", () => {
      addToCart(prod, 1, "Standard", "");
    });

    actions.append(detailsBtn, addBtn);
    body.append(title, desc, priceBadge, actions);
    card.append(thumbWrap, body);
    return card;
  }

  function renderSpecials() {
    const grid = document.getElementById("specials-grid");
    grid.innerHTML = "";
    state.products
      .filter((p) => p.featured)
      .forEach((prod) => grid.appendChild(buildProductCard(prod)));
  }

  function renderCategoryFilters() {
    const wrap = document.getElementById("category-filters");
    wrap.innerHTML = "";

    const allBtn = createEl("button", "cat-pill", t("all_categories"));
    allBtn.type = "button";
    allBtn.classList.toggle("active", activeCategory === "ALL");
    allBtn.addEventListener("click", () => {
      activeCategory = "ALL";
      renderCategoryFilters();
      renderMenuGrid();
    });
    wrap.appendChild(allBtn);

    CATEGORIES.forEach((cat) => {
      const btn = createEl(
        "button",
        "cat-pill",
        state.lang === "ro" ? cat.ro : cat.en
      );
      btn.type = "button";
      btn.classList.toggle("active", activeCategory === cat.id);
      btn.addEventListener("click", () => {
        activeCategory = cat.id;
        renderCategoryFilters();
        renderMenuGrid();
      });
      wrap.appendChild(btn);
    });
  }

  function renderMenuGrid() {
    const grid = document.getElementById("menu-grid");
    grid.innerHTML = "";
    const q = searchQuery.trim().toLowerCase();

    const filtered = state.products.filter((p) => {
      const catOk = activeCategory === "ALL" || p.category === activeCategory;
      const text = `${p.nameRo} ${p.nameEn} ${p.descRo} ${p.descEn} ${p.category}`.toLowerCase();
      const searchOk = !q || text.includes(q);
      return catOk && searchOk;
    });

    filtered.forEach((prod) => grid.appendChild(buildProductCard(prod)));
  }

  function renderCombos() {
    const grid = document.getElementById("combo-grid");
    grid.innerHTML = "";

    state.combos.forEach((cb) => {
      const card = createEl("article", "combo-card");
      const img = createEl("img");
      img.src = cb.image;
      img.alt = state.lang === "ro" ? cb.nameRo : cb.nameEn;
      img.loading = "lazy";

      const content = createEl("div", "combo-content");
      const top = createEl("div");
      top.appendChild(
        createEl("h3", "", state.lang === "ro" ? cb.nameRo : cb.nameEn)
      );
      top.appendChild(
        createEl("p", "", state.lang === "ro" ? cb.descRo : cb.descEn)
      );

      const bottom = createEl("div", "combo-bottom");
      const badge = createEl("span", "price-badge", formatLei(cb.price));
      bottom.appendChild(badge);

      if (typeof cb.price === "number" && !Number.isNaN(cb.price)) {
        const addBtn = createEl("button", "btn-card", "+ " + t("add_to_cart"));
        addBtn.type = "button";
        addBtn.addEventListener("click", () => addToCart(cb, 1, "Combo", ""));
        bottom.appendChild(addBtn);
      }

      content.append(top, bottom);
      card.append(img, content);
      grid.appendChild(card);
    });
  }

  function renderReviews() {
    const list = document.getElementById("reviews-list");
    list.innerHTML = "";
    const approved = state.reviews.filter((r) => r.approved);

    approved.forEach((rev) => {
      const card = createEl("article", "review-card");
      const top = createEl("div", "review-top");
      top.appendChild(createEl("strong", "", rev.author));
      const stars = "★".repeat(rev.rating) + "☆".repeat(5 - rev.rating);
      top.appendChild(createEl("span", "review-stars", stars));
      card.append(top, createEl("p", "", rev.text));
      list.appendChild(card);
    });
  }

  function renderFAQ() {
    const acc = document.getElementById("faq-accordion");
    acc.innerHTML = "";

    FAQS.forEach((item, idx) => {
      const box = createEl("div", "acc-item");
      const btn = createEl("button", "acc-trigger");
      btn.type = "button";
      btn.setAttribute("aria-expanded", idx === 0 ? "true" : "false");

      const qSpan = createEl("span", "", state.lang === "ro" ? item.qRo : item.qEn);
      const iconSpan = createEl("span", "", idx === 0 ? "−" : "+");
      btn.append(qSpan, iconSpan);

      const panel = createEl(
        "div",
        "acc-panel",
        state.lang === "ro" ? item.aRo : item.aEn
      );
      panel.hidden = idx !== 0;

      btn.addEventListener("click", () => {
        const isOpen = btn.getAttribute("aria-expanded") === "true";
        btn.setAttribute("aria-expanded", String(!isOpen));
        panel.hidden = isOpen;
        iconSpan.textContent = isOpen ? "+" : "−";
      });

      box.append(btn, panel);
      acc.appendChild(box);
    });
  }

  function renderLocation() {
    const addrEl = document.getElementById("display-address");
    const hoursEl = document.getElementById("display-hours");
    const contactEl = document.getElementById("display-contact");
    const mapBox = document.getElementById("map-container");

    const configuredAddr = (state.location.address || "").trim();
    addrEl.textContent = configuredAddr
      ? configuredAddr
      : state.lang === "ro"
      ? "Oradea, Județul Bihor, România (Adresa exactă configurabilă în Admin)"
      : "Oradea, Bihor County, Romania (Exact address configurable in Admin)";

    hoursEl.textContent = state.location.hours;
    contactEl.textContent = state.location.contact;

    mapBox.innerHTML = "";
    if (configuredAddr) {
      const iframe = document.createElement("iframe");
      iframe.title = "Two Souls Café Oradea Google Maps";
      iframe.width = "100%";
      iframe.height = "210";
      iframe.style.border = "0";
      iframe.loading = "lazy";
      iframe.referrerPolicy = "no-referrer-when-downgrade";
      iframe.src =
        "https://www.google.com/maps?q=" +
        encodeURIComponent(configuredAddr) +
        "&output=embed";
      mapBox.appendChild(iframe);
    } else {
      const ph = createEl("div", "map-placeholder");
      ph.append(createEl("span", "", "🗺️"), createEl("p", "", t("map_unconfigured")));
      mapBox.appendChild(ph);
    }
  }

  /* ========================================================================
     PRODUCT MODAL & CART
     ======================================================================== */
  function openProductModal(prod) {
    modalProduct = prod;
    modalQty = 1;
    const modal = document.getElementById("product-modal");
    document.getElementById("modal-prod-img").src = prod.image;
    document.getElementById("modal-prod-img").alt =
      state.lang === "ro" ? prod.nameRo : prod.nameEn;

    const catObj = CATEGORIES.find((c) => c.id === prod.category);
    document.getElementById("modal-prod-cat").textContent = catObj
      ? state.lang === "ro"
        ? catObj.ro
        : catObj.en
      : prod.category;

    document.getElementById("modal-prod-title").textContent =
      state.lang === "ro" ? prod.nameRo : prod.nameEn;
    document.getElementById("modal-prod-desc").textContent =
      state.lang === "ro" ? prod.descRo : prod.descEn;

    const customAllergens =
      state.lang === "ro" ? prod.allergensRo : prod.allergensEn;
    document.getElementById("modal-prod-allergens").textContent =
      t("allergen_prefix") +
      (customAllergens ? customAllergens : t("allergen_unconfirmed"));

    document.getElementById("modal-qty-val").textContent = "1";
    document.getElementById("modal-prod-price").textContent = formatLei(prod.price);
    document.getElementById("opt-notes-input").value = "";

    const addBtn = document.getElementById("modal-add-cart-btn");
    addBtn.disabled = !prod.available;
    modal.hidden = false;
  }

  function addToCart(prod, qty, milk, note) {
    const price = typeof prod.price === "number" ? prod.price : 0;
    const key = `${prod.id}|${milk}|${note}`;
    const existing = state.cart.find((item) => item.key === key);
    if (existing) {
      existing.qty += qty;
    } else {
      state.cart.push({
        key,
        id: prod.id,
        nameRo: prod.nameRo,
        nameEn: prod.nameEn,
        price,
        qty,
        milk,
        note,
      });
    }
    saveState();
    renderCart();
  }

  function renderCart() {
    const container = document.getElementById("cart-items");
    const countBadge = document.getElementById("cart-count");
    const totalEl = document.getElementById("cart-total-val");
    container.innerHTML = "";

    const totalItems = state.cart.reduce((sum, i) => sum + i.qty, 0);
    countBadge.textContent = String(totalItems);

    if (state.cart.length === 0) {
      container.appendChild(createEl("p", "form-hint", t("cart_empty")));
      totalEl.textContent = formatLei(0);
      return;
    }

    let totalAmount = 0;
    state.cart.forEach((item, index) => {
      totalAmount += item.price * item.qty;
      const row = createEl("div", "cart-row");
      const info = createEl("div");
      const title = createEl(
        "strong",
        "",
        `${item.qty}× ${state.lang === "ro" ? item.nameRo : item.nameEn}`
      );
      const metaText = [item.milk, item.note].filter(Boolean).join(" • ");
      const meta = createEl(
        "div",
        "cart-row-meta",
        `${formatLei(item.price * item.qty)}${metaText ? " — " + metaText : ""}`
      );
      info.append(title, meta);

      const remBtn = createEl("button", "btn-card", "✕");
      remBtn.type = "button";
      remBtn.style.flex = "0 0 auto";
      remBtn.addEventListener("click", () => {
        state.cart.splice(index, 1);
        saveState();
        renderCart();
      });

      row.append(info, remBtn);
      container.appendChild(row);
    });

    totalEl.textContent = formatLei(totalAmount);
  }

  /* ========================================================================
     ADMIN PANEL (Configurable Prices, Availability, Combos, Location, Reviews)
     ======================================================================== */
  function renderAdminPanels() {
    const prodPanel = document.getElementById("admin-panel-products");
    prodPanel.innerHTML = "";

    state.products.forEach((p) => {
      const row = createEl("div", "admin-prod-row");
      row.appendChild(createEl("strong", "", `${p.nameRo} (${p.category})`));

      const priceInput = document.createElement("input");
      priceInput.type = "number";
      priceInput.step = "0.50";
      priceInput.min = "0";
      priceInput.value = p.price;
      priceInput.addEventListener("change", () => {
        p.price = parseFloat(priceInput.value) || 0;
        saveState();
        renderSpecials();
        renderMenuGrid();
      });

      const availLabel = createEl("label");
      availLabel.style.display = "flex";
      availLabel.style.alignItems = "center";
      availLabel.style.gap = "0.35rem";
      const chk = document.createElement("input");
      chk.type = "checkbox";
      chk.checked = p.available;
      chk.addEventListener("change", () => {
        p.available = chk.checked;
        saveState();
        renderSpecials();
        renderMenuGrid();
      });
      availLabel.append(chk, document.createTextNode("Activ"));

      row.append(priceInput, availLabel);
      prodPanel.appendChild(row);
    });

    // Combos price config in Admin
    state.combos.forEach((cb) => {
      const row = createEl("div", "admin-prod-row");
      row.appendChild(createEl("strong", "", `Combo: ${cb.nameEn}`));
      const priceInput = document.createElement("input");
      priceInput.type = "number";
      priceInput.step = "1";
      priceInput.min = "0";
      priceInput.placeholder = "RON";
      priceInput.value = typeof cb.price === "number" ? cb.price : "";
      priceInput.addEventListener("change", () => {
        const v = parseFloat(priceInput.value);
        cb.price = Number.isNaN(v) ? null : v;
        saveState();
        renderCombos();
      });
      row.append(priceInput, createEl("span", "form-hint", "Combo RON"));
      prodPanel.appendChild(row);
    });

    // Location form values
    document.getElementById("cfg-address").value = state.location.address || "";
    document.getElementById("cfg-hours").value = state.location.hours || "";
    document.getElementById("cfg-contact").value = state.location.contact || "";

    // Reviews moderation list
    const revPanel = document.getElementById("admin-panel-reviews");
    revPanel.innerHTML = "";
    state.reviews.forEach((rev, idx) => {
      const row = createEl("div", "admin-prod-row");
      row.appendChild(
        createEl("span", "", `${rev.author}: "${rev.text.slice(0, 60)}..."`)
      );
      const toggleBtn = createEl(
        "button",
        "btn-card",
        rev.approved ? "Aprobat ✓" : "Aprobă"
      );
      toggleBtn.type = "button";
      toggleBtn.addEventListener("click", () => {
        rev.approved = !rev.approved;
        saveState();
        renderReviews();
        renderAdminPanels();
      });

      const delBtn = createEl("button", "btn-card", "Șterge");
      delBtn.type = "button";
      delBtn.addEventListener("click", () => {
        state.reviews.splice(idx, 1);
        saveState();
        renderReviews();
        renderAdminPanels();
      });

      row.append(toggleBtn, delBtn);
      revPanel.appendChild(row);
    });
  }

  /* ========================================================================
     LIGHTWEIGHT CANVAS SNOWFALL (Respects Reduced Motion & User Toggle)
     ======================================================================== */
  function initSnowfall() {
    const canvas = document.getElementById("snow-canvas");
    const ctx = canvas.getContext("2d");
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      state.snow = false;
    }

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    window.addEventListener("resize", () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    });

    const flakes = Array.from({ length: 65 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 2.4 + 0.9,
      d: Math.random() * 0.65 + 0.25,
      drift: Math.random() * 0.6 - 0.3,
    }));

    function updateSnowBadge() {
      const badge = document.getElementById("snow-state");
      const btn = document.getElementById("snow-toggle");
      badge.textContent = state.snow ? "ON" : "OFF";
      btn.setAttribute("aria-pressed", String(state.snow));
      canvas.style.display = state.snow ? "block" : "none";
    }

    updateSnowBadge();

    document.getElementById("snow-toggle").addEventListener("click", () => {
      state.snow = !state.snow;
      saveState();
      updateSnowBadge();
    });

    function tick() {
      if (state.snow) {
        ctx.clearRect(0, 0, width, height);
        ctx.fillStyle =
          state.theme === "dark"
            ? "rgba(255, 250, 235, 0.72)"
            : "rgba(214, 172, 84, 0.55)";
        ctx.beginPath();
        for (const f of flakes) {
          ctx.moveTo(f.x, f.y);
          ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
          f.y += f.d;
          f.x += f.drift;
          if (f.y > height) {
            f.y = -5;
            f.x = Math.random() * width;
          }
          if (f.x > width) f.x = 0;
          if (f.x < 0) f.x = width;
        }
        ctx.fill();
      }
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  /* ========================================================================
     EVENT BINDINGS & INITIALIZATION
     ======================================================================== */
  function init() {
    applyTheme();
    applyLanguage();
    initSnowfall();

    // Theme toggle
    document.getElementById("theme-toggle").addEventListener("click", () => {
      state.theme = state.theme === "light" ? "dark" : "light";
      saveState();
      applyTheme();
    });

    // Language switcher
    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.lang = btn.dataset.lang;
        saveState();
        applyLanguage();
      });
    });

    // Mobile nav toggle
    const mobileBtn = document.getElementById("mobile-menu-btn");
    const mainNav = document.getElementById("main-nav");
    mobileBtn.addEventListener("click", () => {
      const open = mainNav.classList.toggle("open");
      mobileBtn.setAttribute("aria-expanded", String(open));
    });

    // Search input
    document.getElementById("menu-search").addEventListener("input", (e) => {
      searchQuery = e.target.value;
      renderMenuGrid();
    });

    // Product modal controls
    document.getElementById("modal-qty-minus").addEventListener("click", () => {
      if (modalQty > 1) {
        modalQty--;
        document.getElementById("modal-qty-val").textContent = String(modalQty);
      }
    });
    document.getElementById("modal-qty-plus").addEventListener("click", () => {
      modalQty++;
      document.getElementById("modal-qty-val").textContent = String(modalQty);
    });
    document.getElementById("modal-add-cart-btn").addEventListener("click", () => {
      if (!modalProduct) return;
      const milk = document.getElementById("opt-milk-select").value;
      const note = document.getElementById("opt-notes-input").value.trim();
      addToCart(modalProduct, modalQty, milk, note);
      document.getElementById("product-modal").hidden = true;
      document.getElementById("cart-drawer").hidden = false;
    });

    // Story modal
    document.getElementById("open-story-modal").addEventListener("click", () => {
      document.getElementById("story-modal").hidden = false;
    });

    // Cart drawer
    document.getElementById("cart-open-btn").addEventListener("click", () => {
      document.getElementById("cart-drawer").hidden = false;
    });
    document.getElementById("cart-close-btn").addEventListener("click", () => {
      document.getElementById("cart-drawer").hidden = true;
    });
    document.getElementById("checkout-btn").addEventListener("click", () => {
      if (state.cart.length === 0) return;
      state.cart = [];
      saveState();
      renderCart();
      document.getElementById("cart-feedback").textContent = t("cart_ordered");
    });

    // Admin modal
    document.getElementById("admin-open-btn").addEventListener("click", () => {
      renderAdminPanels();
      document.getElementById("admin-modal").hidden = false;
    });
    document.querySelectorAll(".admin-tab").forEach((tab) => {
      tab.addEventListener("click", () => {
        document.querySelectorAll(".admin-tab").forEach((tEl) => tEl.classList.remove("active"));
        tab.classList.add("active");
        const target = tab.dataset.adminTab;
        document.getElementById("admin-panel-products").hidden = target !== "products";
        document.getElementById("admin-panel-location").hidden = target !== "location";
        document.getElementById("admin-panel-reviews").hidden = target !== "reviews";
      });
    });

    document.getElementById("location-config-form").addEventListener("submit", (e) => {
      e.preventDefault();
      state.location.address = document.getElementById("cfg-address").value.trim();
      state.location.hours = document.getElementById("cfg-hours").value.trim();
      state.location.contact = document.getElementById("cfg-contact").value.trim();
      saveState();
      renderLocation();
      document.getElementById("admin-modal").hidden = true;
    });

    // Customer review form (queued as approved: false for moderation)
    document.getElementById("review-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const author = document.getElementById("rev-author").value.trim();
      const rating = parseInt(document.getElementById("rev-rating").value, 10) || 5;
      const text = document.getElementById("rev-text").value.trim();
      if (!author || !text) return;

      state.reviews.unshift({
        id: "r-" + Date.now(),
        author,
        rating,
        text,
        approved: false,
      });
      saveState();
      e.target.reset();
      document.getElementById("review-feedback").textContent = t("rev_submitted_ok");
    });

    // Gallery lightbox
    document.querySelectorAll(".gallery-tile").forEach((tile) => {
      tile.addEventListener("click", () => {
        const img = tile.querySelector("img");
        const cap =
          state.lang === "ro"
            ? tile.getAttribute("data-caption-ro")
            : tile.getAttribute("data-caption-en");
        document.getElementById("lightbox-img").src = img.src;
        document.getElementById("lightbox-img").alt = img.alt;
        document.getElementById("lightbox-caption").textContent = cap || "";
        document.getElementById("lightbox-modal").hidden = false;
      });
    });

    // Close modals via buttons, backdrop click, or Escape key
    document.querySelectorAll("[data-close-modal]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-close-modal");
        document.getElementById(id).hidden = true;
      });
    });
    document.querySelectorAll(".modal-backdrop").forEach((backdrop) => {
      backdrop.addEventListener("click", (e) => {
        if (e.target === backdrop) backdrop.hidden = true;
      });
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        document.querySelectorAll(".modal-backdrop").forEach((m) => (m.hidden = true));
        document.getElementById("cart-drawer").hidden = true;
      }
    });

    // Scroll reveal observer
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    document.querySelectorAll(".reveal-up").forEach((el) => observer.observe(el));
  }

  document.addEventListener("DOMContentLoaded", init);
})();
