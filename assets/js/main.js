/**
* Template Name: iPortfolio - v3.10.0
* Template URL: https://bootstrapmade.com/iportfolio-bootstrap-portfolio-websites-template/
* Author: BootstrapMade.com
* License: https://bootstrapmade.com/license/
*/
(function() {
  "use strict";

  /**
   * Easy selector helper function
   */
  const select = (el, all = false) => {
    el = el.trim()
    if (all) {
      return [...document.querySelectorAll(el)]
    } else {
      return document.querySelector(el)
    }
  }

  /**
   * Easy event listener function
   */
  const on = (type, el, listener, all = false) => {
    let selectEl = select(el, all)
    if (selectEl) {
      if (all) {
        selectEl.forEach(e => e.addEventListener(type, listener))
      } else {
        selectEl.addEventListener(type, listener)
      }
    }
  }

  /**
   * Easy on scroll event listener 
   */
  const onscroll = (el, listener) => {
    el.addEventListener('scroll', listener)
  }

  /**
   * Navbar links active state on scroll
   */
  let navbarlinks = select('#navbar .scrollto', true)
  const navbarlinksActive = () => {
    let position = window.scrollY + 200
    navbarlinks.forEach(navbarlink => {
      if (!navbarlink.hash) return
      let section = select(navbarlink.hash)
      if (!section) return
      if (position >= section.offsetTop && position <= (section.offsetTop + section.offsetHeight)) {
        navbarlink.classList.add('active')
      } else {
        navbarlink.classList.remove('active')
      }
    })
  }
  window.addEventListener('load', navbarlinksActive)
  onscroll(document, navbarlinksActive)

  /**
   * Scrolls to an element with header offset
   */
  const scrollto = (el) => {
    let elementPos = select(el).offsetTop
    window.scrollTo({
      top: elementPos,
      behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'
    })
  }

  /**
   * Back to top button
   */
  let backtotop = select('.back-to-top')
  if (backtotop) {
    const toggleBacktotop = () => {
      if (window.scrollY > 100) {
        backtotop.classList.add('active')
      } else {
        backtotop.classList.remove('active')
      }
    }
    window.addEventListener('load', toggleBacktotop)
    onscroll(document, toggleBacktotop)
  }

  /**
   * Mobile nav toggle
   */
  on('click', '.mobile-nav-toggle', function(e) {
    select('body').classList.toggle('mobile-nav-active')
    this.classList.toggle('bi-list')
    this.classList.toggle('bi-x')
  })

  /**
   * Scrool with ofset on links with a class name .scrollto
   */
  on('click', '.scrollto', function(e) {
    if (select(this.hash)) {
      e.preventDefault()

      let body = select('body')
      if (body.classList.contains('mobile-nav-active')) {
        body.classList.remove('mobile-nav-active')
        let navbarToggle = select('.mobile-nav-toggle')
        navbarToggle.classList.toggle('bi-list')
        navbarToggle.classList.toggle('bi-x')
      }
      scrollto(this.hash)
    }
  }, true)

  /**
   * Scroll with ofset on page load with hash links in the url
   */
  window.addEventListener('load', () => {
    if (window.location.hash) {
      if (select(window.location.hash)) {
        scrollto(window.location.hash)
      }
    }
  });

  /**
   * Hero type effect
   */
  const typed = select('.typed')
  if (typed) {
    let typed_strings = typed.getAttribute('data-typed-items')
    typed_strings = typed_strings.split(',')
    new Typed('.typed', {
      strings: typed_strings,
      loop: true,
      typeSpeed: 100,
      backSpeed: 50,
      backDelay: 2000
    });
  }

  /**
   * Skills animation
   */
  let skilsContent = select('.skills-content');
  if (skilsContent && !document.body.classList.contains('nn-concept')) {
    new Waypoint({
      element: skilsContent,
      offset: '80%',
      handler: function(direction) {
        let progress = select('.progress .progress-bar', true);
        progress.forEach((el) => {
          el.style.width = el.getAttribute('aria-valuenow') + '%'
        });
      }
    })
  }

  /**
   * Porfolio isotope and filter
   */
  window.addEventListener('load', () => {
    let portfolioContainer = select('.portfolio-container');
    if (portfolioContainer) {
      let portfolioIsotope = new Isotope(portfolioContainer, {
        itemSelector: '.portfolio-item'
      });

      let portfolioFilters = select('#portfolio-flters [data-filter]', true);
      let activeFilter = '*';
      const portfolioSearchInput = select('#portfolio-search');
      const portfolioSummary = select('#portfolio-summary');
      const portfolioEmptyState = select('#portfolio-empty-state');
      const portfolioItems = select('.portfolio-container .portfolio-item', true);
      let searchDebounceTimer;

      portfolioItems.forEach((item) => {
        const image = item.querySelector('img');
        const links = [...item.querySelectorAll('.portfolio-links a')].map((a) => a.getAttribute('title') || '');
        const tokens = [item.className, item.textContent || '', image ? image.getAttribute('alt') || '' : '', ...links]
          .join(' ')
          .replace(/\s+/g, ' ')
          .trim()
          .toLowerCase();
        item.setAttribute('data-search', tokens);
      });

      const normalise = (value = '') => value.toLowerCase().trim();
      const getSearchValue = () => normalise(portfolioSearchInput ? portfolioSearchInput.value : '');

      const updatePortfolioSummary = (filteredCount = null) => {
        if (!portfolioSummary) {
          return;
        }
        const totalCount = portfolioContainer.querySelectorAll('.portfolio-item').length;
        const visibleCount = filteredCount !== null ? filteredCount : totalCount;
        portfolioSummary.textContent = `Showing ${visibleCount} of ${totalCount} projects`;
      };

      const applyPortfolioFilters = () => {
        const searchValue = getSearchValue();
        portfolioIsotope.arrange({
          filter: (itemElem) => {
            const matchesCategory = activeFilter === '*' || itemElem.matches(activeFilter);
            if (!matchesCategory) {
              return false;
            }
            if (!searchValue) {
              return true;
            }
            return normalise(itemElem.getAttribute('data-search') || '').includes(searchValue);
          }
        });
      };

      on('click', '#portfolio-flters [data-filter]', function(e) {
        e.preventDefault();
        portfolioFilters.forEach(function(el) {
          el.classList.remove('filter-active');
          el.setAttribute('aria-pressed', 'false');
        });
        this.classList.add('filter-active');
        this.setAttribute('aria-pressed', 'true');
        activeFilter = this.getAttribute('data-filter');

        applyPortfolioFilters();
      }, true);

      if (portfolioSearchInput) {
        on('input', '#portfolio-search', () => {
          clearTimeout(searchDebounceTimer);
          searchDebounceTimer = setTimeout(() => {
            applyPortfolioFilters();
          }, 120);
        });
      }

      portfolioIsotope.on('arrangeComplete', function(filteredItems) {
        updatePortfolioSummary(filteredItems.length);
        if (portfolioEmptyState) {
          portfolioEmptyState.classList.toggle('d-none', filteredItems.length !== 0);
        }
        AOS.refresh();
      });
      applyPortfolioFilters();
      updatePortfolioSummary();
    }

  });

  /**
   * Initiate portfolio lightbox 
   */
  const portfolioLightbox = GLightbox({
    selector: '.portfolio-lightbox'
  });

  /**
   * Portfolio details slider
   */
  new Swiper('.portfolio-details-slider', {
    speed: 400,
    loop: true,
    autoplay: false,
    pagination: {
      el: '.swiper-pagination',
      type: 'bullets',
      clickable: true
    }
  });

  /**
   * Testimonials slider
   */
  new Swiper('.testimonials-slider', {
    speed: 600,
    loop: true,
    autoHeight: true,
    autoplay: false,
    slidesPerView: 'auto',
    pagination: {
      el: '.swiper-pagination',
      type: 'bullets',
      clickable: true
    },
    breakpoints: {
      320: {
        slidesPerView: 1,
        spaceBetween: 20
      },

      1200: {
        slidesPerView: 3,
        spaceBetween: 20
      }
    }
  });

  /**
   * Animation on scroll
   */
  window.addEventListener('load', () => {
    AOS.init({
      disable: () => document.body.classList.contains('nn-concept') || matchMedia('(prefers-reduced-motion: reduce)').matches,
      duration: 1000,
      easing: 'ease-in-out',
      once: true,
      mirror: false
    })
  });



  /**
   * Initial page loader
   */
  const siteLoader = select('#site-loader');
  if (siteLoader) {
    window.addEventListener('load', () => {
      setTimeout(() => {
        siteLoader.classList.add('is-hidden');
      }, 450);
    });
  }

  /**
   * Contact form submission (FormSubmit AJAX)
   */
  const contactForm = select('#contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', async function(event) {
      event.preventDefault();

      const loading = this.querySelector('.loading');
      const errorMessage = this.querySelector('.error-message');
      const sentMessage = this.querySelector('.sent-message');

      loading.classList.add('d-block');
      errorMessage.classList.remove('d-block');
      sentMessage.classList.remove('d-block');
      errorMessage.textContent = '';

      try {
        const response = await fetch(this.action, {
          method: 'POST',
          body: new FormData(this),
          headers: {
            'Accept': 'application/json'
          }
        });

        const result = await response.json().catch(() => ({}));

        if (!response.ok || (result.success === 'false' || result.success === false)) {
          throw new Error(result.message || 'Unable to send your message right now. Please try again shortly.');
        }

        sentMessage.classList.add('d-block');
        this.reset();
      } catch (error) {
        errorMessage.textContent = error.message;
        errorMessage.classList.add('d-block');
      } finally {
        loading.classList.remove('d-block');
      }
    });
  }


  /**
   * Resume column expand/collapse
   */
  const resumeToggles = select('.resume-toggle-btn', true);
  if (resumeToggles.length) {
    resumeToggles.forEach((button) => {
      button.addEventListener('click', function() {
        const targetId = this.getAttribute('data-target');
        const target = document.getElementById(targetId);
        if (!target) {
          return;
        }

        const expanded = target.classList.toggle('is-expanded');
        target.classList.toggle('is-collapsed', !expanded);
        this.setAttribute('aria-expanded', String(expanded));
        this.textContent = expanded ? 'See less' : 'See more';
      });
    });
  }

  /**
   * Initiate Pure Counter 
   */
  new PureCounter();

})()
