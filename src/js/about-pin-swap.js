/*=============== ABOUT: PIN + SWAP (текст ⇄ 4 карточки) ===============*/
// Пока пользователь прокручивает "запасную" высоту .about-section (220vh),
// .about-pin стоит на месте (position: sticky в CSS). Мы вычисляем прогресс
// прокрутки внутри этого запаса (0…1) и переключаем панели с гистерезисом
// (0.45 / 0.55), чтобы избежать дребезга ровно на середине.

export function initAboutPinSwap() {
  const aboutSection = document.querySelector(".about-section");
  const textPanel = document.getElementById("aboutTextPanel");
  const statsPanel = document.getElementById("aboutStatsPanel");
  const statCounters = document.querySelectorAll(".about-stat-count");

  if (!aboutSection || !textPanel || !statsPanel) return;

  // Pin-эффект имеет смысл только на широких экранах —
  // на мобильных (см. main.css) секция обычной высоты и обе панели видны сразу.
  const pinMediaQuery = window.matchMedia("(min-width: 993px)");

  let countersAnimated = false;

  function animateCounters() {
    if (countersAnimated) return;
    countersAnimated = true;

    statCounters.forEach((el) => {
      const target = parseInt(el.dataset.target, 10);
      const duration = 1200;
      let startTime = null;

      function step(timestamp) {
        if (!startTime) startTime = timestamp;
        const progress = Math.min((timestamp - startTime) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = Math.round(eased * target);
        if (progress < 1) {
          requestAnimationFrame(step);
        } else {
          el.textContent = target;
        }
      }
      requestAnimationFrame(step);
    });
  }

  function updateAboutSwap() {
    if (!pinMediaQuery.matches) return; // мобильный режим — ничего не переключаем

    const sectionHeight = aboutSection.offsetHeight;
    const scrollableDistance = sectionHeight - window.innerHeight;
    if (scrollableDistance <= 0) return;

    const rect = aboutSection.getBoundingClientRect();
    const scrolledIntoSection = -rect.top; // сколько уже проскроллили от начала секции
    const progress = Math.min(
      Math.max(scrolledIntoSection / scrollableDistance, 0),
      1,
    );

    if (progress > 0.55) {
      // Скролл вниз, прошли середину пина — показываем карточки
      textPanel.classList.remove("is-active");
      statsPanel.classList.add("is-active");
      animateCounters();
    } else if (progress < 0.45) {
      // Скролл вверх, вернулись до середины — показываем текст обратно
      statsPanel.classList.remove("is-active");
      textPanel.classList.add("is-active");
    }
  }

  // Троттлим через requestAnimationFrame, чтобы не пересчитывать на каждый пиксель
  let ticking = false;
  function onScroll() {
    if (!ticking) {
      requestAnimationFrame(() => {
        updateAboutSwap();
        ticking = false;
      });
      ticking = true;
    }
  }

  window.addEventListener("scroll", onScroll);
  window.addEventListener("resize", updateAboutSwap);

  // Проверяем состояние сразу при загрузке (если страница открыта не сверху)
  updateAboutSwap();
}
