/**
 * HARDIK AGGARWAL - PROFESSIONAL PORTFOLIO & ACADEMIC DOSSIER
 * Interactive Engine:
 * - OS Gateway Opening Window with Subtle 3D Perspective Tilt
 * - Staged Page-by-Page Viewport Snapping & Synchronization
 * - Active Navigation and Side Pager Dot Observers
 * - Keyboard (ArrowUp / ArrowDown / PageUp / PageDown) Page Paging
 * - Functional Contact Form Dispatch with Mailto Fallback
 * - Mobile Navigation Menu Toggle
 */

document.addEventListener('DOMContentLoaded', () => {
  initGatewayWindow();
  initPagePagerObserver();
  initSmoothPagingNav();
  initKeyboardPaging();
  initContactForm();
  initMobileNav();
});

/* ==========================================================================
   1. GATEWAY OPENING WINDOW INTERACTIVITY
   ========================================================================== */
function initGatewayWindow() {
  const windowWrapper = document.getElementById('opening-window');
  const windowCard = windowWrapper ? windowWrapper.querySelector('.os-window-card') : null;
  const btnOpen = document.getElementById('btn-open-portfolio');
  const scrollHint = document.querySelector('.scroll-down-hint');
  const pagesContainer = document.getElementById('pages-container');

  // Subtle interactive 3D mouse tilt
  if (windowWrapper && windowCard && window.innerWidth > 1024) {
    windowWrapper.addEventListener('mousemove', (e) => {
      const rect = windowWrapper.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateX = ((y - centerY) / centerY) * -6; // subtle tilt max 6 deg
      const rotateY = ((x - centerX) / centerX) * 6;

      windowCard.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-2px)`;
    });

    windowWrapper.addEventListener('mouseleave', () => {
      windowCard.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0)';
    });
  }

  // Window Traffic Lights Fun Micro-interactions
  const trafficLights = document.querySelectorAll('.window-traffic-lights .light');
  trafficLights.forEach(light => {
    light.addEventListener('click', () => {
      if (!windowCard) return;
      if (light.classList.contains('yellow')) {
        windowCard.style.transform = 'scale(0.97)';
        setTimeout(() => {
          windowCard.style.transform = '';
        }, 300);
      } else if (light.classList.contains('green')) {
        scrollToSection('about');
      } else if (light.classList.contains('red')) {
        windowCard.style.transform = 'translateX(-6px)';
        setTimeout(() => { windowCard.style.transform = 'translateX(6px)'; }, 80);
        setTimeout(() => { windowCard.style.transform = 'translateX(-4px)'; }, 160);
        setTimeout(() => { windowCard.style.transform = ''; }, 240);
      }
    });
  });

  // Open Portfolio Button & Scroll Hint Trigger
  if (btnOpen) {
    btnOpen.addEventListener('click', () => {
      scrollToSection('about');
    });
  }

  if (scrollHint) {
    scrollHint.addEventListener('click', (e) => {
      e.preventDefault();
      scrollToSection('about');
    });
  }
}

/* ==========================================================================
   2. PAGE PAGER & NAVIGATION OBSERVER
   Tracks the active page view and synchronizes top nav and side dots
   ========================================================================== */
function initPagePagerObserver() {
  const pagesContainer = document.getElementById('pages-container');
  const sections = document.querySelectorAll('.page-view');
  const navLinks = document.querySelectorAll('.nav-link');
  const pagerDots = document.querySelectorAll('.pager-dot');

  if (!sections.length) return;

  const observerOptions = {
    root: (window.innerWidth > 768) ? pagesContainer : null,
    rootMargin: '0px',
    threshold: 0.45 // Activate when 45% of section is visible
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const activeId = entry.target.id;
        updateActiveIndicators(activeId);
      }
    });
  }, observerOptions);

  sections.forEach(section => {
    observer.observe(section);
  });

  function updateActiveIndicators(id) {
    // Update Top Navigation Links
    navLinks.forEach(link => {
      const targetSec = link.getAttribute('data-section');
      if (targetSec === id) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });

    // Update Side Pager Dots
    pagerDots.forEach(dot => {
      const href = dot.getAttribute('href');
      if (href === `#${id}`) {
        dot.classList.add('active');
      } else {
        dot.classList.remove('active');
      }
    });
  }
}

/* ==========================================================================
   3. SMOOTH PAGING NAVIGATION
   Smoothly scrolls the pages container to the target section
   ========================================================================== */
