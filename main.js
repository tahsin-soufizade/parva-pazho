function scrollToSection(sectionId) {
  document.getElementById(sectionId).scrollIntoView({
    behavior: "smooth",
  });
}

// Mobile menu functionality
function toggleMobileMenu() {
  const mobileMenu = document.getElementById("mobileMenu");
  const hamburgerIcon = document.getElementById("hamburgerIcon");
  const closeIcon = document.getElementById("closeIcon");

  if (mobileMenu.classList.contains("hidden")) {
    mobileMenu.classList.remove("hidden");
    hamburgerIcon.classList.add("hidden");
    closeIcon.classList.remove("hidden");
    // Prevent body scroll when menu is open
    document.body.style.overflow = "hidden";
  } else {
    mobileMenu.classList.add("hidden");
    hamburgerIcon.classList.remove("hidden");
    closeIcon.classList.add("hidden");
    // Restore body scroll
    document.body.style.overflow = "auto";
  }
}

function closeMobileMenu() {
  const mobileMenu = document.getElementById("mobileMenu");
  const hamburgerIcon = document.getElementById("hamburgerIcon");
  const closeIcon = document.getElementById("closeIcon");

  mobileMenu.classList.add("hidden");
  hamburgerIcon.classList.remove("hidden");
  closeIcon.classList.add("hidden");
  // Restore body scroll
  document.body.style.overflow = "auto";
}

// Add event listener for mobile menu button
document
  .getElementById("mobileMenuBtn")
  .addEventListener("click", toggleMobileMenu);

// Close menu when clicking on overlay
document.getElementById("mobileMenu").addEventListener("click", function (e) {
  if (e.target === this) {
    closeMobileMenu();
  }
});

function handleSubmit(event) {
  event.preventDefault();

  // Create custom modal
  const modal = document.createElement("div");
  modal.className =
    "fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50";
  modal.innerHTML = `
                <div class="bg-white p-8 rounded-2xl max-w-md mx-4 text-center">
                    <div class="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                        <svg class="w-8 h-8 text-green-600" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M9,20.42L2.79,14.21L5.62,11.38L9,14.77L18.88,4.88L21.71,7.71L9,20.42Z"/>
                        </svg>
                    </div>
                    <h3 class="text-xl font-bold text-gray-800 mb-2">پیام شما ارسال شد!</h3>
                    <p class="text-gray-600 mb-6">در اسرع وقت با شما تماس خواهیم گرفت.</p>
                    <button onclick="this.closest('.fixed').remove()" class="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors">
                        متوجه شدم
                    </button>
                </div>
            `;

  document.body.appendChild(modal);
  event.target.reset();
}

// Add scroll animations
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px",
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.animationPlayState = "running";
    }
  });
}, observerOptions);

document.querySelectorAll(".fade-in").forEach((el) => {
  el.style.animationPlayState = "paused";
  observer.observe(el);
});
