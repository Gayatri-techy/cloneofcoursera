let currentIndex = 0;
const cards = document.querySelectorAll(".testimonial-card");
const dots = document.querySelectorAll(".dot");

function showSlide(index) {
  cards.forEach((card, i) => {
    card.classList.toggle("active", i === index);
    dots[i].classList.toggle("active", i === index);
  });
  currentIndex = index;
}

function changeSlide(step) {
  currentIndex = (currentIndex + step + cards.length) % cards.length;
  showSlide(currentIndex);
}

function goToSlide(index) {
  showSlide(index);
}

document.querySelectorAll(".accordion-header").forEach((header) => {
  header.addEventListener("click", () => {
    const item = header.parentElement;
    const isActive = item.classList.contains("active");

    document
      .querySelectorAll(".accordion-item")
      .forEach((i) => i.classList.remove("active"));

    if (!isActive) {
      item.classList.add("active");
    }
  });
});
