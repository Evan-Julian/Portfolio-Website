const menuButton = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');
const siteHeader = document.querySelector('.site-header');

if (siteHeader) {
  const updateScrolledHeader = () => {
    siteHeader.classList.toggle('is-scrolled', window.scrollY > 48);
  };
  updateScrolledHeader();
  window.addEventListener('scroll', updateScrolledHeader, { passive: true });
}

if (menuButton && navLinks) {
  menuButton.addEventListener('click', () => {
    const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
    menuButton.setAttribute('aria-expanded', String(!isOpen));
    menuButton.setAttribute('aria-label', isOpen ? 'Open navigation' : 'Close navigation');
    navLinks.classList.toggle('is-open', !isOpen);
  });
  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.setAttribute('aria-label', 'Open navigation');
      navLinks.classList.remove('is-open');
    });
  });
}

const revealItems = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        currentObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -30px 0px' });
  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add('is-visible'));
}

document.querySelector('#year').textContent = new Date().getFullYear();

const cursor = document.createElement('div');
cursor.className = 'cursor-orb';
cursor.setAttribute('aria-hidden', 'true');
document.body.append(cursor);

if (window.matchMedia('(pointer: fine)').matches) {
  let cursorX = window.innerWidth / 2;
  let cursorY = window.innerHeight / 2;
  let ringX = cursorX;
  let ringY = cursorY;
  let frame = 0;
  cursor.classList.add('is-ready');

  window.addEventListener('pointermove', (event) => {
    cursorX = event.clientX;
    cursorY = event.clientY;
    const hoveredSection = document.elementFromPoint(cursorX, cursorY)?.closest('.contact-section');
    cursor.classList.toggle('is-on-light', Boolean(hoveredSection));
    cursor.style.setProperty('--cursor-x', `${cursorX}px`);
    cursor.style.setProperty('--cursor-y', `${cursorY}px`);
    cursor.classList.add('is-visible');
    if (!frame) frame = requestAnimationFrame(moveCursorRing);
  }, { passive: true });

  function moveCursorRing() {
    ringX += (cursorX - ringX) * 0.16;
    ringY += (cursorY - ringY) * 0.16;
    cursor.style.setProperty('--ring-x', `${ringX}px`);
    cursor.style.setProperty('--ring-y', `${ringY}px`);
    if (Math.abs(cursorX - ringX) + Math.abs(cursorY - ringY) > 0.5) {
      frame = requestAnimationFrame(moveCursorRing);
    } else {
      frame = 0;
    }
  }

  document.querySelectorAll('a, button, [role="button"]').forEach((item) => {
    item.addEventListener('pointerenter', () => cursor.classList.add('is-hovering'));
    item.addEventListener('pointerleave', () => cursor.classList.remove('is-hovering'));
  });
  document.addEventListener('pointerleave', () => cursor.classList.remove('is-visible'));
  document.addEventListener('pointerenter', () => cursor.classList.add('is-visible'));
}
const projectTrack = document.querySelector('#project-track');
const nextProjects = document.querySelector('.work-next');
const previousProjects = document.querySelector('.work-prev');
if (projectTrack) {
  const moveProjects = (direction) => {
    const card = projectTrack.querySelector('.project-card');
    if (!card) return;
    const gap = Number.parseFloat(getComputedStyle(projectTrack).columnGap) || 0;
    projectTrack.scrollBy({ left: direction * (card.getBoundingClientRect().width + gap), behavior: 'smooth' });
  };
  nextProjects?.addEventListener('click', () => moveProjects(1));
  previousProjects?.addEventListener('click', () => moveProjects(-1));
  let carouselTimer = window.setInterval(() => {
    const atEnd = projectTrack.scrollLeft + projectTrack.clientWidth >= projectTrack.scrollWidth - 8;
    if (atEnd) projectTrack.scrollTo({ left: 0, behavior: 'smooth' });
    else moveProjects(1);
  }, 5600);
  projectTrack.addEventListener('mouseenter', () => window.clearInterval(carouselTimer));
  projectTrack.addEventListener('mouseleave', () => {
    window.clearInterval(carouselTimer);
    carouselTimer = window.setInterval(() => {
      const atEnd = projectTrack.scrollLeft + projectTrack.clientWidth >= projectTrack.scrollWidth - 8;
      if (atEnd) projectTrack.scrollTo({ left: 0, behavior: 'smooth' });
      else moveProjects(1);
    }, 5600);
  });
  projectTrack.addEventListener('focusin', () => window.clearInterval(carouselTimer));
  projectTrack.addEventListener('focusout', () => {
    window.clearInterval(carouselTimer);
    carouselTimer = window.setInterval(() => moveProjects(1), 5600);
  });
}

