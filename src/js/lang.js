/*=============== LANGUAGE SWITCHER ===============*/

// Объект со всеми переводами сайта.
// Каждый ключ верхнего уровня — это код языка (en, cs, pl, sk, ua, lv).
// Внутри — пары "ключ: перевод".
// Ключи совпадают с атрибутом data-i18n в HTML-элементах.
const translations = {
  // ===== АНГЛИЙСКИЙ =====
  en: {
    nav_home: "Home",
    nav_about: "About Us",
    nav_catalog: "Catalog",
    nav_partners: "Partners",
    nav_contact: "Contact",

    home_title: "Welcome to RAFTEC",
    home_subtitle: "Your trusted partner in technology solutions.",

    // ===== About =====
    about_title: "About Us",
    about_text:
      "At the beginning of 2024, Revel Solution signed a licensing agreement for the use of the Raftec trademark in Europeancountries. Under this agreement, the Raftec headquarters and Research and Development (R&D) department were relocated to Prague, Czech Republic, which optimized supply chains and improved product availability in European markets. Raftec's production facilities are located in Spain, China, and Turkey. The location of the R&D department in Prague, the heart of the European market with high standards for modern construction, ensures that the products meet the highest standards and the latest market demands. The main markets are Germany, the Baltic countries, Central and Eastern Europe.",

    country_cz: "Czech Republic",
    country_cz_desc:
      "Central European technological hub and main headquarters.",
    country_pl: "Poland",
    country_pl_desc:
      "Largest logistics center and regional infrastructure facility.",
    country_sk: "Slovakia",
    country_sk_desc:
      "Strategic manufacturing partner and localized support base.",
    country_lt: "Lithuania",
    country_lt_desc: "Strategic Baltic hub for Northern European distribution.",
    country_lv: "Latvia",
    country_lv_desc:
      "Key North-European hub for digital transformation consulting.",
    country_ua: "Ukraine",
    country_ua_desc:
      "Major research and software engineering development department.",
    country_ro: "Romania",
    country_ro_desc: "Strategic Eastern European hub for market expansion.",

    // ===== CATALOG =====
    catalog_title: "Our Catalog",
    catalog_text:
      "Explore our wide range of products and services designed to meet your business needs. From cutting-edge software solutions to comprehensive IT consulting, we have what you need to succeed.",

    catalog_item_1: "Collectors and Collector Units",
    catalog_item_2: "Shut-off Valves",
    catalog_item_3: "Radiator valves",
    catalog_item_4: "Threaded Fittings",
    catalog_item_5: "Polymer Piping Systems",
    catalog_item_6: "Polypropylene piping system PP-R",
    catalog_item_7: "Elements of Automation",
    catalog_item_8: "Tools, Fasteners and Consumables",
    badge_new: "New",

    slide_1: "Gold Series Valves",
    slide_2: "Collectors",
    slide_3: "White Series Valves",
    slide_4: "Black Series Valves",
    slide_5: "Yellow Series Valves",
    slide_6: "Sanitary Valves",
    slide_7: "Hoses",
    slide_8: "Push Fittings",
    slide_9: "Threaded Fittings",

    // ===== ABOUT STATS =====
    stat_products: "Product names",
    stat_employees: "Employees",
    stat_history: "Years of history and innovation",
    stat_warranty: "Years warranty",
    stat_up_to: "Up to",

    // ===== PARTNERS =====
    partners_title: "For Partners",
    partners_subtitle:
      "We build long-term, reliable relationships based on mutual trust, innovative technology, and continuous business support.",

    partner_installers_title: "Installers",
    benefit_inst_1: "Premium certified materials",
    benefit_inst_2: "Convenient and fast assembly",
    benefit_inst_3: "24/7 technical hotline support",
    benefit_inst_4: "Professional training workshops",

    partner_designers_title: "Designers",
    benefit_des_1: "Complete BIM and CAD libraries",
    benefit_des_2: "Accurate engineering software data",
    benefit_des_3: "Full ETI certification compliance",
    benefit_des_4: "Direct consulting with R&D desk",

    partner_trading_title: "Trading Companies",
    benefit_trad_1: "Highly profitable partner margins",
    benefit_trad_2: "Stable supply from Prague central hub",
    benefit_trad_3: "Comprehensive marketing materials",
    benefit_trad_4: "Flexible loyalty bonuses & terms",

    partners_cta_text:
      "Join our team of partners and grow your business with us!",
    partners_cta_btn: "Become a Partner",

    // ===== CONTACT АНГЛИЙСКИЙ =====
    contact_title: "Contact Us",
    contact_address: "Rohanské Embankment 693/10, 186 00 Prague",

    // ===== EMAIL-BAR =====
    // EN
    email_general: "General inquiries",
    email_orders: "Orders",
    email_complaints: "Complaints",
    email_support: "Technical support",

    // ===== FORM Write us АНГЛИЙСКИЙ =====
    form_title: "Write us",
    form_label_subject: "Subject *",
    form_opt_commercial: "Commercial information request",
    form_opt_technical: "Technical information request",
    form_opt_collaboration: "Collaboration proposal",
    form_opt_other: "Other requests",
    form_label_first_name: "Name *",
    form_label_last_name: "Surname *",
    form_label_phone: "Phone number *",
    form_label_email: "Email *",
    form_label_message: "Message *",
    form_consent_pre: "I have read and accept the",
    form_consent_link: "Privacy Policy",
    form_submit: "Send Message",

    // ===== FOOTER =====
    company_reg_number: "Company ID: 21698376",
    company_vat_number: "VAT ID: CZ21698376",

    // ===== FOOTER LINKS =====
    useful_links: "Useful Links",
    link_catalog: "Product Catalog",
    link_tech_sheets: "Technical Data Sheets",
    link_certificates: "Certificates",
    link_returns: "Returns and Complaints",
    link_shipping: "Shipping and Payment",

    // ===== FOOTER TEXT =====
    footer_follow: "Follow us on social media:",
    footer_subscribe: "Subscribe to our newsletter:",
    footer_subscribe_placeholder: "Enter your email",
    footer_subscribe_btn: "Subscribe",
    footer_text: "© 2026 RAFTEC. All rights reserved.",
    footer_privacy: "Privacy Policy", // en
    footer_cookie: "Cookie Policy", // en
    footer_cookie_settings: "Cookie Settings", // en
  },

  // ===== ЧЕШСКИЙ =====
  cs: {
    nav_home: "Domů",
    nav_about: "O nás",
    nav_catalog: "Katalog",
    nav_partners: "Partneři",
    nav_contact: "Kontakt",

    home_title: "Vítejte v RAFTEC",
    home_subtitle: "Váš spolehlivý partner v oblasti technologií.",

    // ===== About =====
    about_title: "O nás",
    about_text:
      "Na počátku roku 2024 otevřela společnost Revel Solution s.r.o. vlastník mimo jiné i značky Raftec, své hlavní sídlo v České republice konkrétně v Praze. Toto rozhodnutí ji umožnilo optimalizovat dodavatelský řetězec a zlepšit dostupnost produktů na evropských trzích. Díky umístění obchodního oddělení, vývoje, logistiky a skladu v Praze, se tímto krokem společnost Revel Solution s.r.o. může zaručit za dostupnost širokého sortimentu produktů, rychlého dodání, servisní a marketingové podpory. Dále pak aby veškerý sortiment splňoval nejvyšší standardy a moderní potřeby trhu. K dnešnímu dni jsou produkty Raftec nabízeny v České republice, Slovensku, Polsku, Ukrajině a v pobaltských zemích.",

    country_cz: "Česká republika",
    country_cz_desc:
      "Středoevropský technologický hub a hlavní sídlo společnosti.",
    country_pl: "Polsko",
    country_pl_desc:
      "Největší logistické centrum a regionální infrastrukturní objekt.",
    country_sk: "Slovensko",
    country_sk_desc:
      "Strategický výrobní partner a lokalizovaná základna podpory.",
    country_lt: "Lithuania",
    country_lt_desc: "Strategic Baltic hub for Northern European distribution.",
    country_lv: "Lotyšsko",
    country_lv_desc:
      "Klíčový severoevropský uzel pro konzultace v oblasti digitální transformace.",
    country_ua: "Ukrajina",
    country_ua_desc: "Hlavní oddělení výzkumu a softwarového inženýrství.",
    country_ro: "Rumunsko",
    country_ro_desc: "Strategický východoevropský hub pro expanzi na trh.",

    // ===== CATALOG =====
    catalog_title: "Náš katalog",
    catalog_text:
      "Prozkoumejte naši širokou nabídku produktů a služeb navržených tak, aby splňovaly potřeby vašeho podnikání. Od špičkových softwarových řešení až po komplexní IT poradenství.",

    catalog_item_1: "Kolektory a kolektorové bloky",
    catalog_item_2: "Uzavírací armatury",
    catalog_item_3: "Radiátorové ventily",
    catalog_item_4: "Závitové fitinky",
    catalog_item_5: "Polymerní potrubní systémy",
    catalog_item_6: "Polypropylenový potrubní systém PP-R",
    catalog_item_7: "Prvky automatizace",
    catalog_item_8: "Nářadí, spojovací materiál a spotřební materiál",
    badge_new: "Novinka",

    slide_1: "Kulové kohouty řady Gold",
    slide_2: "Rozdělovače",
    slide_3: "Kulové kohouty řady White",
    slide_4: "Kulové kohouty řady Black",
    slide_5: "Kulové kohouty řady Yellow",
    slide_6: "Sanitární armatury",
    slide_7: "Flexi Hadice",
    slide_8: "PUSH Fitinky",
    slide_9: "Závitové fitinky",

    // ===== ABOUT STATS =====
    stat_products: "Názvů produktů",
    stat_employees: "Zaměstnanců",
    stat_history: "Let historie a inovací",
    stat_warranty: "Let záruky",
    stat_up_to: "Až",

    services_title: "Naše služby",
    services_text:
      "Nabízíme širokou škálu technologických služeb, které pomohou vašemu podnikání prosperovat v digitální době. Od vývoje softwaru po IT poradenství.",

    // ===== PARTNERS =====

    partners_title: "Pro partnery",
    partners_subtitle:
      "Budujeme dlouhodobé a spolehlivé vztahy založené na vzájemné důvěře, inovativních technologiích a neustálé podpoře podnikání.",

    partner_installers_title: "Montážníci",
    benefit_inst_1: "Certifikované materiály prémiové kvality",
    benefit_inst_2: "Pohodlná a rychlá montáž",
    benefit_inst_3: "Nepřetržitá technická podpora 24/7",
    benefit_inst_4: "Profesionální školení a workshopy",

    partner_designers_title: "Projektanti",
    benefit_des_1: "Kompletní knihovny BIM a CAD modelů",
    benefit_des_2: "Přesná inženýrská data pro výpočetní software",
    benefit_des_3: "Plná shoda s certifikací ETI",
    benefit_des_4: "Přímé konzultace s konstrukční kanceláří (R&D)",

    partner_trading_title: "Obchodní společnosti",
    benefit_trad_1: "Vysoce ziskové partnerské marže",
    benefit_trad_2: "Stabilní dodávky z centrálního hubu v Praze",
    benefit_trad_3: "Kompletní balíček marketingových materiálů",
    benefit_trad_4: "Flexibilní bonusové programy a věrnostní podmínky",

    partners_cta_text:
      "Připojte se k našemu týmu partnerů a rozvíjejte své podnikání s námi!",
    partners_cta_btn: "Staňte se partnerem",

    // ===== CONTACT ЧЕШСКИЙ =====
    contact_title: "Kontaktujte nás",
    contact_address: "Rohanské nábřeží 693/10, 186 00 Praha",
    //contact_text:
    //  "Máte otázky nebo chcete vědět více o našich službách? Ozvěte se nám!",
    // ===== EMAIL-BAR =====
    // CZ
    email_general: "Obecné dotazy",
    email_orders: "Objednávky",
    email_complaints: "Reklamace",
    email_support: "Technická podpora",

    // ===== FORM ЧЕШСКИЙ =====

    form_title: "Napište nám",
    form_label_subject: "Předmět *",
    form_opt_commercial: "Žádost o obchodní informace",
    form_opt_technical: "Žádost o technické informace",
    form_opt_collaboration: "Návrh spolupráce",
    form_opt_other: "Jiné dotazy",
    form_label_first_name: "Jméno *",
    form_label_last_name: "Příjmení *",
    form_label_phone: "Telefonní číslo *",
    form_label_email: "E-mail *",
    form_label_message: "Zpráva *",
    form_consent_pre: "Přečetl jsem si a souhlasím se",
    form_consent_link: "Zásadami ochrany osobních údajů",
    form_submit: "Odeslat zprávu",

    // ===== FOOTER =====

    company_reg_number: "IČO: 21698376",
    company_vat_number: "DIČ: CZ21698376",

    // ===== FOOTER LINKS =====
    useful_links: "Užitečné odkazy",
    link_catalog: "Katalog produktů",
    link_tech_sheets: "Technické listy",
    link_certificates: "Certifikáty",
    link_returns: "Vrácení zboží a reklamace",
    link_shipping: "Doprava a platba",

    // ===== FOOTER TEXT =====
    footer_follow: "Sledujte nás na sociálních sítích:",
    footer_subscribe: "Přihlaste se k odběru novinek:",
    footer_subscribe_btn: "Odebírat",
    footer_subscribe_placeholder: "Zadejte svůj e-mail",

    footer_text: "© 2026 RAFTEC. Všechna práva vyhrazena.",
    footer_privacy: "Zásady ochrany osobních údajů", // cs
    footer_cookie: "Zásady používání cookies", // cs
    footer_cookie_settings: "Nastavení cookies", // cs
  },

  // ===== ПОЛЬСКИЙ =====
  pl: {
    nav_home: "Strona główna",
    nav_about: "O nas",
    nav_catalog: "Katalog",
    nav_partners: "Partnery",
    nav_contact: "Kontakt",

    home_title: "Witamy w RAFTEC",
    home_subtitle: "Twój zaufany partner w rozwiązaniach technologicznych.",

    // ===== About =====
    about_title: "O nas",
    about_text:
      "Na początku 2024 roku firma Revel Solution podpisała umowę licencyjną na korzystanie z marki Raftec w krajach Europy. W ramach tej umowy siedziba główna oraz dział badań i rozwoju (R&D) Raftec zostały przeniesione do Pragi (Czechy), co pozwoliło zoptymalizować łańcuchy logistyczne i poprawić dostępność produktów na rynkach europejskich. Moce produkcyjne marki Raftec znajdują się w Hiszpanii, Chinach i Turcji. Dzięki lokalizacji działu rozwoju w Pradze – sercu europejskiego rynku z wysokimi wymaganiami wobec nowoczesnego budownictwa – zapewniona jest zgodność produktów z najwyższymi standardami i aktualnymi potrzebami rynku. Główne rynki zbytu to Niemcy, kraje bałtyckie, Europa Środkowa i Wschodnia.",

    country_cz: "Czechy",
    country_cz_desc:
      "Centralnoeuropejski hub technologiczny i główna siedziba firmy.",
    country_pl: "Polska",
    country_pl_desc:
      "Największe centrum logistyczne i regionalny obiekt infrastruktury.",
    country_sk: "Słowacja",
    country_sk_desc:
      "Strategiczny partner produkcyjny i lokalna baza wsparcia.",
    country_lt: "Litwa",
    country_lt_desc:
      "Strategiczne centrum bałtyckie dla dystrybucji w Europie Północnej.",
    country_lv: "Łotwa",
    country_lv_desc:
      "Kluczowy hub północnoeuropejski w zakresie doradztwa ds. transformacji cyfrowej.",
    country_ua: "Ukraina",
    country_ua_desc:
      "Główny departament badań i rozwoju inżynierii oprogramowania.",
    country_ro: "Rumunia",
    country_ro_desc:
      "Strategiczny hub w Europie Wschodniej dla ekspansji rynkowej.",

    // ===== CATALOG =====
    catalog_title: "Nasz katalog",
    catalog_text:
      "Poznaj naszą szeroką gamę produktów i usług zaprojektowanych z myślą o potrzebach Twojej firmy. Od najnowocześniejszych rozwiązań programowych po kompleksowe doradztwo IT.",

    catalog_item_1: "Kolektory i zestawy kolektorowe",
    catalog_item_2: "Zawory odcinające",
    catalog_item_3: "Zawory grzejnikowe",
    catalog_item_4: "Złączki gwintowane",
    catalog_item_5: "Systemy rur polimerowych",
    catalog_item_6: "System rur polipropylenowych PP-R",
    catalog_item_7: "Elementy automatyki",
    catalog_item_8: "Narzędzia, elementy mocujące i materiały eksploatacyjne",
    badge_new: "Nowość",

    slide_1: "Zawory kulowe serii Gold",
    slide_2: "Rozdzielacze",
    slide_3: "Zawory kulowe serii White",
    slide_4: "Zawory kulowe serii Black",
    slide_5: "Zawory kulowe serii Yellow",
    slide_6: "Armatura sanitarna",
    slide_7: "Elastyczne Węże",
    slide_8: "Złączki Push",
    slide_9: "Złączki gwintowane",

    // ===== ABOUT STATS =====
    stat_products: "Nazw produktów",
    stat_employees: "Pracowników",
    stat_history: "Lat historii i innowacji",
    stat_warranty: "Lat gwarancji",
    stat_up_to: "Do",

    services_title: "Nasze usługi",
    services_text:
      "Oferujemy szeroki zakres usług technologicznych, które pomogą Twojej firmie prosperować w erze cyfrowej. Od tworzenia oprogramowania po doradztwo IT.",

    // ===== PARTNERS =====

    partners_title: "Dla partnerów",
    partners_subtitle:
      "Budujemy długofalowe, niezawodne relacje oparte na wzajemnym zaufaniu, innowacyjnych technologiach i stałym wsparciu biznesowym.",

    partner_installers_title: "Instalatorzy",
    benefit_inst_1: "Certyfikowane materiały klasy premium",
    benefit_inst_2: "Wygodny i szybki montaż",
    benefit_inst_3: "Całodobowa infolinia wsparcia technicznego 24/7",
    benefit_inst_4: "Profesjonalne warsztaty szkoleniowe",

    partner_designers_title: "Projektanci",
    benefit_des_1: "Kompletne biblioteki modeli BIM i CAD",
    benefit_des_2:
      "Dokładne dane inżynieryjne dla oprogramowania obliczeniowego",
    benefit_des_3: "Pełna zgodność z certyfikacją ETI",
    benefit_des_4: "Bezpośrednie konsultacje z biurem konstrukcyjnym (R&D)",

    partner_trading_title: "Firmy handlowe",
    benefit_trad_1: "Wysoce zyskowne marże partnerskie",
    benefit_trad_2: "Stabilne dostawy z centralnego hubu w Pradze",
    benefit_trad_3: "Kompleksowe materiały marketingowe",
    benefit_trad_4: "Elastyczne programy bonusowe i warunki lojalnościowe",

    partners_cta_text:
      "Dołącz do naszego zespołu partnerów i rozwijaj swój biznes razem z nami!",
    partners_cta_btn: "Zostań partnerem",

    // ===== CONTACT =====
    contact_title: "Skontaktuj się z nami",
    contact_address: "Rohanské nadrzeże 693/10, 186 00 Praga",

    //  "Masz pytania lub chcesz dowiedzieć się więcej o naszych usługach? Skontaktuj się z nami!",

    // ===== EMAIL-BAR =====

    email_general: "Ogólne zapytania",
    email_orders: "Zamówienia",
    email_complaints: "Reklamacje",
    email_support: "Wsparcie techniczne",

    // ===== ПОЛЬСКИЙ =====
    form_title: "Napisz do nas",
    form_label_subject: "Temat *",
    form_opt_commercial: "Zapytanie o informacje handlowe",
    form_opt_technical: "Zapytanie o informacje techniczne",
    form_opt_collaboration: "Propozycja współpracy",
    form_opt_other: "Inne zapytania",
    form_label_first_name: "Imię *",
    form_label_last_name: "Nazwisko *",
    form_label_phone: "Numer telefonu *",
    form_label_email: "E-mail *",
    form_label_message: "Wiadomość *",
    form_consent_pre: "Przeczytałem i akceptuję",
    form_consent_link: "Politykę prywatności",
    form_submit: "Wyślij wiadomość",

    // ===== FOOTER =====

    company_reg_number: "REGON: 21698376",
    company_vat_number: "NIP: CZ21698376",

    // ===== FOOTER LINKS =====
    useful_links: "Przydatne linki",
    link_catalog: "Katalog produktów",
    link_tech_sheets: "Karty techniczne",
    link_certificates: "Certyfikaty",
    link_returns: "Zwroty и reklamacje",
    link_shipping: "Wysyłka i płatność",

    // ===== FOOTER TEXT =====
    footer_follow: "Śledź nas na mediach społecznych:",
    footer_subscribe: "Zapisz się do naszego newslettera:",
    footer_subscribe_placeholder: "Wprowadź swój e-mail",
    footer_subscribe_btn: "Zapisz się",
    footer_text: "© 2026 RAFTEC. Wszelkie prawa zastrzeżone.",
    footer_privacy: "Polityka prywatności", // pl
    footer_cookie: "Zasady korzystania z plików cookie", // pl
    footer_cookie_settings: "Ustawienia plików cookie", // pl
  },

  // ===== СЛОВАЦКИЙ =====
  sk: {
    nav_home: "Domov",
    nav_about: "O nás",
    nav_catalog: "Katalóg",
    nav_partners: "Partneři",
    nav_contact: "Kontakt",

    home_title: "Vitajte v RAFTEC",
    home_subtitle: "Váš spoľahlivý partner v oblasti technológií.",

    // ===== About =====
    about_title: "O nás",
    about_text:
      "Na začiatku roka 2024 spoločnosť Revel Solution podpísala licenčnú zmluvu na používanie ochrannej známky Raftec v krajinách Európy. V rámci tejto dohody bolo sídlo a oddelenie výskumu a vývoja (R&D) značky Raftec presunuté do Prahy (Česká republika), čo umožnilo optimalizovať dodávateľské reťazce a zlepšiť dostupnosť produktov na európskych trhoch. Výrobné kapacity značky Raftec sa nachádzajú v Španielsku, Číne a Turecku. Vďaka umiestneniu vývojového oddelenia v Prahe, v centre európskeho trhu s vysokými nárokmi na moderné stavebníctvo, je zabezpečená zhoda produktov s najvyššími štandardmi a aktuálnymi potrebami trhu. Hlavnými odbytovými trhmi sú Nemecko, pobaltské krajiny a krajiny strednej a východnej Európy.",

    country_cz: "Česká republika",
    country_cz_desc:
      "Stredoeurópsky technologický hub a hlavné sídlo spoločnosti.",
    country_pl: "Poľsko",
    country_pl_desc:
      "Najväčšie logistické centrum a regionálny infraštruktúrny objekt.",
    country_sk: "Slovensko",
    country_sk_desc:
      "Strategický výrobný partner a lokalizovaná základňa podpory.",
    country_lt: "Litva",
    country_lt_desc: "Strategický baltský uzol pre severoeurópsku distribúciu.",
    country_lv: "Lotyšsko",
    country_lv_desc:
      "Kľúčový severoeurópsky uzol pre konzultácie v oblasti digitálnej transformácie.",
    country_ua: "Ukrajina",
    country_ua_desc: "Hlavné oddelenie výskumu a softvérového inžinierstva.",
    country_ro: "Rumunsko",
    country_ro_desc: "Strategický východoeurópsky hub pre expanziu na trh.",

    // ===== CATALOG =====
    catalog_title: "Náš katalóg",
    catalog_text:
      "Preskúmajte našu širokú ponuku produktov a služieb navrhnutých tak, aby spĺňali potreby vášho podnikania. Od špičkových softvérových riešení až po komplexné IT poradenstvo.",

    catalog_item_1: "Kolektory a kolektorové bloky",
    catalog_item_2: "Uzatváracie armatúry",
    catalog_item_3: "Radiátorové ventily",
    catalog_item_4: "Závitové fitingy",
    catalog_item_5: "Polymérové potrubné systémy",
    catalog_item_6: "Polypropylénový potrubný systém PP-R",
    catalog_item_7: "Prvky automatizácie",
    catalog_item_8: "Náradie, spojovací materiál a spotrebný materiál",
    badge_new: "Novinka",

    slide_1: "Guľové ventily řady Gold",
    slide_2: "Rozdeľovače",
    slide_3: "Guľové ventily řady White",
    slide_4: "Guľové ventily řady Black",
    slide_5: "Guľové ventily řady Yellow",
    slide_6: "Sanitární armatury",
    slide_7: "Flexi Hadice",
    slide_8: "Push Fitinky",
    slide_9: "Závitové fitinky",

    // ===== ABOUT STATS =====
    stat_products: "Názvov produktov",
    stat_employees: "Zamestnancov",
    stat_history: "Rokov histórie a inovácií",
    stat_warranty: "Rokov záruky",
    stat_up_to: "Až",

    // ===== PARTNERS =====

    partners_title: "Pre partnerov",
    partners_subtitle:
      "Budujeme dlhodobé a spoľahlivé vzťahy založené na vzájomnej dôvere, inovativných technológiách a neustálej podpore podnikania.",

    partner_installers_title: "Montážnici",
    benefit_inst_1: "Certifikované materiály prémiovej kvality",
    benefit_inst_2: "Pohodlná a rýchla montáž",
    benefit_inst_3: "Nepretržitá technická podpora 24/7",
    benefit_inst_4: "Profesionálne školenia a workshopy",

    partner_designers_title: "Projektanti",
    benefit_des_1: "Kompletné knižnice BIM a CAD modelov",
    benefit_des_2: "Presné inžinierske dáta pre výpočtový softvér",
    benefit_des_3: "Plná zhoda s certifikáciou ETI",
    benefit_des_4: "Priame konzultácie s konštrukčnou kanceláriou (R&D)",

    partner_trading_title: "Obchodné spoločnosti",
    benefit_trad_1: "Vysoko ziskové partnerské marže",
    benefit_trad_2: "Stabilné dodávky z centrálneho hubu v Praze",
    benefit_trad_3: "Kompletný balíček marketingových materiálov",
    benefit_trad_4: "Flexibilné bonusové programy a vernostné podmienky",

    partners_cta_text:
      "Pripojte sa k nášmu tímu partnerov a rozvíjajte svoje podnikanie s nami!",
    partners_cta_btn: "Staňte se partnerom",

    // ===== CONTACT  =====

    contact_title: "Kontaktujte nás",
    contact_address: "Rohanské nábrežie 693/10, 186 00 Praha",

    //contact_text:
    //  "Máte otázky alebo chcete vedieť viac o našich službách? Ozvite sa nám!",

    // ===== EMAIL-BAR =====
    // SK
    email_general: "Všeobecné otázky",
    email_orders: "Objednávky",
    email_complaints: "Reklamácie",
    email_support: "Technická podpora",

    // ===== СЛОВАЦКИЙ =====
    form_title: "Napíšte nám",
    form_label_subject: "Predmet *",
    form_opt_commercial: "Žiadosť o obchodné informácie",
    form_opt_technical: "Žiadosť o technické informácie",
    form_opt_collaboration: "Návrh na spoluprácu",
    form_opt_other: "Iné požiadavky",
    form_label_first_name: "Meno *",
    form_label_last_name: "Priezvisko *",
    form_label_phone: "Telefónne číslo *",
    form_label_email: "E-mail *",
    form_label_message: "Správa *",
    form_consent_pre: "Prečítal som si a súhlasím so",
    form_consent_link: "Zásadami ochrany osobných údajov",
    form_submit: "Odoslať správu",

    // ===== FOOTER =====

    company_reg_number: "IČO: 21698376",
    company_vat_number: "IČ DPH: CZ21698376",

    // ===== FOOTER LINKS =====
    useful_links: "Užitočné odkazy",
    link_catalog: "Katalóg produktov",
    link_tech_sheets: "Technické listy",
    link_certificates: "Certifikáty",
    link_returns: "Vrátenie tovaru a reklamácie",
    link_shipping: "Doprava a platba",

    // ===== FOOTER TEXT =====
    footer_follow: "Sledujte nás na sociálních sítích:",
    footer_subscribe: "Prihláste sa na odber noviniek:",
    footer_subscribe_btn: "Odoberať",
    footer_subscribe_placeholder: "Zadajte svoj e-mail",

    footer_text: "© 2026 RAFTEC. Všetky práva vyhradené.",
    footer_privacy: "Zásady ochrany osobních údajů", // cs
    footer_cookie: "Zásady používání cookies", // cs
    footer_cookie_settings: "Nastavení cookies", // cs
  },

  // ===== УКРАИНСКИЙ =====
  ua: {
    nav_home: "Головна",
    nav_about: "Про нас",
    nav_catalog: "Каталог",
    nav_partners: "Партнерам",
    nav_contact: "Контакти",

    home_title: "Ласкаво просимо до RAFTEC",
    home_subtitle: "Ваш надійний партнер у сфері технологій.",

    // ===== About =====
    about_title: "Про нас",
    about_text:
      "Компанія Revel Solution на початку 2024 року підписала ліцензійний договір на використання торгової марки Raftec в країнах Європи. У рамках цієї угоди штаб-квартира та відділ досліджень і розробок (R&D) Raftec були перенесені до Праги (Чехія), що дозволило оптимізувати логістичні ланцюги постачання і поліпшити доступність продукції на європейських ринках. Виробничі потужності ТМ Raftec знаходяться в Іспанії, Китаї та Туреччині. Завдяки розташуванню відділу розробки у Празі, що є серцем європейського ринку з високими вимогами до сучасного будівництва, гарантується відповідність продукції найвищим стандартам та актуальним потребам ринку. Основними ринками збуту є Німеччина, країни Балтії, Центральна та Східна Європа.",

    country_cz: "Чехія",
    country_cz_desc:
      "Центральноєвропейський технологічний хаб та головний офіс.",
    country_pl: "Польща",
    country_pl_desc:
      "Найбільший логістичний центр та регіональний інфраструктурний об'єкт.",
    country_sk: "Словаччина",
    country_sk_desc:
      "Стратегічний виробничий партнер та локалізована база підтримки.",
    country_lt: "Литва",
    country_lt_desc:
      "Стратегічний балтійський хаб для розподілу в Північній Європі.",
    country_lv: "Латвія",
    country_lv_desc:
      "Ключовий північноєвропейський хаб для консалтингу цифрових трансформацій.",
    country_ua: "Україна",
    country_ua_desc:
      "Головний департамент наукових досліджень та інженерної розробки ПЗ.",
    country_ro: "Румунія",
    country_ro_desc:
      "Стратегічний східноєвропейський хаб для розширення ринку.",

    // ===== CATALOG =====
    catalog_title: "Наш каталог",
    catalog_text:
      "Ознайомтеся з нашим широким асортиментом продуктів і послуг, розроблених для потреб вашого бізнесу. Від передових програмних рішень до комплексного IT-консалтингу.",

    catalog_item_1: "Колектори та колекторні блоки",
    catalog_item_2: "Запірна арматура",
    catalog_item_3: "Радіаторна арматура",
    catalog_item_4: "Різьбові фітинги",
    catalog_item_5: "Полімерні трубопровідні системи",
    catalog_item_6: "Поліпропіленова трубопровідна система PP-R",
    catalog_item_7: "Елементи автоматики",
    catalog_item_8: "Інструмент, кріплення та витратні матеріали",
    badge_new: "Новинка",

    slide_1: "Крани серії Gold",
    slide_2: "Колектори",
    slide_3: "Крани серії White",
    slide_4: "Крани серії Black",
    slide_5: "Крани серії Yellow",
    slide_6: "Приладові крани",
    slide_7: "Шланги",
    slide_8: "Push-фітинги",
    slide_9: "Різьбові фітинги",

    // ===== ABOUT STATS =====
    stat_products: "Найменувань продукції",
    stat_employees: "Співробітників",
    stat_history: "Років історії та інновацій",
    stat_warranty: "Років гарантії",
    stat_up_to: "До",

    // ===== PARTNERS =====

    partners_title: "Партнерам",
    partners_subtitle:
      "Ми будуємо довгострокові, надійні відносини, засновані на взаємній довірі, інноваційних технологіях та постійній підтримці бізнесу.",

    partner_installers_title: "Монтажники",
    benefit_inst_1: "Сертифіковані матеріали преміум-класу",
    benefit_inst_2: "Зручний та швидкий монтаж",
    benefit_inst_3: "Цілодобова технічна підтримка 24/7",
    benefit_inst_4: "Професійні навчальні воркшопи",

    partner_designers_title: "Проектувальники",
    benefit_des_1: "Повні бази бібліотек BIM та CAD",
    benefit_des_2: "Точні інженерні дані для розрахункового ПЗ",
    benefit_des_3: "Повна відповідність сертифікації ETI",
    benefit_des_4: "Прямі консультації з конструкторським бюро (R&D)",

    partner_trading_title: "Торгові компанії",
    benefit_trad_1: "Високодохідна маржинальність для партнерів",
    benefit_trad_2: "Стабільні поставки з центрального хабу в Празі",
    benefit_trad_3: "Повний комплекс маркетингових матеріалів",
    benefit_trad_4: "Гнучкі бонусні програми та умови лояльності",

    partners_cta_text:
      "Приєднуйтесь до нашої команди партнерів та розвивайте свій бізнес разом з нами!",
    partners_cta_btn: "Стати партнером",

    // ===== CONTACT  =====

    contact_title: "Зв'яжіться з нами",
    contact_address: "Роганська набережна 693/10, 186 00 Прага",

    //contact_text:
    //  "Маєте питання або хочете дізнатися більше про наші послуги? Напишіть нам!",

    // ===== EMAIL-BAR =====
    // UA
    email_general: "Загальні запити",
    email_orders: "Замовлення",
    email_complaints: "Скарги",
    email_support: "Технічна підтримка",

    // ===== УКРАИНСКИЙ =====
    form_title: "Напишіть нам",
    form_label_subject: "Тема *",
    form_opt_commercial: "Запит комерційної інформації",
    form_opt_technical: "Запит технічної інформації",
    form_opt_collaboration: "Пропозиція співпраці",
    form_opt_other: "Інші запити",
    form_label_first_name: "Ім'я *",
    form_label_last_name: "Прізвище *",
    form_label_phone: "Номер телефону *",
    form_label_email: "Email *",
    form_label_message: "Повідомлення *",
    form_consent_pre: "Я прочитав і приймаю",
    form_consent_link: "Політику конфіденційності",
    form_submit: "Надіслати повідомлення",

    // ===== FOOTER =====

    company_reg_number: "Реєстраційний номер: 21698376",
    company_vat_number: "ПДВ номер: CZ21698376",

    // ===== FOOTER LINKS =====
    useful_links: "Корисні посилання",
    link_catalog: "Каталог продукції",
    link_tech_sheets: "Технічні паспорти",
    link_certificates: "Сертифікати",
    link_returns: "Повернення товару та рекламації",
    link_shipping: "Доставка та оплата",

    // ===== FOOTER TEXT =====
    footer_follow: "Слідкуйте за нами:",
    footer_subscribe: "Підпишіться на нашу розсилку новин:",
    footer_subscribe_btn: "Підписатися",
    footer_subscribe_placeholder: "Введіть свій e-mail",

    footer_text: "© 2026 RAFTEC. Усі права захищені.",
    footer_privacy: "Політика конфіденційності", // ua
    footer_cookie: "Політика файлів cookie", // ua
    footer_cookie_settings: "Налаштування файлів cookie", // ua
  },

  // ===== Литва =====

  lt: {
    nav_home: "Pradžia",
    nav_about: "Apie mus",
    nav_catalog: "Katalogas",
    nav_partners: "Partnery",
    nav_contact: "Kontaktai",

    home_title: "Sveiki atvykę į RAFTEC",
    home_subtitle: "Jūsų patikimas partneris technologijų srityje.",

    // ===== About =====
    about_title: "Apie mus",
    about_text:
      "Įmonė „Revel Solution“ 2024 metų pradžioje pasirašė licencinę sutartį dėl prekės ženklo „Raftec“ naudojimo Europos šalyse. Pagal šį susitarimą „Raftec“ būstinė bei tyrimų ir plėtros (R&D) skyrius buvo perkelti į Prahą (Čekija), o tai leido optimizuoti logistikos tiekimo grandines ir pagerinti produktų prieinamumą Europos rinkose. „Raftec“ gamybos pajėgumai sutelkti Ispanijoje, Kinijoje ir Turkijoje. Kadangi plėtros skyrius įsikūręs Prahoje – Europos rinkos širdyje, kur keliami itin aukšti reikalavimai šiuolaikinei statybai – užtikrinamas produktų atitikimas aukščiausiems standartams bei aktualiems rinkos poreikiams. Pagrindinės pardavimo rinkos yra Vokietija, Baltijos šalys, Centrinė ir Rytų Europa.",

    country_cz: "Čekija",
    country_cz_desc:
      "Centrinės Europos technologijų centras ir pagrindinis biuras.",
    country_pl: "Lenkija",
    country_pl_desc:
      "Didžiausias logistikos centras ir regioninės infrastruktūros objektas.",
    country_sk: "Slovakija",
    country_sk_desc:
      "Strateginis gamybos partneris ir lokalizuota palaikymo bazė.",
    country_lt: "Lietuva",
    country_lt_desc:
      "Strateginis Baltijos šalių centras paskirstymui Šiaurės Europoje.",
    country_lv: "Latvija",
    country_lv_desc:
      "Esminis Šiaurės Europos skaitmeninių transformacijų konsultacijų centras.",
    country_ua: "Ukraina",
    country_ua_desc:
      "Pagrindinis mokslinių tyrimų ir programinės įrangos inžinerijos departamentas.",
    country_ro: "Rumunija",
    country_ro_desc:
      "Strateginis Vidurio ir Rytų Europos centras rinkos plėtrai.",

    // ===== CATALOG =====
    catalog_title: "Mūsų katalogas",
    catalog_text:
      "Susipažinkite su mūsų plačiu produktų ir paslaugų asortimentu, pritaikytu jūsų verslo poreikiams. Nuo pažangių programinės įrangos sprendimų iki kompleksinių IT konsultacijų.",

    catalog_item_1: "Kolektoriai ir kolektorių blokai",
    catalog_item_2: "Uždarymo sklendės",
    catalog_item_3: "Radiatorių armatūra",
    catalog_item_4: "Sriegtinės jungtys",
    catalog_item_5: "Polimerinių vamzdynų sistemos",
    catalog_item_6: "Polipropileno vamzdynų sistema PP-R",
    catalog_item_7: "Automatikos elementai",
    catalog_item_8: "Įrankiai, tvirtinimo detalės ir eksploatacinės medžiagos",
    badge_new: "Naujiena",

    slide_1: "Gold serijos vožtuvai",
    slide_2: "Kolektoriai",
    slide_3: "White serijos vožtuvai",
    slide_4: "Black serijos vožtuvai",
    slide_5: "Yellow serijos vožtuvai",
    slide_6: "Sanitarinė armatūra",
    slide_7: "Žarnos",
    slide_8: "Push fitingai",
    slide_9: "Sriegtinės jungtys",

    // ===== ABOUT STATS =====
    stat_products: "Produktų pavadinimų",
    stat_employees: "Darbuotojų",
    stat_history: "Metų istorijos ir inovacijų",
    stat_warranty: "Metų garantija",
    stat_up_to: "Iki",

    // ===== PARTNERS =====

    partners_title: "Partneriams",
    partners_subtitle:
      "Mes kuriame ilgalaikius, patikimus santykius, pagrįstus abipusiu pasitikėjimu, inovatyviomis technologijomis ir nuolatine verslo parama.",

    partner_installers_title: "Montuotojai",
    benefit_inst_1: "Aukščiausios kokybės sertifikuotos medžiagos",
    benefit_inst_2: "Patogus ir greitas montavimas",
    benefit_inst_3: "Visą parą veikianti techninės pagalbos linija 24/7",
    benefit_inst_4: "Profesionalūs mokomieji seminarai",

    partner_designers_title: "Projektuotojai",
    benefit_des_1: "Pilnos BIM ir CAD modelių bibliotekos",
    benefit_des_2:
      "Tikslūs inžineriniai duomenys skaičiavimo programinei įrangai",
    benefit_des_3: "Visiškas atitikimas ETI sertifikavimui",
    benefit_des_4: "Tiesioginės konsultacijos su konstruktorių biuru (R&D)",

    partner_trading_title: "Prekybos įmonės",
    benefit_trad_1: "Ypatingai pelningos partnerių maržos",
    benefit_trad_2: "Stabilus tiekimas iš centrinio Prahoje esančio centro",
    benefit_trad_3: "Visapusiška rinkodaros medžiaga",
    benefit_trad_4: "Lanksčios premijų programos ir lojalumo sąlygos",

    partners_cta_text:
      "Prisijunkite prie mūsų partnerių komandos ir plėskite savo verslą kartu su mumis!",
    partners_cta_btn: "Tapti partneriu",

    // ===== CONTACT  =====
    contact_title: "Susisiekite su mumis",
    contact_address: "Rohanské nábřeží 693/10, 186 00 Praha",

    //contact_text:
    //  "Turite klausimų ar norite sužinoti daugiau apie mūsų paslaugas? Parašykite mums!",

    // ===== EMAIL-BAR =====
    // LT
    email_general: "Bendrosios užklausos",
    email_orders: "Užsakymai",
    email_complaints: "Skundai",
    email_support: "Techninė pagalba",

    // ===== LITHUANIAN =====
    form_title: "Parašykite mums",
    form_label_subject: "Tema *",
    form_opt_commercial: "Komercinės informacijos užklausa",
    form_opt_technical: "Techninės informacijos užklausa",
    form_opt_collaboration: "Bendradarbiavimo pasiūlymas",
    form_opt_other: "Kitos užklausos",
    form_label_first_name: "Vardas *",
    form_label_last_name: "Pavardė *",
    form_label_phone: "Telefono numeris *",
    form_label_email: "El. paštas *",
    form_label_message: "Pranešimas *",
    form_consent_pre: "Perskaičiau ir sutinku su",
    form_consent_link: "Privatumo politika",
    form_submit: "Siųsti pranešimą",

    // ===== FOOTER =====

    company_reg_number: "Registracijos kodas: 21698376",
    company_vat_number: "PVM mokėtojo kodas: CZ21698376",

    // ===== FOOTER LINKS =====
    useful_links: "Naudingi saitai",
    link_catalog: "Produktų katalogas",
    link_tech_sheets: "Techniniai duomenų lapai",
    link_certificates: "Sertifikatai",
    link_returns: "Prekių grąžinimas ir pretenzijos",
    link_shipping: "Pristatymas ir apmokėjimas",

    // ===== FOOTER TEXT =====
    footer_follow: "Sekite mus socialiniuose tinkluose:",
    footer_subscribe: "Prenumeruokite mūsų naujienlaiškį:",
    footer_subscribe_btn: "Prenumeruoti",
    footer_subscribe_placeholder: "Įveskite savo el. paštą",

    footer_text: "© 2026 RAFTEC. Visos teisės saugomos.",
    footer_privacy: "Privatumo politika",
    footer_cookie: "Slapukų politika",
    footer_cookie_settings: "Slapukų nustatymai",
  },

  // ===== ЛАТВИЙСКИЙ =====
  lv: {
    nav_home: "Sākums",
    nav_about: "Par mums",
    nav_catalog: "Katalogs",
    nav_partners: "Partnery",
    nav_contact: "Kontakti",

    home_title: "Laipni lūdzam RAFTEC",
    home_subtitle: "Jūsu uzticamais tehnoloģiju partneris.",

    // ===== About =====
    about_title: "Par mums",
    about_text:
      "2024. gada sākumā uzņēmums Revel Solution parakstīja licences līgumu par preču zīmes Raftec izmantošanu Eiropas valstīs. Šī līguma ietvaros Raftec galvenais birojs un pētniecības un izstrādes (R&D) nodaļa tika pārcelti uz Prāgu (Čehija), kas ļāva optimizēt loģistikas ķēdes un uzlabot produktu pieejamību Eiropas tirgos. Raftec ražotnes atrodas Spānijā, Ķīnā un Turcijā. Pateicoties R&D nodaļas izvietošanai Prāgā — Eiropas tirgus centrā ar augstām prasībām mūsdienīgai būvniecībai — tiek nodrošināta produktu atbilstība visaugstākajiem standartiem un aktuālajām tirgus vajadzībām. Galvenie noieta tirgi ir Vācija, Baltijas valstis, Centrāleiropa un Austrumeiropa.",

    country_cz: "Čehija",
    country_cz_desc:
      "Centrāleiropas tehnoloģiju centrs un uzņēmuma galvenā mītne.",
    country_pl: "Polija",
    country_pl_desc:
      "Lielākais loģistikas centrs un reģionālais infrastruktūras objekts.",
    country_sk: "Slovākija",
    country_sk_desc:
      "Stratēģiskais ražošanas partneris un lokalizētā atbalsta bāze.",
    country_lv: "Latvija",
    country_lv_desc:
      "Svarīgs Ziemeļeiropas centrs digitālās transformācijas konsultācijām.",
    country_ua: "Ukraina",
    country_ua_desc: "Galvenā pētniecības un programmatūras izstrādes nodaļa.",
    country_ro: "Rumānija",
    country_ro_desc: "Stratēģisks Austrumeiropas mezgls tirgus paplašināšanai.",

    // ===== CATALOG =====
    catalog_title: "Mūsu katalogs",
    catalog_text:
      "Iepazīstieties ar mūsu plašo produktu un pakalpojumu klāstu, kas paredzēts jūsu biznesa vajadzībām. No moderniem programmatūras risinājumiem līdz visaptverošām IT konsultācijām.",

    catalog_item_1: "Kolektori un kolektoru bloki",
    catalog_item_2: "Noslēgarmatūra",
    catalog_item_3: "Radiatoru armatūra",
    catalog_item_4: "Vītņu savienojumi",
    catalog_item_5: "Polimēru cauruļvadu sistēmas",
    catalog_item_6: "Polipropilēna cauruļvadu sistēma PP-R",
    catalog_item_7: "Automatizācijas elementi",
    catalog_item_8: "Instrumenti, stiprinājumi un izejmateriāli",
    badge_new: "Jaunums",

    slide_1: "Gold sērijas vārsti",
    slide_2: "Kolektori",
    slide_3: "White sērijas vārsti",
    slide_4: "Black sērijas vārsti",
    slide_5: "Yellow sērijas vārsti",
    slide_6: "Sanitārā armatūra",
    slide_7: "Šļūtenes",
    slide_8: "Push fitingi",
    slide_9: "Vītņu savienojumi",

    // ===== ABOUT STATS =====
    stat_products: "Produktu nosaukumu",
    stat_employees: "Darbinieku",
    stat_history: "Gadu vēstures un inovāciju",
    stat_warranty: "Gadu garantija",
    stat_up_to: "Līdz",

    // ===== PARTNERS =====

    partners_title: "Partneriem",
    partners_subtitle:
      "Mēs veidojam ilgtermiņa, uzticamas attiecības, kuru pamatā ir savstarpēja uzticēšanās, inovatīvas tehnoloģijas un pastāvīgs biznesa atbalsts.",

    partner_installers_title: "Montieri",
    benefit_inst_1: "Premium sertificēti materiāli",
    benefit_inst_2: "Ērta un ātra montāža",
    benefit_inst_3: "Diennakts tehniskā atbalsta tālrunis 24/7",
    benefit_inst_4: "Profesionāli apmācību semināri",

    partner_designers_title: "Projektētāji",
    benefit_des_1: "Pilnīgas BIM un CAD modeļu bibliotēkas",
    benefit_des_2: "Precīzi inženiertehniskie dati aprēķinu programmatūrai",
    benefit_des_3: "Pilnīga atbilstība ETI sertifikācijai",
    benefit_des_4: "Tiešas konsultācijas ar konstruktoru biroju (R&D)",

    partner_trading_title: "Tirdzniecības uzņēmumi",
    benefit_trad_1: "Augsti ienesīgas partneru peļņas maržas",
    benefit_trad_2: "Stabilas piegādes no Prāgas centrālā mezgla",
    benefit_trad_3: "Visaptveroši mārketinga materiāli",
    benefit_trad_4: "Elastīgas bonusu programmas un lojalitātes nosacījumi",

    partners_cta_text:
      "Pievienojieties mūsu partneru komandai un attīstiet savu biznesu kopā ar mums!",
    partners_cta_btn: "Kļūt par partneri",

    // ===== CONTACT  =====
    contact_title: "Sazinies ar mums",
    contact_address: "Rohanské krastmala 693/10, 186 00 Prāga",

    //contact_text:
    //"Vai jums ir jautājumi vai vēlaties uzzināt vairāk par mūsu pakalpojumiem? Sazinieties ar mums!",

    // ===== EMAIL-BAR =====
    // LV
    email_general: "Vispārīgi jautājumi",
    email_orders: "Pasūtījumi",
    email_complaints: "Sūdzības",
    email_support: "Tehniskais atbalsts",

    // ===== ЛАТВИЙСКИЙ =====
    form_title: "Rakstiet mums",
    form_label_subject: "Tēma *",
    form_opt_commercial: "Komerciālas informācijas pieprasījums",
    form_opt_technical: "Tehniskās informācijas pieprasījums",
    form_opt_collaboration: "Sadarbības priekšlikums",
    form_opt_other: "Citi pieprasījumi",
    form_label_first_name: "Vārds *",
    form_label_last_name: "Uzvārds *",
    form_label_phone: "Tālruņa numurs *",
    form_label_email: "E-pasts *",
    form_label_message: "Ziņojums *",
    form_consent_pre: "Esmu izlasījis un piekrītu",
    form_consent_link: "Privātuma politikai",
    form_submit: "Nosūtīt ziņojumu",

    // ===== FOOTER =====

    company_reg_number: "Reģ. Nr.: 21698376",
    company_vat_number: "PVN reģ. nr.: CZ21698376",

    // ===== FOOTER LINKS =====
    useful_links: "Noderīgas saites",
    link_catalog: "Produktu katalogs",
    link_tech_sheets: "Tehniskās datu lapas",
    link_certificates: "Sertifikāti",
    link_returns: "Preču atgriešana un pretenzijas",
    link_shipping: "Piegāde un apmaksa",

    // ===== FOOTER TEXT =====
    footer_follow: "Seko mums sociālajos tīklos:",
    footer_subscribe: "Abonējiet mūsu jaunumus:",
    footer_subscribe_placeholder: "Ievadiet savu e-pastu",
    footer_subscribe_btn: "Abonēt",

    footer_text: "© 2026 RAFTEC. Visas tiesības aizsargātas.",
    footer_privacy: "Privātuma politika", // lv
    footer_cookie: "Cookie politika", // lv
    footer_cookie_settings: "Cookie iestatījumi", // lv
  },
  ro: {
    nav_home: "Acasă",
    nav_about: "Despre noi",
    nav_catalog: "Catalog",
    nav_partners: "Parteneri",
    nav_contact: "Contact",

    home_title: "Bun venit la RAFTEC",
    home_subtitle: "Partenerul tău de încredere în soluții tehnologice.",

    // ===== About =====
    about_title: "Despre noi",
    about_text:
      "La începutul anului 2024, Revel Solution a semnat un acord de licențiere pentru utilizarea mărcii comerciale Raftec în țările europene. În baza acestui acord, sediul central Raftec și departamentul de Cercetare și Dezvoltare (R&D) au fost relocate la Praga, Republica Cehă, ceea ce a optimizat lanțurile de aprovizionare și a îmbunătățit disponibilitatea produselor pe piețele europene. Unitățile de producție Raftec sunt situate în Spania, China și Turcia. Locația departamentului R&D în Praga, inima pieței europene cu standarde ridicate pentru construcțiile moderne, garantează că produsele corespund celor mai înalte standarde și celor mai recente cerințe ale pieței. Piețele principale sunt Germania, țările baltice, Europa Centrală și de Est.",

    country_cz: "Republica Cehă",
    country_cz_desc:
      "Hub tehnologic din Europa Centrală și sediul central principal.",
    country_pl: "Polonia",
    country_pl_desc:
      "Cel mai mare centru logistic și unitate de infrastructură regională.",
    country_sk: "Slovacia",
    country_sk_desc:
      "Partener de producție strategic și bază de asistență localizată.",
    country_lt: "Lituania",
    country_lt_desc:
      "Hub Baltic strategic pentru distribuția în Europa de Nord.",
    country_lv: "Letonia",
    country_lv_desc:
      "Hub cheie nord-european pentru consultanță în transformare digitală.",
    country_ua: "Ucraina",
    country_ua_desc:
      "Departament major de cercetare și dezvoltare în ingineria software.",
    country_ro: "România",
    country_ro_desc:
      "Hub strategic din Europa de Est pentru expansiunea pe piață.",

    // ===== CATALOG =====
    catalog_title: "Catalogul nostru",
    catalog_text:
      "Explorați gama noastră largă de produse și servicii concepute pentru a satisface nevoile afacerii dumneavoastră. De la soluții software de ultimă generație până la consultanță IT cuprinzătoare, avem tot ce aveți nevoie pentru a reuși.",

    catalog_item_1: "Colectoare și blocuri de colectoare",
    catalog_item_2: "Robinete de închidere",
    catalog_item_3: "Robinete de calorifer",
    catalog_item_4: "Fitinguri filetate",
    catalog_item_5: "Sisteme de conducte polimerice",
    catalog_item_6: "Sistem de conducte din polipropilenă PP-R",
    catalog_item_7: "Elemente de automatizare",
    catalog_item_8: "Scule, elemente de fixare și consumabile",
    badge_new: "Nou",

    slide_1: "Robinete seria Gold",
    slide_2: "Colectoare",
    slide_3: "Robinete seria White",
    slide_4: "Robinete seria Black",
    slide_5: "Robinete seria Yellow",
    slide_6: "Armături sanitare",
    slide_7: "Furtunuri",
    slide_8: "Fitinguri push",
    slide_9: "Tevi si fitinguri",

    // ===== ABOUT STATS =====
    stat_products: "Denumiri de produse",
    stat_employees: "Angajați",
    stat_history: "Ani de istorie și inovație",
    stat_warranty: "Ani garanție",
    stat_up_to: "Până la",

    // ===== PARTNERS =====
    partners_title: "Pentru Parteneri",
    partners_subtitle:
      "Construim relații de încredere pe termen lung, bazate pe respect reciproc, tehnologie inovatoare și asistență continuă pentru afaceri.",

    partner_installers_title: "Instalatori",
    benefit_inst_1: "Materiale certificate de calitate premium",
    benefit_inst_2: "Montaj convenabil și rapid",
    benefit_inst_3: "Asistență tehnică telefonică 24/7",
    benefit_inst_4: "Workshop-uri de formare profesională",

    partner_designers_title: "Proiectanți",
    benefit_des_1: "Biblioteci complete de modele BIM și CAD",
    benefit_des_2: "Date exacte de inginerie pentru software de calcul",
    benefit_des_3: "Conformitate deplină cu certificarea ETI",
    benefit_des_4: "Consultanță directă cu biroul de proiectare (R&D)",

    partner_trading_title: "Companii Comerciale",
    benefit_trad_1: "Marje de profit foarte avantajoase pentru parteneri",
    benefit_trad_2: "Aprovizionare stabilă din hub-ul central din Praga",
    benefit_trad_3: "Materiale de marketing cuprinzătoare",
    benefit_trad_4: "Programe flexibile de bonusare și termeni de loialitate",

    partners_cta_text:
      "Alăturați-vă echipei noastre de parteneri și dezvoltați-vă afacerea alături de noi!",
    partners_cta_btn: "Deveniți Partener",

    // ===== CONTACT =====
    contact_title: "Contactați-ne",
    contact_address: "Rohanské Embankment 693/10, 186 00 Praga",

    // ===== EMAIL-BAR =====
    email_general: "Informații generale",
    email_orders: "Comenzi",
    email_complaints: "Reclamații",
    email_support: "Asistență tehnică",

    // ===== FORM Write us =====
    form_title: "Scrieți-ne",
    form_label_subject: "Subiect *",
    form_opt_commercial: "Cerere de informații comerciale",
    form_opt_technical: "Cerere de informații tehnice",
    form_opt_collaboration: "Propunere de colaborare",
    form_opt_other: "Alte solicitări",
    form_label_first_name: "Nume *",
    form_label_last_name: "Prenume *",
    form_label_phone: "Număr de telefon *",
    form_label_email: "E-mail *",
    form_label_message: "Mesaj *",
    form_consent_pre: "Am citit și accept",
    form_consent_link: "Politica de confidențialitate",
    form_submit: "Trimite mesajul",

    // ===== FOOTER =====
    company_reg_number: "CUI (Company ID): 21698376",
    company_vat_number: "CIF (VAT ID): CZ21698376", // В Румынии налоговый код компании пишется как CIF

    // ===== FOOTER LINKS =====
    useful_links: "Link-uri utile",
    link_catalog: "Catalog de produse",
    link_tech_sheets: "Fișe tehnice",
    link_certificates: "Certificate",
    link_returns: "Retururi și reclamații",
    link_shipping: "Livrare și plată",

    // ===== FOOTER TEXT =====
    footer_follow: "Urmăriți-ne pe rețelele sociale:",
    footer_subscribe: "Abonați-vă la newsletter-ul nostru:",
    footer_subscribe_placeholder: "Introduceți adresa de e-mail",
    footer_subscribe_btn: "Abonare",
    footer_text: "© 2026 RAFTEC. Toate drepturile rezervate.",
    footer_privacy: "Politica de confidențialitate",
    footer_cookie: "Politica de cookie-uri",
    footer_cookie_settings: "Setări cookie-uri",
  },
};