function scrollToSection(sectionId) {
  const target = document.getElementById(sectionId);
  const container = document.getElementById('pages-container');
  if (!target) return;

  if (window.innerWidth > 768 && container) {
    const containerTop = container.getBoundingClientRect().top;
    const targetTop = target.getBoundingClientRect().top;
    const scrollPos = container.scrollTop + (targetTop - containerTop);

    container.scrollTo({
      top: scrollPos,
      behavior: 'smooth'
    });
  } else {
    target.scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    });
  }

  // Close mobile nav drawer if open
  const navMenu = document.getElementById('nav-menu');
  if (navMenu && navMenu.classList.contains('open')) {
    navMenu.classList.remove('open');
  }
}

function initSmoothPagingNav() {
  // Listen to all anchor links targeting sections
  const clickableAnchors = document.querySelectorAll('a[href^="#"]');
  clickableAnchors.forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href').substring(1);
      if (targetId && document.getElementById(targetId)) {
        e.preventDefault();
        scrollToSection(targetId);
      }
    });
  });
}

/* ==========================================================================
   4. KEYBOARD PAGING (ArrowDown / ArrowUp / PageDown / PageUp)
   ========================================================================== */
function initKeyboardPaging() {
  const sectionIds = ['gateway', 'about', 'skills', 'contributions', 'projects', 'education', 'contact'];

  window.addEventListener('keydown', (e) => {
    // Don't intercept when user is typing in form inputs
    const activeEl = document.activeElement;
    if (activeEl && (activeEl.tagName === 'INPUT' || activeEl.tagName === 'TEXTAREA')) {
      return;
    }

    if (e.key === 'ArrowDown' || e.key === 'PageDown' || e.key === 'j') {
      e.preventDefault();
      navigateToNextSection(1);
    } else if (e.key === 'ArrowUp' || e.key === 'PageUp' || e.key === 'k') {
      e.preventDefault();
      navigateToNextSection(-1);
    }
  });

  function navigateToNextSection(direction) {
    const currentActiveDot = document.querySelector('.pager-dot.active');
    let currentId = 'gateway';
    if (currentActiveDot) {
      currentId = currentActiveDot.getAttribute('href').substring(1);
    }

    const currentIndex = sectionIds.indexOf(currentId);
    if (currentIndex === -1) return;

    const nextIndex = currentIndex + direction;
    if (nextIndex >= 0 && nextIndex < sectionIds.length) {
      scrollToSection(sectionIds[nextIndex]);
    }
  }
}

/* ==========================================================================
   5. CONTACT FORM DISPATCH & MAILTO INTEGRATION
   ========================================================================== */
function initContactForm() {
  const form = document.getElementById('portfolio-contact-form');
  const feedback = document.getElementById('contact-feedback');
  const submitBtn = document.getElementById('contact-submit-btn');

  if (!form || !feedback) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('contact-name').value.trim();
    const email = document.getElementById('contact-email').value.trim();
    const message = document.getElementById('contact-message').value.trim();

    if (!name || !email || !message) {
      feedback.className = 'form-feedback-message show-error';
      feedback.textContent = 'Please fill out all fields before submitting.';
      return;
    }

    // Submit state animation
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.style.opacity = '0.7';
    }

    feedback.className = 'form-feedback-message show-success';
    feedback.textContent = `Thank you, ${name}! Generating direct transmission to hardik.aggarwal@nst.adypu.edu.in...`;

    // Construct mailto link as fallback so user's client opens if desired
    const mailtoSubject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
    const mailtoBody = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`);
    const mailtoUrl = `mailto:hardik.aggarwal@nst.adypu.edu.in?subject=${mailtoSubject}&body=${mailtoBody}`;

    setTimeout(() => {
      feedback.innerHTML = `Message recorded! <a href="${mailtoUrl}" style="color: #38bdf8; text-decoration: underline;">Click here to confirm &amp; dispatch via your email client</a>.`;
      form.reset();
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.style.opacity = '1';
      }
    }, 1000);
  });
}

/* ==========================================================================
   6. MOBILE NAVIGATION DRAWER
   ========================================================================== */
function initMobileNav() {
  const toggleBtn = document.getElementById('mobile-nav-toggle');
  const navMenu = document.getElementById('nav-menu');

  if (!toggleBtn || !navMenu) return;

  toggleBtn.addEventListener('click', () => {
    navMenu.classList.toggle('open');
  });

  // Close when clicking outside on mobile
  document.addEventListener('click', (e) => {
    if (!toggleBtn.contains(e.target) && !navMenu.contains(e.target) && navMenu.classList.contains('open')) {
      navMenu.classList.remove('open');
    }
  });
}
