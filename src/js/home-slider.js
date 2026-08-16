/*=============== HOME SLIDER ===============*/

export function initHomeSlider() {
  // Данные слайдов
  const slidesData = [
    {
      image: "./img/hero/3_maket_001.webp", // замените на свои пути
      title: "Gold Series Valves",
    },
    {
      image: "./img/hero/3_maket_002.webp",
      title: "Collectors", // Collectors Надёжные коллекторные системы
    },
    {
      image: "./img/hero/3_maket_003.webp",
      title: "White Series Valves", // Experience  Innovation  Reliability
    },
    {
      image: "./img/hero/3_maket_004.webp",
      title: "Black Series Valves",
    },
    {
      image: "./img/hero/3_maket_005.webp",
      title: "Yellow Series Valves", // Experience  Innovation  Reliability
    },
    {
      image: "./img/hero/3_maket_006.webp",
      title: "Sanitary Valves",
    },
    {
      image: "./img/hero/3_maket_007.webp",
      title: "Hoses",
    },
    {
      image: "./img/hero/3_maket_008.webp",
      title: "Push Fittings",
    },
    {
      image: "img/hero/3_maket_009_1920x829-1920x829.webp",
      title: "Threaded Fittings",
    },
  ];

  const sliderWrapper = document.getElementById("sliderWrapper");
  const dotsContainer = document.getElementById("sliderDotsHome");
  const prevBtn = document.getElementById("sliderPrev");
  const nextBtn = document.getElementById("sliderNext");
  const slider = document.querySelector(".home-slider");

  // Защита нужна для страниц без слайдера в разметке
  // (privacy.html, cookie.html и т.п.) — та же логика, что чинили
  // в lang.js/search.js/main.js для privacy.html
  if (!sliderWrapper || !dotsContainer || !prevBtn || !nextBtn || !slider) {
    return;
  }

  let currentSlide = 0;
  let intervalId = null;
  const slideInterval = 4000; // 4 секунды

  // Создаём слайды и точки
  function buildSlider() {
    sliderWrapper.innerHTML = "";
    dotsContainer.innerHTML = "";

    slidesData.forEach((data, index) => {
      // Слайд
      const slide = document.createElement("div");
      slide.className = `slide ${index === 0 ? "active" : ""}`;
      slide.dataset.index = index;

      const img = document.createElement("img");
      img.src = data.image;
      img.alt = data.title;
      img.loading = "lazy";

      img.addEventListener("error", () => {
        console.error(`❌ Не удалось загрузить изображение: ${data.image}`);
      });

      img.addEventListener("load", () => {
        console.log(`✅ Загружено: ${data.image}`);
      });

      slide.appendChild(img);

      const caption = document.createElement("div");
      caption.className = "slide-caption";
      caption.setAttribute("data-i18n", `slide_${index + 1}`);
      caption.textContent = data.title;
      slide.appendChild(caption);

      sliderWrapper.appendChild(slide);

      // Точка
      const dot = document.createElement("button");
      dot.className = `dot ${index === 0 ? "active" : ""}`;
      dot.dataset.index = index;
      dot.setAttribute("role", "tab");
      dot.setAttribute("aria-label", `Slide ${index + 1}`);
      dotsContainer.appendChild(dot);
    });
  }

  // Переключение на определённый слайд
  function goToSlide(index) {
    const slides = document.querySelectorAll(".slide");
    const dots = document.querySelectorAll(".dot");

    if (index < 0) index = slides.length - 1;
    if (index >= slides.length) index = 0;

    // Убираем активный класс у всех слайдов и точек
    slides.forEach((s) => s.classList.remove("active"));
    dots.forEach((d) => d.classList.remove("active"));

    // Добавляем активный класс текущему слайду и точке
    slides[index].classList.add("active");
    dots[index].classList.add("active");

    currentSlide = index;
  }

  // Следующий слайд
  function nextSlide() {
    goToSlide(currentSlide + 1);
  }

  // Предыдущий слайд
  function prevSlide() {
    goToSlide(currentSlide - 1);
  }

  // Запуск автопрокрутки
  function startAutoPlay() {
    if (intervalId) clearInterval(intervalId);
    intervalId = setInterval(nextSlide, slideInterval);
  }

  // Остановка автопрокрутки
  function stopAutoPlay() {
    if (intervalId) {
      clearInterval(intervalId);
      intervalId = null;
    }
  }

  // Обработчики событий
  function initSlider() {
    buildSlider();

    // Кнопки
    prevBtn.addEventListener("click", () => {
      prevSlide();
      stopAutoPlay();
      startAutoPlay();
    });

    nextBtn.addEventListener("click", () => {
      nextSlide();
      stopAutoPlay();
      startAutoPlay();
    });

    // Точки
    document.querySelectorAll(".dot").forEach((dot) => {
      dot.addEventListener("click", function () {
        const index = parseInt(this.dataset.index);
        goToSlide(index);
        stopAutoPlay();
        startAutoPlay();
      });
    });

    // Пауза при наведении на слайдер
    slider.addEventListener("mouseenter", stopAutoPlay);
    slider.addEventListener("mouseleave", startAutoPlay);

    // Клавиатура (стрелки)
    document.addEventListener("keydown", (e) => {
      if (e.key === "ArrowLeft") {
        prevSlide();
        stopAutoPlay();
        startAutoPlay();
      } else if (e.key === "ArrowRight") {
        nextSlide();
        stopAutoPlay();
        startAutoPlay();
      }
    });

    // Запуск автопрокрутки
    startAutoPlay();
  }

  // Инициализация
  initSlider();
}