// ─── Находим элементы управления в HTML ───────────────────────────────────────

// Обёртка всего переключателя (нужна для класса .open)
const langSwitcher = document.getElementById("langSwitcher");

// Кнопка которая открывает/закрывает меню
const langBtn = document.getElementById("langBtn");

// Выпадающий список с языками
const langDropdown = document.getElementById("langDropdown");

// Span внутри кнопки где показывается текущий язык (EN / CS / PL...)
const langCurrent = document.getElementById("langCurrent");

// Ключ под которым язык сохраняется в localStorage
const LANG_KEY = "lang";

// ─── Главная функция: применяет выбранный язык на странице ───────────────────
export function applyLanguage(lang) {
  // Берём словарь нужного языка из объекта translations
  const t = translations[lang];

  // Если такого языка нет в словаре — выходим из функции
  if (!t) return;

  // Находим ВСЕ элементы на странице у которых есть атрибут data-i18n
  // Например: <h2 data-i18n="home_title">Welcome</h2>
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    // Читаем значение атрибута — это ключ для поиска перевода
    const key = el.getAttribute("data-i18n");

    // Если перевод для этого ключа есть — подставляем его
    if (t[key]) el.textContent = t[key];
  });

  // 🔥 ДОБАВЛЕНО: Решение проблемы с PLACEHOLDER
  // Находим ВСЕ инпуты на странице у которых есть атрибут data-i18n-placeholder
  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    // Читаем значение специального атрибута
    const key = el.getAttribute("data-i18n-placeholder");

    // Если перевод для плейсхолдера есть в словаре — принудительно обновляем его атрибут
    if (t[key]) el.setAttribute("placeholder", t[key]);
  });

  // Обновляем надпись на кнопке переключателя (EN → CS → PL и т.д.)
  // Проверка нужна для страниц без переключателя языка в шапке
  // (privacy.html, cookie.html и т.п.) — там langCurrent просто нет
  if (langCurrent) {
    langCurrent.textContent = lang.toUpperCase();
  }

  // Обходим все пункты меню и отмечаем активный (выбранный) язык
  document.querySelectorAll(".lang-option").forEach((opt) => {
    // Если data-lang пункта совпадает с выбранным языком — добавляем класс active
    opt.classList.toggle("active", opt.dataset.lang === lang);
  });

  // Сохраняем выбор пользователя в localStorage
  // Это позволяет запомнить язык после перезагрузки страницы
  localStorage.setItem(LANG_KEY, lang);
}