const projectFilterButtons = document.querySelectorAll('.project-filter');
const archiveProjects = document.querySelectorAll('.projects-archive-grid .project-card');
const projectCount = document.querySelector('#project-count');
if (projectFilterButtons.length && archiveProjects.length) {
  projectFilterButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const filter = button.dataset.filter;
      let visibleCount = 0;

      projectFilterButtons.forEach((item) => {
        const isActive = item === button;
        item.classList.toggle('is-active', isActive);
        item.setAttribute('aria-pressed', String(isActive));
      });

      archiveProjects.forEach((project) => {
        const categories = (project.dataset.categories || '').split(/\s+/);
        const isVisible = filter === 'all' || categories.includes(filter);
        project.hidden = !isVisible;
        if (isVisible) visibleCount += 1;
      });

      if (projectCount) {
        projectCount.textContent = `${String(visibleCount).padStart(2, '0')} PROJECT${visibleCount === 1 ? '' : 'S'}`;
      }
    });
  });
}

// Scroll-spy active state for homepage section links
const sectionLinks = Array.from(document.querySelectorAll('.nav-links a[href^="#"]'));
if (sectionLinks.length && 'IntersectionObserver' in window) {
  const sections = sectionLinks
    .map((link) => {
      const id = link.getAttribute('href').slice(1);
      return id ? document.getElementById(id) : null;
    })
    .filter(Boolean);

  const setActiveLink = (id) => {
    sectionLinks.forEach((link) => {
      const isActive = link.getAttribute('href') === `#${id}`;
      link.classList.toggle('is-active', isActive);
      if (isActive) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  };

  if (sections.length) {
    const spyObserver = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target?.id) setActiveLink(visible.target.id);
      },
      { rootMargin: '-28% 0px -55% 0px', threshold: [0.05, 0.25, 0.5] }
    );
    sections.forEach((section) => spyObserver.observe(section));
  }
}

// Lightbox modal for case study screenshots and diagrams
const galleryLinks = Array.from(document.querySelectorAll('a.case-screen-media'));
if (galleryLinks.length) {
  const lightbox = document.createElement('div');
  lightbox.className = 'lightbox';
  lightbox.setAttribute('role', 'dialog');
  lightbox.setAttribute('aria-modal', 'true');
  lightbox.setAttribute('aria-label', 'Image preview');
  lightbox.hidden = true;
  lightbox.innerHTML = `
    <div class="lightbox-backdrop"></div>
    <button class="lightbox-close" type="button" aria-label="Close preview">×</button>
    <button class="lightbox-nav lightbox-prev" type="button" aria-label="Previous image">←</button>
    <figure class="lightbox-figure">
      <img class="lightbox-img" alt="" />
      <figcaption class="lightbox-caption">
        <span class="lightbox-title"></span>
        <span class="lightbox-counter"></span>
      </figcaption>
    </figure>
    <button class="lightbox-nav lightbox-next" type="button" aria-label="Next image">→</button>
  `;
  document.body.append(lightbox);

  const imgEl = lightbox.querySelector('.lightbox-img');
  const titleEl = lightbox.querySelector('.lightbox-title');
  const counterEl = lightbox.querySelector('.lightbox-counter');
  const closeBtn = lightbox.querySelector('.lightbox-close');
  const prevBtn = lightbox.querySelector('.lightbox-prev');
  const nextBtn = lightbox.querySelector('.lightbox-next');
  const backdrop = lightbox.querySelector('.lightbox-backdrop');

  let currentIndex = 0;
  let lastFocused = null;

  const getCaptionText = (link) => {
    const fig = link.closest('figure');
    const captionSpans = fig ? Array.from(fig.querySelectorAll('figcaption span')) : [];
    if (captionSpans.length) return captionSpans.map((s) => s.textContent.trim()).join(' — ');
    return link.querySelector('img')?.alt || '';
  };

  const showImage = (index) => {
    currentIndex = (index + galleryLinks.length) % galleryLinks.length;
    const link = galleryLinks[currentIndex];
    const thumb = link.querySelector('img');
    imgEl.src = link.getAttribute('href');
    imgEl.alt = thumb?.alt || '';
    titleEl.textContent = getCaptionText(link);
    counterEl.textContent = `${String(currentIndex + 1).padStart(2, '0')} / ${String(galleryLinks.length).padStart(2, '0')}`;
  };

  const openLightbox = (index) => {
    lastFocused = document.activeElement;
    showImage(index);
    lightbox.hidden = false;
    requestAnimationFrame(() => lightbox.classList.add('is-open'));
    document.body.style.overflow = 'hidden';
    closeBtn.focus();
  };

  const closeLightbox = () => {
    lightbox.classList.remove('is-open');
    document.body.style.overflow = '';
    window.setTimeout(() => {
      lightbox.hidden = true;
      imgEl.removeAttribute('src');
    }, 180);
    lastFocused?.focus?.();
  };

  galleryLinks.forEach((link, idx) => {
    link.addEventListener('click', (event) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      openLightbox(idx);
    });
  });

  prevBtn.addEventListener('click', () => showImage(currentIndex - 1));
  nextBtn.addEventListener('click', () => showImage(currentIndex + 1));
  closeBtn.addEventListener('click', closeLightbox);
  backdrop.addEventListener('click', closeLightbox);

  document.addEventListener('keydown', (event) => {
    if (lightbox.hidden) return;
    if (event.key === 'Escape') closeLightbox();
    else if (event.key === 'ArrowLeft') showImage(currentIndex - 1);
    else if (event.key === 'ArrowRight') showImage(currentIndex + 1);
  });

  const single = galleryLinks.length <= 1;
  prevBtn.hidden = single;
  nextBtn.hidden = single;
}

