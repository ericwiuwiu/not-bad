let slides = document.querySelectorAll(".slide");
let index = 0;

function showSlide(i) {
  slides.forEach(slide => slide.classList.remove("active"));
  slides[i].classList.add("active");
}

function nextSlide() {
  if (index < slides.length - 1) {
    index++;
    showSlide(index);
  }
}

function prevSlide() {
  if (index > 0) {
    index--;
    showSlide(index);
  }
}

/* HEART GENERATOR */
const hearts = document.querySelector(".hearts");

for (let i = 0; i < 30; i++) {
  let heart = document.createElement("span");
  heart.innerHTML = "💗";
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.animationDuration = 5 + Math.random() * 5 + "s";
  heart.style.fontSize = 15 + Math.random() * 25 + "px";
  hearts.appendChild(heart);
}
