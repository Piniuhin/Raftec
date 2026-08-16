/*=============== ABOUT SECTION ===============*/

// ===== ABOUT SCROLL =====

export function initAboutSection() {
  const observer = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        // Когда элемент появляется на экране
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target); // Отключаем слежение после анимации
        }
      });
    },
    { threshold: 0.2 },
  ); // Анимация сработает, когда блок будет виден на 20%

  // Находим нужный элемент и запускаем наблюдатель
  const target = document.querySelector(".about-content-right");
  if (target) {
    observer.observe(target);
  }
}
