/*=============== ТОЧКА ВХОДА: подключаем остальные модули ===============*/
// Раньше эти три файла подключались отдельными <script> в index.html —
// теперь index.html грузит ТОЛЬКО main.js, а он сам подтягивает всё
// остальное. Порядок ниже неважен для их собственной инициализации
// (каждый модуль сам вешает свои DOMContentLoaded), но именно из-за этих
// import мы ниже можем явно использовать closeSearch().
import "./lang.js";
import { closeSearch } from "./search.js";
import "./europe-map.js";
import { initAboutSection } from "./about-section.js";
import { initAboutPinSwap } from "./about-pin-swap.js";
import { initHomeSlider } from "./home-slider.js";
import { initPartnersSpotlight } from "./partners-spotlight.js";

// Эти четыре, в отличие от lang.js/search.js/europe-map.js выше,
// не вешают события сами при импорте — они просто ЭКСПОРТИРУЮТ
// функцию инициализации, а вызываем мы её сами, один раз, когда
// DOM точно готов. Так удобнее держать под контролем порядок init.
document.addEventListener("DOMContentLoaded", () => {
  initAboutSection();
  initAboutPinSwap();
  initHomeSlider();
  initPartnersSpotlight();
});

/*=============== NavBar JS ===============*/

/*=============== SHOW MENU ===============*/

const navMenu = document.getElementById("nav-menu"),
  navToggle = document.getElementById("nav-toggle"),
  navClose = document.getElementById("nav-close");

/* Menu show */
if (navToggle) {
  navToggle.addEventListener("click", () => {
    navMenu.classList.add("show-menu");
  });
}

/* Menu hidden */
if (navClose) {
  navClose.addEventListener("click", () => {
    navMenu.classList.remove("show-menu");
  });
}


// Выбираем все ссылки навигации в хедере
const navLinks = document.querySelectorAll("header nav a");

// Создаём наблюдатель за видимостью секций
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      // Если секция вошла в зону видимости
      if (entry.isIntersecting) {
        // Убираем активный класс у всех ссылок
        navLinks.forEach((link) => link.classList.remove("active"));

        // Добавляем активный класс ссылке, соответствующей текущей секции
        document
          .querySelector(`header nav a[href="#${entry.target.id}"]`)
          ?.classList.add("active");
      }
    });
  },
  {
    // rootMargin: верхний отступ -40% и нижний -55% — активация срабатывает
    // когда секция находится примерно в центре экрана
    rootMargin: "-40% 0px -55% 0px",
  },
);

// Находим все секции с атрибутом id и подключаем к ним наблюдатель
document
  .querySelectorAll("section[id]")
  .forEach((sec) => observer.observe(sec));

/*=============== Toggle Dark Mode JS ===============*/
const themeToggle = document.getElementById("themeToggle");
const themeIcon = document.getElementById("themeIcon");
const THEME_KEY = "theme";

// Восстанавливаем сохранённую тему — это должно работать на ЛЮБОЙ
// странице сайта (в том числе privacy.html, cookie.html и т.п.),
// даже если там нет самой кнопки-переключателя в шапке. Поэтому
// classList.add идёт отдельно и без проверки, а иконку трогаем
// только если она есть на странице.
if (localStorage.getItem(THEME_KEY) === "dark") {
  document.body.classList.add("dark-theme");
  if (themeIcon) themeIcon.className = "ti ti-sun";
}

// А вот сам переключатель — только если кнопка есть на странице
if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    // Переключаем класс на body
    document.body.classList.toggle("dark-theme");
    const isDark = document.body.classList.contains("dark-theme");

    // Анимация: уходим
    themeIcon.style.opacity = "0";
  themeIcon.style.transform = "rotate(90deg) scale(0.5)";

  setTimeout(() => {
    // Меняем иконку
    themeIcon.className = isDark ? "ti ti-sun" : "ti ti-moon";

    // Анимация: возвращаемся
    themeIcon.style.opacity = "1";
    themeIcon.style.transform = "rotate(0deg) scale(1)";
  }, 180);

  // Сохраняем в localStorage
  localStorage.setItem(THEME_KEY, isDark ? "dark" : "light");
  });
}

/*=============== HEADER SCROLL (стеклянный при любом скролле, прозрачный только в самом верху) ===============*/
const header = document.querySelector(".header");

function updateHeaderOnScroll() {
  if (window.scrollY === 0) {
    // На самом верху страницы – хедер прозрачный
    header.classList.remove("scrolled");
  } else {
    // При любом скролле вниз – стеклянный эффект
    header.classList.add("scrolled");
  }
}

// Слушаем событие скролла
window.addEventListener("scroll", updateHeaderOnScroll);

// Вызываем сразу, чтобы установить правильное состояние при загрузке страницы
updateHeaderOnScroll();



/*=============== CONTACT FORM ===============*/

