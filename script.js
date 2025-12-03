let index=0;
const slides = document.querySelectorAll(".slide");
function showslide(i){
    slides.forEach(slide => slide.classList.remove("active"));
    slides[i].classList.add("active");
}
function nextslide() {
    index = (index -1 + slides.length) % slides.length;
    showslide(index);
}
setInterval(nextslide,5000);