// ============================================
// NAVIGATION & HAMBURGER MENU
// ============================================
const hamburger = document.getElementById("hamburger")
const navMenu = document.getElementById("navMenu")
const navLinks = document.querySelectorAll(".nav-link")

hamburger.addEventListener("click", () => {
  hamburger.classList.toggle("active")
  navMenu.classList.toggle("active")
})

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    hamburger.classList.remove("active")
    navMenu.classList.remove("active")
  })
})

// ============================================
// PARALLAX EFFECT
// ============================================
const heroBackground = document.getElementById("heroBackground")
const heroImage = document.querySelector(".hero-image")

window.addEventListener("scroll", () => {
  const scrollY = window.scrollY
  if (heroBackground) {
    heroBackground.style.transform = `translateY(${scrollY * 0.5}px)`
  }

  if (heroImage) {
    heroImage.style.transform = `translateY(${scrollY * 0.3}px)`
  }
})

// ============================================
// INTERSECTION OBSERVER FOR REVEAL ANIMATIONS
// ============================================
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -100px 0px",
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.animation = "revealAnimation 0.8s ease-out forwards"
      observer.unobserve(entry.target)
    }
  })
}, observerOptions)

document.querySelectorAll(".reveal").forEach((element) => {
  observer.observe(element)
})

// ============================================
// MODAL FUNCTIONALITY
// ============================================
const serviceCards = document.querySelectorAll(".service-card")
const portfolioItems = document.querySelectorAll(".portfolio-item")
const modals = document.querySelectorAll(".modal")
const modalCloseButtons = document.querySelectorAll(".modal-close")

// Service modals
serviceCards.forEach((card) => {
  card.addEventListener("click", () => {
    const modalId = card.getAttribute("data-modal") + "Modal"
    const modal = document.getElementById(modalId)
    if (modal) {
      modal.classList.add("active")
      document.body.style.overflow = "hidden"
    }
  })
})

// Portfolio modals
portfolioItems.forEach((item) => {
  item.addEventListener("click", () => {
    const portfolioId = item.getAttribute("data-portfolio")
    const modal = document.getElementById("portfolio" + portfolioId + "Modal")
    if (modal) {
      modal.classList.add("active")
      document.body.style.overflow = "hidden"
    }
  })
})

// Close modals
modalCloseButtons.forEach((button) => {
  button.addEventListener("click", (e) => {
    const modal = e.target.closest(".modal")
    modal.classList.remove("active")
    document.body.style.overflow = "auto"
  })
})

// Close modal on background click
modals.forEach((modal) => {
  modal.addEventListener("click", (e) => {
    if (e.target === modal) {
      modal.classList.remove("active")
      document.body.style.overflow = "auto"
    }
  })
})

// Close modal on Escape key
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    modals.forEach((modal) => {
      modal.classList.remove("active")
      document.body.style.overflow = "auto"
    })
  }
})

// ============================================
// TESTIMONIALS CAROUSEL
// ============================================
const testimonialSlides = document.querySelectorAll(".testimonial-slide")
const prevBtn = document.getElementById("prevBtn")
const nextBtn = document.getElementById("nextBtn")
let currentSlide = 0

function showSlide(n) {
  testimonialSlides.forEach((slide) => slide.classList.remove("active"))
  testimonialSlides[n].classList.add("active")
}

function nextSlide() {
  currentSlide = (currentSlide + 1) % testimonialSlides.length
  showSlide(currentSlide)
}

function prevSlide() {
  currentSlide = (currentSlide - 1 + testimonialSlides.length) % testimonialSlides.length
  showSlide(currentSlide)
}

prevBtn.addEventListener("click", prevSlide)
nextBtn.addEventListener("click", nextSlide)

// Auto-advance carousel
setInterval(nextSlide, 6000)

// Initialize first slide
showSlide(0)

// ============================================
// CONTACT FORM HANDLING
// ============================================
const contactForm = document.getElementById("contactForm")
const formStatus = document.getElementById("formStatus")
const submitBtn = document.getElementById("submitBtn")

contactForm.addEventListener("submit", async (e) => {
  e.preventDefault()

  const formData = new FormData(contactForm)
  const originalBtnText = submitBtn.textContent

  submitBtn.textContent = "Sending..."
  submitBtn.disabled = true

  try {
    const response = await fetch(contactForm.action, {
      method: "POST",
      body: formData,
    })

    if (response.ok) {
      formStatus.textContent = "Message sent successfully! We'll get back to you soon."
      formStatus.classList.add("success")
      formStatus.classList.remove("error")
      contactForm.reset()

      setTimeout(() => {
        formStatus.classList.remove("success")
        formStatus.textContent = ""
      }, 5000)
    } else {
      throw new Error("Form submission failed")
    }
  } catch (error) {
    formStatus.textContent = "Error sending message. Please try again."
    formStatus.classList.add("error")
    formStatus.classList.remove("success")
  } finally {
    submitBtn.textContent = originalBtnText
    submitBtn.disabled = false
  }
})

// ============================================
// SMOOTH SCROLL BEHAVIOR
// ============================================
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    const href = this.getAttribute("href")
    if (href !== "#" && document.querySelector(href)) {
      e.preventDefault()
      document.querySelector(href).scrollIntoView({
        behavior: "smooth",
      })
    }
  })
})

// ============================================
// NAVBAR BACKGROUND ON SCROLL
// ============================================
const navbar = document.getElementById("navbar")

window.addEventListener("scroll", () => {
  if (window.scrollY > 50) {
    navbar.style.background = "rgba(10, 29, 59, 0.98)"
  } else {
    navbar.style.background = "rgba(10, 29, 59, 0.95)"
  }
})
