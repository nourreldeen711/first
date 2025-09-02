// main.js
(function () {
    // اتأكد إن السكربت اتحمّل بعد الـ DOM (برضه حاطين defer في HTML)
    document.addEventListener("DOMContentLoaded", initTheme);

    function initTheme() {
        const btn = document.getElementById("theme-toggle");
        if (!btn) return; // زرار مش موجود

        const icon = btn.querySelector("i");
        const html = document.documentElement;

        // حِمّل الاختيار المحفوظ
        const saved = localStorage.getItem("theme");
        if (saved === "dark") {
            html.setAttribute("data-theme", "dark");
            if (icon) swapToSun(icon);
        } else if (saved === "light") {
            html.removeAttribute("data-theme");
            if (icon) swapToMoon(icon);
        } else {
            // مفيش حفظ: سيبها لايت افتراضيًا
            html.removeAttribute("data-theme");
            if (icon) swapToMoon(icon);
        }

        btn.addEventListener("click", () => {
            const isDark = html.getAttribute("data-theme") === "dark";
            if (isDark) {
                html.removeAttribute("data-theme");
                localStorage.setItem("theme", "light");
                if (icon) swapToMoon(icon);
            } else {
                html.setAttribute("data-theme", "dark");
                localStorage.setItem("theme", "dark");
                if (icon) swapToSun(icon);
            }
        });
    }

    function swapToSun(icon) {
        icon.classList.remove("fa-moon");
        icon.classList.add("fa-sun");
    }
    function swapToMoon(icon) {
        icon.classList.remove("fa-sun");
        icon.classList.add("fa-moon");
    }
})();


const slides = document.querySelector(".slides");
const slide = document.querySelectorAll(".slide");
const prev = document.querySelector(".prev");
const next = document.querySelector(".next");

let index = 0;

function showSlide(i) {
    if (i >= slide.length) index = 0;
    if (i < 0) index = slide.length - 1;
    slides.style.transform = `translateX(${-index * 100}%)`;
}

function autoSlide() {
    index++;
    showSlide(index);
}

next.addEventListener("click", () => {
    index++;
    showSlide(index);
});

prev.addEventListener("click", () => {
    index--;
    showSlide(index);
});

setInterval(autoSlide, 2000);




const track = document.getElementById("track");
const categories = document.querySelectorAll(".category");
let indexx = 0;
const visibleCount = 5; // كام كاتيجوري يظهر في الشاشة

function moveSlider() {
    indexx++;
    if (indexx > categories.length - visibleCount) indexx = 0;
    track.style.transform = `translateX(${-indexx * 150}px)`;
}

setInterval(moveSlider, 3000);


AOS.init({
    duration: 1000,  // مدة الانيميشن بالمللي ثانية
    once: true       // يتحرك مرة واحدة بس
  });