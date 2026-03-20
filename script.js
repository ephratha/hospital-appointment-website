/**
 * St. Paul's Hospital - JavaScript Interactive Features
 * INSY3081 Final Project
 */

// Wait for DOM to fully load
document.addEventListener("DOMContentLoaded", () => {
  // Initialize all interactive features
  initMobileMenu()
  initAppointmentForm()
  initDoctorCarousel()
  initDepartmentFilter()
  initContactForm()
  initFeedbackForm()
  initDateValidation()
  initDarkMode()
  initScrollToTop()
  initFadeInAnimations()

  console.log("St. Paul's Hospital website loaded successfully")
})

/**
 * Mobile Menu Toggle
 */
function initMobileMenu() {
  const menuToggle = document.getElementById("menuToggle")
  const mainNav = document.getElementById("mainNav")

  if (!menuToggle || !mainNav) return

  menuToggle.addEventListener("click", function () {
    this.classList.toggle("active")
    mainNav.classList.toggle("active")
  })

  // Close menu when clicking on a link
  const navLinks = mainNav.querySelectorAll("a")
  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      menuToggle.classList.remove("active")
      mainNav.classList.remove("active")
    })
  })
}

/**
 * Appointment Form Validation and Submission
 */
function initAppointmentForm() {
  const appointmentForm = document.getElementById("appointmentForm")

  if (!appointmentForm) return

  const inputs = appointmentForm.querySelectorAll("input, select, textarea")
  inputs.forEach((input) => {
    input.addEventListener("blur", function () {
      validateField(this)
    })
  })

  // Form submission
  appointmentForm.addEventListener("submit", (e) => {
    e.preventDefault()

    // Validate all fields
    let isValid = true
    inputs.forEach((input) => {
      if (!validateField(input)) {
        isValid = false
      }
    })

    if (isValid) {
      // Show loading spinner
      const loadingSpinner = document.getElementById("loadingSpinner")
      if (loadingSpinner) {
        loadingSpinner.style.display = "block"
      }

      // Simulate API call delay
      setTimeout(() => {
        if (loadingSpinner) {
          loadingSpinner.style.display = "none"
        }

        const successMessage = document.getElementById("successMessage")
        if (successMessage) {
          successMessage.classList.add("show")
          successMessage.style.display = "block"
          document.body.style.overflow = "hidden"
        }

        // Display appointment summary
        displayAppointmentSummary()

        setTimeout(() => {
          appointmentForm.reset()
          if (successMessage) {
            successMessage.classList.remove("show")
            successMessage.style.display = "none"
            document.body.style.overflow = "auto"
          }
        }, 5000)

        const closeModal = () => {
          if (successMessage) {
            successMessage.classList.remove("show")
            successMessage.style.display = "none"
            document.body.style.overflow = "auto"
          }
        }

        successMessage.addEventListener("click", closeModal)
        document.addEventListener("keydown", (e) => {
          if (e.key === "Escape") closeModal()
        })
      }, 1500)
    }
  })
}

/**
 * Validate individual form field
 */
function validateField(field) {
  const errorElement = document.getElementById(field.id + "Error")
  let isValid = true

  // Check if field is required and empty
  if (field.hasAttribute("required") && !field.value.trim()) {
    isValid = false
    if (errorElement) {
      errorElement.style.display = "block"
      field.classList.add("error")
    }
  } else if (field.type === "email" && field.value) {
    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(field.value)) {
      isValid = false
      if (errorElement) {
        errorElement.textContent = "Please enter a valid email address"
        errorElement.style.display = "block"
        field.classList.add("error")
      }
    }
  } else if (field.type === "tel" && field.value) {
    // Phone validation
    const phoneRegex = /^[0-9+\-\s()]+$/
    if (!phoneRegex.test(field.value) || field.value.length < 10) {
      isValid = false
      if (errorElement) {
        errorElement.textContent = "Please enter a valid phone number"
        errorElement.style.display = "block"
        field.classList.add("error")
      }
    }
  }

  // If valid, hide error
  if (isValid && errorElement) {
    errorElement.style.display = "none"
    field.classList.remove("error")
  }

  return isValid
}

/**
 * Display appointment summary after booking
 */