document.addEventListener("DOMContentLoaded", () => {
  // 🔥 ОБНОВЛЕНО: Добавлен класс .partner-card в список отслеживания
  const animatedElements = document.querySelectorAll(
    ".contact-info-side, .contact-form-side, .contact-legal-row, .contact-emails-row, .partner-card, .partners-action-bar",
  );

  const observerOptions = {
    root: null, // Отслеживаем относительно экрана браузера
    rootMargin: "0px",
    threshold: 0.12, // Анимация сработает, когда 12% карточки покажется на экране
  };

  const pageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      // Если пользователь доскроллил до элемента
      if (entry.isIntersecting) {
        entry.target.classList.add("fade-in-visible");
        observer.unobserve(entry.target); // Выключаем слежку, чтобы анимация не проигрывалась повторно
      }
    });
  }, observerOptions);

  // Запускаем наблюдение за всеми элементами, включая карточки партнеров
  animatedElements.forEach((element) => {
    pageObserver.observe(element);
  });
});

/*=============== CUSTOM SELECT ===============*/
(function () {
  const dropdown = document.getElementById("subjectDropdown");
  const trigger = document.getElementById("subjectTrigger");
  const valueEl = document.getElementById("subjectValue");
  const options = document.querySelectorAll(".custom-select-option");
  const hiddenInput = document.getElementById("formSubject");

  if (!dropdown || !trigger) return;

  // Открыть / закрыть
  trigger.addEventListener("click", (e) => {
    e.stopPropagation();
    dropdown.classList.toggle("open");
  });

  // Выбор пункта
  options.forEach((option) => {
    option.addEventListener("click", () => {
      const value = option.dataset.value;
      const label = option.textContent.trim();

      // Обновляем скрытый input
      hiddenInput.value = value;

      // Текст выбранного значения в span (label поднимается через CSS)
      valueEl.textContent = label;
      trigger.classList.add("has-value");

      // Добавляем класс selected — поднимает label через CSS
      dropdown.classList.add("selected");
      dropdown.classList.remove("open");

      // Отмечаем активный пункт
      options.forEach((o) => o.classList.remove("active"));
      option.classList.add("active");
    });
  });

  // Закрыть при клике вне
  document.addEventListener("click", (e) => {
    if (!dropdown.contains(e.target)) {
      dropdown.classList.remove("open");
    }
  });

  // Закрыть по Escape
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") dropdown.classList.remove("open");
  });
})();


/* ============ BURGER MENU ============ */
/* .mobile-menu — тот же контейнер с nav и header-actions, что и на
   десктопе. Языком и поиском занимаются lang.js и search.js —
   здесь их код НЕ дублируется (дубли клик-хендлеров на langBtn/
   searchToggle как раз и ломали переключение языка и поиск: два
   classList.toggle("open") на одном клике гасили друг друга). */
document.addEventListener('DOMContentLoaded', function () {
  const burgerBtn = document.getElementById('burgerBtn');
  const mobileMenu = document.getElementById('mobileMenu');
  const header = document.querySelector('.header');
  if (!burgerBtn || !mobileMenu) return;

  const overlay = document.createElement('div');
  overlay.className = 'menu-overlay';
  document.body.appendChild(overlay);

  // Закрываем дропдауны языка/поиска, если они были открыты —
  // используем настоящую closeSearch() из search.js (импортирована
  // вверху файла) — она же чистит введённый текст и результаты
  function closeDropdowns() {
    closeSearch();
    document
      .querySelectorAll('.lang-switcher.open')
      .forEach((el) => el.classList.remove('open'));
  }

  function openMenu() {
    mobileMenu.classList.add('open');
    burgerBtn.classList.add('active');
    overlay.classList.add('active');
    burgerBtn.setAttribute('aria-expanded', 'true');
    document.body.classList.add('menu-open');
    // Хедер получает сплошной фон панели — чтобы шов между
    // хедером и выпадающим меню не был виден
    if (header) header.classList.add('menu-open');
  }

  function closeMenu() {
    mobileMenu.classList.remove('open');
    burgerBtn.classList.remove('active');
    overlay.classList.remove('active');
    burgerBtn.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('menu-open');
    if (header) header.classList.remove('menu-open');
    closeDropdowns();
  }

  function toggleMenu() {
    if (mobileMenu.classList.contains('open')) {
      closeMenu();
    } else {
      openMenu();
    }
  }

  burgerBtn.addEventListener('click', toggleMenu);
  overlay.addEventListener('click', closeMenu);

  // Закрытие по клику на пункт навигации
  mobileMenu.querySelectorAll('.nav-link').forEach((link) => {
    link.addEventListener('click', closeMenu);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && mobileMenu.classList.contains('open')) {
      closeMenu();
    }
  });

  // При возврате на десктопный размер экрана — закрыть панель,
  // чтобы она не осталась "залипшей" открытой при ресайзе окна
  window.addEventListener('resize', () => {
    if (window.innerWidth > 992 && mobileMenu.classList.contains('open')) {
      closeMenu();
    }
  });
});
