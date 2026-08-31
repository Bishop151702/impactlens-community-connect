/**
 * ImpactLens — Technology with Purpose
 * Interactive Engine & Micro-interactions
 * Vanilla JavaScript (ES6+)
 */

document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initScrollReveal();
  initAnimatedStats();
  initHotspots();
  initImpactMap();
  initCertificateModal();
  initSmoothScroll();
});

/* --------------------------------------------------
   1. Sticky Navigation & Mobile Menu
   -------------------------------------------------- */
function initNavbar() {
  const header = document.querySelector('.header-nav');
  const toggleBtn = document.querySelector('.mobile-menu-toggle');
  const mobileDrawer = document.querySelector('.mobile-drawer');
  const mobileOverlay = document.querySelector('.mobile-drawer-overlay');
  const navLinks = document.querySelectorAll('.nav-link, .mobile-nav-link');

  if (!header) return;

  // Scroll listener for sticky blur effect
  const handleScroll = () => {
    if (window.scrollY > 30) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  // Mobile menu toggle
  if (toggleBtn && mobileDrawer && mobileOverlay) {
    const toggleMenu = (open) => {
      const isOpen = typeof open === 'boolean' ? open : !mobileDrawer.classList.contains('open');
      toggleBtn.classList.toggle('open', isOpen);
      toggleBtn.setAttribute('aria-expanded', isOpen);
      mobileDrawer.classList.toggle('open', isOpen);
      mobileOverlay.classList.toggle('open', isOpen);
      document.body.style.overflow = isOpen ? 'hidden' : '';
    };

    toggleBtn.addEventListener('click', () => toggleMenu());
    mobileOverlay.addEventListener('click', () => toggleMenu(false));

    // Close when clicking mobile link
    navLinks.forEach(link => {
      link.addEventListener('click', () => toggleMenu(false));
    });
  }

  // Active navigation link based on scroll section
  const sections = document.querySelectorAll('section[id]');
  const desktopNavLinks = document.querySelectorAll('.nav-link');

  const updateActiveSection = () => {
    const scrollPosition = window.scrollY + 140;

    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      const sectionId = section.getAttribute('id');

      if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
        desktopNavLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${sectionId}`) {
            link.classList.add('active');
          }
        });
      }
    });
  };

  window.addEventListener('scroll', updateActiveSection, { passive: true });
  updateActiveSection();
}

/* --------------------------------------------------
   2. Scroll Reveal Animations (IntersectionObserver)
   -------------------------------------------------- */
function initScrollReveal() {
  const reveals = document.querySelectorAll('.reveal-on-scroll');
  if (!reveals.length) return;

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        obs.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: '0px 0px -40px 0px'
  });

  reveals.forEach(el => observer.observe(el));
}

/* --------------------------------------------------
   3. Animated Statistics Counter
   -------------------------------------------------- */
function initAnimatedStats() {
  const statSection = document.querySelector('.snapshot-section');
  const statNumbers = document.querySelectorAll('.stat-number[data-target]');
  if (!statSection || !statNumbers.length) return;

  let animated = false;

  const startCount = () => {
    if (animated) return;
    animated = true;

    statNumbers.forEach(stat => {
      const target = parseInt(stat.getAttribute('data-target'), 10);
      const duration = 1600; // ms
      const startTime = performance.now();

      const updateNumber = (currentTime) => {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        // Ease out cubic
        const easeProgress = 1 - Math.pow(1 - progress, 3);
        const currentVal = Math.floor(easeProgress * target);

        stat.textContent = currentVal;

        if (progress < 1) {
          requestAnimationFrame(updateNumber);
        } else {
          stat.textContent = target;
        }
      };

      requestAnimationFrame(updateNumber);
    });
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        startCount();
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.25 });

  observer.observe(statSection);
}

/* --------------------------------------------------
   4. Interactive Innovation Device Hotspots
   -------------------------------------------------- */
const HOTSPOT_DATA = {
  1: {
    tag: "MODULE 01 • SENSOR MATRIX",
    title: "Environment Detection",
    desc: "Conceptually identifies nearby physical obstacles and elevation variances through multi-angle optical & ultrasonic sensory arrays, maintaining a protective forward awareness envelope.",
    specs: [
      { label: "Range Radius", value: "3.5m Cone Scan" },
      { label: "Spatial Angle", value: "120° Multi-Beam" },
      { label: "Obstacle Profile", value: "Ground & Elevation" },
      { label: "Update Rate", value: "Real-time Pulse" }
    ]
  },
  2: {
    tag: "MODULE 02 • ACCESSIBLE CUES",
    title: "User Feedback System",
    desc: "Communicates spatial awareness and hazard proximity through progressive haptic vibration pulses and subtle directional frequencies, keeping the user's auditory channel open.",
    specs: [
      { label: "Haptic Drivers", value: "Dual Linear Resonant" },
      { label: "Cue Modulation", value: "Proximity Cadence" },
      { label: "Audio Profile", value: "Non-Intrusive Spatial" },
      { label: "Learning Curve", value: "Intuitive < 5 Mins" }
    ]
  },
  3: {
    tag: "MODULE 03 • MOBILITY & CONFIDENCE",
    title: "Independent Navigation",
    desc: "Engineered to promote autonomous movement across varied terrain, bustling footpaths, and unfamiliar spaces by eliminating hesitation and delivering reliable path confirmation.",
    specs: [
      { label: "Terrain Adapt", value: "Dynamic Threshold" },
      { label: "Path Verification", value: "Continuous Clearance" },
      { label: "Battery Arch", value: "Long-Life Concept" },
      { label: "Form Factor", value: "Ultra-Lightweight" }
    ]
  },
  4: {
    tag: "MODULE 04 • ERGONOMIC ACCESS",
    title: "Human-Centered Design",
    desc: "Prioritizes natural palm ergonomics, tactile mechanical switches, and high-durability matte textures designed from grassroots observations with visually impaired individuals.",
    specs: [
      { label: "Grip Geometry", value: "Neutral Ergonomic" },
      { label: "Tactile Index", value: "Embossed Controls" },
      { label: "Weight Target", value: "< 145 Grams" },
      { label: "Material Finish", value: "Non-Slip Polymer" }
    ]
  }
};

function initHotspots() {
  const hotspotBtns = document.querySelectorAll('.hotspot-btn');
  const hotspotTabs = document.querySelectorAll('.hotspot-tab');
  const tagEl = document.getElementById('hotspot-tag');
  const titleEl = document.getElementById('hotspot-title');
  const descEl = document.getElementById('hotspot-desc');
  const specsGrid = document.getElementById('hotspot-specs');
  const deviceBeams = document.getElementById('device-scanning-beam');

  if (!hotspotBtns.length || !tagEl || !titleEl || !descEl || !specsGrid) return;

  const setActiveHotspot = (id) => {
    const data = HOTSPOT_DATA[id];
    if (!data) return;

    // Update active classes
    hotspotBtns.forEach(btn => {
      const btnId = parseInt(btn.getAttribute('data-id'), 10);
      btn.classList.toggle('active', btnId === id);
    });

    hotspotTabs.forEach(tab => {
      const tabId = parseInt(tab.getAttribute('data-id'), 10);
      tab.classList.toggle('active', tabId === id);
    });

    // Animate content transition
    const infoBox = document.querySelector('.hotspot-info-box');
    if (infoBox) {
      infoBox.style.opacity = '0.4';
      infoBox.style.transform = 'translateY(4px)';
    }

    setTimeout(() => {
      tagEl.textContent = data.tag;
      titleEl.textContent = data.title;
      descEl.textContent = data.desc;

      // Update specs
      specsGrid.innerHTML = data.specs.map(spec => `
        <div class="spec-item">
          <svg class="spec-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="20 6 9 17 4 12"></polyline>
          </svg>
          <span><strong>${spec.label}:</strong> ${spec.value}</span>
        </div>
      `).join('');

      if (infoBox) {
        infoBox.style.opacity = '1';
        infoBox.style.transform = 'translateY(0)';
      }
    }, 120);

    // Subtle beam color variation
    if (deviceBeams) {
      deviceBeams.style.opacity = '0.9';
    }
  };

  hotspotBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const id = parseInt(btn.getAttribute('data-id'), 10);
      setActiveHotspot(id);
    });
  });

  hotspotTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const id = parseInt(tab.getAttribute('data-id'), 10);
      setActiveHotspot(id);
    });
  });
}

/* --------------------------------------------------
   5. Interactive Impact Map
   -------------------------------------------------- */
const IMPACT_NODE_DATA = {
  community: {
    tag: "NUCLEUS • VARANASI ENGAGEMENT",
    title: "Community at the Center",
    desc: "Direct engagement with Rishi Pragatisheel Shikshan Sansthan / Little Stars School formed the cornerstone of the initiative. Every technical hypothesis was grounded in real human listening rather than distant assumptions."
  },
  social: {
    tag: "DIMENSION 01 • CIVIC RESPONSIBILITY",
    title: "Social Responsibility",
    desc: "Applying engineering training toward addressing underserved societal challenges, recognizing that community stewardship is an essential core responsibility of tomorrow's technologists."
  },
  accessibility: {
    tag: "DIMENSION 02 • UNIVERSAL ACCESS",
    title: "Accessibility by Design",
    desc: "Eliminating physical barriers for visually impaired individuals through considerate, low-barrier, and intuitive design paradigms that respect the user's natural daily routines."
  },
  innovation: {
    tag: "DIMENSION 03 • PURPOSE-DRIVEN TECH",
    title: "Thoughtful Innovation",
    desc: "Transforming technical knowledge into practical assistive concepts—designing sensors, haptics, and ergonomic systems specifically optimized for everyday grassroots mobility."
  },
  empathy: {
    tag: "DIMENSION 04 • HUMAN CENTRICITY",
    title: "Empathy & Active Listening",
    desc: "Spending 21 days immersed in the community fostered deep empathy for the lived realities of children and visually impaired persons, ensuring solutions solve authentic human challenges."
  },
  independence: {
    tag: "DIMENSION 05 • USER EMPOWERMENT",
    title: "Confidence & Independence",
    desc: "The overarching goal of the assistive concept: enabling individuals to navigate spaces independently, fostering self-reliance, safety, and dignified participation in society."
  }
};

function initImpactMap() {
  const nodes = document.querySelectorAll('.network-node');
  const tagEl = document.getElementById('impact-tag');
  const titleEl = document.getElementById('impact-title');
  const descEl = document.getElementById('impact-desc');

  if (!nodes.length || !tagEl || !titleEl || !descEl) return;

  nodes.forEach(node => {
    node.addEventListener('click', () => {
      nodes.forEach(n => n.classList.remove('active'));
      node.classList.add('active');

      const nodeKey = node.getAttribute('data-node');
      const data = IMPACT_NODE_DATA[nodeKey];
      if (!data) return;

      const detailCard = document.querySelector('.impact-detail-card');
      if (detailCard) {
        detailCard.style.opacity = '0.5';
      }

      setTimeout(() => {
        tagEl.textContent = data.tag;
        titleEl.textContent = data.title;
        descEl.textContent = data.desc;
        if (detailCard) {
          detailCard.style.opacity = '1';
        }
      }, 100);
    });
  });
}

/* --------------------------------------------------
   6. Certificate Lightbox Modal
   -------------------------------------------------- */
function initCertificateModal() {
  const openBtns = document.querySelectorAll('.open-cert-modal');
  const modal = document.getElementById('certificate-modal');
  const closeBtn = document.querySelector('.cert-modal-close');
  const backdrop = document.querySelector('.cert-modal-backdrop');

  if (!modal) return;

  const openModal = () => {
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    if (closeBtn) closeBtn.focus();
  };

  const closeModal = () => {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };

  openBtns.forEach(btn => btn.addEventListener('click', openModal));
  if (closeBtn) closeBtn.addEventListener('click', closeModal);
  if (backdrop) backdrop.addEventListener('click', closeModal);

  // Keyboard navigation
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('open')) {
      closeModal();
    }
  });
}

/* --------------------------------------------------
   7. Smooth Scrolling Navigation & Back to Top
   -------------------------------------------------- */
function initSmoothScroll() {
  const scrollTriggers = document.querySelectorAll('a[href^="#"]');

  scrollTriggers.forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#' || targetId === '') {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }

      const targetEl = document.querySelector(targetId);
      if (targetEl) {
        e.preventDefault();
        const headerOffset = 76;
        const elementPosition = targetEl.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    });
  });
}