function displayAppointmentSummary() {
  const summarySection = document.getElementById("appointmentSummary")
  if (!summarySection) return

  // Get form values
  const fullname = document.getElementById("fullname")?.value || "-"
  const email = document.getElementById("email")?.value || "-"
  const phone = document.getElementById("phone")?.value || "-"
  const department = document.getElementById("departmentSelect")?.value || "-"
  const doctor = document.getElementById("doctorSelect")?.value || "-"
  const date = document.getElementById("date")?.value || "-"
  const time = document.getElementById("time")?.value || "-"

  // Update summary table
  if (document.getElementById("summaryName")) document.getElementById("summaryName").textContent = fullname
  if (document.getElementById("summaryEmail")) document.getElementById("summaryEmail").textContent = email
  if (document.getElementById("summaryPhone")) document.getElementById("summaryPhone").textContent = phone
  if (document.getElementById("summaryDepartment"))
    document.getElementById("summaryDepartment").textContent = department
  if (document.getElementById("summaryDoctor")) document.getElementById("summaryDoctor").textContent = doctor
  if (document.getElementById("summaryDate")) document.getElementById("summaryDate").textContent = date
  if (document.getElementById("summaryTime")) document.getElementById("summaryTime").textContent = time

  // Show summary section
  summarySection.style.display = "block"
}

/**
 * Doctor Carousel Navigation
 */
function initDoctorCarousel() {
  const carouselTrack = document.getElementById("carouselTrack")
  const prevBtn = document.getElementById("prevBtn")
  const nextBtn = document.getElementById("nextBtn")

  if (!carouselTrack || !prevBtn || !nextBtn) return

  let currentIndex = 0
  const cards = carouselTrack.querySelectorAll(".doctor-card")
  const totalCards = cards.length

  // Update carousel position
  function updateCarousel() {
    const translateX = -currentIndex * 100
    carouselTrack.style.transform = `translateX(${translateX}%)`

    // Update button states
    prevBtn.disabled = currentIndex === 0
    nextBtn.disabled = currentIndex === totalCards - 1
  }

  // Previous button
  prevBtn.addEventListener("click", () => {
    if (currentIndex > 0) {
      currentIndex--
      updateCarousel()
    }
  })

  // Next button
  nextBtn.addEventListener("click", () => {
    if (currentIndex < totalCards - 1) {
      currentIndex++
      updateCarousel()
    }
  })

  // Initialize
  updateCarousel()
}

/**
 * Department Filter for Doctors Page
 */
function initDepartmentFilter() {
  const departmentSelect = document.getElementById("department")
  const carouselTrack = document.getElementById("carouselTrack")

  if (!departmentSelect || !carouselTrack) return

  departmentSelect.addEventListener("change", function () {
    const selectedDepartment = this.value
    const doctorCards = carouselTrack.querySelectorAll(".doctor-card")

    doctorCards.forEach((card) => {
      const cardDepartment = card.getAttribute("data-department")

      if (selectedDepartment === "all" || cardDepartment === selectedDepartment) {
        card.style.display = "block"
      } else {
        card.style.display = "none"
      }
    })

    // Reset carousel to first visible card
    carouselTrack.style.transform = "translateX(0%)"
  })
}

/**
 * Contact Form Validation and Submission
 */
function initContactForm() {
  const contactForm = document.getElementById("contactForm")

  if (!contactForm) return

  contactForm.addEventListener("submit", (e) => {
    e.preventDefault()

    // Validate fields
    const name = document.getElementById("name")
    const email = document.getElementById("contactEmail")
    const subject = document.getElementById("subject")
    const message = document.getElementById("message")

    let isValid = true

    if (!name.value.trim()) {
      document.getElementById("nameError").style.display = "block"
      isValid = false
    } else {
      document.getElementById("nameError").style.display = "none"
    }

    if (!email.value.trim() || !email.value.includes("@")) {
      document.getElementById("contactEmailError").style.display = "block"
      isValid = false
    } else {
      document.getElementById("contactEmailError").style.display = "none"
    }

    if (!subject.value.trim()) {
      document.getElementById("subjectError").style.display = "block"
      isValid = false
    } else {
      document.getElementById("subjectError").style.display = "none"
    }

    if (!message.value.trim()) {
      document.getElementById("messageError").style.display = "block"
      isValid = false
    } else {
      document.getElementById("messageError").style.display = "none"
    }

    if (isValid) {
      const successMessage = document.getElementById("contactSuccessMessage")
      if (successMessage) {
        successMessage.classList.add("show")
        successMessage.style.display = "block"
        document.body.style.overflow = "hidden"
      }

      // Reset form
      setTimeout(() => {
        contactForm.reset()
        if (successMessage) {
          successMessage.classList.remove("show")
          successMessage.style.display = "none"
          document.body.style.overflow = "auto"
        }
      }, 5000)
    }
  })
}

/**
 * Feedback Form Submission
 */
