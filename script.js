const cars = document.querySelectorAll(".car");

const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const carName = document.getElementById("car-name");

const closeBtn = document.getElementById("close");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");

let currentIndex = 0;

// Open lightbox
cars.forEach((car, index) => {
  car.addEventListener("click", () => {
    currentIndex = index;
    showImage();
    lightbox.style.display = "flex";
  });
});

// Display image and car name
function showImage() {
  const image = cars[currentIndex].querySelector("img");
  const name = cars[currentIndex].querySelector("h3");

  lightboxImg.src = image.src;
  carName.textContent = name.textContent;
}

// Close lightbox
closeBtn.addEventListener("click", () => {
  lightbox.style.display = "none";
});

// Previous image
prevBtn.addEventListener("click", () => {
  currentIndex--;

  if (currentIndex < 0) {
    currentIndex = cars.length - 1;
  }

  showImage();
});

// Next image
nextBtn.addEventListener("click", () => {
  currentIndex++;

  if (currentIndex >= cars.length) {
    currentIndex = 0;
  }

  showImage();
});

// Close when clicking outside
lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) {
    lightbox.style.display = "none";
  }
});

// Keyboard controls
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    lightbox.style.display = "none";
  }

  if (lightbox.style.display === "flex") {
    if (event.key === "ArrowRight") {
      nextBtn.click();
    }

    if (event.key === "ArrowLeft") {
      prevBtn.click();
    }
  }
});
