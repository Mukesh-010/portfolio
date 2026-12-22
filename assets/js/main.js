/* Simple interactive layer: mobile menu + projects slider + contact form validation */

const CONTACT_EMAIL = 'mukeshm242007@gmail.com';

document.addEventListener('DOMContentLoaded', () => {
  // Mobile menu toggle
  const menuBtn = document.querySelector('.menu-btn');
  const mobileMenu = document.querySelector('.mobile-menu');
  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener('click', () => {
      const open = mobileMenu.classList.toggle('is-open');
      menuBtn.setAttribute('aria-expanded', String(open));
      menuBtn.textContent = open ? 'Close' : 'Menu';
    });

    mobileMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mobileMenu.classList.remove('is-open');
        menuBtn.setAttribute('aria-expanded', 'false');
        menuBtn.textContent = 'Menu';
      });
    });
  }

  // Projects horizontal slider
  const slider = document.getElementById('projects-slider');
  const dotsWrap = document.getElementById('slider-dots');
  const prevBtn = document.querySelector('[data-slide="prev"]');
  const nextBtn = document.querySelector('[data-slide="next"]');

  if (slider) {
    const cards = Array.from(slider.querySelectorAll('.project-card'));

    const getStep = () => {
      if (!cards.length) return 320;
      const gap = parseFloat(getComputedStyle(slider).gap) || 20;
      return cards[0].getBoundingClientRect().width + gap;
    };

    // Build indicator dots
    if (dotsWrap && cards.length > 1) {
      cards.forEach((_, idx) => {
        const dot = document.createElement('button');
        dot.type = 'button';
        dot.className = 'slider-dot' + (idx === 0 ? ' is-active' : '');
        dot.setAttribute('aria-label', `Go to project ${idx + 1}`);
        dot.addEventListener('click', () => {
          slider.scrollTo({ left: idx * getStep(), behavior: 'smooth' });
        });
        dotsWrap.appendChild(dot);
      });
    }

    const updateControls = () => {
      const maxScroll = Math.max(0, slider.scrollWidth - slider.clientWidth);
      if (prevBtn) prevBtn.disabled = slider.scrollLeft <= 2;
      if (nextBtn) nextBtn.disabled = slider.scrollLeft >= maxScroll - 2;

      if (dotsWrap) {
        const activeIdx = Math.min(
          cards.length - 1,
          Math.max(0, Math.round(slider.scrollLeft / getStep()))
        );
        dotsWrap.querySelectorAll('.slider-dot').forEach((dot, i) => {
          dot.classList.toggle('is-active', i === activeIdx);
        });
      }
    };

    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        slider.scrollBy({ left: -getStep(), behavior: 'smooth' });
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        slider.scrollBy({ left: getStep(), behavior: 'smooth' });
      });
    }

    slider.addEventListener('scroll', updateControls, { passive: true });
    window.addEventListener('resize', updateControls);
    updateControls();
  }

  // Simple contact form using mailto + copy option
  const form = document.getElementById('contact-form');
  if (!form) return;

  const statusBox = document.getElementById('form-status');
  const statusText = document.getElementById('form-status-text');
  const mailtoBtn = document.getElementById('mailto-btn');
  const copyBtn = document.getElementById('copy-btn');
  let draftText = '';

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const nameEl = document.getElementById('name');
    const emailEl = document.getElementById('email');
    const msgEl = document.getElementById('message');

    const name = nameEl.value.trim();
    const email = emailEl.value.trim();
    const msg = msgEl.value.trim();
    const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    nameEl.closest('.form-group').classList.toggle('has-error', name.length < 2);
    emailEl.closest('.form-group').classList.toggle('has-error', !validEmail);
    msgEl.closest('.form-group').classList.toggle('has-error', msg.length < 5);

    if (name.length < 2 || !validEmail || msg.length < 5) {
      statusBox.classList.remove('is-visible');
      return;
    }

    const subject = `Message from ${name}`;
    draftText = `Name: ${name}\nEmail: ${email}\n\n${msg}`;
    mailtoBtn.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(draftText)}`;
    statusText.textContent = `Ready to send to ${CONTACT_EMAIL}.`;
    copyBtn.textContent = 'Copy Message';
    statusBox.classList.add('is-visible');
  });

  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      if (!draftText) return;
      try {
        await navigator.clipboard.writeText(draftText);
        copyBtn.textContent = 'Copied';
      } catch {
        copyBtn.textContent = 'Copy manually';
      }
    });
  }

  form.querySelectorAll('input, textarea').forEach((field) => {
    field.addEventListener('input', () => {
      field.closest('.form-group').classList.remove('has-error');
    });
  });
});