function initFeedbackForm() {
  const feedbackForm = document.getElementById("feedbackForm")

  if (!feedbackForm) return

  feedbackForm.addEventListener("submit", (e) => {
    e.preventDefault()

    const rating = feedbackForm.querySelector('input[name="rating"]:checked')

    if (rating) {
      const successMessage = document.getElementById("feedbackSuccess")
      if (successMessage) {
        successMessage.classList.add("show")
        successMessage.style.display = "block"
        document.body.style.overflow = "hidden"
      }

      // Reset form
      setTimeout(() => {
        feedbackForm.reset()
        if (successMessage) {
          successMessage.classList.remove("show")
          successMessage.style.display = "none"
          document.body.style.overflow = "auto"
        }
      }, 5000)
    }
  })
}

/**
 * Date Validation - Prevent past dates
 */
function initDateValidation() {
  const dateInput = document.getElementById("date")

  if (!dateInput) return

  // Set minimum date to today
  const today = new Date().toISOString().split("T")[0]
  dateInput.setAttribute("min", today)
}

/**
 * Dark Mode Toggle
 * Enhanced dark mode with smooth transitions and localStorage persistence
 */
function initDarkMode() {
  const themeToggle = document.getElementById("themeToggle")
  const themeIcon = document.getElementById("themeIcon")

  if (!themeToggle) return

  // Check for saved theme preference or default to light
  const savedTheme = localStorage.getItem("theme") || "light"
  document.documentElement.setAttribute("data-theme", savedTheme)

  // Update icon based on current theme
  if (savedTheme === "dark") {
    themeIcon.textContent = "☀️"
  } else {
    themeIcon.textContent = "🌙"
  }

  // Toggle theme on button click
  themeToggle.addEventListener("click", () => {
    const currentTheme = document.documentElement.getAttribute("data-theme")
    const newTheme = currentTheme === "light" ? "dark" : "light"

    // Apply new theme
    document.documentElement.setAttribute("data-theme", newTheme)
    localStorage.setItem("theme", newTheme)

    // Update button icon with animation
    themeToggle.style.transform = "scale(0.8) rotate(180deg)"
    setTimeout(() => {
      themeIcon.textContent = newTheme === "dark" ? "☀️" : "🌙"
      themeToggle.style.transform = "scale(1) rotate(0deg)"
    }, 150)

    console.log(`[v0] Theme switched to ${newTheme} mode`)
  })
}

/**
 * Scroll to Top Button
 */
function initScrollToTop() {
  // Create scroll to top button
  const scrollBtn = document.createElement("button")
  scrollBtn.className = "scroll-to-top"
  scrollBtn.setAttribute("aria-label", "Scroll to top")
  scrollBtn.innerHTML = "↑"
  document.body.appendChild(scrollBtn)

  // Show/hide button based on scroll position
  window.addEventListener("scroll", () => {
    if (window.pageYOffset > 300) {
      scrollBtn.classList.add("show")
    } else {
      scrollBtn.classList.remove("show")
    }
  })

  // Scroll to top on click
  scrollBtn.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    })
  })
}

/**
 * Fade-in animations on scroll
 */
function initFadeInAnimations() {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px",
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("fade-in")
        observer.unobserve(entry.target)
      }
    })
  }, observerOptions)

  // Observe all sections and cards
  const elementsToAnimate = document.querySelectorAll("section, .card, .stat-box, .mission-box, .vision-box")
  elementsToAnimate.forEach((element) => {
    observer.observe(element)
  })
}

/**
 * Dynamic Doctor Selection based on Department
 * Enhanced with more departments and doctors matching St. Paul's Hospital services
 */

