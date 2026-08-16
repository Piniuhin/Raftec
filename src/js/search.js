/*=============== SEARCH ===============*/

// ─── Элементы ─────────────────────────────────────────────────────────────────
const searchWrapper = document.getElementById("searchWrapper");
const searchToggle = document.getElementById("searchToggle");
const searchBox = document.getElementById("searchBox");
const searchInput = document.getElementById("searchInput");
const searchClear = document.getElementById("searchClear");
const searchResults = document.getElementById("searchResults");

// ─── Индекс контента ──────────────────────────────────────────────────────────
// Собираем все секции сайта в массив объектов { title, text, id }
// Это и есть "база данных" для поиска
// id — совпадает с id секции в HTML, по нему будем скроллить к результату
function buildIndex() {
  const index = [];

  // Перебираем все секции у которых есть id
  document.querySelectorAll("section[id]").forEach((section) => {
    // Берём заголовок секции (тег h2)
    const titleEl = section.querySelector("h2");

    // Берём весь текст секции кроме заголовка (все параграфы)
    const textEls = section.querySelectorAll("p");

    // Собираем текст всех параграфов в одну строку
    const text = Array.from(textEls)
      .map((el) => el.textContent)
      .join(" ");

    index.push({
      id: section.id, // например "about"
      title: titleEl ? titleEl.textContent : section.id, // "About Us"
      text: text.trim(), // весь текст секции
    });
  });

  return index;
}

// ─── Поиск ────────────────────────────────────────────────────────────────────
// Ищем query в массиве index и возвращаем совпадения
function search(query, index) {
  // Приводим запрос к нижнему регистру для регистронезависимого поиска
  const q = query.toLowerCase().trim();

  // Если запрос пустой или короче 2 символов — ничего не ищем
  if (q.length < 2) return [];

  return index.filter((item) => {
    // Ищем совпадение в заголовке или тексте секции
    return (
      item.title.toLowerCase().includes(q) ||
      item.text.toLowerCase().includes(q)
    );
  });
}

// ─── Подсветка совпадения в тексте ───────────────────────────────────────────
// Оборачиваем найденное слово в <mark> для подсветки
function highlight(text, query) {
  // Обрезаем длинный текст — показываем только 80 символов
  const snippet = text.length > 80 ? text.slice(0, 80) + "..." : text;

  // Экранируем спецсимволы regex (на случай если в запросе есть . или *)
  const escaped = query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

  // Заменяем совпадение тегом <mark>
  return snippet.replace(
    new RegExp(escaped, "gi"),
    (match) => `<mark>${match}</mark>`,
  );
}

// ─── Отображение результатов ──────────────────────────────────────────────────
function showResults(results, query) {
  // Очищаем предыдущие результаты
  searchResults.innerHTML = "";

  if (results.length === 0) {
    // Ничего не найдено — показываем сообщение
    searchResults.innerHTML = `<li class="search-no-results">Nothing found</li>`;
    searchResults.style.display = "block";
    return;
  }

  // Создаём пункт списка для каждого результата
  results.forEach((item) => {
    const li = document.createElement("li");
    li.className = "search-result-item";

    li.innerHTML = `
      <div class="search-result-item__title">${item.title}</div>
      <div class="search-result-item__text">${highlight(item.text, query)}</div>
    `;

    // Клик по результату — скроллим к нужной секции
    li.addEventListener("click", () => {
      const target = document.getElementById(item.id);
      if (target) {
        // scrollIntoView плавно прокручивает страницу к элементу
        target.scrollIntoView({ behavior: "smooth" });
      }
      closeSearch(); // закрываем поиск после выбора
    });

    searchResults.appendChild(li);
  });

  searchResults.style.display = "block";
}

// ─── Открытие / закрытие поиска ───────────────────────────────────────────────
function openSearch() {
  searchWrapper.classList.add("open");
  // Небольшая задержка чтобы анимация раскрытия успела отработать
  setTimeout(() => searchInput.focus(), 300);
}

export function closeSearch() {
  // Защита нужна потому что closeSearch экспортируется и вызывается
  // из main.js (закрытие поиска при закрытии бургер-меню) — на
  // страницах без поиска в шапке (privacy.html и т.п.) элементов нет
  if (!searchWrapper) return;
  searchWrapper.classList.remove("open");
  searchInput.value = "";
  searchClear.style.display = "none";
  searchResults.style.display = "none";
  searchResults.innerHTML = "";
}

// ─── Обработчики событий ──────────────────────────────────────────────────────
// Всё ниже — только если на странице вообще есть строка поиска в шапке.
// На страницах вроде privacy.html/cookie.html её нет.
if (searchWrapper && searchToggle && searchInput && searchClear && searchResults) {
  // Кнопка лупы — открывает или закрывает поле поиска
  searchToggle.addEventListener("click", (e) => {
    e.stopPropagation(); // не даём клику "провалиться" на document
    searchWrapper.classList.contains("open") ? closeSearch() : openSearch();
  });

  // Ввод текста в поле — запускаем поиск
  searchInput.addEventListener("input", () => {
    const query = searchInput.value;

    // Показываем или прячем кнопку очистки
    searchClear.style.display = query.length > 0 ? "flex" : "none";

    // Каждый раз пересобираем индекс — так переводы тоже учитываются
    // (если пользователь сменил язык, тексты секций изменились)
    const index = buildIndex();
    const results = search(query, index);

    if (query.length >= 2) {
      showResults(results, query);
    } else {
      // Запрос слишком короткий — прячем результаты
      searchResults.style.display = "none";
    }
  });

  // Кнопка X — очищает поле и прячет результаты
  searchClear.addEventListener("click", (e) => {
    e.stopPropagation();
    searchInput.value = "";
    searchClear.style.display = "none";
    searchResults.style.display = "none";
    searchInput.focus();
  });

  // Клик вне поиска — закрываем всё
  document.addEventListener("click", (e) => {
    if (!searchWrapper.contains(e.target)) {
      closeSearch();
    }
  });

  // Клавиша Escape — закрываем поиск
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeSearch();
  });
}