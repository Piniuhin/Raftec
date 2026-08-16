/*=============== PARTNERS SPOTLIGHT ===============*/
// Картинка фона в секции Partners видна только в небольшом круге вокруг
// курсора мыши. Пока мышь движется — круг следует за ней (плавно, через
// requestAnimationFrame). Как только движение прекращается — через
// небольшую паузу (HIDE_DELAY) картинка плавно скрывается обратно.
// Если убрать курсор с секции — скрывается сразу.

export function initPartnersSpotlight() {
  const partnersSection = document.querySelector(".partners-section");
  const spotlight = document.getElementById("partnersSpotlight");

  if (!partnersSection || !spotlight) return;

  const HIDE_DELAY = 250; // мс без движения мыши, после которых картинка скрывается

  let hideTimeout = null;
  let rafId = null;
  let pendingX = 0;
  let pendingY = 0;

  // Применяем накопленную позицию курсора к CSS-переменным маски
  // (вынесено в отдельный кадр через rAF, чтобы не дёргать стили
  // на каждое отдельное событие mousemove, а максимум раз за кадр)
  function applySpotlightPosition() {
    spotlight.style.setProperty("--spot-x", `${pendingX}px`);
    spotlight.style.setProperty("--spot-y", `${pendingY}px`);
    rafId = null;
  }

  partnersSection.addEventListener("mousemove", (e) => {
    const rect = partnersSection.getBoundingClientRect();
    pendingX = e.clientX - rect.left;
    pendingY = e.clientY - rect.top;

    if (!rafId) {
      rafId = requestAnimationFrame(applySpotlightPosition);
    }

    // Мышь двигается — показываем картинку
    spotlight.classList.add("is-active");

    // Каждое новое движение сбрасывает таймер скрытия
    clearTimeout(hideTimeout);
    hideTimeout = setTimeout(() => {
      spotlight.classList.remove("is-active");
    }, HIDE_DELAY);
  });

  // Курсор ушёл с секции — сразу скрываем, не дожидаясь таймера
  partnersSection.addEventListener("mouseleave", () => {
    clearTimeout(hideTimeout);
    spotlight.classList.remove("is-active");
  });
}
