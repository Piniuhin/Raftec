/*=============== ABOUT MAP — встроенный SVG (не <object>) ===============*/

import { applyLanguage } from "./lang.js";

document.addEventListener("DOMContentLoaded", () => {
  const countriesData = [
    {
      id: "CZ",
      flagCode: "cz",
      i18nKey: "country_cz",
      i18nDescKey: "country_cz_desc",
      name: "Czechia",
      desc: "Central European technological hub and main headquarters.",
    },
    {
      id: "PL",
      flagCode: "pl",
      i18nKey: "country_pl",
      i18nDescKey: "country_pl_desc",
      name: "Poland",
      desc: "Largest logistics center and regional infrastructure facility.",
    },
    {
      id: "SK",
      flagCode: "sk",
      i18nKey: "country_sk",
      i18nDescKey: "country_sk_desc",
      name: "Slovakia",
      desc: "Strategic manufacturing partner and localized support base.",
    },
    {
      id: "LT",
      flagCode: "lt",
      i18nKey: "country_lt",
      i18nDescKey: "country_lt_desc",
      name: "Lithuania",
      desc: "Strategic Baltic hub for Northern European distribution.",
    },
    {
      id: "LV",
      flagCode: "lv",
      i18nKey: "country_lv",
      i18nDescKey: "country_lv_desc",
      name: "Latvia",
      desc: "Key North-European hub for digital transformation consulting.",
    },
    {
      id: "UA",
      flagCode: "ua",
      i18nKey: "country_ua",
      i18nDescKey: "country_ua_desc",
      name: "Ukraine",
      desc: "Major research and software engineering development department.",
    },
    {
      id: "RO",
      flagCode: "ro",
      i18nKey: "country_ro",
      i18nDescKey: "country_ro_desc",
      name: "Romania",
      desc: "Growing market with strong potential for expansion.",
    },
  ];

  let currentIndex = 0;
  let intervalId = null;

  const flagEl = document.getElementById("currentFlag");
  const nameEl = document.getElementById("currentCountryName");
  const descEl = document.getElementById("currentCountryDesc");
  const dots = document.querySelectorAll("#sliderDots .dot");
  const svgMap = document.getElementById("europeSvgMap");

  // Защита нужна для страниц без карты в разметке (privacy.html,
  // cookie.html и т.п.) — тот же принцип, что и в lang.js/search.js/
  // main.js: без неё код падает на svgMap.getElementById(...) и
  // обрывает выполнение всего, что импортировано следом в main.js
  if (!flagEl || !nameEl || !descEl || !svgMap || dots.length === 0) {
    return;
  }

  // Добавляем класс map-target всем 5 целевым странам
  function markTargetCountries() {
    countriesData.forEach((c) => {
      const path = svgMap.getElementById(c.id);
      if (path) path.classList.add("map-target");
    });
  }

  // Активируем страну: подсветка на карте + карточка
  function setActiveCountry(index) {
    currentIndex = index;
    const data = countriesData[index];

    // Убираем старую подсветку
    svgMap.querySelectorAll(".highlighted").forEach((el) => {
      el.classList.remove("highlighted");
    });
    dots.forEach((dot) => dot.classList.remove("active"));

    // Добавляем подсветку новой стране
    const targetPath = svgMap.getElementById(data.id);
    if (targetPath) {
      targetPath.classList.add("highlighted");
    }

    // Точки-индикаторы
    dots[index].classList.add("active");

    // Плавная смена карточки
    flagEl.style.opacity = "0";
    nameEl.style.opacity = "0";
    descEl.style.opacity = "0";

    setTimeout(() => {
      // Флаг через flagcdn.com (PNG, надёжно в любом браузере)
      flagEl.src = `https://flagcdn.com/w80/${data.flagCode}.png`;
      flagEl.alt = data.name;

      // Текст (при наличии lang.js — подставится перевод)
      nameEl.setAttribute("data-i18n", data.i18nKey);
      descEl.setAttribute("data-i18n", data.i18nDescKey);

      // applyLanguage импортирована явно вверху файла — гарантированно
      // существует, никаких проверок typeof больше не нужно
      const currentLang = localStorage.getItem("lang") || "en";
      applyLanguage(currentLang);

      flagEl.style.opacity = "1";
      nameEl.style.opacity = "1";
      descEl.style.opacity = "1";
    }, 220);
  }

  // Автотаймер
  function startAutoCycle() {
    intervalId = setInterval(() => {
      const next = (currentIndex + 1) % countriesData.length;
      setActiveCountry(next);
    }, 4000);
  }

  function resetAutoCycle() {
    clearInterval(intervalId);
    startAutoCycle();
  }

  // Клик по точкам
  dots.forEach((dot) => {
    dot.addEventListener("click", () => {
      const idx = parseInt(dot.getAttribute("data-index"), 10);
      setActiveCountry(idx);
      resetAutoCycle();
    });
  });

  // Клик по странам прямо на карте
  countriesData.forEach((c, i) => {
    const path = svgMap.getElementById(c.id);
    if (path) {
      path.style.cursor = "pointer";
      path.addEventListener("click", () => {
        setActiveCountry(i);
        resetAutoCycle();
      });
    }
  });

  // Запуск
  markTargetCountries();
  setActiveCountry(0);
  startAutoCycle();
});