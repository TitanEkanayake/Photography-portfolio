// --- MOBILE NAVIGATION ---
const navSlide = () => {
  const burger = document.querySelector(".burger");
  const nav = document.querySelector(".nav-links");
  const navLinks = document.querySelectorAll(".nav-links li");

  burger.addEventListener("click", () => {
    // Toggle Nav
    nav.classList.toggle("nav-active");

    // Animate Links
    navLinks.forEach((link, index) => {
      if (link.style.animation) {
        link.style.animation = "";
      } else {
        link.style.animation = `navLinkFade 0.5s ease forwards ${index / 7 + 0.3}s`;
      }
    });

    burger.classList.toggle("toggle");
  });
};
navSlide();

// --- LIGHTBOX FUNCTIONALITY ---
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const galleryItems = document.querySelectorAll(".gallery-item img");
const closeBtn = document.querySelector(".close");

// Open Lightbox
galleryItems.forEach((item) => {
  item.addEventListener("click", () => {
    lightbox.style.display = "block";
    lightboxImg.src = item.src;
  });
});

// Close Lightbox
closeBtn.addEventListener("click", () => {
  lightbox.style.display = "none";
});

// Close Lightbox when clicking outside image
lightbox.addEventListener("click", (e) => {
  if (e.target !== lightboxImg) {
    lightbox.style.display = "none";
  }
});

const portfolioData = {
  nature: [
    "Images/Nature/nature1.jpg",
    "Images/Nature/nature2.jpg",
    "Images/Nature/nature3.jpg",
    "Images/Nature/nature4.jpg",
  ],
  architecture: [
    "Images/Architecture/architecture1.jpg",
    "Images/Architecture/architecture2.jpg",
    "Images/Architecture/architecture3.jpg",
    "Images/Architecture/architecture4.jpg",
  ],
  fashion: [
    "Images/Fashion/fashion1.jpg",
    "Images/Fashion/fashion2.jpg",
    "Images/Fashion/fashion3.jpg",
    "Images/Fashion/fashion4.jpg",
    "Images/Fashion/fashion5.jpg",
  ],
};

// Function to open the modal
function openCategory(category) {
  const modal = document.getElementById("category-modal");
  const grid = document.getElementById("modal-grid");
  const title = document.getElementById("modal-title");

  // Clear previous images
  grid.innerHTML = "";
  title.innerText = category;

  // Get images for this category
  const images = portfolioData[category];

  if (images) {
    images.forEach((imageSrc) => {
      const img = document.createElement("img");
      img.src = imageSrc;

      // *** NEW: Add click event to open full resolution ***
      img.onclick = function () {
        openFullView(imageSrc);
      };

      grid.appendChild(img);
    });
  }

  modal.style.display = "block";
}

function closeCategory() {
  document.getElementById("category-modal").style.display = "none";
}

// --- NEW FULL VIEW FUNCTIONS ---

function openFullView(src) {
  const fullModal = document.getElementById("full-view-modal");
  const fullImage = document.getElementById("full-image");

  fullImage.src = src; // Set the large image source
  fullModal.style.display = "flex"; // Show the modal
}

function closeFullView() {
  document.getElementById("full-view-modal").style.display = "none";
}

// Close modal if clicking outside the image grid
window.onclick = function (event) {
  const modal = document.getElementById("category-modal");
  if (event.target == modal) {
    modal.style.display = "none";
  }
};
