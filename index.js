/* ==========================================================================
   LUXURY MIRZA CLIENT SIDE CONTROLLER
   ========================================================================== */

// Watch Catalog Database
const WATCH_DATABASE = {
  'rolex-daytona': {
    brand: 'Rolex',
    title: 'Cosmograph Daytona',
    ref: 'Ref. 116503',
    img: 'assets/rolex_daytona.png',
    price: '$24,500 USD',
    specs: {
      case: '40mm Oystersteel & 18k Yellow Gold',
      material: 'Rolesor (Two-Tone Steel & Gold)',
      dial: 'Black dial with gold sub-dials',
      movement: 'Calibre 4130 Automatic Chronograph',
      condition: 'Excellent / Box & Papers'
    },
    chatLink: 'https://t.me/watchdealermm1?text=Hello,%20I%20am%20interested%20in%20the%20Rolex%20Cosmograph%20Daytona%20(Ref.%20116503)'
  },
  'patek-nautilus': {
    brand: 'Patek Philippe',
    title: 'Nautilus Blue Dial',
    ref: 'Ref. 5711/1A-010',
    img: 'assets/patek_nautilus.png',
    price: '$98,000 USD',
    specs: {
      case: '40mm Stainless Steel',
      material: 'Stainless Steel',
      dial: 'Textured blue-black gradient',
      movement: 'Calibre 324 S C Automatic',
      condition: 'Unworn / Full Set (2022)'
    },
    chatLink: 'https://t.me/watchdealermm1?text=Hello,%20I%20am%20interested%20in%20the%20Patek%20Philippe%20Nautilus%20(Ref.%205711/1A-010)'
  },
  'ap-royaloak': {
    brand: 'Audemars Piguet',
    title: 'Royal Oak Rose Gold',
    ref: 'Ref. 15500OR',
    img: 'assets/ap_royal_oak.png',
    price: '$62,500 USD',
    specs: {
      case: '41mm 18k Rose Gold',
      material: '18k Rose Gold',
      dial: 'Blue "Grande Tapisserie" waffle dial',
      movement: 'Calibre 4302 Automatic',
      condition: 'Mint / Complete Box & Papers'
    },
    chatLink: 'https://t.me/watchdealermm1?text=Hello,%20I%20am%20interested%20in%20the%20Audemars%20Piguet%20Royal%20Oak%20Rose%20Gold%20(Ref.%2015500OR)'
  },
  'rm-1103': {
    brand: 'Richard Mille',
    title: 'RM 11-03 Flyback Chrono',
    ref: 'Ref. RM11-03 Carbon',
    img: 'assets/richard_mille.png',
    price: 'Call for Price',
    specs: {
      case: '50mm x 44.5mm Carbon TPT',
      material: 'Carbon TPT & Titanium',
      dial: 'Skeleton dial showing mechanical movement',
      movement: 'Calibre RMAC3 Automatic Flyback Chronograph',
      condition: 'Excellent / Box & Archives'
    },
    chatLink: 'https://t.me/watchdealermm1?text=Hello,%20I%20am%20interested%20in%20the%20Richard%20Mille%20RM%2011-03%20Carbon'
  }
};

