function filterImg(category) {
  const images = document.querySelectorAll(".img-box");
  images.forEach((imgBox) => {
    if (category === "all" || imgBox.dataset.category === category) {
      imgBox.style.display = "block";
    } else {
      imgBox.style.display = "none";
    }
  });
}

let currentIndex = 0;
const imgBoxes = document.querySelectorAll(".img-box");
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");

imgBoxes.forEach((box, index) => {
  box.addEventListener("click", () => {
    currentIndex = index;
    openLightbox();
  });
});

function openLightbox() {
  lightbox.style.display = "flex";
  lightboxImg.src = imgBoxes[currentIndex].querySelector("img").src;
}

function closeLightbox() {
  lightbox.style.display = "none";
}

function prevImg() {
  currentIndex = (currentIndex - 1 + imgBoxes.length) % imgBoxes.length;
  lightboxImg.src = imgBoxes[currentIndex].querySelector("img").src;
}

function nextImg() {
  currentIndex = (currentIndex + 1) % imgBoxes.length;
  lightboxImg.src = imgBoxes[currentIndex].querySelector("img").src;
}
