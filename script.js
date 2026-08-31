/* =========================================================
   MARIAM JAMOUN — PORTFOLIO SCRIPT
   Mobile menu, scroll reveal, and contact form validation.
   ========================================================= */

document.addEventListener('DOMContentLoaded', function () {

  /* ---------- Footer year ---------- */
  var yearEl = document.getElementById('footerYear');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  /* ---------- Mobile menu ---------- */
  var menuToggle = document.getElementById('menuToggle');
  var mainNav = document.getElementById('mainNav');

  if (menuToggle && mainNav) {
    menuToggle.addEventListener('click', function () {
      var isOpen = mainNav.classList.toggle('is-open');
      menuToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      menuToggle.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
    });

    // Close the mobile menu after a nav link is tapped
    mainNav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        mainNav.classList.remove('is-open');
        menuToggle.setAttribute('aria-expanded', 'false');
        menuToggle.setAttribute('aria-label', 'Open menu');
      });
    });
  }

  /* ---------- Scroll reveal ---------- */
  var revealEls = document.querySelectorAll('[data-reveal]');

  if ('IntersectionObserver' in window && revealEls.length) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });

    revealEls.forEach(function (el) {
      observer.observe(el);
    });
  } else {
    // Fallback: show everything immediately if IntersectionObserver isn't supported
    revealEls.forEach(function (el) {
      el.classList.add('is-visible');
    });
  }

  /* ---------- Contact form validation ---------- */
  var form = document.getElementById('contactForm');

  if (form) {
    var nameInput = document.getElementById('name');
    var emailInput = document.getElementById('email');
    var messageInput = document.getElementById('message');
    var successEl = document.getElementById('formSuccess');

    var fields = [
      {
        input: nameInput,
        errorEl: document.getElementById('nameError'),
        validate: function (value) {
          return value.trim().length >= 2 ? '' : 'Please enter your name.';
        }
      },
      {
        input: emailInput,
        errorEl: document.getElementById('emailError'),
        validate: function (value) {
          var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
          return emailPattern.test(value.trim()) ? '' : 'Please enter a valid email address.';
        }
      },
      {
        input: messageInput,
        errorEl: document.getElementById('messageError'),
        validate: function (value) {
          return value.trim().length >= 10 ? '' : 'Please enter a message (at least 10 characters).';
        }
      }
    ];

    function setFieldError(field, message) {
      var group = field.input.closest('.form-group');
      field.errorEl.textContent = message;
      if (message) {
        group.classList.add('has-error');
      } else {
        group.classList.remove('has-error');
      }
    }

    fields.forEach(function (field) {
      field.input.addEventListener('blur', function () {
        setFieldError(field, field.validate(field.input.value));
      });
    });

    form.addEventListener('submit', function (event) {
      event.preventDefault();

      var isValid = true;

      fields.forEach(function (field) {
        var errorMessage = field.validate(field.input.value);
        setFieldError(field, errorMessage);
        if (errorMessage) {
          isValid = false;
        }
      });

      if (!isValid) {
        successEl.hidden = true;
        return;
      }

      // No backend yet — show a frontend-only success message.
      successEl.hidden = false;
      form.reset();
      fields.forEach(function (field) {
        setFieldError(field, '');
      });
    });
  }

});