/* ==========================================================================
   NESTIFY — Interactive AI Interior Design Prototype (Client-Side Only)
   ========================================================================== */

(() => {
  'use strict';

  const USD_RATE = 84;

  // ------------------------------------------------------------------------
  // Catalog & Data Definitions
  // ------------------------------------------------------------------------
  const SAMPLE_ROOMS = {
    living: {
      label: 'Plain Living Room',
      fileName: 'living-room-canvas.jpg',
      roomType: 'Living Room',
      lighting: 'Bright Daylight',
      img: 'assets/sample-living-before.jpg'
    },
    bedroom: {
      label: 'Guest Bedroom',
      fileName: 'guest-bedroom-sample.jpg',
      roomType: 'Bedroom',
      lighting: 'Warm Afternoon Sun',
      img: 'assets/design-minimal-bedroom.jpg'
    },
    workspace: {
      label: 'Home Study',
      fileName: 'home-study-sample.jpg',
      roomType: 'Home Office',
      lighting: 'Bright Daylight',
      img: 'assets/design-luxury-workspace.jpg'
    }
  };

  const INTERIOR_STYLES = [
    {
      id: 'scandi-coastal',
      name: 'Scandinavian Coastal',
      tierLabel: 'Most Popular',
      multiplier: 1.0,
      description: 'Airy cream walls, crisp white linen, pale oak timber, and calming powder-blue textiles.',
      swatches: [
        { name: 'Warm Cream', hex: '#FAF6EE' },
        { name: 'Crisp White', hex: '#FFFFFF' },
        { name: 'Powder Blue', hex: '#93C5E8' },
        { name: 'Cerulean', hex: '#4B8BBE' },
        { name: 'Pale Oak', hex: '#D8C3A5' }
      ],
      previewByRoom: {
        'Living Room': 'assets/design-scandi-living.jpg',
        'Bedroom': 'assets/design-minimal-bedroom.jpg',
        'Dining Room': 'assets/design-japandi-dining.jpg',
        'Home Office': 'assets/design-luxury-workspace.jpg',
        'Studio Apartment': 'assets/hero-room.jpg'
      },
      highlights: 'Light-reflective • Easy upkeep'
    },
    {
      id: 'modern-minimal',
      name: 'Modern Minimalist',
      tierLabel: 'Clean & Sleek',
      multiplier: 0.94,
      description: 'Uncluttered geometry, warm alabaster surfaces, matte white storage, and mist-blue accents.',
      swatches: [
        { name: 'Alabaster', hex: '#FCFBF8' },
        { name: 'Pure White', hex: '#FFFFFF' },
        { name: 'Mist Blue', hex: '#C3E0F5' },
        { name: 'Slate Ink', hex: '#334659' },
        { name: 'Soft Sand', hex: '#E6DAC1' }
      ],
      previewByRoom: {
        'Living Room': 'assets/hero-room.jpg',
        'Bedroom': 'assets/design-minimal-bedroom.jpg',
        'Dining Room': 'assets/design-japandi-dining.jpg',
        'Home Office': 'assets/design-luxury-workspace.jpg',
        'Studio Apartment': 'assets/design-scandi-living.jpg'
      },
      highlights: 'Budget-friendly • Clutter-free'
    },
    {
      id: 'japandi-calm',
      name: 'Japandi Calm',
      tierLabel: 'Serene Craft',
      multiplier: 1.08,
      description: 'Organic plaster textures, low-profile timber, cream bouclé, and serene slate-blue ceramics.',
      swatches: [
        { name: 'Oat Cream', hex: '#F2EBD9' },
        { name: 'Chalk White', hex: '#F9F9F7' },
        { name: 'Dusk Blue', hex: '#7FAAC9' },
        { name: 'Ash Wood', hex: '#C7B299' },
        { name: 'Charcoal', hex: '#2D3A45' }
      ],
      previewByRoom: {
        'Living Room': 'assets/design-japandi-dining.jpg',
        'Bedroom': 'assets/design-minimal-bedroom.jpg',
        'Dining Room': 'assets/design-japandi-dining.jpg',
        'Home Office': 'assets/design-luxury-workspace.jpg',
        'Studio Apartment': 'assets/design-japandi-dining.jpg'
      },
      highlights: 'Warm organic • Tactile harmony'
    },
    {
      id: 'contemporary-luxe',
      name: 'Contemporary Luxury',
      tierLabel: 'Signature Tier',
      multiplier: 1.24,
      description: 'Plush bouclé seating, brushed brass accents, tailored drapery, and sky-blue velvet cushions.',
      swatches: [
        { name: 'Ivory Silk', hex: '#FAF6EE' },
        { name: 'Pearl White', hex: '#FFFFFF' },
        { name: 'Sky Velvet', hex: '#6BA7D6' },
        { name: 'Champagne Gold', hex: '#D4B98C' },
        { name: 'Deep Navy', hex: '#1E3A5F' }
      ],
      previewByRoom: {
        'Living Room': 'assets/hero-room.jpg',
        'Bedroom': 'assets/design-minimal-bedroom.jpg',
        'Dining Room': 'assets/design-japandi-dining.jpg',
        'Home Office': 'assets/design-luxury-workspace.jpg',
        'Studio Apartment': 'assets/hero-room.jpg'
      },
      highlights: 'Hotel-grade • Layered lighting'
    },
    {
      id: 'warm-boho',
      name: 'Warm Coastal Boho',
      tierLabel: 'Cozy & Expressive',
      multiplier: 0.92,
      description: 'Woven rattan, layered cream macramé, indoor greenery, and breezy sky-blue cotton throws.',
      swatches: [
        { name: 'Linen Cream', hex: '#F7F1E3' },
        { name: 'Soft White', hex: '#FFFFFF' },
        { name: 'Breeze Blue', hex: '#98C9EA' },
        { name: 'Natural Rattan', hex: '#C9A87C' },
        { name: 'Sage Leaf', hex: '#8FA89B' }
      ],
      previewByRoom: {
        'Living Room': 'assets/design-scandi-living.jpg',
        'Bedroom': 'assets/design-minimal-bedroom.jpg',
        'Dining Room': 'assets/design-japandi-dining.jpg',
        'Home Office': 'assets/design-luxury-workspace.jpg',
        'Studio Apartment': 'assets/design-scandi-living.jpg'
      },
      highlights: 'Renter-friendly • Botanical warmth'
    },
    {
      id: 'mid-century-light',
      name: 'Mid-Century Light',
      tierLabel: 'Architectural',
      multiplier: 1.12,
      description: 'Tapered wood legs, sculptural pendant lamps, warm cream walls, and retro cerulean highlights.',
      swatches: [
        { name: 'Warm Cream', hex: '#FAF4E8' },
        { name: 'Gallery White', hex: '#FFFFFF' },
        { name: 'Retro Blue', hex: '#5FA8D3' },
        { name: 'Honey Teak', hex: '#B98755' },
        { name: 'Graphite', hex: '#384857' }
      ],
      previewByRoom: {
        'Living Room': 'assets/hero-room.jpg',
        'Bedroom': 'assets/design-minimal-bedroom.jpg',
        'Dining Room': 'assets/design-japandi-dining.jpg',
        'Home Office': 'assets/design-luxury-workspace.jpg',
        'Studio Apartment': 'assets/design-luxury-workspace.jpg'
      },
      highlights: 'Timeless silhouettes • Statement light'
    }
  ];

  const FURNITURE_CATALOG = [
    { id: 'sofa', name: 'Sofa / Couch', emoji: '🛋️', valueINR: 28000, rooms: ['Living Room', 'Studio Apartment'] },
    { id: 'coffee-table', name: 'Coffee Table', emoji: '🪵', valueINR: 12000, rooms: ['Living Room', 'Studio Apartment'] },
    { id: 'bed-frame', name: 'Bed Frame', emoji: '🛏️', valueINR: 26000, rooms: ['Bedroom', 'Studio Apartment'] },
    { id: 'dining-set', name: 'Dining Table Set', emoji: '🍽️', valueINR: 24000, rooms: ['Dining Room'] },
    { id: 'wardrobe', name: 'Wardrobe / Closet', emoji: '🚪', valueINR: 22000, rooms: ['Bedroom'] },
    { id: 'study-desk', name: 'Study / Work Desk', emoji: '💻', valueINR: 14000, rooms: ['Home Office', 'Bedroom'] },
    { id: 'bookshelf', name: 'Bookshelf / Rack', emoji: '📚', valueINR: 9500, rooms: ['Living Room', 'Home Office'] },
    { id: 'area-rug', name: 'Woven Area Rug', emoji: '🧶', valueINR: 7500, rooms: ['Living Room', 'Bedroom'] },
    { id: 'tv-unit', name: 'TV / Media Console', emoji: '📺', valueINR: 13500, rooms: ['Living Room'] },
    { id: 'accent-chair', name: 'Accent Armchair', emoji: '🪑', valueINR: 11000, rooms: ['Living Room', 'Bedroom', 'Home Office'] }
  ];

  const EXPLORE_DESIGNS = [
    {
      id: 'scandi-living',
      title: 'Sunlit Powder-Blue Lounge',
      roomType: 'Living Room',
      styleId: 'scandi-coastal',
      styleName: 'Scandinavian Coastal',
      budgetINR: 82000,
      keptSample: ['Sofa', 'Coffee Table'],
      image: 'assets/design-scandi-living.jpg',
      summary: 'Transformed a plain living area by pairing an existing linen sofa with sky-blue throws, birch shelving, and woven cream textures.',
      items: ['Powder-Blue Throw & Cushions', 'Birch Floating Wall Shelf', 'Woven Cream Wool Rug', 'Ceramic Table Lamp']
    },
    {
      id: 'luxe-living',
      title: 'Ivory & Sky Atelier Living',
      roomType: 'Living Room',
      styleId: 'contemporary-luxe',
      styleName: 'Contemporary Luxury',
      budgetINR: 135000,
      keptSample: ['Sofa', 'TV Console'],
      image: 'assets/hero-room.jpg',
      summary: 'Elevated a neutral hall with sheer white drapery, recessed warm ambient coves, and pastel blue velvet cushions.',
      items: ['Sheer Full-Height Curtains', 'Pastel Blue Velvet Cushion Set', 'Pale Oak Center Table', 'Framed Cream Relief Art']
    },
    {
      id: 'minimal-bed',
      title: 'Mist-Blue Serene Sanctuary',
      roomType: 'Bedroom',
      styleId: 'modern-minimal',
      styleName: 'Modern Minimalist',
      budgetINR: 68000,
      keptSample: ['Bed Frame', 'Wardrobe'],
      image: 'assets/design-minimal-bedroom.jpg',
      summary: 'Refreshed an everyday bedroom around its existing bed frame using hotel-crisp white bedding and ceramic mist-blue lamps.',
      items: ['Crisp Cotton Percale Bedding', 'Pair of Ceramic Sky Lamps', 'Floating Oak Nightstands', 'Warm Cream Wall Coat']
    },
    {
      id: 'japandi-dining',
      title: 'Alabaster & Oak Dining Nook',
      roomType: 'Dining Room',
      styleId: 'japandi-calm',
      styleName: 'Japandi Calm',
      budgetINR: 74000,
      keptSample: ['Dining Table Set'],
      image: 'assets/design-japandi-dining.jpg',
      summary: 'Wrapped an existing oak dining set in limewash cream plaster, rice-paper lighting, and handmade powder-blue stoneware.',
      items: ['Sculptural Paper Pendant', 'Textured Cream Limewash Paint', 'Handcrafted Blue Ceramic Vases', 'Linen Table Runner']
    },
    {
      id: 'luxe-study',
      title: 'Cloud-Blue Focus Studio',
      roomType: 'Home Office',
      styleId: 'mid-century-light',
      styleName: 'Mid-Century Light',
      budgetINR: 62000,
      keptSample: ['Study Desk', 'Bookshelf'],
      image: 'assets/design-luxury-workspace.jpg',
      summary: 'Built an inspiring home office around a kept desk by adding a dusty-blue ergonomic chair, brass task lamp, and indoor botanicals.',
      items: ['Dusty-Blue Upholstered Chair', 'Brushed Brass Task Lamp', 'Matte White Storage Boxes', 'Fiddle Leaf Plant & Planter']
    },
    {
      id: 'boho-studio',
      title: 'Breezy Cream Studio Loft',
      roomType: 'Studio Apartment',
      styleId: 'warm-boho',
      styleName: 'Warm Coastal Boho',
      budgetINR: 79000,
      keptSample: ['Sofa', 'Area Rug', 'Accent Armchair'],
      image: 'assets/design-scandi-living.jpg',
      summary: 'Zoned a compact studio apartment using soft cream dividers, coastal blue cotton throws, and warm floor lamps.',
      items: ['Rattan Accent Pendant', 'Sky-Blue Cotton Slipcover', 'Warm Linen Curtains', 'Nested Oak Side Tables']
    }
  ];

  const RECOMMENDED_ITEMS_POOL = {
    'Living Room': [
      { id: 'rec-curtains', name: 'Sheer White & Cream Linen Drapery', baseINR: 9500 },
      { id: 'rec-cushions', name: 'Powder-Blue Velvet Cushion & Throw Set', baseINR: 4800 },
      { id: 'rec-lighting', name: 'Warm Sculptural Floor / Pendant Lamp', baseINR: 8200 },
      { id: 'rec-rug', name: 'Textured Cream Woven Area Rug', baseINR: 11500, replacesKept: 'area-rug' },
      { id: 'rec-art', name: 'Minimalist Cream & Blue Canvas Triptych', baseINR: 6200 }
    ],
    'Bedroom': [
      { id: 'rec-bedding', name: 'Crisp White & Mist-Blue Bedding Set', baseINR: 8800 },
      { id: 'rec-lamps', name: 'Ceramic Sky-Blue Bedside Lamps (Pair)', baseINR: 6400 },
      { id: 'rec-nightstand', name: 'Pale Oak Floating Nightstands', baseINR: 11000 },
      { id: 'rec-rug-bed', name: 'Plush Cream Runner Rug', baseINR: 7200, replacesKept: 'area-rug' },
      { id: 'rec-mirror', name: 'Arched Brass Full-Length Mirror', baseINR: 7900 }
    ],
    'Dining Room': [
      { id: 'rec-pendant', name: 'Warm Paper / Linen Dining Pendant', baseINR: 9200 },
      { id: 'rec-ceramics', name: 'Powder-Blue Ceramic Centerpiece Set', baseINR: 3800 },
      { id: 'rec-runner', name: 'Organic Cream Table Linen & Placemats', baseINR: 3400 },
      { id: 'rec-sideboard', name: 'Compact White & Oak Sideboard', baseINR: 18500 },
      { id: 'rec-art-dine', name: 'Framed Botanical Line Art Pair', baseINR: 5400 }
    ],
    'Home Office': [
      { id: 'rec-chair', name: 'Dusty-Blue Ergonomic Task Chair', baseINR: 14500, replacesKept: 'accent-chair' },
      { id: 'rec-tasklamp', name: 'Brushed Brass Architect Desk Lamp', baseINR: 4600 },
      { id: 'rec-organizers', name: 'Cream & White Modular Shelf Organizers', baseINR: 3900 },
      { id: 'rec-plant', name: 'Indoor Planter in Matte Blue Ceramic', baseINR: 3200 },
      { id: 'rec-pinboard', name: 'Linen Acoustic Mood Board', baseINR: 4200 }
    ],
    'Studio Apartment': [
      { id: 'rec-divider', name: 'Airy Pale-Oak Slatted Zone Divider', baseINR: 14000 },
      { id: 'rec-throws', name: 'Sky-Blue & Cream Layered Textiles', baseINR: 6200 },
      { id: 'rec-lamps-st', name: 'Dual-Zone Warm Ambient Lighting', baseINR: 8400 },
      { id: 'rec-storage', name: 'Under-Bench Cream Storage Ottoman', baseINR: 7800 },
      { id: 'rec-mirror-st', name: 'Light-Amplifying Wall Mirror', baseINR: 6500 }
    ]
  };

  // ------------------------------------------------------------------------
  // Application State
  // ------------------------------------------------------------------------
  const initialState = () => ({
    currency: 'INR',
    roomSampleKey: 'living',
    roomImage: SAMPLE_ROOMS.living.img,
    roomFileName: SAMPLE_ROOMS.living.fileName,
    roomSourceLabel: `Sample Loaded: ${SAMPLE_ROOMS.living.label}`,
    roomType: 'Living Room',
    roomLighting: 'Bright Daylight',
    roomNotes: '',
    selectedStyleId: 'scandi-coastal',
    keptFurnitureIds: ['sofa', 'coffee-table'],
    customFurniture: [],
    targetBudgetINR: 110000,
    roomSizeSqFt: 220,
    tier: 'balanced',
    includePaint: true,
    includeLighting: true,
    excludedRecIds: [],
    savedDesignIds: ['scandi-living'],
    exploreFilter: 'All',
    exploreSearch: ''
  });

  let state = initialState();

  // ------------------------------------------------------------------------
  // Utility Helpers
  // ------------------------------------------------------------------------
  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => Array.from(document.querySelectorAll(sel));

  function formatMoney(amountINR) {
    if (state.currency === 'USD') {
      const usd = Math.round(amountINR / USD_RATE);
      return '$' + usd.toLocaleString('en-US');
    }
    return '₹' + Math.round(amountINR).toLocaleString('en-IN');
  }

  function toDisplayNumber(amountINR) {
    return state.currency === 'USD' ? Math.round(amountINR / USD_RATE) : Math.round(amountINR);
  }

  function fromDisplayNumber(displayVal) {
    return state.currency === 'USD' ? Math.round(displayVal * USD_RATE) : Math.round(displayVal);
  }

  function showToast(message) {
    const container = $('#toast-container');
    if (!container) return;
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    container.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(8px)';
      setTimeout(() => toast.remove(), 250);
    }, 3000);
  }

  function getSelectedStyle() {
    return INTERIOR_STYLES.find((s) => s.id === state.selectedStyleId) || INTERIOR_STYLES[0];
  }

  function calculateKeptSavingsINR() {
    const catalogSavings = state.keptFurnitureIds.reduce((sum, id) => {
      const item = FURNITURE_CATALOG.find((f) => f.id === id);
      return sum + (item ? item.valueINR : 0);
    }, 0);
    const customSavings = state.customFurniture.length * 8500;
    return catalogSavings + customSavings;
  }

  // ------------------------------------------------------------------------
  // 1. Navigation & Hero Before/After Comparison Slider
  // ------------------------------------------------------------------------
  function initNavigation() {
    const mobileBtn = $('#mobile-menu-btn');
    const navLinks = $('#nav-links');

    mobileBtn?.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      mobileBtn.setAttribute('aria-expanded', String(isOpen));
    });

    $$('.nav-link').forEach((link) => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        mobileBtn?.setAttribute('aria-expanded', 'false');
      });
    });

    // Scrollspy for active nav link
    const sections = $$('main section[id]');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id');
            $$('.nav-link').forEach((a) => {
              a.classList.toggle('active', a.getAttribute('href') === `#${id}`);
            });
          }
        });
      },
      { rootMargin: '-40% 0px -50% 0px' }
    );
    sections.forEach((s) => observer.observe(s));

    $('#nav-cta-btn')?.addEventListener('click', () => {
      $('#upload')?.scrollIntoView({ behavior: 'smooth' });
    });

    // Currency buttons
    $$('.currency-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const nextCurrency = btn.dataset.currency;
        if (nextCurrency === state.currency) return;
        state.currency = nextCurrency;
        $$('.currency-btn').forEach((b) => b.classList.toggle('active', b.dataset.currency === nextCurrency));
        syncBudgetInputsToCurrency();
        renderAll();
        showToast(`Switched currency to ${nextCurrency}`);
      });
    });
  }

  function initHeroSlider() {
    const range = $('#hero-ba-range');
    const beforeWrap = $('#hero-ba-before-wrap');
    const line = $('#hero-ba-line');
    const toggleBtns = $$('.comp-btn');

    function updateSplit(pct) {
      const clamped = Math.max(0, Math.min(100, Number(pct)));
      const rightInset = 100 - clamped;
      if (beforeWrap) beforeWrap.style.clipPath = `inset(0 ${rightInset}% 0 0)`;
      if (line) line.style.left = `${clamped}%`;
      if (range) range.value = String(clamped);
    }

    range?.addEventListener('input', (e) => {
      toggleBtns.forEach((b) => b.classList.remove('active'));
      updateSplit(e.target.value);
    });

    toggleBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        toggleBtns.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        updateSplit(btn.dataset.split);
      });
    });

    // Instant EDP Demo button
    $('#hero-auto-demo-btn')?.addEventListener('click', () => {
      state = initialState();
      state.keptFurnitureIds = ['sofa', 'coffee-table', 'area-rug'];
      state.selectedStyleId = 'scandi-coastal';
      state.targetBudgetINR = 110000;
      syncBudgetInputsToCurrency();
      renderAll();
      triggerAIPlanGeneration(true);
      showToast('Running instant NESTIFY AI demo...');
    });
  }

  // ------------------------------------------------------------------------
  // 2. Upload Room Image Section
  // ------------------------------------------------------------------------
  function initUploadSection() {
    const dropzone = $('#dropzone');
    const fileInput = $('#room-file-input');
    const browseBtn = $('#browse-file-btn');

    const handleFile = (file) => {
      if (!file || !file.type.startsWith('image/')) {
        showToast('Please select a valid image file (JPG, PNG, WEBP).');
        return;
      }
      const reader = new FileReader();
      reader.onload = (ev) => {
        state.roomSampleKey = 'custom';
        state.roomImage = ev.target.result;
        state.roomFileName = file.name;
        state.roomSourceLabel = `Uploaded Photo (${(file.size / 1024).toFixed(0)} KB)`;
        $$('.sample-chip').forEach((c) => c.classList.remove('active'));
        updateRoomPreviewUI();
        runSimulatedRoomScan();
        updateStepperStatus();
        showToast('Room image uploaded & scanned!');
      };
      reader.readAsDataURL(file);
    };

    browseBtn?.addEventListener('click', (e) => {
      e.stopPropagation();
      fileInput?.click();
    });

    dropzone?.addEventListener('click', () => fileInput?.click());
    dropzone?.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        fileInput?.click();
      }
    });

    fileInput?.addEventListener('change', (e) => {
      if (e.target.files?.[0]) handleFile(e.target.files[0]);
    });

    dropzone?.addEventListener('dragover', (e) => {
      e.preventDefault();
      dropzone.classList.add('drag-over');
    });
    dropzone?.addEventListener('dragleave', () => dropzone.classList.remove('drag-over'));
    dropzone?.addEventListener('drop', (e) => {
      e.preventDefault();
      dropzone.classList.remove('drag-over');
      if (e.dataTransfer.files?.[0]) handleFile(e.dataTransfer.files[0]);
    });

    // Sample room chips
    $$('.sample-chip').forEach((chip) => {
      chip.addEventListener('click', () => {
        const key = chip.dataset.sample;
        const sample = SAMPLE_ROOMS[key];
        if (!sample) return;
        state.roomSampleKey = key;
        state.roomImage = sample.img;
        state.roomFileName = sample.fileName;
        state.roomSourceLabel = `Sample Loaded: ${sample.label}`;
        state.roomType = sample.roomType;
        state.roomLighting = sample.lighting;
        $$('.sample-chip').forEach((c) => c.classList.toggle('active', c.dataset.sample === key));
        updateRoomPreviewUI();
        renderBudgetAndResult();
        runSimulatedRoomScan();
      });
    });

    // Reset room
    $('#clear-room-btn')?.addEventListener('click', () => {
      const def = SAMPLE_ROOMS.living;
      state.roomSampleKey = 'living';
      state.roomImage = def.img;
      state.roomFileName = def.fileName;
      state.roomSourceLabel = `Sample Loaded: ${def.label}`;
      state.roomType = def.roomType;
      state.roomLighting = def.lighting;
      state.roomNotes = '';
      if (fileInput) fileInput.value = '';
      $$('.sample-chip').forEach((c) => c.classList.toggle('active', c.dataset.sample === 'living'));
      $('#room-preview-stage')?.classList.remove('scanned');
      updateRoomPreviewUI();
      renderBudgetAndResult();
      showToast('Room preview reset to default sample');
    });

    // Room metadata selects
    $('#room-type-select')?.addEventListener('change', (e) => {
      state.roomType = e.target.value;
      updateRoomPreviewUI();
      renderBudgetAndResult();
    });

    $('#room-lighting-select')?.addEventListener('change', (e) => {
      state.roomLighting = e.target.value;
      updateRoomPreviewUI();
      renderBudgetAndResult();
    });

    $('#room-notes-input')?.addEventListener('input', (e) => {
      state.roomNotes = e.target.value;
    });

    $('#run-scan-btn')?.addEventListener('click', runSimulatedRoomScan);
  }

  function updateRoomPreviewUI() {
    const img = $('#room-preview-img');
    if (img) img.src = state.roomImage;
    const badge = $('#preview-source-badge');
    if (badge) badge.textContent = state.roomSourceLabel;
    const title = $('#preview-file-title');
    if (title) title.textContent = state.roomFileName;

    const rtSel = $('#room-type-select');
    if (rtSel) rtSel.value = state.roomType;
    const rlSel = $('#room-lighting-select');
    if (rlSel) rlSel.value = state.roomLighting;
    const notesIn = $('#room-notes-input');
    if (notesIn) notesIn.value = state.roomNotes;

    const scanRoom = $('#scan-room-label');
    if (scanRoom) scanRoom.textContent = state.roomType;
    const scanLight = $('#scan-light-label');
    if (scanLight) scanLight.textContent = state.roomLighting;
  }

  function runSimulatedRoomScan() {
    const stage = $('#room-preview-stage');
    if (!stage) return;
    stage.classList.remove('scanned');
    stage.classList.add('scanning');
    setTimeout(() => {
      stage.classList.remove('scanning');
      stage.classList.add('scanned');
    }, 1450);
  }

  // ------------------------------------------------------------------------
  // 3. Choose Interior Style Section
  // ------------------------------------------------------------------------
  function renderStylesGrid() {
    const grid = $('#styles-grid');
    if (!grid) return;

    grid.innerHTML = INTERIOR_STYLES.map((style) => {
      const isSelected = style.id === state.selectedStyleId;
      const dots = style.swatches
        .slice(0, 4)
        .map((sw) => `<span class="swatch-dot" style="background:${sw.hex}" title="${sw.name}"></span>`)
        .join('');

      return `
        <button type="button" class="style-card ${isSelected ? 'selected' : ''}" data-style-id="${style.id}" aria-pressed="${isSelected}">
          <div class="style-card-top">
            <div class="style-swatches">${dots}</div>
            <span class="style-tier-tag">${isSelected ? '✓ Selected' : style.tierLabel}</span>
          </div>
          <h3>${style.name}</h3>
          <p>${style.description}</p>
          <div class="style-card-footer">
            <span>${style.highlights}</span>
            <span>${Math.round(style.multiplier * 100)}% Index</span>
          </div>
        </button>
      `;
    }).join('');

    const activeStyle = getSelectedStyle();
    const activePill = $('#active-style-name');
    if (activePill) activePill.textContent = activeStyle.name;

    $$('.style-card').forEach((card) => {
      card.addEventListener('click', () => {
        state.selectedStyleId = card.dataset.styleId;
        state.excludedRecIds = [];
        renderStylesGrid();
        renderBudgetAndResult();
        updateStepperStatus();
        showToast(`Style set to ${getSelectedStyle().name}`);
      });
    });
  }

  // ------------------------------------------------------------------------
  // 4. Existing Furniture Selection Section
  // ------------------------------------------------------------------------
  function renderFurnitureGrid() {
    const grid = $('#furniture-grid');
    if (!grid) return;

    grid.innerHTML = FURNITURE_CATALOG.map((item) => {
      const isKept = state.keptFurnitureIds.includes(item.id);
      return `
        <div class="furniture-item-card ${isKept ? 'kept' : ''}" data-furniture-id="${item.id}" role="checkbox" aria-checked="${isKept}" tabindex="0">
          <div class="furniture-head">
            <span class="furniture-emoji" aria-hidden="true">${item.emoji}</span>
            <span class="keep-check">${isKept ? '✓' : ''}</span>
          </div>
          <strong>${item.name}</strong>
          <span class="furniture-save-val">${isKept ? 'Saved ' : 'Est. '}${formatMoney(item.valueINR)}</span>
        </div>
      `;
    }).join('');

    $$('.furniture-item-card').forEach((card) => {
      const toggleItem = () => {
        const id = card.dataset.furnitureId;
        if (state.keptFurnitureIds.includes(id)) {
          state.keptFurnitureIds = state.keptFurnitureIds.filter((x) => x !== id);
        } else {
          state.keptFurnitureIds.push(id);
        }
        renderFurnitureGrid();
        renderBudgetAndResult();
        updateStepperStatus();
      };
      card.addEventListener('click', toggleItem);
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          toggleItem();
        }
      });
    });

    // Custom furniture chips
    const chipsContainer = $('#custom-furniture-chips');
    if (chipsContainer) {
      chipsContainer.innerHTML = state.customFurniture
        .map(
          (label, idx) => `
          <span class="custom-chip">
            🪑 ${escapeHTML(label)}
            <button type="button" data-remove-custom="${idx}" aria-label="Remove ${escapeHTML(label)}">✕</button>
          </span>
        `
        )
        .join('');

      $$('[data-remove-custom]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const i = Number(btn.dataset.removeCustom);
          state.customFurniture.splice(i, 1);
          renderFurnitureGrid();
          renderBudgetAndResult();
        });
      });
    }

    const totalKept = state.keptFurnitureIds.length + state.customFurniture.length;
    const savings = calculateKeptSavingsINR();
    const countEl = $('#kept-count');
    const saveEl = $('#kept-savings-amount');
    if (countEl) countEl.textContent = String(totalKept);
    if (saveEl) saveEl.textContent = formatMoney(savings);
  }

  function initFurnitureControls() {
    const input = $('#custom-furniture-input');
    const addBtn = $('#add-custom-furniture-btn');

    const addCustom = () => {
      const val = (input?.value || '').trim();
      if (!val) {
        showToast('Type a furniture item name first.');
        return;
      }
      if (state.customFurniture.length >= 6) {
        showToast('Maximum 6 custom items in prototype mode.');
        return;
      }
      state.customFurniture.push(val);
      input.value = '';
      renderFurnitureGrid();
      renderBudgetAndResult();
      showToast(`Added "${val}" to kept furniture`);
    };

    addBtn?.addEventListener('click', addCustom);
    input?.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        addCustom();
      }
    });

    $('#select-preset-furniture')?.addEventListener('click', () => {
      const mapByRoom = {
        'Living Room': ['sofa', 'coffee-table', 'tv-unit', 'area-rug'],
        'Bedroom': ['bed-frame', 'wardrobe', 'area-rug'],
        'Dining Room': ['dining-set', 'bookshelf'],
        'Home Office': ['study-desk', 'bookshelf', 'accent-chair'],
        'Studio Apartment': ['sofa', 'bed-frame', 'coffee-table']
      };
      state.keptFurnitureIds = [...(mapByRoom[state.roomType] || ['sofa', 'coffee-table'])];
      renderFurnitureGrid();
      renderBudgetAndResult();
      showToast(`Applied common ${state.roomType} furniture set`);
    });

    $('#clear-furniture-btn')?.addEventListener('click', () => {
      state.keptFurnitureIds = [];
      state.customFurniture = [];
      renderFurnitureGrid();
      renderBudgetAndResult();
      showToast('Cleared kept furniture selection');
    });
  }

  // ------------------------------------------------------------------------
  // 5. Budget Planner & AI Recommendation Engine
  // ------------------------------------------------------------------------
  function syncBudgetInputsToCurrency() {
    const range = $('#target-budget-range');
    const numInput = $('#target-budget-input');
    const sym = $('#budget-currency-sym');
    const minLbl = $('#budget-min-label');
    const midLbl = $('#budget-mid-label');
    const maxLbl = $('#budget-max-label');

    if (state.currency === 'USD') {
      if (sym) sym.textContent = '$';
      if (range) {
        range.min = '200';
        range.max = '6000';
        range.step = '50';
        range.value = String(toDisplayNumber(state.targetBudgetINR));
      }
      if (numInput) {
        numInput.min = '200';
        numInput.max = '6000';
        numInput.step = '50';
        numInput.value = String(toDisplayNumber(state.targetBudgetINR));
      }
      if (minLbl) minLbl.textContent = '$200';
      if (midLbl) midLbl.textContent = '$3,000';
      if (maxLbl) maxLbl.textContent = '$6,000';
    } else {
      if (sym) sym.textContent = '₹';
      if (range) {
        range.min = '15000';
        range.max = '500000';
        range.step = '5000';
        range.value = String(Math.round(state.targetBudgetINR));
      }
      if (numInput) {
        numInput.min = '15000';
        numInput.max = '500000';
        numInput.step = '5000';
        numInput.value = String(Math.round(state.targetBudgetINR));
      }
      if (minLbl) minLbl.textContent = '₹15,000';
      if (midLbl) midLbl.textContent = '₹2,50,000';
      if (maxLbl) maxLbl.textContent = '₹5,00,000';
    }
  }

  function initBudgetControls() {
    const range = $('#target-budget-range');
    const numInput = $('#target-budget-input');
    const sizeRange = $('#room-size-range');

    range?.addEventListener('input', (e) => {
      const displayVal = Number(e.target.value);
      state.targetBudgetINR = fromDisplayNumber(displayVal);
      if (numInput) numInput.value = String(displayVal);
      renderBudgetAndResult();
    });

    numInput?.addEventListener('input', (e) => {
      const displayVal = Math.max(1, Number(e.target.value) || 0);
      state.targetBudgetINR = fromDisplayNumber(displayVal);
      if (range) range.value = String(displayVal);
      renderBudgetAndResult();
    });

    sizeRange?.addEventListener('input', (e) => {
      state.roomSizeSqFt = Number(e.target.value);
      const disp = $('#room-size-display');
      if (disp) disp.textContent = `${state.roomSizeSqFt} sq.ft.`;
      renderBudgetAndResult();
    });

    $$('.tier-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.tier = btn.dataset.tier;
        $$('.tier-btn').forEach((b) => b.classList.toggle('active', b.dataset.tier === state.tier));
        renderBudgetAndResult();
      });
    });

    $('#toggle-paint')?.addEventListener('change', (e) => {
      state.includePaint = e.target.checked;
      renderBudgetAndResult();
    });

    $('#toggle-lighting')?.addEventListener('change', (e) => {
      state.includeLighting = e.target.checked;
      renderBudgetAndResult();
    });

    $('#generate-ai-plan-btn')?.addEventListener('click', () => triggerAIPlanGeneration(false));
    $('#stepper-generate-btn')?.addEventListener('click', () => triggerAIPlanGeneration(true));

    $('#print-plan-btn')?.addEventListener('click', () => {
      window.print();
    });

    $('#save-concept-btn')?.addEventListener('click', () => {
      showToast(`Saved "${getSelectedStyle().name} ${state.roomType}" to your session notes!`);
      const btn = $('#save-concept-btn');
      if (btn) btn.textContent = '♥ Concept Saved';
    });
  }

  function computeBudgetBreakdown() {
    const style = getSelectedStyle();
    const tierFactor = state.tier === 'essential' ? 0.78 : state.tier === 'luxury' ? 1.32 : 1.0;
    const areaFactor = state.roomSizeSqFt / 200; // 200 sq.ft baseline

    const keptSavingsINR = calculateKeptSavingsINR();

    // Base furnishing estimate before kept deductions
    const grossFurnitureINR = 72000 * areaFactor * style.multiplier * tierFactor;
    // Deduct 75% of kept furniture value (remaining 25% covers minor styling/integration)
    const netFurnitureINR = Math.max(9500 * tierFactor, grossFurnitureINR - keptSavingsINR * 0.75);

    // Also account for excluded recommended items if user toggled them off
    const pool = RECOMMENDED_ITEMS_POOL[state.roomType] || RECOMMENDED_ITEMS_POOL['Living Room'];
    const excludedCost = pool
      .filter((item) => state.excludedRecIds.includes(item.id))
      .reduce((s, i) => s + i.baseINR * tierFactor, 0);

    const furnitureAdditionsINR = Math.max(4500, netFurnitureINR - excludedCost);
    const lightingINR = state.includeLighting ? 11500 * areaFactor * tierFactor : 0;
    const paintINR = state.includePaint ? 14000 * areaFactor * (state.tier === 'luxury' ? 1.25 : 1.0) : 0;
    const textilesINR = 12500 * style.multiplier * tierFactor;
    const decorINR = 8500 * style.multiplier * tierFactor;
    const setupINR = 5500 * areaFactor;

    const categories = [
      { label: 'New Furniture Additions', value: furnitureAdditionsINR, color: '#3B82B6' },
      { label: 'Textiles, Curtains & Rugs', value: textilesINR, color: '#7BB6DE' },
      { label: 'Paint & Wall Finish', value: paintINR, color: '#D4B98C' },
      { label: 'Ambient & Task Lighting', value: lightingINR, color: '#5FA8D3' },
      { label: 'Decor & Styling Accents', value: decorINR, color: '#B7D7EE' },
      { label: 'Delivery & Setup', value: setupINR, color: '#8798A8' }
    ].filter((c) => c.value > 0);

    const totalCostINR = categories.reduce((sum, c) => sum + c.value, 0);

    return {
      totalCostINR,
      keptSavingsINR,
      categories,
      tierFactor
    };
  }

  function renderBudgetAndResult() {
    const { totalCostINR, keptSavingsINR, categories, tierFactor } = computeBudgetBreakdown();
    const target = state.targetBudgetINR;

    const totalEl = $('#estimated-total-cost');
    const savedEl = $('#budget-saved-display');
    const heroSaveEl = $('.dynamic-hero-save');
    const statusPill = $('#budget-status-pill');

    if (totalEl) totalEl.textContent = formatMoney(totalCostINR);
    if (savedEl) savedEl.textContent = formatMoney(keptSavingsINR);
    if (heroSaveEl) heroSaveEl.textContent = formatMoney(keptSavingsINR);

    if (statusPill) {
      const ratio = totalCostINR / Math.max(1, target);
      statusPill.className = 'budget-status-pill';
      if (ratio <= 0.98) {
        statusPill.classList.add('status-good');
        statusPill.textContent = `✅ Under Budget by ${formatMoney(target - totalCostINR)}`;
      } else if (ratio <= 1.08) {
        statusPill.classList.add('status-tight');
        statusPill.textContent = '⚠️ Tight Fit — AI Balanced';
      } else {
        statusPill.classList.add('status-over');
        statusPill.textContent = `🔴 Over by ${formatMoney(totalCostINR - target)}`;
      }
    }

    // Allocation stacked bar
    const allocBar = $('#allocation-bar');
    if (allocBar) {
      allocBar.innerHTML = categories
        .map((cat) => {
          const pct = (cat.value / Math.max(1, totalCostINR)) * 100;
          return `<div class="alloc-segment" style="width:${pct.toFixed(1)}%;background:${cat.color}" title="${cat.label}: ${formatMoney(cat.value)}"></div>`;
        })
        .join('');
    }

    // Breakdown list
    const list = $('#breakdown-list');
    if (list) {
      list.innerHTML = categories
        .map((cat) => {
          const pct = Math.round((cat.value / Math.max(1, totalCostINR)) * 100);
          return `
            <li class="breakdown-row">
              <span class="breakdown-label">
                <span class="color-dot" style="background:${cat.color}"></span>
                ${cat.label} <small style="color:var(--ink-400)">(${pct}%)</small>
              </span>
              <strong>${formatMoney(cat.value)}</strong>
            </li>
          `;
        })
        .join('');
    }

    // Dynamic cost insight tip
    const tipEl = $('#ai-budget-tip');
    if (tipEl) {
      const keptCount = state.keptFurnitureIds.length + state.customFurniture.length;
      if (totalCostINR > target) {
        tipEl.innerHTML = `<strong>💡 NESTIFY Optimization Tip:</strong> Your current plan exceeds target by ${formatMoney(totalCostINR - target)}. Try switching to the <strong>Essential</strong> finish tier or keeping 1–2 more existing furniture pieces above.`;
      } else if (keptCount > 0) {
        tipEl.innerHTML = `<strong>💡 NESTIFY Cost Insight:</strong> Keeping ${keptCount} existing piece${keptCount > 1 ? 's' : ''} saves <strong>${formatMoney(keptSavingsINR)}</strong>, comfortably keeping your ${getSelectedStyle().name} makeover inside budget.`;
      } else {
        tipEl.innerHTML = `<strong>💡 NESTIFY Cost Insight:</strong> Full-room refresh calculated. Tip: Select existing furniture in Step 03 to save up to 45% instantly.`;
      }
    }

    // Update AI Recommendation Output Panel
    renderAIRecommendationCard(totalCostINR, tierFactor);
  }

  function renderAIRecommendationCard(totalCostINR, tierFactor) {
    const style = getSelectedStyle();

    const titleEl = $('#ai-result-title');
    const subEl = $('#ai-result-subtitle');
    const keptCount = state.keptFurnitureIds.length + state.customFurniture.length;

    if (titleEl) titleEl.textContent = `${style.name} ${state.roomType} Makeover`;
    if (subEl) {
      subEl.textContent = `Tailored for ${state.roomSizeSqFt} sq.ft. (${state.roomLighting}) • Keeping ${keptCount} item${keptCount === 1 ? '' : 's'} • Est. Total: ${formatMoney(totalCostINR)}`;
    }

    const beforeImg = $('#result-before-img');
    const afterImg = $('#result-after-img');
    if (beforeImg) beforeImg.src = state.roomImage;
    if (afterImg) {
      afterImg.src = style.previewByRoom[state.roomType] || 'assets/design-scandi-living.jpg';
    }

    // Palette swatches
    const swatchesEl = $('#result-palette-swatches');
    if (swatchesEl) {
      swatchesEl.innerHTML = style.swatches
        .map(
          (sw) => `
          <button type="button" class="palette-swatch-btn" data-copy-hex="${sw.hex}" title="Copy ${sw.hex}">
            <span class="palette-swatch-circle" style="background:${sw.hex}"></span>
            <span>${sw.name} <small style="color:var(--ink-400)">${sw.hex}</small></span>
          </button>
        `
        )
        .join('');

      $$('[data-copy-hex]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const hex = btn.dataset.copyHex;
          navigator.clipboard?.writeText(hex).catch(() => {});
          showToast(`Copied colour hex ${hex}`);
        });
      });
    }

    // Kept furniture tags
    const keptTagsEl = $('#result-kept-tags');
    if (keptTagsEl) {
      const keptNames = [
        ...state.keptFurnitureIds.map((id) => FURNITURE_CATALOG.find((f) => f.id === id)?.name).filter(Boolean),
        ...state.customFurniture
      ];
      keptTagsEl.innerHTML = keptNames.length
        ? keptNames.map((n) => `<span class="kept-tag-pill">✓ Keeping ${escapeHTML(n)}</span>`).join('')
        : '<span style="font-size:0.86rem;color:var(--ink-500)">No existing items selected — full-room furniture refresh planned.</span>';
    }

    // Recommended additions list
    const recEl = $('#result-rec-items');
    if (recEl) {
      const pool = RECOMMENDED_ITEMS_POOL[state.roomType] || RECOMMENDED_ITEMS_POOL['Living Room'];
      recEl.innerHTML = pool
        .map((item) => {
          const isExcluded = state.excludedRecIds.includes(item.id);
          const itemCost = item.baseINR * tierFactor;
          const replacedNote = item.replacesKept && state.keptFurnitureIds.includes(item.replacesKept) ? ' (Upgrade option)' : '';
          return `
            <li class="rec-item-row">
              <label>
                <input type="checkbox" data-rec-toggle="${item.id}" ${!isExcluded ? 'checked' : ''} />
                <span style="${isExcluded ? 'text-decoration:line-through;color:var(--ink-400)' : ''}">${item.name}${replacedNote}</span>
              </label>
              <strong>${formatMoney(itemCost)}</strong>
            </li>
          `;
        })
        .join('');

      $$('[data-rec-toggle]').forEach((cb) => {
        cb.addEventListener('change', () => {
          const id = cb.dataset.recToggle;
          if (!cb.checked && !state.excludedRecIds.includes(id)) {
            state.excludedRecIds.push(id);
          } else if (cb.checked) {
            state.excludedRecIds = state.excludedRecIds.filter((x) => x !== id);
          }
          renderBudgetAndResult();
        });
      });
    }

    // Tailored AI Spatial Notes
    const notesEl = $('#result-ai-notes');
    if (notesEl) {
      const firstKept = state.keptFurnitureIds.length
        ? FURNITURE_CATALOG.find((f) => f.id === state.keptFurnitureIds[0])?.name
        : state.customFurniture[0] || 'your focal zone';

      const notes = [
        `Anchor the ${state.roomType.toLowerCase()} around <strong>${escapeHTML(firstKept)}</strong> using ${style.swatches[0].name} walls (${style.swatches[0].hex}) to maximize ${state.roomLighting.toLowerCase()}.`,
        `Layer <strong>${style.swatches[2].name}</strong> (${style.swatches[2].hex}) in cushions, throws, or ceramics so your existing pieces blend effortlessly into the ${style.name} palette.`,
        state.roomNotes.trim()
          ? `Addressing your goal ("${escapeHTML(state.roomNotes.trim())}"): keep circulation paths clear by placing taller storage along the perimeter wall.`
          : `For a ${state.roomSizeSqFt} sq.ft. footprint, warm 2700K–3000K ambient lighting prevents crisp white surfaces from feeling clinical.`
      ];
      notesEl.innerHTML = notes.map((n) => `<li>${n}</li>`).join('');
    }
  }

  function triggerAIPlanGeneration(shouldScroll) {
    const loader = $('#ai-loader');
    const resultCard = $('#ai-result-card');
    const stepText = $('#ai-loader-step');
    const panel = $('#ai-output-panel');

    if (shouldScroll && panel) {
      panel.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }

    if (!loader || !resultCard) return;

    resultCard.hidden = true;
    loader.hidden = false;

    const steps = [
      'Analyzing room lighting & spatial proportions...',
      `Integrating ${state.keptFurnitureIds.length + state.customFurniture.length} kept furniture piece(s)...`,
      `Harmonizing ${getSelectedStyle().name} cream & light-blue palette...`,
      'Balancing itemized additions to match target budget...'
    ];

    let idx = 0;
    if (stepText) stepText.textContent = steps[0];

    const interval = setInterval(() => {
      idx += 1;
      if (idx < steps.length && stepText) {
        stepText.textContent = steps[idx];
      }
    }, 320);

    setTimeout(() => {
      clearInterval(interval);
      loader.hidden = true;
      resultCard.hidden = false;
      renderBudgetAndResult();
      updateStepperStatus(true);
      showToast('Personalized AI Design Plan is ready!');
    }, 1350);
  }

  function updateStepperStatus(planDone = false) {
    $('#step-pill-1')?.classList.add('completed');
    $('#step-pill-2')?.classList.add('completed');
    if (state.keptFurnitureIds.length + state.customFurniture.length > 0) {
      $('#step-pill-3')?.classList.add('completed');
    } else {
      $('#step-pill-3')?.classList.remove('completed');
    }
    if (planDone) {
      $('#step-pill-4')?.classList.add('completed');
    }
  }

  // ------------------------------------------------------------------------
  // 6. Explore Designs Gallery & Detail Modal
  // ------------------------------------------------------------------------
  function initExploreSection() {
    $$('#explore-filters .filter-pill').forEach((pill) => {
      pill.addEventListener('click', () => {
        state.exploreFilter = pill.dataset.filter;
        $$('#explore-filters .filter-pill').forEach((p) => p.classList.toggle('active', p === pill));
        renderExploreGrid();
      });
    });

    $('#explore-search')?.addEventListener('input', (e) => {
      state.exploreSearch = e.target.value.trim().toLowerCase();
      renderExploreGrid();
    });

    $('#modal-close-btn')?.addEventListener('click', closeDesignModal);
    $('#design-modal')?.addEventListener('click', (e) => {
      if (e.target.id === 'design-modal') closeDesignModal();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeDesignModal();
    });
  }

  function renderExploreGrid() {
    const grid = $('#explore-grid');
    const savedBadge = $('#saved-count-badge');
    if (savedBadge) savedBadge.textContent = String(state.savedDesignIds.length);
    if (!grid) return;

    const filtered = EXPLORE_DESIGNS.filter((d) => {
      const matchesFilter =
        state.exploreFilter === 'All' ||
        (state.exploreFilter === 'Saved' && state.savedDesignIds.includes(d.id)) ||
        d.roomType === state.exploreFilter;

      const hay = `${d.title} ${d.roomType} ${d.styleName} ${d.summary} ${d.items.join(' ')}`.toLowerCase();
      const matchesSearch = !state.exploreSearch || hay.includes(state.exploreSearch);
      return matchesFilter && matchesSearch;
    });

    if (!filtered.length) {
      grid.innerHTML = `
        <div class="card" style="grid-column:1/-1;text-align:center;padding:2.5rem;">
          <h3>No matching designs found</h3>
          <p style="color:var(--ink-500)">Try clearing your search or selecting "All Rooms" above.</p>
        </div>
      `;
      return;
    }

    grid.innerHTML = filtered
      .map((d) => {
        const isSaved = state.savedDesignIds.includes(d.id);
        return `
          <article class="design-card">
            <div class="design-thumb">
              <img src="${d.image}" alt="${d.title}" loading="lazy" />
              <button type="button" class="fav-btn ${isSaved ? 'saved' : ''}" data-fav-id="${d.id}" aria-label="Save ${d.title}">
                ${isSaved ? '♥' : '♡'}
              </button>
              <span class="room-tag-overlay">${d.roomType}</span>
            </div>
            <div class="design-body">
              <div class="design-meta-row">
                <span>${d.styleName}</span>
                <span>Est. ${formatMoney(d.budgetINR)}</span>
              </div>
              <h3>${d.title}</h3>
              <p>${d.summary}</p>
              <div class="design-card-actions">
                <button type="button" class="btn btn-secondary btn-sm" data-inspect-id="${d.id}">Inspect Plan</button>
                <button type="button" class="btn btn-primary btn-sm" data-apply-id="${d.id}">Apply to Studio</button>
              </div>
            </div>
          </article>
        `;
      })
      .join('');

    $$('[data-fav-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.favId;
        if (state.savedDesignIds.includes(id)) {
          state.savedDesignIds = state.savedDesignIds.filter((x) => x !== id);
          showToast('Removed from Saved Designs');
        } else {
          state.savedDesignIds.push(id);
          showToast('Saved to your inspiration list!');
        }
        renderExploreGrid();
      });
    });

    $$('[data-inspect-id]').forEach((btn) => {
      btn.addEventListener('click', () => openDesignModal(btn.dataset.inspectId));
    });

    $$('[data-apply-id]').forEach((btn) => {
      btn.addEventListener('click', () => applyExploreDesignToStudio(btn.dataset.applyId));
    });
  }

  function openDesignModal(designId) {
    const d = EXPLORE_DESIGNS.find((x) => x.id === designId);
    const modal = $('#design-modal');
    const body = $('#modal-body-content');
    if (!d || !modal || !body) return;

    const style = INTERIOR_STYLES.find((s) => s.id === d.styleId) || INTERIOR_STYLES[0];
    const swatches = style.swatches
      .map(
        (sw) => `<span class="palette-swatch-btn"><span class="palette-swatch-circle" style="background:${sw.hex}"></span>${sw.name}</span>`
      )
      .join('');

    body.innerHTML = `
      <img src="${d.image}" alt="${d.title}" style="width:100%;aspect-ratio:16/9;object-fit:cover;border-radius:14px;margin-bottom:1.1rem;" />
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.5rem;margin-bottom:0.5rem;">
        <span class="section-eyebrow" style="margin:0">${d.roomType} • ${d.styleName}</span>
        <strong style="color:var(--blue-600);font-size:1.05rem;">Est. Budget: ${formatMoney(d.budgetINR)}</strong>
      </div>
      <h2 id="modal-title" style="font-family:var(--font-display);margin:0 0 0.5rem;">${d.title}</h2>
      <p style="color:var(--ink-500);margin:0 0 1rem;">${d.summary}</p>
      <div style="margin-bottom:1rem;">
        <strong style="font-size:0.85rem;display:block;margin-bottom:0.4rem;">Kept Existing Furniture:</strong>
        <div class="kept-tags-list">${d.keptSample.map((k) => `<span class="kept-tag-pill">✓ ${k}</span>`).join('')}</div>
      </div>
      <div style="margin-bottom:1rem;">
        <strong style="font-size:0.85rem;display:block;margin-bottom:0.4rem;">Key AI Additions:</strong>
        <ul style="margin:0;padding-left:1.2rem;color:var(--ink-700);font-size:0.9rem;">
          ${d.items.map((it) => `<li>${it}</li>`).join('')}
        </ul>
      </div>
      <div style="margin-bottom:1.25rem;">
        <strong style="font-size:0.85rem;display:block;margin-bottom:0.45rem;">Palette:</strong>
        <div class="swatch-row">${swatches}</div>
      </div>
      <button type="button" class="btn btn-primary btn-full" id="modal-apply-btn">Load This Concept Into My Studio</button>
    `;

    modal.hidden = false;
    modal.setAttribute('aria-hidden', 'false');

    $('#modal-apply-btn')?.addEventListener('click', () => {
      closeDesignModal();
      applyExploreDesignToStudio(d.id);
    });
  }

  function closeDesignModal() {
    const modal = $('#design-modal');
    if (!modal) return;
    modal.hidden = true;
    modal.setAttribute('aria-hidden', 'true');
  }

  function applyExploreDesignToStudio(designId) {
    const d = EXPLORE_DESIGNS.find((x) => x.id === designId);
    if (!d) return;
    state.selectedStyleId = d.styleId;
    state.roomType = d.roomType;
    state.targetBudgetINR = d.budgetINR;
    state.excludedRecIds = [];
    syncBudgetInputsToCurrency();
    updateRoomPreviewUI();
    renderAll();
    triggerAIPlanGeneration(true);
    showToast(`Loaded "${d.title}" into your AI Studio!`);
  }

  // ------------------------------------------------------------------------
  // 7. Contact Form & Prototype Reset
  // ------------------------------------------------------------------------
  function initContactAndReset() {
    const form = $('#contact-form');
    const banner = $('#contact-success-banner');

    form?.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = $('#contact-name')?.value.trim();
      const email = $('#contact-email')?.value.trim();
      const msg = $('#contact-message')?.value.trim();

      if (!name || !email || !email.includes('@') || !msg) {
        showToast('Please fill in your name, a valid email, and your message.');
        return;
      }

      if (banner) banner.hidden = false;
      form.reset();
      showToast('Thank you! Your message has been logged in prototype mode.');
    });

    $('#reset-prototype-btn')?.addEventListener('click', () => {
      state = initialState();
      syncBudgetInputsToCurrency();
      $$('.currency-btn').forEach((b) => b.classList.toggle('active', b.dataset.currency === 'INR'));
      $$('.sample-chip').forEach((c) => c.classList.toggle('active', c.dataset.sample === 'living'));
      $$('.tier-btn').forEach((b) => b.classList.toggle('active', b.dataset.tier === 'balanced'));
      if ($('#toggle-paint')) $('#toggle-paint').checked = true;
      if ($('#toggle-lighting')) $('#toggle-lighting').checked = true;
      if ($('#room-size-range')) $('#room-size-range').value = '220';
      if ($('#room-size-display')) $('#room-size-display').textContent = '220 sq.ft.';
      if ($('#explore-search')) $('#explore-search').value = '';
      if (banner) banner.hidden = true;
      $('#room-preview-stage')?.classList.remove('scanned');
      renderAll();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      showToast('All demo inputs reset cleanly!');
    });
  }

  function escapeHTML(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function renderAll() {
    updateRoomPreviewUI();
    renderStylesGrid();
    renderFurnitureGrid();
    renderBudgetAndResult();
    renderExploreGrid();
    updateStepperStatus(false);
  }

  // Boot Application
  document.addEventListener('DOMContentLoaded', () => {
    initNavigation();
    initHeroSlider();
    initUploadSection();
    initFurnitureControls();
    initBudgetControls();
    initExploreSection();
    initContactAndReset();
    syncBudgetInputsToCurrency();
    renderAll();
  });
})();
