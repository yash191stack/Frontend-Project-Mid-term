const lazyImages = document.querySelectorAll(".lazy-img");
const observer = new IntersectionObserver(entries => {
entries.forEach(entry => {
if (entry.isIntersecting) {
const img = entry.target;
img.src = img.getAttribute("data-src");
img.classList.remove("lazy-img");
observer.unobserve(img);
}
});
});


lazyImages.forEach(img => observer.observe(img));


// Modal Logic
const modal = document.getElementById("modal");
const modalImg = document.getElementById("modalImg");
const closeBtn = document.getElementById("closeBtn");


document.getElementById("gallery").addEventListener("click", e => {
if (e.target.tagName === "IMG") {
modal.style.display = "flex";
modalImg.src = e.target.src;
}
});


closeBtn.onclick = () => {
modal.style.display = "none";
};