// Thin reading progress bar on case study pages
if (document.querySelector('.case-overview')) {
  const bar = document.createElement('div');
  bar.className = 'reading-progress';
  bar.setAttribute('aria-hidden', 'true');
  document.body.append(bar);

  let tick = false;
  const updateProgress = () => {
    const scrollTop = window.scrollY;
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = maxScroll > 0 ? Math.min(1, Math.max(0, scrollTop / maxScroll)) : 0;
    bar.style.transform = `scaleX(${ratio})`;
    tick = false;
  };
  updateProgress();
  window.addEventListener(
    'scroll',
    () => {
      if (!tick) {
        tick = true;
        requestAnimationFrame(updateProgress);
      }
    },
    { passive: true }
  );
  window.addEventListener('resize', updateProgress, { passive: true });
}

// Copy email button with subtle toast notification
const copyEmailButtons = document.querySelectorAll('[data-copy-email]');
if (copyEmailButtons.length) {
  const toast = document.createElement('div');
  toast.className = 'copy-toast';
  toast.setAttribute('role', 'status');
  toast.setAttribute('aria-live', 'polite');
  document.body.append(toast);

  let toastTimer = 0;
  const showToast = (message) => {
    toast.textContent = message;
    toast.classList.add('is-visible');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove('is-visible'), 2200);
  };

  copyEmailButtons.forEach((btn) => {
    btn.addEventListener('click', async () => {
      const email = btn.dataset.copyEmail || '';
      if (!email) return;
      try {
        await navigator.clipboard.writeText(email);
        showToast('Email copied to clipboard');
      } catch {
        const temp = document.createElement('textarea');
        temp.value = email;
        temp.setAttribute('readonly', '');
        temp.style.position = 'fixed';
        temp.style.opacity = '0';
        document.body.append(temp);
        temp.select();
        document.execCommand('copy');
        temp.remove();
        showToast('Email copied to clipboard');
      }
    });
  });
}

// AJAX Formspree contact form submission
const contactForm = document.querySelector('#contact-form');
const contactStatus = document.querySelector('#contact-form-status');
if (contactForm && contactStatus) {
  contactForm.addEventListener('submit', async (event) => {
    event.preventDefault();
    const submitBtn = contactForm.querySelector('button[type="submit"]');
    const originalText = submitBtn ? submitBtn.innerHTML : '';
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = 'Sending...';
    }
    contactStatus.textContent = '';
    contactStatus.classList.remove('is-error');

    try {
      const response = await fetch(contactForm.action, {
        method: contactForm.method || 'POST',
        body: new FormData(contactForm),
        headers: { Accept: 'application/json' },
      });
      if (response.ok) {
        contactForm.reset();
        contactStatus.textContent = 'Thanks! Your message has been sent.';
      } else {
        contactStatus.textContent = 'Something went wrong. Please email me directly.';
        contactStatus.classList.add('is-error');
      }
    } catch {
      contactStatus.textContent = 'Network error. Please try again or email me directly.';
      contactStatus.classList.add('is-error');
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalText;
      }
    }
  });
}

