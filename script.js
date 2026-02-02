// ===== SMOOTH SCROLLING =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
      
      // Close mobile menu if open
      if (window.innerWidth <= 768) {
        nav.classList.remove('active');
        mobileToggle.classList.remove('active');
      }
    }
  });
});

// ===== HEADER SCROLL EFFECT =====
const header = document.getElementById('header');
let lastScroll = 0;

window.addEventListener('scroll', () => {
  const currentScroll = window.pageYOffset;
  
  // Add/remove scrolled class
  if (currentScroll > 100) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
  
  lastScroll = currentScroll;
});

// ===== ACTIVE NAV LINK =====
const sections = document.querySelectorAll('.section, .hero');
const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
  let current = '';
  
  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.clientHeight;
    if (window.pageYOffset >= sectionTop - 200) {
      current = section.getAttribute('id');
    }
  });
  
  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${current}`) {
      link.classList.add('active');
    }
  });
});

// ===== MOBILE MENU TOGGLE =====
const mobileToggle = document.getElementById('mobile-toggle');
const nav = document.getElementById('nav');

if (mobileToggle && nav) {
  mobileToggle.addEventListener('click', (e) => {
    e.stopPropagation();
    const opened = nav.classList.toggle('active');
    mobileToggle.classList.toggle('active');
    // accessibility
    mobileToggle.setAttribute('aria-expanded', opened ? 'true' : 'false');
    nav.setAttribute('aria-hidden', opened ? 'false' : 'true');
    if (opened) {
      // focus first link for keyboard users
      const firstLink = nav.querySelector('.nav-link');
      if (firstLink) firstLink.focus();
    }
  });

  // Prevent clicks inside nav from bubbling to document (which would close it)
  nav.addEventListener('click', (e) => {
    e.stopPropagation();
  });
}

// Close menu when clicking outside
document.addEventListener('click', (e) => {
  // Close mobile menu when clicking outside
  if (!nav || !mobileToggle) return;
  if (!nav.contains(e.target) && !mobileToggle.contains(e.target)) {
    nav.classList.remove('active');
    mobileToggle.classList.remove('active');
    mobileToggle.setAttribute('aria-expanded', 'false');
    nav.setAttribute('aria-hidden', 'true');
  }
});

// ===== SCROLL ANIMATIONS =====
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, observerOptions);

// Observe all sections and cards
const animatedElements = document.querySelectorAll(
  '.section-header, .skill-card, .project-card, .about-content, .contact-content'
);

animatedElements.forEach(el => {
  el.classList.add('fade-in');
  observer.observe(el);
});

// ===== SKILL CARDS STAGGER ANIMATION =====
const skillCards = document.querySelectorAll('.skill-card');
skillCards.forEach((card, index) => {
  card.style.animationDelay = `${index * 0.1}s`;
});

// ===== PROJECT CARDS STAGGER ANIMATION =====
const projectCards = document.querySelectorAll('.project-card');
projectCards.forEach((card, index) => {
  card.style.animationDelay = `${index * 0.1}s`;
});

// ===== TYPING EFFECT FOR CODE WINDOW =====
const codeContent = document.querySelector('.window-content code');
if (codeContent) {
  const originalText = codeContent.innerHTML;
  codeContent.innerHTML = '';
  
  let charIndex = 0;
  const typingSpeed = 15;
  
  function typeCode() {
    if (charIndex < originalText.length) {
      codeContent.innerHTML += originalText.charAt(charIndex);
      charIndex++;
      setTimeout(typeCode, typingSpeed);
    }
  }
  
  // Start typing when code window is in view
  const codeObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && charIndex === 0) {
        setTimeout(typeCode, 500);
      }
    });
  }, { threshold: 0.5 });
  
  const codeWindow = document.querySelector('.code-window');
  if (codeWindow) {
    codeObserver.observe(codeWindow);
  }
}

// ===== CONTACT FORM HANDLING =====
const contactForm = document.getElementById('contact-form');

contactForm.addEventListener('submit', (e) => {
  e.preventDefault();
  
  // Get form data
  const formData = new FormData(contactForm);
  const name = formData.get('name');
  const email = formData.get('email');
  const message = formData.get('message');
  
  // Here you would typically send the form data to a server
  // For now, we'll just show a success message
  
  // Create success message
  const successMessage = document.createElement('div');
  successMessage.style.cssText = `
    position: fixed;
    top: 100px;
    right: 20px;
    background: linear-gradient(135deg, #667eea, #764ba2);
    color: white;
    padding: 1.5rem 2rem;
    border-radius: 12px;
    box-shadow: 0 10px 40px rgba(0, 0, 0, 0.2);
    z-index: 9999;
    animation: slideInRight 0.5s ease;
    max-width: 400px;
  `;
  successMessage.innerHTML = `
    <div style="display: flex; align-items: center; gap: 1rem;">
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M20 6L9 17L4 12"/>
      </svg>
      <div>
        <div style="font-weight: 600; margin-bottom: 0.25rem;">Message Sent!</div>
        <div style="font-size: 0.875rem; opacity: 0.9;">Thanks for reaching out. I'll get back to you soon.</div>
      </div>
    </div>
  `;
  
  document.body.appendChild(successMessage);
  
  // Add animation
  const style = document.createElement('style');
  style.textContent = `
    @keyframes slideInRight {
      from {
        transform: translateX(400px);
        opacity: 0;
      }
      to {
        transform: translateX(0);
        opacity: 1;
      }
    }
    @keyframes slideOutRight {
      from {
        transform: translateX(0);
        opacity: 1;
      }
      to {
        transform: translateX(400px);
        opacity: 0;
      }
    }
  `;
  document.head.appendChild(style);
  
  // Reset form
  contactForm.reset();
  
  // Remove message after 5 seconds
  setTimeout(() => {
    successMessage.style.animation = 'slideOutRight 0.5s ease';
    setTimeout(() => {
      successMessage.remove();
    }, 500);
  }, 5000);
});

// ===== CURSOR EFFECT (OPTIONAL) =====
const createCursorEffect = () => {
  const cursor = document.createElement('div');
  cursor.style.cssText = `
    width: 20px;
    height: 20px;
    border: 2px solid #667eea;
    border-radius: 50%;
    position: fixed;
    pointer-events: none;
    z-index: 9999;
    transition: transform 0.15s ease;
    display: none;
  `;
  document.body.appendChild(cursor);
  
  document.addEventListener('mousemove', (e) => {
    cursor.style.display = 'block';
    cursor.style.left = e.clientX - 10 + 'px';
    cursor.style.top = e.clientY - 10 + 'px';
  });
  
  // Expand cursor on clickable elements
  const clickables = document.querySelectorAll('a, button, .project-card, .skill-card');
  clickables.forEach(el => {
    el.addEventListener('mouseenter', () => {
      cursor.style.transform = 'scale(1.5)';
      cursor.style.borderColor = '#764ba2';
    });
    el.addEventListener('mouseleave', () => {
      cursor.style.transform = 'scale(1)';
      cursor.style.borderColor = '#667eea';
    });
  });
};

// Only enable cursor effect on desktop
if (window.innerWidth > 768) {
  createCursorEffect();
}

// ===== PARALLAX EFFECT FOR GRADIENT ORBS =====
const orbs = document.querySelectorAll('.gradient-orb');

window.addEventListener('mousemove', (e) => {
  const mouseX = e.clientX / window.innerWidth;
  const mouseY = e.clientY / window.innerHeight;
  
  orbs.forEach((orb, index) => {
    const speed = (index + 1) * 0.05;
    const x = (mouseX - 0.5) * 100 * speed;
    const y = (mouseY - 0.5) * 100 * speed;
    
    orb.style.transform = `translate(${x}px, ${y}px)`;
  });
});

// ===== STATS COUNTER ANIMATION =====
const animateCounter = (element, target, duration = 2000) => {
  let start = 0;
  const increment = target / (duration / 16);
  
  const counter = setInterval(() => {
    start += increment;
    if (start >= target) {
      element.textContent = target + '+';
      clearInterval(counter);
    } else {
      element.textContent = Math.floor(start) + '+';
    }
  }, 16);
};

// Observe stats and animate when in view
const statsObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const statNumbers = entry.target.querySelectorAll('.stat-number');
      statNumbers.forEach(stat => {
        const target = parseInt(stat.textContent);
        animateCounter(stat, target);
      });
      statsObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

const heroStats = document.querySelector('.hero-stats');
if (heroStats) {
  statsObserver.observe(heroStats);
}

// ===== LAZY LOADING IMAGES (if you add real images) =====
const lazyImages = document.querySelectorAll('img[data-src]');

const imageObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const img = entry.target;
      img.src = img.dataset.src;
      img.classList.add('loaded');
      imageObserver.unobserve(img);
    }
  });
});

lazyImages.forEach(img => imageObserver.observe(img));

// ===== PERFORMANCE: REDUCE MOTION FOR USERS WHO PREFER IT =====
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

if (prefersReducedMotion.matches) {
  // Disable animations for users who prefer reduced motion
  document.querySelectorAll('*').forEach(el => {
    el.style.animation = 'none';
    el.style.transition = 'none';
  });
}

// ===== DARK MODE TOGGLE (OPTIONAL) =====
const createDarkModeToggle = () => {
  const toggle = document.createElement('button');
  toggle.innerHTML = `
    <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
      <path d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z"/>
    </svg>
  `;
  toggle.style.cssText = `
    position: fixed;
    bottom: 2rem;
    right: 2rem;
    width: 50px;
    height: 50px;
    border-radius: 50%;
    background: linear-gradient(135deg, #667eea, #764ba2);
    color: white;
    border: none;
    cursor: pointer;
    box-shadow: 0 4px 20px rgba(102, 126, 234, 0.4);
    display: flex;
    align-items: center;
    justify-content: center;
    transition: all 0.3s ease;
    z-index: 999;
  `;
  
  toggle.addEventListener('mouseenter', () => {
    toggle.style.transform = 'scale(1.1) rotate(180deg)';
  });
  
  toggle.addEventListener('mouseleave', () => {
    toggle.style.transform = 'scale(1) rotate(0deg)';
  });
  
  document.body.appendChild(toggle);
};

// Uncomment to enable dark mode toggle
// createDarkModeToggle();

// ===== THEME (LIGHT/DARK) TOGGLE & PERSISTENCE =====
(() => {
  const root = document.documentElement;
  const toggle = document.getElementById('theme-toggle');

  const applyTheme = (theme) => {
    if (theme === 'dark') {
      root.setAttribute('data-theme', 'dark');
    } else {
      root.removeAttribute('data-theme');
    }
  };

  const stored = localStorage.getItem('theme');
  if (stored) {
    applyTheme(stored);
  } else {
    // Respect system preference by default
    const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    applyTheme(prefersDark ? 'dark' : 'light');
  }

  if (!toggle) return;

  toggle.addEventListener('click', () => {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    const next = isDark ? 'light' : 'dark';
    applyTheme(next);
    localStorage.setItem('theme', next);
  });
})();

// ===== CONSOLE MESSAGE =====
console.log(
  '%c👋 Hi there!',
  'font-size: 20px; font-weight: bold; color: #667eea;'
);
console.log(
  '%cLike what you see? Let\'s work together!',
  'font-size: 14px; color: #764ba2;'
);
console.log(
  '%c📧 your.email@example.com',
  'font-size: 12px; color: #666;'
);

// ===== PAGE LOAD ANIMATION =====
window.addEventListener('load', () => {
  document.body.style.opacity = '0';
  setTimeout(() => {
    document.body.style.transition = 'opacity 0.5s ease';
    document.body.style.opacity = '1';
  }, 100);
});

// ===== PREVENT SCROLL DURING PAGE LOAD =====
window.addEventListener('beforeunload', () => {
  window.scrollTo(0, 0);
});