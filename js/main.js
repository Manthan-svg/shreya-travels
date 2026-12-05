/* ============================================================
   SHREYA TRAVELS — Main JavaScript
   Nav toggle, animations, forms, FAQ accordion
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  // ==========================================
  // 1. HEADER SCROLL EFFECT
  // ==========================================
  const header = document.getElementById('header');
  let lastScroll = 0;

  const handleScroll = () => {
    const currentScroll = window.scrollY;
    if (currentScroll > 60) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
    lastScroll = currentScroll;
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll(); // Run once on load

  // ==========================================
  // 2. PREMIUM MOBILE DRAWER
  // ==========================================
  (function initPremiumDrawer() {
    const hamburger = document.getElementById('hamburger');
    if (!hamburger) return;

    // Active page detection
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';

    const isActive = (page) => currentPage === page ? ' active' : '';

    // Build drawer HTML
    const drawerHTML = `
      <div class="mobile-nav-overlay" id="mobileNavOverlay"></div>
      <aside class="mobile-drawer" id="mobileDrawer" role="dialog" aria-modal="true" aria-label="Navigation Menu" aria-hidden="true">

        <!-- HEADER -->
        <div class="mobile-drawer-header">
          <a href="index.html" class="drawer-logo" id="drawerLogoLink">
            <div class="drawer-logo-icon">&#9992;&#65039;</div>
            <div class="drawer-logo-text">
              <span class="drawer-logo-name">Shreya Travels</span>
              <span class="drawer-logo-est">&#10022; Est. 1995 &#10022;</span>
            </div>
          </a>
          <button class="drawer-close-btn" id="drawerCloseBtn" aria-label="Close navigation menu">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
              <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>
        </div>

        <!-- SCROLLABLE AREA -->
        <div class="mobile-drawer-scroll">

          <!-- WELCOME CARD -->
          <div class="drawer-welcome">
            <div class="drawer-welcome-text">
              <div class="welcome-tag">&#10022; Welcome aboard</div>
              <p>Discover handcrafted journeys designed just for you.</p>
            </div>
            <span class="drawer-welcome-icon">&#127757;</span>
          </div>

          <!-- NAVIGATION -->
          <nav class="drawer-nav" aria-label="Mobile navigation">
            <div class="drawer-nav-label">Navigate</div>
            <ul class="drawer-nav-list">

              <li class="drawer-nav-item">
                <a href="index.html" class="drawer-nav-link${isActive('index.html')}">
                  <span class="drawer-nav-icon">&#127968;</span>
                  <span class="drawer-nav-text">Home</span>
                  <svg class="drawer-nav-arrow" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>
                </a>
              </li>

              <li class="drawer-nav-item">
                <a href="about.html" class="drawer-nav-link${isActive('about.html')}">
                  <span class="drawer-nav-icon">&#128100;</span>
                  <span class="drawer-nav-text">About Us</span>
                  <svg class="drawer-nav-arrow" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>
                </a>
              </li>

              <!-- Services Accordion -->
              <li class="drawer-nav-item">
                <div class="drawer-services-item" id="drawerServicesAccordion">
                  <button class="drawer-services-toggle" id="drawerServicesToggle" aria-expanded="false">
                    <span class="drawer-nav-icon">&#128506;</span>
                    <span class="drawer-nav-text">Services</span>
                    <svg class="drawer-chevron" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>
                  </button>
                  <div class="drawer-services-panel" id="drawerServicesPanel">
                    <div class="drawer-service-cards">
                      <a href="holiday-packages.html" class="drawer-service-card${isActive('holiday-packages.html')}">
                        <span class="drawer-svc-icon">&#127958;</span>
                        <span class="drawer-svc-name">Holiday Packages</span>
                        <svg class="drawer-svc-arrow" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>
                      </a>
                      <a href="flight-booking.html" class="drawer-service-card${isActive('flight-booking.html')}">
                        <span class="drawer-svc-icon">&#9992;&#65039;</span>
                        <span class="drawer-svc-name">Flight Booking</span>
                        <svg class="drawer-svc-arrow" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>
                      </a>
                      <a href="visa-passport.html" class="drawer-service-card${isActive('visa-passport.html')}">
                        <span class="drawer-svc-icon">&#128203;</span>
                        <span class="drawer-svc-name">Visa &amp; Passport</span>
                        <svg class="drawer-svc-arrow" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>
                      </a>
                      <a href="car-rental.html" class="drawer-service-card${isActive('car-rental.html')}">
                        <span class="drawer-svc-icon">&#128663;</span>
                        <span class="drawer-svc-name">Car Rental</span>
                        <svg class="drawer-svc-arrow" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>
                      </a>
                    </div>
                  </div>
                </div>
              </li>

              <li class="drawer-nav-item">
                <a href="contact.html" class="drawer-nav-link${isActive('contact.html')}">
                  <span class="drawer-nav-icon">&#128222;</span>
                  <span class="drawer-nav-text">Contact</span>
                  <svg class="drawer-nav-arrow" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>
                </a>
              </li>

            </ul>
          </nav>
        </div><!-- end .mobile-drawer-scroll -->




      </aside>
    `;

    // Inject into body
    document.body.insertAdjacentHTML('beforeend', drawerHTML);

    const overlay  = document.getElementById('mobileNavOverlay');
    const drawer   = document.getElementById('mobileDrawer');
    const closeBtn = document.getElementById('drawerCloseBtn');

    const openDrawer = () => {
      overlay.classList.add('active');
      drawer.classList.add('open');
      hamburger.classList.add('active');
      document.body.style.overflow = 'hidden';
      drawer.setAttribute('aria-hidden', 'false');
      // Focus close button for accessibility
      setTimeout(() => { if (closeBtn) closeBtn.focus(); }, 380);
    };

    const closeDrawer = () => {
      overlay.classList.remove('active');
      drawer.classList.remove('open');
      hamburger.classList.remove('active');
      document.body.style.overflow = '';
      drawer.setAttribute('aria-hidden', 'true');
    };

    // Logo link in drawer
    const drawerLogoLink = document.getElementById('drawerLogoLink');
    if (drawerLogoLink) drawerLogoLink.addEventListener('click', closeDrawer);

    // Hamburger toggle
    hamburger.addEventListener('click', () => {
      drawer.classList.contains('open') ? closeDrawer() : openDrawer();
    });

    // Overlay click
    overlay.addEventListener('click', closeDrawer);

    // Close button
    closeBtn.addEventListener('click', closeDrawer);

    // Close on nav link / service card click
    drawer.querySelectorAll('.drawer-nav-link, .drawer-service-card').forEach(link => {
      link.addEventListener('click', () => {
        setTimeout(closeDrawer, 100);
      });
    });

    // Services accordion
    const servicesAccordion = document.getElementById('drawerServicesAccordion');
    const servicesToggle    = document.getElementById('drawerServicesToggle');
    if (servicesToggle && servicesAccordion) {
      servicesToggle.addEventListener('click', () => {
        const isOpen = servicesAccordion.classList.toggle('open');
        servicesToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      });
    }

    // ESC key closes drawer
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && drawer.classList.contains('open')) {
        closeDrawer();
        hamburger.focus();
      }
    });

  })();

  // ==========================================
  // 3. DESKTOP DROPDOWN TOGGLE
  // ==========================================
  const dropdownToggles = document.querySelectorAll('.nav-dropdown > .nav-link');

  dropdownToggles.forEach(toggle => {
    toggle.addEventListener('click', (e) => {
      if (window.innerWidth < 1024) {
        e.preventDefault();
        e.stopPropagation();
        const parent = toggle.parentElement;
        parent.classList.toggle('dropdown-open');
      }
    });
  });

  // ==========================================
  // 4. ACTIVE PAGE HIGHLIGHTING (Desktop nav)
  // ==========================================
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  const navLinks = document.querySelectorAll('.nav-link, .dropdown-menu a');

  navLinks.forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage) {
      link.classList.add('active');
      const dropdownParent = link.closest('.nav-dropdown');
      if (dropdownParent) {
        dropdownParent.querySelector('.nav-link').classList.add('active');
      }
    }
  });

  // ==========================================
  // 5. SCROLL-TRIGGERED ANIMATIONS
  // ==========================================
  const animatedElements = document.querySelectorAll('.animate-on-scroll');

  if (animatedElements.length > 0) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animated');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -50px 0px'
      }
    );

    animatedElements.forEach(el => observer.observe(el));
  }

  // ==========================================
  // 6. SMOOTH SCROLL FOR ANCHOR LINKS
  // ==========================================
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      if (targetId === '#') return;

      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        const headerOffset = 80;
        const elementPosition = target.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.scrollY - headerOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    });
  });

  // ==========================================
  // 7. FAQ ACCORDION
  // ==========================================
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    if (question) {
      question.addEventListener('click', () => {
        const isActive = item.classList.contains('active');

        // Close all
        faqItems.forEach(i => i.classList.remove('active'));

        // Open clicked (if wasn't active)
        if (!isActive) {
          item.classList.add('active');
        }
      });
    }
  });

  // ==========================================
  // 8. FORM VALIDATION
  // ==========================================
  const forms = document.querySelectorAll('.enquiry-form');

  forms.forEach(form => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();

      let isValid = true;
      const requiredFields = form.querySelectorAll('[required]');

      requiredFields.forEach(field => {
        // Remove previous error
        field.classList.remove('error');

        if (!field.value.trim()) {
          isValid = false;
          field.classList.add('error');
        }

        // Email validation
        if (field.type === 'email' && field.value.trim()) {
          const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
          if (!emailRegex.test(field.value.trim())) {
            isValid = false;
            field.classList.add('error');
          }
        }

        // Phone validation
        if (field.type === 'tel' && field.value.trim()) {
          const phoneRegex = /^[\+]?[\d\s\-]{10,15}$/;
          if (!phoneRegex.test(field.value.trim())) {
            isValid = false;
            field.classList.add('error');
          }
        }
      });

      if (isValid) {
        // Send form data to Netlify in the background via AJAX
        const formData = new FormData(form);
        if (!formData.has('form-name')) {
          formData.append('form-name', form.getAttribute('name') || 'contact');
        }
        fetch("/", {
          method: "POST",
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
          body: new URLSearchParams(formData).toString()
        }).catch(err => console.error("Netlify form submission error:", err));

        // Show success message
        const btn = form.querySelector('.form-submit .btn');
        const originalText = btn.textContent;
        btn.textContent = '✓ Sent Successfully!';
        btn.style.background = '#22C55E';
        btn.style.boxShadow = '0 4px 20px rgba(34,197,94,0.3)';
        btn.disabled = true;

        setTimeout(() => {
          btn.textContent = originalText;
          btn.style.background = '';
          btn.style.boxShadow = '';
          btn.disabled = false;
          form.reset();
        }, 3000);
      }
    });

    // Clear error on input
    form.querySelectorAll('.form-control').forEach(field => {
      field.addEventListener('input', () => {
        field.classList.remove('error');
      });
    });
  });

  // Error styling for form fields
  const style = document.createElement('style');
  style.textContent = `
    .form-control.error {
      border-color: var(--terracotta) !important;
      box-shadow: 0 0 0 3px rgba(224,122,95,0.12) !important;
    }
  `;
  document.head.appendChild(style);

  // ==========================================
  // 9. COUNTER ANIMATION (Trust Bar)
  // ==========================================
  const counters = document.querySelectorAll('[data-count]');

  if (counters.length > 0) {
    const counterObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const target = parseInt(entry.target.getAttribute('data-count'));
            const suffix = entry.target.getAttribute('data-suffix') || '';
            const prefix = entry.target.getAttribute('data-prefix') || '';
            let current = 0;
            const duration = 2000;
            const increment = target / (duration / 16);

            const updateCounter = () => {
              current += increment;
              if (current < target) {
                entry.target.textContent = prefix + Math.ceil(current) + suffix;
                requestAnimationFrame(updateCounter);
              } else {
                entry.target.textContent = prefix + target + suffix;
              }
            };

            updateCounter();
            counterObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.5 }
    );

    counters.forEach(counter => counterObserver.observe(counter));
  }

  // ==========================================
  // 10. CONTACT PAGE — Hero Parallax
  // ==========================================
  const contactHero = document.querySelector('.contact-hero');
  const contactHeroBg = document.querySelector('.contact-hero-bg');

  if (contactHero && contactHeroBg) {
    const handleContactParallax = () => {
      const scrollY = window.scrollY;
      const heroHeight = contactHero.offsetHeight;
      if (scrollY <= heroHeight) {
        contactHeroBg.style.backgroundPosition = `center calc(50% + ${scrollY * 0.25}px)`;
      }
    };

    window.addEventListener('scroll', handleContactParallax, { passive: true });
    handleContactParallax();
  }

  // ==========================================
  // 6. PACKAGE CAROUSELS
  // ==========================================
  const carousels = document.querySelectorAll('.pkg-carousel');
  carousels.forEach(carousel => {
    const items = carousel.querySelectorAll('.pkg-carousel-item');
    const dots = carousel.querySelectorAll('.pkg-carousel-dot');
    if (items.length <= 1) return; // No need to slide if 1 or 0 images

    let currentIndex = 0;

    const showSlide = (index) => {
      items.forEach(item => item.classList.remove('active'));
      dots.forEach(dot => dot.classList.remove('active'));
      
      items[index].classList.add('active');
      if (dots[index]) dots[index].classList.add('active');
    };

    // Auto advance
    setInterval(() => {
      currentIndex = (currentIndex + 1) % items.length;
      showSlide(currentIndex);
    }, 4000);

    // Dot clicks
    dots.forEach((dot, index) => {
      dot.addEventListener('click', (e) => {
        e.stopPropagation();
        currentIndex = index;
        showSlide(currentIndex);
      });
    });
  });

  // ==========================================
  // 7. EXPANDABLE PLACES LIST
  // ==========================================
  const expandableToggles = document.querySelectorAll('.pkg-places-toggle');
  expandableToggles.forEach(toggle => {
    toggle.addEventListener('click', (e) => {
      e.preventDefault();
      const container = toggle.closest('.pkg-places-container');
      if (container) {
        container.classList.toggle('expanded');
        // Update arrow text
        if (container.classList.contains('expanded')) {
          toggle.innerHTML = 'Top Places to Explore &#x25B4;'; // Up arrow
        } else {
          toggle.innerHTML = 'Top Places to Explore &#x25BE;'; // Down arrow
        }
      }
    });
  });

  // ==========================================
  // 15. PACKAGE ENQUIRE NOW CLICK AUTO-FILL
  // ==========================================
  document.addEventListener('click', function(e) {
    const btn = e.target.closest('.pkg-btn');
    if (btn) {
      const card = btn.closest('.pkg-card');
      if (card) {
        const titleEl = card.querySelector('.pkg-title');
        if (titleEl) {
          const destInput = document.getElementById('pkg_dest');
          if (destInput) {
            destInput.value = titleEl.textContent.trim();
          }
        }
      }
    }
  });

  // ==========================================
  // 16. WHATSAPP REDIRECT AFTER FORM SUBMISSION
  // ==========================================
  const allForms = document.querySelectorAll('form');
  allForms.forEach(form => {
    form.addEventListener('submit', function(e) {
      if (form.classList.contains('enquiry-form')) return;

      e.preventDefault();

      let isValid = true;
      const requiredFields = form.querySelectorAll('[required]');
      requiredFields.forEach(field => {
        field.classList.remove('error');
        if (!field.value.trim()) {
          isValid = false;
          field.classList.add('error');
        }
      });

      if (!isValid) return;

      // Send form data to Netlify in the background via AJAX
      const formData = new FormData(form);
      if (!formData.has('form-name')) {
        formData.append('form-name', form.getAttribute('name') || 'enquiry');
      }
      fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams(formData).toString()
      }).catch(err => console.error("Netlify form submission error:", err));

      const submitBtn = form.querySelector('button[type="submit"]') || form.querySelector('.btn');
      let originalText = submitBtn ? submitBtn.textContent : 'Submit';
      if (submitBtn) {
        submitBtn.textContent = '✓ Sent Successfully!';
        submitBtn.style.background = '#22C55E';
        submitBtn.style.boxShadow = '0 4px 20px rgba(34,197,94,0.3)';
        submitBtn.disabled = true;
      }

      let text = '';
      const isPackage = form.closest('.pkg-form-card') || form.querySelector('#pkg_dest');
      const isFlight = form.closest('.fbs-form-card') && form.querySelector('#fb_from');
      const isVisa = form.closest('.fbs-form-card') && form.querySelector('#vp_service');
      const isCar = form.closest('.cr-form-card') || form.querySelector('#cr_vehicle');

      if (isPackage) {
        text = "Hi Shreya Travels, I'd like to enquire about a holiday package.\n";
        const name = form.querySelector('[name="name"]')?.value.trim();
        const phone = form.querySelector('[name="phone"]')?.value.trim();
        const dest = form.querySelector('[name="destination"]')?.value.trim();
        const date = form.querySelector('[name="date"]')?.value.trim();
        const travellers = form.querySelector('[name="travellers"]')?.value.trim();
        const budget = form.querySelector('[name="budget"]')?.value.trim();
        const req = form.querySelector('[name="requirements"]')?.value.trim();

        if (name) text += `Name: ${name}\n`;
        if (phone) text += `Phone: ${phone}\n`;
        if (dest) text += `Preferred Destination: ${dest}\n`;
        if (date) text += `Travel Dates: ${date}\n`;
        if (travellers) text += `Number of Travellers: ${travellers}\n`;
        if (budget) text += `Budget Range: ${budget}\n`;
        if (req) text += `Special Requirements: ${req}\n`;

      } else if (isFlight) {
        text = "Hi Shreya Travels, I'd like to get a flight fare quote.\n";
        const name = form.querySelector('[name="name"]')?.value.trim();
        const phone = form.querySelector('[name="phone"]')?.value.trim();
        const email = form.querySelector('[name="email"]')?.value.trim();
        const from = form.querySelector('[name="from_city"]')?.value.trim();
        const to = form.querySelector('[name="to_city"]')?.value.trim();
        const date = form.querySelector('[name="travel_date"]')?.value.trim();
        const ret = form.querySelector('[name="return_date"]')?.value.trim();
        const pass = form.querySelector('[name="passengers"]')?.value.trim();
        const cls = form.querySelector('[name="class"]')?.value.trim();
        const msg = form.querySelector('[name="message"]')?.value.trim();

        if (name) text += `Name: ${name}\n`;
        if (phone) text += `Phone: ${phone}\n`;
        if (email) text += `Email: ${email}\n`;
        if (from) text += `From: ${from}\n`;
        if (to) text += `To: ${to}\n`;
        if (date) text += `Travel Date: ${date}\n`;
        if (ret) text += `Return Date: ${ret}\n`;
        if (pass) text += `Passengers: ${pass}\n`;
        if (cls) text += `Class: ${cls}\n`;
        if (msg) text += `Special Requests: ${msg}\n`;

      } else if (isVisa) {
        text = "Hi Shreya Travels, I'd like to enquire about Visa / Passport services.\n";
        const name = form.querySelector('[name="vp_name"]')?.value.trim();
        const phone = form.querySelector('[name="vp_phone"]')?.value.trim();
        const email = form.querySelector('[name="vp_email"]')?.value.trim();
        const service = form.querySelector('[name="vp_service"]')?.value.trim();
        const dest = form.querySelector('[name="vp_dest"]')?.value.trim();
        const date = form.querySelector('[name="vp_date"]')?.value.trim();
        const msg = form.querySelector('[name="vp_msg"]')?.value.trim();

        if (name) text += `Name: ${name}\n`;
        if (phone) text += `Phone: ${phone}\n`;
        if (email) text += `Email: ${email}\n`;
        if (service) text += `Service Type: ${service}\n`;
        if (dest) text += `Destination Country: ${dest}\n`;
        if (date) text += `Tentative Travel Date: ${date}\n`;
        if (msg) text += `Message: ${msg}\n`;

      } else if (isCar) {
        text = "Hi Shreya Travels, I'd like to enquire about a car/bus rental.\n";
        const name = form.querySelector('[name="name"]')?.value.trim();
        const phone = form.querySelector('[name="phone"]')?.value.trim();
        const pickup = form.querySelector('[name="pickup"]')?.value.trim();
        const drop = form.querySelector('[name="drop"]')?.value.trim();
        const date = form.querySelector('[name="date"]')?.value.trim();
        const vehicle = form.querySelector('[name="vehicle"]')?.value.trim();

        if (name) text += `Name: ${name}\n`;
        if (phone) text += `Phone: ${phone}\n`;
        if (pickup) text += `Pickup Location: ${pickup}\n`;
        if (drop) text += `Drop Location: ${drop}\n`;
        if (date) text += `Date: ${date}\n`;
        if (vehicle) text += `Vehicle Type: ${vehicle}\n`;
      }

      if (text) {
        const encoded = encodeURIComponent(text.trim());
        const waUrl = `https://wa.me/919423005961?text=${encoded}`;
        
        setTimeout(() => {
          window.open(waUrl, '_blank');
        }, 500);
      }

      setTimeout(() => {
        if (submitBtn) {
          submitBtn.textContent = originalText;
          submitBtn.style.background = '';
          submitBtn.style.boxShadow = '';
          submitBtn.disabled = false;
        }
        form.reset();
      }, 3500);
    });
  });

});

// ==========================================
// 17. IMAGE MODAL
// ==========================================
function openModal(src, caption, pdfUrl) {
  const modal = document.getElementById('imageModal');
  const modalImg = document.getElementById('modalImg');
  const captionText = document.getElementById('modalCaption');
  if (modal && modalImg) {
    modal.classList.add('active');
    modal.style.display = 'flex';
    modalImg.src = src;
    if (captionText) {
      captionText.innerHTML = '';
      if (caption) {
        const span = document.createElement('span');
        span.textContent = caption;
        captionText.appendChild(span);
      }
      if (pdfUrl) {
        const pdfLink = document.createElement('a');
        pdfLink.href = pdfUrl;
        pdfLink.target = '_blank';
        pdfLink.rel = 'noopener noreferrer';
        pdfLink.className = 'modal-pdf-btn';
        pdfLink.textContent = 'Open Original PDF ↗';
        captionText.appendChild(pdfLink);
      }
    }
    document.body.style.overflow = 'hidden';
  }
}

function closeModal() {
  const modal = document.getElementById('imageModal');
  if (modal) {
    modal.classList.remove('active');
    modal.style.display = 'none';
    document.body.style.overflow = '';
  }
}

// Close modal when clicking outside the image or on close button
document.addEventListener('click', function(event) {
  const modal = document.getElementById('imageModal');
  if (modal && (event.target === modal || event.target.classList.contains('modal-close'))) {
    closeModal();
  }
});

// Close modal on Escape key press
document.addEventListener('keydown', function(event) {
  if (event.key === 'Escape') {
    closeModal();
  }
});