document.addEventListener('DOMContentLoaded', () => {
  
  // Elements
  const header = document.getElementById('main-header');
  const watchGrid = document.getElementById('watch-grid');
  const searchInput = document.getElementById('catalog-search');
  const filterBtns = document.querySelectorAll('.filter-btn');
  const watchCards = document.querySelectorAll('.watch-card');
  const mainContent = document.getElementById('main-content');
  
  // Modal Dialog Elements
  const dialog = document.getElementById('watch-detail-dialog');
  const closeDialogBtn = document.getElementById('btn-close-dialog');
  const modalWatchImg = document.getElementById('modal-watch-img');
  const modalWatchBrand = document.getElementById('modal-watch-brand');
  const modalWatchTitle = document.getElementById('modal-watch-title');
  const modalWatchRef = document.getElementById('modal-watch-ref');
  const modalSpecCase = document.getElementById('modal-spec-case');
  const modalSpecMaterial = document.getElementById('modal-spec-material');
  const modalSpecDial = document.getElementById('modal-spec-dial');
  const modalSpecMovement = document.getElementById('modal-spec-movement');
  const modalSpecCondition = document.getElementById('modal-spec-condition');
  const modalWatchPrice = document.getElementById('modal-watch-price');
  const modalTelegramBtn = document.getElementById('modal-telegram-btn');
  
  // Mobile Nav Drawer Elements
  const btnMenuToggle = document.getElementById('btn-menu-toggle');
  const mobileNavDrawer = document.getElementById('mobile-nav-drawer');
  const btnCloseDrawer = document.getElementById('btn-close-drawer');
  const drawerLinks = document.querySelectorAll('.drawer-link');
  
  // Create Backdrop Overlay for Mobile Drawer programmatically to keep markup clean
  const backdrop = document.createElement('div');
  backdrop.className = 'drawer-backdrop';
  document.body.appendChild(backdrop);

  /* ==========================================================================
     STICKY HEADER STATE
     ========================================================================== */
  const checkScroll = () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };
  window.addEventListener('scroll', checkScroll);
  checkScroll(); // Initial run

  /* ==========================================================================
     MOBILE DRAWER ACCESSIBILITY & CONTROLLER
     ========================================================================== */
  const openDrawer = () => {
    mobileNavDrawer.classList.add('active');
    backdrop.classList.add('active');
    btnMenuToggle.setAttribute('aria-expanded', 'true');
    
    // Manage focus traps & sequential keyboard flow
    mainContent.setAttribute('inert', '');
    header.setAttribute('inert', '');
    mobileNavDrawer.removeAttribute('inert');
    
    // Set focus to the close button inside the drawer
    setTimeout(() => btnCloseDrawer.focus(), 100);
  };

  const closeDrawer = () => {
    mobileNavDrawer.classList.add('is-closing');
    mobileNavDrawer.classList.remove('active');
    backdrop.classList.remove('active');
    btnMenuToggle.setAttribute('aria-expanded', 'false');
    
    // Restore layout interaction
    mainContent.removeAttribute('inert');
    header.removeAttribute('inert');
    mobileNavDrawer.setAttribute('inert', '');
    
    // Reset focus to menu button
    btnMenuToggle.focus();
  };

  btnMenuToggle.addEventListener('click', openDrawer);
  btnCloseDrawer.addEventListener('click', closeDrawer);
  backdrop.addEventListener('click', closeDrawer);
  
  // Close drawer upon navigating links
  drawerLinks.forEach(link => {
    link.addEventListener('click', closeDrawer);
  });

  // Handle escape button to dismiss drawer
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && mobileNavDrawer.classList.contains('active')) {
      closeDrawer();
    }
  });

  /* ==========================================================================
     SCROLL REVEAL EFFECT
     ========================================================================== */
  const revealCallback = (entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        // Unobserve to keep transition stable once loaded
        observer.unobserve(entry.target);
      }
    });
  };

  const revealObserver = new IntersectionObserver(revealCallback, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px' // triggers slightly before entering viewport
  });

  const scrollReveals = document.querySelectorAll('.scroll-reveal');
  scrollReveals.forEach(el => revealObserver.observe(el));

  /* ==========================================================================
     SHOWROOM SEARCH & BRAND FILTER LOGIC
     ========================================================================== */
  let activeBrandFilter = 'all';
  let activeSearchQuery = '';

  const filterCatalog = () => {
    watchCards.forEach(card => {
      const brand = card.getAttribute('data-brand');
      const title = card.querySelector('.watch-model-title').textContent.toLowerCase();
      const ref = card.querySelector('.watch-ref-num').textContent.toLowerCase();
      const brandText = card.querySelector('.watch-brand-name').textContent.toLowerCase();
      
      const matchesBrand = activeBrandFilter === 'all' || brand === activeBrandFilter;
      const matchesSearch = title.includes(activeSearchQuery) || 
                            ref.includes(activeSearchQuery) || 
                            brandText.includes(activeSearchQuery);
      
      if (matchesBrand && matchesSearch) {
        card.style.display = 'flex';
      } else {
        card.style.display = 'none';
      }
    });
  };

  // Search input listeners
  searchInput.addEventListener('input', (e) => {
    activeSearchQuery = e.target.value.toLowerCase().trim();
    filterCatalog();
  });

  // Brand button listeners
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeBrandFilter = btn.getAttribute('data-filter');
      filterCatalog();
    });
  });

  /* ==========================================================================
     WATCH DETAIL DIALOG CONTROLLER (NATIVE OVERLAY)
     ========================================================================== */
  const openWatchDialog = (watchId) => {
    const watchData = WATCH_DATABASE[watchId];
    if (!watchData) return;

    // Set dialog contents
    modalWatchImg.src = watchData.img;
    modalWatchImg.alt = `${watchData.brand} ${watchData.title}`;
    modalWatchBrand.textContent = watchData.brand;
    modalWatchTitle.textContent = watchData.title;
    modalWatchRef.textContent = watchData.ref;
    modalSpecCase.textContent = watchData.specs.case;
    modalSpecMaterial.textContent = watchData.specs.material;
    modalSpecDial.textContent = watchData.specs.dial;
    modalSpecMovement.textContent = watchData.specs.movement;
    modalSpecCondition.textContent = watchData.specs.condition;
    modalWatchPrice.textContent = watchData.price;
    modalTelegramBtn.href = watchData.chatLink;

    // Show native modal (traps focus, handles esc key)
    dialog.showModal();
    
    // Disable background page scrolling
    document.body.style.overflow = 'hidden';
  };

  const closeWatchDialog = () => {
    dialog.close();
    document.body.style.overflow = '';
  };

  // Click handler on details buttons
  const detailsBtns = document.querySelectorAll('.view-details-btn');
  detailsBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      const watchId = btn.getAttribute('data-watch-id');
      openWatchDialog(watchId);
    });
  });

  closeDialogBtn.addEventListener('click', closeWatchDialog);

  // Close on backdrop click (native dialog helper)
  dialog.addEventListener('click', (e) => {
    const rect = dialog.getBoundingClientRect();
    const isInDialog = (
      rect.top <= e.clientY && 
      e.clientY <= rect.top + rect.height &&
      rect.left <= e.clientX && 
      e.clientX <= rect.left + rect.width
    );
    if (!isInDialog) {
      closeWatchDialog();
    }
  });

  // Watch for ESC key directly on dialog element
  dialog.addEventListener('cancel', () => {
    document.body.style.overflow = '';
  });

  /* ==========================================================================
     SECURE INQUIRY FORM CONTROLLER
     ========================================================================== */
  const inquiryForm = document.getElementById('inquiry-form');
  const formFeedback = document.getElementById('form-feedback');
  const btnSubmitInquiry = document.getElementById('btn-submit-inquiry');

  inquiryForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Show loading spinner / status
    btnSubmitInquiry.setAttribute('disabled', 'true');
    const origBtnContent = btnSubmitInquiry.innerHTML;
    btnSubmitInquiry.innerHTML = '<i class="fa-solid fa-circle-notch fa-spin"></i> Submitting...';
    
    // Simulate API request timeout
    setTimeout(() => {
      const name = document.getElementById('client-name').value;
      const phone = document.getElementById('client-phone').value;
      const type = document.getElementById('inquiry-type').value;
      const watchSelect = document.getElementById('selected-watch');
      const watchText = watchSelect.options[watchSelect.selectedIndex].text;
      const details = document.getElementById('inquiry-details').value;
      
      // Clear inputs
      inquiryForm.reset();
      
      // Update feedback styling
      formFeedback.className = 'form-status-message success';
      formFeedback.innerHTML = `<i class="fa-solid fa-circle-check"></i> Inquiry sent successfully. U ${name}, our concierge team will call you at ${phone} shortly.`;
      
      // Construct Telegram client redirect prompt
      const telegramText = `New Inquiry from Web:\nName: ${name}\nPhone: ${phone}\nType: ${type}\nWatch: ${watchText}\nDetails: ${details}`;
      const telegramUrl = `https://t.me/watchdealermm1?text=${encodeURIComponent(telegramText)}`;
      
      // Add a visual prompt button inside the feedback area to also send to Telegram
      const actionButton = document.createElement('a');
      actionButton.href = telegramUrl;
      actionButton.target = '_blank';
      actionButton.className = 'btn btn-primary btn-sm';
      actionButton.style.marginTop = '10px';
      actionButton.style.display = 'inline-flex';
      actionButton.innerHTML = '<i class="fa-brands fa-telegram"></i> Fast-Track via Telegram';
      formFeedback.appendChild(document.createElement('br'));
      formFeedback.appendChild(actionButton);
      
      // Reset submit button status
      btnSubmitInquiry.removeAttribute('disabled');
      btnSubmitInquiry.innerHTML = origBtnContent;
      
      // Scroll to feedback message
      formFeedback.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      
    }, 1500);
  });

});