// 1. COMPREHENSIVE DOCTOR DATA (Synced with Appointment Page)
const allDoctors = [
    { name: "Dr. Sara Alemu", dept: "Cardiology", spec: "Interventional Cardiology", exp: "15", img: "images/doctora.jpg" },
    { name: "Dr. Tadesse Yohannes", dept: "Cardiology", spec: "Cardiac Surgery", exp: "25", img: "images/doctor1.jpg" },
    { name: "Dr. Daniel Challa", dept: "Neurology", spec: "Neurosurgery", exp: "18", img: "images/doctor2.jpg" },
    { name: "Dr. Brook Alemu", dept: "Neurology", spec: "Clinical Neurology", exp: "11", img: "images/doctor3.png" },
    { name: "Dr. Hanna Eshetu", dept: "Pediatrics", spec: "Pediatric Intensive Care", exp: "12", img: "images/doctorb.jpg" },
    { name: "Dr. Samuel Bekele", dept: "Pediatrics", spec: "Neonatal Care", exp: "14", img: "images/doctor5.jpg" },
    { name: "Dr. Minho Lee", dept: "Orthopedics", spec: "Orthopedic Surgery", exp: "20", img: "images/doctor4.jpg" },
    { name: "Dr. Yonas Assefa", dept: "Orthopedics", spec: "Joint Replacement", exp: "22", img: "images/doctor6.jpg" },
    { name: "Dr. Bekele Tesfaye", dept: "Oncology", spec: "Medical Oncology", exp: "16", img: "images/doctor7.jpg" },
    { name: "Dr. Helen Berhe", dept: "Oncology", spec: "Radiotherapy", exp: "15", img: "images/doctorf.jpg" },
    { name: "Dr. Almaz Tekle", dept: "Obstetrics", spec: "High-Risk Obstetrics", exp: "17", img: "images/doctord.jpg" },
    { name: "Dr. Sosina Hailu", dept: "Obstetrics", spec: "Gynecological Surgery", exp: "13", img: "images/doctore.jpg" },
    { name: "Dr. Amina Yusuf", dept: "Emergency", spec: "Trauma Care", exp: "14", img: "images/doctorc.jpg" },
    { name: "Dr. Kibrom Tekle", dept: "Emergency", spec: "Emergency Medicine", exp: "10", img: "images/doctor8.jpg" }
];

// 2. FUNCTION TO RENDER CARDS
function renderDoctors(filterDept = 'all', searchTerm = '') {
    const grid = document.getElementById('doctorGrid');
    if (!grid) return;

    grid.innerHTML = ''; // Clear grid

    const filtered = allDoctors.filter(doc => {
        const matchesDept = filterDept === 'all' || doc.dept === filterDept;
        const matchesSearch = doc.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                              doc.spec.toLowerCase().includes(searchTerm.toLowerCase());
        return matchesDept && matchesSearch;
    });

    filtered.forEach(doc => {
        const card = `
            <div class="doctor-card-item">
                <img src="${doc.img}" alt="${doc.name}">
                <span class="dept-tag">${doc.dept}</span>
                <h3>${doc.name}</h3>
                <p><strong>Specification:</strong> ${doc.spec}</p>
                <p><strong>Experience:</strong> ${doc.exp} years</p>
            </div>
        `;
        grid.innerHTML += card;
    });
}

// 3. EVENT LISTENERS
document.addEventListener('DOMContentLoaded', () => {
    const deptFilter = document.getElementById('deptFilter');
    const doctorSearch = document.getElementById('doctorSearch');

    if (deptFilter) {
        deptFilter.addEventListener('change', () => {
            renderDoctors(deptFilter.value, doctorSearch.value);
        });
    }

    if (doctorSearch) {
        doctorSearch.addEventListener('input', () => {
            renderDoctors(deptFilter.value, doctorSearch.value);
        });
    }

    renderDoctors(); // Initial load
});

// 4. SYNC WITH APPOINTMENT PAGE DROPDOWN
function updateDoctorsList() {
    const deptSelect = document.getElementById('departmentSelect');
    const docSelect = document.getElementById('doctorSelect');
    if (!deptSelect || !docSelect) return;

    const selectedDept = deptSelect.value;
    docSelect.innerHTML = '<option value="" disabled selected>-- Select a Specialist --</option>';

    // Filter from the same data source
    const filtered = allDoctors.filter(doc => doc.dept === selectedDept);
    
    filtered.forEach(doc => {
        const option = document.createElement('option');
        const displayText = `${doc.name} - ${doc.spec}`; // Cohesive Name - Specification
        option.value = displayText;
        option.textContent = displayText;
        docSelect.appendChild(option);
    });
}

  // Clear previous options
  doctorSelect.innerHTML = '<option value="">-- Select a Doctor --</option>'

  // Add doctors for selected department
  if (doctorsByDepartment[selectedDepartment]) {
    doctorsByDepartment[selectedDepartment].forEach((doctor) => {
      const option = document.createElement("option")
      option.value = doctor.name
      option.textContent = `${doctor.name} - ${doctor.spec}`
      doctorSelect.appendChild(option)
    })
  }


// Console message for development
console.log("%c🏥 St. Paul's Hospital Website", "color: #0066CC; font-size: 20px; font-weight: bold;")
console.log("%cINSY3081 Internet Programming Final Project", "color: #00A8A8; font-size: 14px;")
console.log("%cWorld-Class Healthcare Services", "color: #28A745; font-size: 12px;")