// ─── Открытие и закрытие меню ────────────────────────────────────────────────
// Всё ниже — только если на странице вообще есть переключатель языка
// в шапке. На страницах вроде privacy.html/cookie.html его нет —
// там нужен только сам applyLanguage() (для перевода data-i18n текста),
// без выпадающего меню.
if (langBtn && langSwitcher && langDropdown) {
  // Клик по кнопке — открываем или закрываем меню
  langBtn.addEventListener("click", (e) => {
    // Останавливаем "всплытие" события — без этого сработает обработчик на document
    // и меню сразу закроется
    e.stopPropagation();

    // Переключаем класс .open на обёртке
    // Если был — убираем (закрываем), если не было — добавляем (открываем)
    langSwitcher.classList.toggle("open");
  });

  // Клик по пункту меню — выбираем язык
  langDropdown.addEventListener("click", (e) => {
    // e.target — элемент по которому кликнули
    // .closest(".lang-option") — ищем ближайший родитель с этим классом
    // (на случай если кликнули по флагу внутри <li>)
    const option = e.target.closest(".lang-option");

    // Если кликнули мимо пунктов — выходим
    if (!option) return;

    // Применяем язык из атрибута data-lang выбранного пункта
    applyLanguage(option.dataset.lang);

    // Закрываем меню после выбора
    langSwitcher.classList.remove("open");
  });

  // Клик в любом месте страницы кроме меню — закрываем меню
  document.addEventListener("click", () => {
    langSwitcher.classList.remove("open");
  });
}

// ─── Инициализация при загрузке страницы ─────────────────────────────────────

// Читаем сохранённый язык из localStorage
// Если ничего не сохранено — используем английский по умолчанию
const savedLang = localStorage.getItem(LANG_KEY) || "en";

// Применяем язык после того как DOM (и слайдер из main.js) полностью построен
document.addEventListener("DOMContentLoaded", () => {
  applyLanguage(savedLang);
});