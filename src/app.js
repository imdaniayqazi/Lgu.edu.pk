/**
 * ============================================================================
 * LAHORE GARRISON UNIVERSITY (LGU) — VANILLA JAVASCRIPT INTERACTIVITY
 * ============================================================================
 * Pure JavaScript (no React, no TypeScript framework) structured clearly so
 * every Jakob Nielsen Usability Heuristic can be explained in an HCI lab viva.
 */

/* --------------------------------------------------------------------------
   1. UNIVERSITY DATA & HEURISTICS AUDIT DEFINITIONS
   -------------------------------------------------------------------------- */
const HEURISTICS = {
  1: {
    title: 'Visibility of system status',
    note: 'Active navigation underlines, dynamic breadcrumbs, filter loading spinners, and the 3-step Admission Form progress bar keep users informed at all times.',
    old: 'No breadcrumbs, unclear active nav states, and missing loading/form progress feedback.',
  },
  2: {
    title: 'Match between system and the real world',
    note: 'Uses plain, student-friendly language ("Explore Programs", "Apply Now", "Fee Structure", "Student Login") instead of bureaucratic jargon.',
    old: 'Heavy administrative terms like "Matriculation Prospectus" and "LMS-ERP Authentication".',
  },
  3: {
    title: 'User control and freedom',
    note: 'Includes Back and Edit buttons across form steps, Escape/Cancel on every modal, slideshow Play/Pause, and a 1-click "Undo Clear" recovery banner.',
    old: 'Users get trapped in dead-end PDFs or lose typed entries permanently when clearing forms.',
  },
  4: {
    title: 'Consistency and standards',
    note: 'Follows standard web placement (official LGU seal top-left, search top-right, footer at bottom) with consistent green-and-gold button styles.',
    old: 'Inconsistent button styles, shifting link placements, and non-standard search placement.',
  },
  5: {
    title: 'Error prevention',
    note: 'Uses dropdowns and bounded date pickers instead of free text, auto-formats CNIC/phone, disables Next until valid, and asks for Confirmation before submit.',
    old: 'Free-text inputs allow typos and forms permit premature invalid submission.',
  },
  6: {
    title: 'Recognition rather than recall',
    note: 'Provides a Faculties Mega-Menu with descriptions, visible Search suggestions dropdown, and a persistent "Recently Visited" history trail.',
    old: 'Flat menus force users to memorize department names with no search suggestions or history.',
  },
  7: {
    title: 'Flexibility and efficiency of use',
    note: 'Press "/" to focus Search, "Alt+A" to jump to Apply, use Quick Access shortcuts, filter degrees by faculty/shift, or click "Autofill Sample Applicant".',
    old: 'No keyboard shortcuts, quick-filter chips, or fast shortcuts for returning students.',
  },
  8: {
    title: 'Aesthetic and minimalist design',
    note: 'Balanced whitespace, disciplined LGU green/gold/white palette, and clean card layout replace distracting scrolling tickers and popups.',
    old: 'Cluttered scrolling news tickers, oversized banners, and dense unstructured text.',
  },
  9: {
    title: 'Help users recognize, diagnose, and recover from errors',
    note: 'Inline red error messages paired with an Alert symbol explain both what went wrong and how to fix it (e.g., exact CNIC format example).',
    old: 'Generic browser alerts or vague "Invalid input" errors without recovery guidance.',
  },
  10: {
    title: 'Help and documentation',
    note: 'Includes a 4-step "How to Apply" guide, searchable FAQ accordion, inline "?" field tooltips, and a floating LGU Admissions Help Assistant.',
    old: 'Admission steps, equivalence rules, and bus routes buried inside downloadable PDFs.',
  },
};

const PROGRAMS = [
  {
    id: 'bscs',
    code: 'BSCS',
    title: 'BS Computer Science',
    faculty: 'Computing & IT',
    level: 'Undergraduate',
    duration: '4 Years',
    credits: 134,
    shift: 'Morning / Evening',
    fee: 124000,
    admissionFee: 25000,
    accred: 'HEC & NCEAC Accredited',
    eligibility: 'Min 50% marks in Intermediate (ICS / FSc Pre-Eng) or A-Level Equivalence.',
    summary: 'Core computing in algorithms, operating systems, databases, and full-stack architecture.',
  },
  {
    id: 'bsai',
    code: 'BSAI',
    title: 'BS Artificial Intelligence',
    faculty: 'Computing & IT',
    level: 'Undergraduate',
    duration: '4 Years',
    credits: 133,
    shift: 'Morning',
    fee: 128000,
    admissionFee: 25000,
    accred: 'HEC Approved Curriculum',
    eligibility: 'Min 50% marks in FSc Pre-Engineering, ICS (with Math), or equivalent.',
    summary: 'Machine learning, computer vision, neural networks, and NLP in dedicated GPU labs.',
  },
  {
    id: 'bsse',
    code: 'BSSE',
    title: 'BS Software Engineering',
    faculty: 'Computing & IT',
    level: 'Undergraduate',
    duration: '4 Years',
    credits: 132,
    shift: 'Morning / Evening',
    fee: 122000,
    admissionFee: 25000,
    accred: 'HEC & NCEAC Accredited',
    eligibility: 'Min 50% marks in Intermediate (ICS / FSc Pre-Eng) or equivalent.',
    summary: 'Systematic software design, human-computer interaction, DevOps, and QA testing.',
  },
  {
    id: 'bba',
    code: 'BBA',
    title: 'BBA (Hons) Business Admin',
    faculty: 'Management Sciences',
    level: 'Undergraduate',
    duration: '4 Years',
    credits: 130,
    shift: 'Morning / Evening',
    fee: 108000,
    admissionFee: 22000,
    accred: 'HEC & NBEAC Recognized',
    eligibility: 'Min 45% marks in FA / FSc / ICom / ICS or A-Levels.',
    summary: 'Case-driven leadership, marketing analytics, supply chain, and corporate finance.',
  },
  {
    id: 'bsbio',
    code: 'BSBT',
    title: 'BS Biotechnology',
    faculty: 'Basic Sciences',
    level: 'Undergraduate',
    duration: '4 Years',
    credits: 134,
    shift: 'Morning',
    fee: 112000,
    admissionFee: 22000,
    accred: 'HEC Recognized',
    eligibility: 'Min 50% marks in FSc Pre-Medical or equivalent.',
    summary: 'Molecular genetics, bioinformatics, and bioprocess training in science laboratories.',
  },
  {
    id: 'bspsy',
    code: 'BSPSY',
    title: 'BS Applied Psychology',
    faculty: 'Social Sciences',
    level: 'Undergraduate',
    duration: '4 Years',
    credits: 128,
    shift: 'Morning / Evening',
    fee: 96000,
    admissionFee: 20000,
    accred: 'HEC Recognized',
    eligibility: 'Min 45% marks in Intermediate (FA / FSc / ICS) or equivalent.',
    summary: 'Cognitive science, psychometric assessment, and supervised clinical practicums.',
  },
];

// Official LGU Campus Gallery Photographs sourced directly from lgu.edu.pk/campus-gallery
const CAMPUS_GALLERY = [
  {
    src: './src/assets/lgu-gallery/hero-campus.webp',
    tag: 'MAIN CAMPUS',
    title: 'LGU Main Academic Building',
    sub: 'Sector C, DHA Phase VI, Lahore',
  },
  {
    src: './src/assets/lgu-gallery/visit.webp',
    tag: 'COMPUTING WING',
    title: 'Faculty of Computer Sciences',
    sub: 'Green Courtyard & Student Study Benches',
  },
  {
    src: './src/assets/lgu-gallery/biology.webp',
    tag: 'LABORATORIES',
    title: 'Biological & Applied Science Labs',
    sub: 'Modern Wet Labs & Research Equipment',
  },
  {
    src: './src/assets/lgu-gallery/basketball.webp',
    tag: 'ATHLETICS',
    title: 'Outdoor Basketball & Sports Arena',
    sub: 'Inter-University Tournaments & Fitness',
  },
  {
    src: './src/assets/lgu-gallery/swimmingPool.jpeg',
    tag: 'SPORTS COMPLEX',
    title: 'Campus Aquatic Center',
    sub: 'Supervised Student Swimming Facility',
  },
  {
    src: './src/assets/lgu-gallery/transport.jpg',
    tag: 'TRANSPORT',
    title: '18 Lahore Bus Routes',
    sub: 'Dedicated AC Shuttle Fleet across the City',
  },
];

const NEWS_EVENTS = [
  {
    category: 'Admissions',
    date: 'Open through Jan 25, 2027',
    title: 'Spring 2027 Undergraduate & Graduate Admissions Open',
    location: 'Main Campus, DHA Phase VI & Online Portal',
    summary:
      'Applications are open across all four faculties. Merit scholarships up to 100% are awarded automatically based on HSSC/A-Level marks.',
  },
  {
    category: 'Academic Symposium',
    date: 'Jan 14, 2027 · 10:00 AM',
    title: 'Annual Computing & Usability Engineering Expo',
    location: 'Jinnah Auditorium, Block B',
    summary:
      'BSCS and BSSE students showcase interactive prototypes, accessibility audits, and applied AI projects to industry partners.',
  },
  {
    category: 'Campus Notice',
    date: 'Feb 06, 2027 · 09:30 AM',
    title: '11th Annual Convocation Rehearsal & Gown Issuance',
    location: 'Registrar Office, Admin Block',
    summary:
      'Graduating students from 2026 batches can collect convocation passes and verify degree records at the Examination Counter.',
  },
];

const FAQS = [
  {
    topic: 'Admissions',
    q: 'What documents do I need to apply online at LGU?',
    a: 'You only need your CNIC or B-Form number, Matric and Intermediate (Part-I or complete) marksheets, and a passport-size photo.',
  },
  {
    topic: 'Entry Test',
    q: 'Is the LGU Entry Test mandatory for all undergraduate programs?',
    a: 'Yes, unless you hold a valid NTS-NAT score (minimum 50 marks), which exempts you from the written LGU test.',
  },
  {
    topic: 'Fees & Scholarships',
    q: 'What merit and need-based scholarships does LGU offer?',
    a: 'LGU awards 25% to 100% tuition waivers for 75%+ Intermediate marks, plus Shuhada & Armed Forces concessions and sibling discounts.',
  },
  {
    topic: 'Transport',
    q: 'Does the university provide bus routes across Lahore?',
    a: 'Yes, air-conditioned LGU buses cover 18 major routes including Model Town, Johar Town, Gulberg, Cantt, Iqbal Town, and Shahdara.',
  },
];

const SEARCH_SUGGESTIONS = [
  { label: 'BS Computer Science — Fee & Eligibility', cat: 'Program', action: 'fee', progId: 'bscs' },
  { label: 'BS Artificial Intelligence', cat: 'Program', action: 'fee', progId: 'bsai' },
  { label: 'BBA (Hons) Business Admin', cat: 'Program', action: 'fee', progId: 'bba' },
  { label: 'Fee Structure & Merit Calculator', cat: 'Tool', action: 'fee', progId: 'bscs' },
  { label: 'Online Admission Application Form', cat: 'Admissions', action: 'nav', target: 'apply' },
  { label: 'Official LGU Campus Gallery', cat: 'Campus', action: 'nav', target: 'campus' },
  { label: 'Student Login / LMS Portal', cat: 'Portal', action: 'portal' },
  { label: 'Merit Scholarships & Bus Routes FAQ', cat: 'Help', action: 'nav', target: 'faq' },
];

/* --------------------------------------------------------------------------
   2. STATE & NAVIGATION / RECENTLY VISITED (Heuristics #1 & #6)
   -------------------------------------------------------------------------- */
let activeFaculty = 'All';
let activeShift = 'All';
let activeKeyword = '';
let selectedFormShift = 'Morning';
let undoSnapshot = null;
let lastSubmittedRef = '';

const RECENT_KEY = 'lgu_html_recent_v1';

function getRecentItems() {
  try {
    return JSON.parse(localStorage.getItem(RECENT_KEY) || '[]');
  } catch {
    return [];
  }
}

function recordVisited(label, target) {
  const next = [{ label, target }, ...getRecentItems().filter((i) => i.label !== label)].slice(0, 3);
  try {
    localStorage.setItem(RECENT_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage errors
  }
  renderRecentTrail();
}

function renderRecentTrail() {
  const wrap = document.getElementById('recent-trail-wrap');
  const container = document.getElementById('recent-trail-links');
  if (!wrap || !container) return;
  const items = getRecentItems();
  if (items.length === 0) {
    wrap.hidden = true;
    return;
  }
  wrap.hidden = false;
  container.innerHTML = items
    .map(
      (item, idx) =>
        `${idx > 0 ? ' · ' : ''}<button type="button" class="recent-link" data-nav="${item.target}">${item.label}</button>`
    )
    .join('');
}

function navigateTo(sectionId, crumbLabel) {
  const el = document.getElementById(sectionId);
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });

  const labels = {
    top: 'Campus Overview',
    programs: 'Programs & Fees',
    apply: 'Online Application',
    campus: 'Campus Gallery',
    faq: 'Help & FAQ',
    'how-to-apply': 'How to Apply Guide',
  };
  const currentEl = document.getElementById('breadcrumb-current');
  if (currentEl) currentEl.textContent = crumbLabel || labels[sectionId] || 'Overview';

  document.querySelectorAll('.nav-link[data-nav]').forEach((link) => {
    link.classList.toggle('active', link.getAttribute('data-nav') === sectionId);
  });
}

/* --------------------------------------------------------------------------
   3. HEURISTIC BADGE POPOVERS & SHOW HEURISTICS SWITCH
   -------------------------------------------------------------------------- */
function initHeuristicsInspector() {
  const toggleBtn = document.getElementById('show-heuristics-toggle');
  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      const hidden = document.body.classList.toggle('heuristics-hidden');
      toggleBtn.setAttribute('aria-checked', String(!hidden));
    });
  }

  // Dynamically attach explanation popovers to every [data-h] badge
  document.querySelectorAll('.heuristic-btn[data-h]').forEach((btn) => {
    const num = Number(btn.getAttribute('data-h'));
    const h = HEURISTICS[num];
    if (!h) return;

    const pop = document.createElement('div');
    pop.className = `heuristic-popover ${btn.getAttribute('data-align') === 'right' ? 'align-right' : ''}`;
    pop.setAttribute('role', 'dialog');
    pop.innerHTML = `
      <div class="heuristic-popover-head">
        <div>
          <p class="heuristic-popover-kicker">NIELSEN HEURISTIC #${num}</p>
          <h4 class="heuristic-popover-title">${h.title}</h4>
        </div>
        <button type="button" class="pop-close-x" aria-label="Close" style="background:none;border:none;cursor:pointer;font-size:14px">✕</button>
      </div>
      <p class="heuristic-popover-body">${h.note}</p>
      <p class="heuristic-popover-old"><strong>Original site issue:</strong> ${h.old}</p>
    `;
    btn.parentElement?.appendChild(pop);

    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const wasOpen = pop.classList.contains('open');
      document.querySelectorAll('.heuristic-popover.open').forEach((p) => p.classList.remove('open'));
      if (!wasOpen) pop.classList.add('open');
    });

    pop.querySelector('.pop-close-x')?.addEventListener('click', () => pop.classList.remove('open'));
  });

  document.addEventListener('click', () => {
    document.querySelectorAll('.heuristic-popover.open').forEach((p) => p.classList.remove('open'));
  });
}

/* --------------------------------------------------------------------------
   4. HERO CAMPUS SPOTLIGHT SLIDESHOW (User Control & Freedom — Heuristic #3)
   -------------------------------------------------------------------------- */
function initSpotlight() {
  let idx = 0;
  let playing = true;

  const imgEl = document.getElementById('spotlight-img');
  const idxEl = document.getElementById('spotlight-index');
  const titleEl = document.getElementById('spotlight-title');
  const subEl = document.getElementById('spotlight-sub');
  const toggleBtn = document.getElementById('slide-toggle');

  function renderSlide() {
    const s = CAMPUS_GALLERY[idx];
    if (imgEl && imgEl instanceof HTMLImageElement) {
      imgEl.src = s.src;
      imgEl.alt = s.title;
    }
    if (idxEl) idxEl.textContent = `0${idx + 1} / 0${CAMPUS_GALLERY.length} · ${s.tag}`;
    if (titleEl) titleEl.textContent = s.title;
    if (subEl) subEl.textContent = s.sub;
  }

  document.getElementById('slide-prev')?.addEventListener('click', () => {
    idx = (idx - 1 + CAMPUS_GALLERY.length) % CAMPUS_GALLERY.length;
    renderSlide();
  });
  document.getElementById('slide-next')?.addEventListener('click', () => {
    idx = (idx + 1) % CAMPUS_GALLERY.length;
    renderSlide();
  });
  toggleBtn?.addEventListener('click', () => {
    playing = !playing;
    toggleBtn.textContent = playing ? '❚❚' : '▶';
    toggleBtn.setAttribute('aria-label', playing ? 'Pause slideshow' : 'Play slideshow');
  });

  window.setInterval(() => {
    if (!playing) return;
    idx = (idx + 1) % CAMPUS_GALLERY.length;
    renderSlide();
  }, 5000);
}

/* --------------------------------------------------------------------------
   5. PROGRAMS EXPLORER & FILTERING (Heuristics #1 & #7)
   -------------------------------------------------------------------------- */
function renderPrograms(withLoader = false) {
  const grid = document.getElementById('programs-grid');
  const countEl = document.getElementById('programs-count');
  const spinner = document.getElementById('programs-spinner');
  if (!grid || !countEl) return;

  if (withLoader && spinner) {
    spinner.classList.add('visible');
    window.setTimeout(() => spinner.classList.remove('visible'), 180);
  }

  const matches = PROGRAMS.filter((p) => {
    const okFaculty = activeFaculty === 'All' || p.faculty === activeFaculty;
    const okShift = activeShift === 'All' || p.shift.includes(activeShift);
    const q = activeKeyword.trim().toLowerCase();
    const okKey = !q || p.title.toLowerCase().includes(q) || p.code.toLowerCase().includes(q);
    return okFaculty && okShift && okKey;
  });

  countEl.textContent = `Showing ${matches.length} of ${PROGRAMS.length} featured programs`;

  if (matches.length === 0) {
    grid.innerHTML = `
      <div style="grid-column: 1 / -1; background: #fff; border: 1px solid #e2e8f0; border-radius: 14px; padding: 36px; text-align: center">
        <p style="margin: 0; font-weight: 700">No programs match those filters.</p>
        <button type="button" class="btn-emerald" id="reset-prog-filters" style="margin-top: 12px">Reset Filters</button>
      </div>
    `;
    document.getElementById('reset-prog-filters')?.addEventListener('click', () => {
      activeFaculty = 'All';
      activeShift = 'All';
      activeKeyword = '';
      const kw = document.getElementById('program-keyword-input');
      if (kw instanceof HTMLInputElement) kw.value = '';
      renderPrograms();
    });
    return;
  }

  grid.innerHTML = matches
    .map(
      (p) => `
      <article class="program-card">
        <div>
          <p class="prog-meta"><span class="prog-code">${p.code}</span> · ${p.level} · ${p.shift}</p>
          <h3 class="prog-title">${p.title}</h3>
          <p class="prog-accred">${p.accred}</p>
          <p class="prog-summary">${p.summary}</p>
        </div>
        <div class="prog-footer">
          <div class="prog-fee-row">
            <span style="color: #64748b">${p.duration} · ${p.credits} Cr. Hrs</span>
            <span class="prog-fee">PKR ${p.fee.toLocaleString()} / sem</span>
          </div>
          <div class="prog-actions">
            <button type="button" class="btn-outline" data-fee-prog="${p.id}">Fee &amp; Eligibility</button>
            <button type="button" class="btn-emerald" data-apply-prog="${p.id}">Select Degree ↗</button>
          </div>
        </div>
      </article>
    `
    )
    .join('');

  grid.querySelectorAll('[data-fee-prog]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const prog = PROGRAMS.find((x) => x.id === btn.getAttribute('data-fee-prog'));
      if (prog) openFeeModal(prog);
    });
  });

  grid.querySelectorAll('[data-apply-prog]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-apply-prog');
      const sel = document.getElementById('f-program');
      if (sel instanceof HTMLSelectElement && id) sel.value = id;
      recordVisited(`Apply: ${id?.toUpperCase()}`, 'apply');
      navigateTo('apply', `Apply · ${id?.toUpperCase()}`);
    });
  });
}

/* --------------------------------------------------------------------------
   6. 3-STEP ADMISSION FORM VALIDATION & RECOVERY (Heuristics #1, #3, #5, #9)
   -------------------------------------------------------------------------- */
function initAdmissionForm() {
  const programSelect = document.getElementById('f-program');
  if (programSelect instanceof HTMLSelectElement) {
    programSelect.innerHTML = PROGRAMS.map(
      (p) => `<option value="${p.id}">${p.title} (${p.code}) — PKR ${p.fee.toLocaleString()}/sem</option>`
    ).join('');
  }

  const fName = document.getElementById('f-fullname');
  const fEmail = document.getElementById('f-email');
  const fCnic = document.getElementById('f-cnic');
  const fPhone = document.getElementById('f-phone');
  const fDob = document.getElementById('f-dob');
  const fStream = document.getElementById('f-stream');
  const fMarks = document.getElementById('f-marks');

  const toStep2Btn = document.getElementById('to-step-2-btn');
  const toStep3Btn = document.getElementById('to-step-3-btn');

  function setError(input, errId, msg) {
    const errEl = document.getElementById(errId);
    if (!input || !errEl) return;
    if (msg) {
      input.classList.add('invalid');
      errEl.textContent = `⚠ ${msg}`;
      errEl.classList.add('visible');
    } else {
      input.classList.remove('invalid');
      errEl.textContent = '';
      errEl.classList.remove('visible');
    }
  }

  function validateStep1(showErrors = false) {
    if (
      !(fName instanceof HTMLInputElement) ||
      !(fEmail instanceof HTMLInputElement) ||
      !(fCnic instanceof HTMLInputElement) ||
      !(fPhone instanceof HTMLInputElement) ||
      !(fDob instanceof HTMLInputElement)
    ) {
      return false;
    }

    const eName =
      fName.value.trim().length < 3
        ? 'Enter your full name as on Matric certificate (at least 3 letters).'
        : '';
    const eEmail = !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fEmail.value.trim())
      ? 'Email looks incomplete. Try adding a valid domain like @gmail.com.'
      : '';
    const eCnic = !/^\d{5}-\d{7}-\d{1}$/.test(fCnic.value)
      ? 'CNIC / B-Form must be 13 digits like 35202-1234567-1.'
      : '';
    const ePhone = !/^03\d{2}-\d{7}$/.test(fPhone.value)
      ? 'Mobile must start with 03 and have 11 digits (e.g., 0321-4567890).'
      : '';
    const year = fDob.value ? Number(fDob.value.split('-')[0]) : 0;
    const eDob = !fDob.value || year < 1990 || year > 2009 ? 'Select a valid Date of Birth (1990–2009).' : '';

    if (showErrors) {
      setError(fName, 'err-fullname', eName);
      setError(fEmail, 'err-email', eEmail);
      setError(fCnic, 'err-cnic', eCnic);
      setError(fPhone, 'err-phone', ePhone);
      setError(fDob, 'err-dob', eDob);
    }

    const valid = !eName && !eEmail && !eCnic && !ePhone && !eDob;
    if (toStep2Btn instanceof HTMLButtonElement) toStep2Btn.disabled = !valid;
    return valid;
  }

  function validateStep2(showErrors = false) {
    if (!(fStream instanceof HTMLSelectElement) || !(fMarks instanceof HTMLInputElement)) return false;

    const eStream = !fStream.value ? 'Select your Intermediate / A-Level stream.' : '';
    const m = Number(fMarks.value);
    let eMarks = '';
    if (!fMarks.value || Number.isNaN(m) || m <= 0) {
      eMarks = 'Enter obtained marks (e.g., 890 out of 1100).';
    } else if (m > 1100) {
      eMarks = 'Obtained marks cannot exceed 1100. Check your marksheet.';
    } else if ((m / 1100) * 100 < 45) {
      eMarks = 'Minimum 45% (495/1100) is required for admission.';
    }

    const preview = document.getElementById('marks-preview');
    if (preview) {
      preview.textContent =
        !eMarks && m > 0 ? `Calculated Score: ${((m / 1100) * 100).toFixed(1)}%` : '';
    }

    if (showErrors) {
      setError(fStream, 'err-stream', eStream);
      setError(fMarks, 'err-marks', eMarks);
    }

    const valid = !eStream && !eMarks;
    if (toStep3Btn instanceof HTMLButtonElement) toStep3Btn.disabled = !valid;
    return valid;
  }

  function showStep(stepNum) {
    document.getElementById('form-step-1')?.setAttribute('hidden', '');
    document.getElementById('form-step-2')?.setAttribute('hidden', '');
    document.getElementById('form-step-3')?.setAttribute('hidden', '');
    document.getElementById('form-receipt')?.setAttribute('hidden', '');
    document.getElementById(`form-step-${stepNum}`)?.removeAttribute('hidden');

    const fill = document.getElementById('progress-fill');
    const pct = document.getElementById('progress-percent');
    const lbl = document.getElementById('progress-label');
    const map = {
      1: ['33%', 'Step 1 of 3 · Personal Information'],
      2: ['66%', 'Step 2 of 3 · Academic & Program Choice'],
      3: ['95%', 'Step 3 of 3 · Review & Confirm'],
    };
    if (fill) fill.style.width = map[stepNum][0];
    if (pct) pct.textContent = map[stepNum][0];
    if (lbl) lbl.textContent = map[stepNum][1];

    [1, 2, 3].forEach((n) => {
      const pill = document.getElementById(`pill-${n}`);
      if (!pill) return;
      pill.classList.toggle('current', n === stepNum);
      pill.classList.toggle('done', n < stepNum);
    });

    if (stepNum === 3) renderReview();
  }

  function renderReview() {
    const pDl = document.getElementById('review-personal-dl');
    const aDl = document.getElementById('review-academic-dl');
    if (
      !pDl ||
      !aDl ||
      !(fName instanceof HTMLInputElement) ||
      !(fEmail instanceof HTMLInputElement) ||
      !(fCnic instanceof HTMLInputElement) ||
      !(fPhone instanceof HTMLInputElement) ||
      !(fDob instanceof HTMLInputElement) ||
      !(programSelect instanceof HTMLSelectElement) ||
      !(fStream instanceof HTMLSelectElement) ||
      !(fMarks instanceof HTMLInputElement)
    ) {
      return;
    }

    const prog = PROGRAMS.find((p) => p.id === programSelect.value);
    pDl.innerHTML = `
      <div><dt>Name:</dt><dd>${fName.value}</dd></div>
      <div><dt>Email:</dt><dd>${fEmail.value}</dd></div>
      <div><dt>CNIC:</dt><dd style="font-family:var(--font-mono)">${fCnic.value}</dd></div>
      <div><dt>Mobile:</dt><dd style="font-family:var(--font-mono)">${fPhone.value}</dd></div>
      <div><dt>DOB:</dt><dd style="font-family:var(--font-mono)">${fDob.value}</dd></div>
    `;
    aDl.innerHTML = `
      <div><dt>Degree:</dt><dd>${prog ? prog.title : ''}</dd></div>
      <div><dt>Shift:</dt><dd>${selectedFormShift}</dd></div>
      <div><dt>Stream:</dt><dd>${fStream.value}</dd></div>
      <div><dt>Marks:</dt><dd style="font-family:var(--font-mono)">${fMarks.value} / 1100</dd></div>
      <div><dt>Tuition:</dt><dd style="color:var(--lgu-green)">PKR ${prog ? prog.fee.toLocaleString() : ''}/sem</dd></div>
    `;
  }

  // Auto-format CNIC & Phone inputs (Heuristic #5 Error Prevention)
  fCnic?.addEventListener('input', () => {
    if (!(fCnic instanceof HTMLInputElement)) return;
    const d = fCnic.value.replace(/\D/g, '').slice(0, 13);
    fCnic.value =
      d.length <= 5 ? d : d.length <= 12 ? `${d.slice(0, 5)}-${d.slice(5)}` : `${d.slice(0, 5)}-${d.slice(5, 12)}-${d.slice(12)}`;
    validateStep1(true);
  });

  fPhone?.addEventListener('input', () => {
    if (!(fPhone instanceof HTMLInputElement)) return;
    const d = fPhone.value.replace(/\D/g, '').slice(0, 11);
    fPhone.value = d.length <= 4 ? d : `${d.slice(0, 4)}-${d.slice(4)}`;
    validateStep1(true);
  });

  [fName, fEmail, fDob].forEach((el) => {
    el?.addEventListener('blur', () => validateStep1(true));
    el?.addEventListener('input', () => validateStep1(false));
  });

  [fStream, fMarks].forEach((el) => {
    el?.addEventListener('change', () => validateStep2(true));
    el?.addEventListener('input', () => validateStep2(true));
  });

  // Shift buttons
  document.querySelectorAll('[data-form-shift]').forEach((btn) => {
    btn.addEventListener('click', () => {
      selectedFormShift = btn.getAttribute('data-form-shift') || 'Morning';
      document.querySelectorAll('[data-form-shift]').forEach((b) => {
        b.classList.toggle('selected', b === btn);
      });
    });
  });

  // Inline Field Tooltips (Heuristic #10)
  document.querySelectorAll('.tooltip-trigger[data-tooltip]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const box = document.getElementById(btn.getAttribute('data-tooltip') || '');
      box?.classList.toggle('open');
    });
  });

  toStep2Btn?.addEventListener('click', () => {
    if (validateStep1(true)) showStep(2);
  });
  document.getElementById('back-to-1-btn')?.addEventListener('click', () => showStep(1));
  document.getElementById('edit-step-1-btn')?.addEventListener('click', () => showStep(1));
  document.getElementById('edit-step-2-btn')?.addEventListener('click', () => showStep(2));
  document.getElementById('back-to-2-btn')?.addEventListener('click', () => showStep(2));
  toStep3Btn?.addEventListener('click', () => {
    if (validateStep2(true)) showStep(3);
  });

  // Autofill Sample Applicant (Heuristic #7 Efficiency)
  document.getElementById('autofill-btn')?.addEventListener('click', () => {
    if (
      fName instanceof HTMLInputElement &&
      fEmail instanceof HTMLInputElement &&
      fCnic instanceof HTMLInputElement &&
      fPhone instanceof HTMLInputElement &&
      fDob instanceof HTMLInputElement &&
      fStream instanceof HTMLSelectElement &&
      fMarks instanceof HTMLInputElement
    ) {
      fName.value = 'Ayesha Siddiqui';
      fEmail.value = 'ayesha.siddiqui@gmail.com';
      fCnic.value = '35202-4819203-2';
      fPhone.value = '0321-4567890';
      fDob.value = '2006-05-14';
      fStream.value = 'ICS (Computer Science)';
      fMarks.value = '945';
      validateStep1(true);
      validateStep2(true);
      document.getElementById('undo-banner')?.classList.remove('visible');
    }
  });

  // Clear Form with 1-Click Undo Recovery (Heuristic #3)
  document.getElementById('clear-form-btn')?.addEventListener('click', () => {
    if (
      !(fName instanceof HTMLInputElement) ||
      !(fEmail instanceof HTMLInputElement) ||
      !(fCnic instanceof HTMLInputElement) ||
      !(fPhone instanceof HTMLInputElement) ||
      !(fDob instanceof HTMLInputElement) ||
      !(fStream instanceof HTMLSelectElement) ||
      !(fMarks instanceof HTMLInputElement)
    ) {
      return;
    }

    if (fName.value || fEmail.value || fCnic.value || fMarks.value) {
      undoSnapshot = {
        name: fName.value,
        email: fEmail.value,
        cnic: fCnic.value,
        phone: fPhone.value,
        dob: fDob.value,
        stream: fStream.value,
        marks: fMarks.value,
      };
      document.getElementById('undo-banner')?.classList.add('visible');
    }

    fName.value = '';
    fEmail.value = '';
    fCnic.value = '';
    fPhone.value = '';
    fDob.value = '';
    fStream.value = '';
    fMarks.value = '';
    validateStep1(false);
    validateStep2(false);
    showStep(1);
  });

  document.getElementById('undo-clear-btn')?.addEventListener('click', () => {
    if (
      undoSnapshot &&
      fName instanceof HTMLInputElement &&
      fEmail instanceof HTMLInputElement &&
      fCnic instanceof HTMLInputElement &&
      fPhone instanceof HTMLInputElement &&
      fDob instanceof HTMLInputElement &&
      fStream instanceof HTMLSelectElement &&
      fMarks instanceof HTMLInputElement
    ) {
      fName.value = undoSnapshot.name;
      fEmail.value = undoSnapshot.email;
      fCnic.value = undoSnapshot.cnic;
      fPhone.value = undoSnapshot.phone;
      fDob.value = undoSnapshot.dob;
      fStream.value = undoSnapshot.stream;
      fMarks.value = undoSnapshot.marks;
      validateStep1(true);
      validateStep2(true);
      undoSnapshot = null;
      document.getElementById('undo-banner')?.classList.remove('visible');
    }
  });

  document.getElementById('dismiss-undo-btn')?.addEventListener('click', () => {
    undoSnapshot = null;
    document.getElementById('undo-banner')?.classList.remove('visible');
  });

  // Confirmation Modal before Final Submit (Heuristic #5)
  document.getElementById('open-confirm-submit-btn')?.addEventListener('click', () => {
    const prog =
      programSelect instanceof HTMLSelectElement
        ? PROGRAMS.find((p) => p.id === programSelect.value)
        : PROGRAMS[0];
    const nameVal = fName instanceof HTMLInputElement ? fName.value : '';
    const cnicVal = fCnic instanceof HTMLInputElement ? fCnic.value : '';

    openModal(
      'Confirm Application Submission?',
      `
      <p style="font-size:14px;color:#475569;line-height:1.6">
        You are submitting an online application for <strong>${prog?.title}</strong> under
        <strong>${nameVal}</strong> (CNIC: <code>${cnicVal}</code>).
      </p>
      <div style="display:flex;justify-content:flex-end;gap:10px;margin-top:18px">
        <button type="button" class="btn-outline" id="cancel-submit-modal">Cancel &amp; Edit</button>
        <button type="button" class="btn-emerald" id="confirm-final-submit">Yes, Submit Application</button>
      </div>
      `
    );

    document.getElementById('cancel-submit-modal')?.addEventListener('click', closeModal);
    document.getElementById('confirm-final-submit')?.addEventListener('click', () => {
      closeModal();
      lastSubmittedRef = `LGU-2027-${Math.floor(1000 + Math.random() * 9000)}`;
      document.getElementById('form-step-3')?.setAttribute('hidden', '');
      document.getElementById('form-receipt')?.removeAttribute('hidden');
      const fill = document.getElementById('progress-fill');
      const pct = document.getElementById('progress-percent');
      const lbl = document.getElementById('progress-label');
      if (fill) fill.style.width = '100%';
      if (pct) pct.textContent = '100%';
      if (lbl) lbl.textContent = 'Application Completed';

      const sum = document.getElementById('receipt-summary');
      const ref = document.getElementById('receipt-ref');
      if (sum) {
        sum.textContent = `Thank you, ${nameVal}. Your application for ${prog?.title} (${selectedFormShift} Shift) has been received.`;
      }
      if (ref) ref.textContent = lastSubmittedRef;
    });
  });

  document.getElementById('reset-after-submit-btn')?.addEventListener('click', () => {
    document.getElementById('clear-form-btn')?.click();
    document.getElementById('undo-banner')?.classList.remove('visible');
  });
}

/* --------------------------------------------------------------------------
   7. MODALS (Fee Calculator, Student Portal, Campus Gallery Tour, Viva Table)
   -------------------------------------------------------------------------- */
function openModal(title, htmlContent, wide = false) {
  const backdrop = document.getElementById('modal-backdrop');
  const dialog = document.getElementById('modal-dialog');
  const titleEl = document.getElementById('modal-title');
  const bodyEl = document.getElementById('modal-body');
  if (!backdrop || !dialog || !titleEl || !bodyEl) return;

  dialog.classList.toggle('wide', wide);
  titleEl.textContent = title;
  bodyEl.innerHTML = htmlContent;
  backdrop.classList.add('open');
}

function closeModal() {
  document.getElementById('modal-backdrop')?.classList.remove('open');
}

function openFeeModal(program) {
  recordVisited(`${program.code} Fees`, 'programs');
  openModal(
    'Fee Structure & Merit Estimator',
    `
    <p style="font-size:13px;color:#475569;margin-top:0"><strong>${program.title} (${program.code})</strong> · ${program.eligibility}</p>
    <div style="margin:14px 0">
      <div style="display:flex;justify-content:space-between;font-size:12.5px;font-weight:700;margin-bottom:6px">
        <label for="calc-hssc">Your Intermediate / A-Level Percentage</label>
        <span id="calc-pct-label" style="color:var(--lgu-green);font-family:var(--font-mono)">78%</span>
      </div>
      <input id="calc-hssc" type="range" min="45" max="98" value="78" style="width:100%;accent-color:var(--lgu-green)" />
      <p id="calc-waiver-note" style="font-size:12px;color:var(--lgu-green);margin:4px 0 0"></p>
    </div>
    <div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:10px;padding:14px;font-size:13px" id="calc-breakdown"></div>
    <div style="display:flex;justify-content:flex-end;gap:10px;margin-top:16px">
      <button type="button" class="btn-outline" id="close-fee-btn">Close</button>
      <button type="button" class="btn-gold" id="apply-from-fee-btn">Apply for ${program.code}</button>
    </div>
    `
  );

  const slider = document.getElementById('calc-hssc');
  function updateCalc() {
    const pct = slider instanceof HTMLInputElement ? Number(slider.value) : 78;
    const waiver = pct >= 90 ? 100 : pct >= 85 ? 50 : pct >= 75 ? 25 : 0;
    const discounted = Math.round(program.fee * (1 - waiver / 100));
    const total = discounted + program.admissionFee;

    const lbl = document.getElementById('calc-pct-label');
    const note = document.getElementById('calc-waiver-note');
    const brk = document.getElementById('calc-breakdown');
    if (lbl) lbl.textContent = `${pct}%`;
    if (note) note.textContent = waiver > 0 ? `Qualifies for ${waiver}% Merit Tuition Waiver` : 'Standard Tuition (75%+ earns merit waiver)';
    if (brk) {
      brk.innerHTML = `
        <div style="display:flex;justify-content:space-between;padding:4px 0"><span>Semester Tuition</span><strong>PKR ${program.fee.toLocaleString()}</strong></div>
        <div style="display:flex;justify-content:space-between;padding:4px 0;color:var(--lgu-green)"><span>Merit Waiver (${waiver}%)</span><strong>- PKR ${(program.fee - discounted).toLocaleString()}</strong></div>
        <div style="display:flex;justify-content:space-between;padding:4px 0"><span>One-Time Admission Fee</span><strong>PKR ${program.admissionFee.toLocaleString()}</strong></div>
        <div style="display:flex;justify-content:space-between;padding:8px 0 0;margin-top:6px;border-top:1px solid #cbd5e1;font-size:14px"><strong>1st Semester Total</strong><strong style="color:var(--lgu-green)">PKR ${total.toLocaleString()}</strong></div>
      `;
    }
  }
  updateCalc();
  slider?.addEventListener('input', updateCalc);
  document.getElementById('close-fee-btn')?.addEventListener('click', closeModal);
  document.getElementById('apply-from-fee-btn')?.addEventListener('click', () => {
    const sel = document.getElementById('f-program');
    if (sel instanceof HTMLSelectElement) sel.value = program.id;
    closeModal();
    navigateTo('apply', `Apply · ${program.code}`);
  });
}

function openPortalModal() {
  recordVisited('Student Login', 'top');
  openModal(
    'LGU Student Portal Login',
    `
    <form id="portal-login-form" style="display:flex;flex-direction:column;gap:14px">
      <div id="portal-err" class="field-error" role="alert"></div>
      <div>
        <label for="p-roll" class="field-label" style="display:block;margin-bottom:5px">Student Roll Number</label>
        <input id="p-roll" type="text" class="field-input" style="font-family:var(--font-mono)" placeholder="e.g., FA24-BSCS-042" />
      </div>
      <div>
        <label for="p-pass" class="field-label" style="display:block;margin-bottom:5px">Password</label>
        <input id="p-pass" type="password" class="field-input" placeholder="Minimum 6 characters" />
      </div>
      <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;padding-top:4px">
        <button type="button" class="tooltip-trigger" id="fill-demo-student">Fill Demo Student</button>
        <div style="display:flex;gap:8px">
          <button type="button" class="btn-outline" id="portal-cancel-btn">Cancel</button>
          <button type="submit" class="btn-emerald">Sign In</button>
        </div>
      </div>
    </form>
    `
  );

  document.getElementById('portal-cancel-btn')?.addEventListener('click', closeModal);
  document.getElementById('fill-demo-student')?.addEventListener('click', () => {
    const r = document.getElementById('p-roll');
    const p = document.getElementById('p-pass');
    if (r instanceof HTMLInputElement) r.value = 'FA24-BSCS-042';
    if (p instanceof HTMLInputElement) p.value = 'lgu2027';
  });

  document.getElementById('portal-login-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const r = document.getElementById('p-roll');
    const p = document.getElementById('p-pass');
    const err = document.getElementById('portal-err');
    if (!(r instanceof HTMLInputElement) || !(p instanceof HTMLInputElement) || !err) return;

    if (!/^[A-Za-z]{2}\d{2}-[A-Za-z]{3,5}-\d{3}$/.test(r.value.trim())) {
      err.textContent = '⚠ Format not recognized. Example: FA24-BSCS-042 (Batch-Department-Number).';
      err.classList.add('visible');
      return;
    }
    if (p.value.length < 6) {
      err.textContent = '⚠ Password must be at least 6 characters. Click "Fill Demo Student" to test.';
      err.classList.add('visible');
      return;
    }
    openModal(
      `Welcome, ${r.value.toUpperCase()}`,
      `
      <p style="font-size:14px;color:var(--lgu-green);font-weight:700">✓ Signed in successfully.</p>
      <p style="font-size:13.5px;color:#475569">Spring 2027 Timetable, Attendance (92%), and LMS Course Shells are ready.</p>
      <button type="button" class="btn-emerald" id="portal-done-btn" style="margin-top:10px">Return to Homepage</button>
      `
    );
    document.getElementById('portal-done-btn')?.addEventListener('click', closeModal);
  });
}

function openGalleryModal(startIdx = 0) {
  let idx = startIdx;
  function render() {
    const item = CAMPUS_GALLERY[idx];
    openModal(
      `LGU Campus Gallery (${idx + 1} / ${CAMPUS_GALLERY.length})`,
      `
      <img src="${item.src}" alt="${item.title}" style="width:100%;aspect-ratio:16/10;object-fit:cover;border-radius:10px;margin-bottom:12px" />
      <p style="margin:0;font-family:var(--font-mono);font-size:11px;color:var(--lgu-green)">${item.tag} · lgu.edu.pk/campus-gallery</p>
      <h4 style="margin:4px 0;font-size:17px">${item.title}</h4>
      <p style="margin:0 0 16px;font-size:13px;color:#475569">${item.sub}</p>
      <div style="display:flex;justify-content:space-between;gap:10px">
        <div style="display:flex;gap:8px">
          <button type="button" class="btn-outline" id="gal-prev">← Previous</button>
          <button type="button" class="btn-outline" id="gal-next">Next →</button>
        </div>
        <button type="button" class="btn-gold" id="gal-apply">Apply Now</button>
      </div>
      `
    );
    document.getElementById('gal-prev')?.addEventListener('click', () => {
      idx = (idx - 1 + CAMPUS_GALLERY.length) % CAMPUS_GALLERY.length;
      render();
    });
    document.getElementById('gal-next')?.addEventListener('click', () => {
      idx = (idx + 1) % CAMPUS_GALLERY.length;
      render();
    });
    document.getElementById('gal-apply')?.addEventListener('click', () => {
      closeModal();
      navigateTo('apply', 'Online Application');
    });
  }
  render();
}

function openVivaAuditModal() {
  const rows = Object.entries(HEURISTICS)
    .map(
      ([num, h]) => `
      <tr>
        <td style="font-weight:700;color:var(--lgu-green);white-space:nowrap">#${num}. ${h.title}</td>
        <td>${h.old}</td>
        <td>${h.note}</td>
      </tr>
    `
    )
    .join('');

  openModal(
    'HCI Lab Audit — All 10 Jakob Nielsen Heuristics',
    `
    <table class="audit-table">
      <thead>
        <tr>
          <th>Heuristic</th>
          <th>Problem in Original LGU Site</th>
          <th>Improvement in This Redesign</th>
        </tr>
      </thead>
      <tbody>${rows}</tbody>
    </table>
    `,
    true
  );
}

/* --------------------------------------------------------------------------
   8. GLOBAL SEARCH, MEGA-MENU, CAMPUS GALLERY GRID, FAQ & HELP ASSISTANT
   -------------------------------------------------------------------------- */
function initSearchAndNavigation() {
  const searchInput = document.getElementById('global-search-input');
  const dropdown = document.getElementById('search-dropdown');
  const megaToggle = document.getElementById('mega-menu-toggle');
  const megaMenu = document.getElementById('programs-mega-menu');

  function renderSuggestions(query = '') {
    if (!dropdown) return;
    const q = query.trim().toLowerCase();
    const list = SEARCH_SUGGESTIONS.filter(
      (s) => s.label.toLowerCase().includes(q) || s.cat.toLowerCase().includes(q)
    );
    dropdown.innerHTML = `
      <div class="search-dropdown-head">
        <span>${q ? 'Matching results' : 'Popular university searches'}</span>
        <span>Esc to close</span>
      </div>
      ${
        list.length
          ? list
              .map(
                (s, i) => `
          <button type="button" class="search-suggestion-btn" data-sug-idx="${i}">
            <span>${s.label}</span>
            <span class="search-cat">${s.cat}</span>
          </button>
        `
              )
              .join('')
          : `<p style="padding:14px;text-align:center;font-size:12px;color:#64748b;margin:0">No matches for "${query}".</p>`
      }
    `;

    dropdown.querySelectorAll('[data-sug-idx]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const item = list[Number(btn.getAttribute('data-sug-idx'))];
        dropdown.classList.remove('open');
        if (searchInput instanceof HTMLInputElement) searchInput.value = '';
        if (!item) return;

        if (item.action === 'portal') openPortalModal();
        else if (item.action === 'fee') {
          const prog = PROGRAMS.find((p) => p.id === item.progId) || PROGRAMS[0];
          openFeeModal(prog);
        } else if (item.target) {
          navigateTo(item.target, item.label);
        }
      });
    });
  }

  searchInput?.addEventListener('focus', () => {
    renderSuggestions(searchInput instanceof HTMLInputElement ? searchInput.value : '');
    dropdown?.classList.add('open');
  });
  searchInput?.addEventListener('input', () => {
    renderSuggestions(searchInput instanceof HTMLInputElement ? searchInput.value : '');
    dropdown?.classList.add('open');
  });

  megaToggle?.addEventListener('click', (e) => {
    e.stopPropagation();
    const open = megaMenu?.classList.toggle('open');
    megaToggle.setAttribute('aria-expanded', String(Boolean(open)));
  });

  document.querySelectorAll('[data-faculty-pick]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeFaculty = btn.getAttribute('data-faculty-pick') || 'All';
      document.querySelectorAll('#faculty-tabs .tab-btn').forEach((t) => {
        t.classList.toggle('active', t.getAttribute('data-faculty') === activeFaculty);
      });
      megaMenu?.classList.remove('open');
      renderPrograms(true);
      recordVisited(activeFaculty, 'programs');
      navigateTo('programs', `Programs · ${activeFaculty}`);
    });
  });

  // Global keyboard shortcuts: "/" focuses search, "Alt+A" jumps to Apply, "Escape" closes overlays
  window.addEventListener('keydown', (e) => {
    const tag = (e.target instanceof HTMLElement ? e.target.tagName : '').toLowerCase();
    const typing = tag === 'input' || tag === 'textarea' || tag === 'select';
    if (e.key === '/' && !typing && searchInput instanceof HTMLInputElement) {
      e.preventDefault();
      searchInput.focus();
    } else if (e.altKey && e.key.toLowerCase() === 'a') {
      e.preventDefault();
      navigateTo('apply', 'Online Application');
    } else if (e.key === 'Escape') {
      dropdown?.classList.remove('open');
      megaMenu?.classList.remove('open');
      closeModal();
      document.getElementById('help-drawer')?.classList.remove('open');
    }
  });

  document.addEventListener('click', (e) => {
    if (e.target instanceof Node) {
      if (!document.getElementById('global-search-wrap')?.contains(e.target)) {
        dropdown?.classList.remove('open');
      }
      if (!megaToggle?.parentElement?.contains(e.target)) {
        megaMenu?.classList.remove('open');
      }
    }
  });

  // Click delegation for [data-nav] links
  document.addEventListener('click', (e) => {
    const target = e.target instanceof Element ? e.target.closest('[data-nav], [data-mobile-nav]') : null;
    if (!target) return;
    const sec = target.getAttribute('data-nav') || target.getAttribute('data-mobile-nav');
    if (sec) {
      e.preventDefault();
      navigateTo(sec);
      document.getElementById('mobile-drawer')?.classList.remove('open');
    }
  });
}

function renderCampusAndNews() {
  const galGrid = document.getElementById('campus-gallery-grid');
  if (galGrid) {
    galGrid.innerHTML = CAMPUS_GALLERY.map(
      (g, i) => `
      <button type="button" class="gallery-card" data-gal-idx="${i}">
        <img src="${g.src}" alt="${g.title}" class="gallery-thumb" />
        <div class="gallery-caption">
          <p class="gallery-tag">${g.tag}</p>
          <p class="gallery-title">${g.title}</p>
          <p class="gallery-sub">${g.sub}</p>
        </div>
      </button>
    `
    ).join('');
    galGrid.querySelectorAll('[data-gal-idx]').forEach((btn) => {
      btn.addEventListener('click', () => openGalleryModal(Number(btn.getAttribute('data-gal-idx'))));
    });
  }

  const newsList = document.getElementById('news-list');
  if (newsList) {
    newsList.innerHTML = NEWS_EVENTS.map(
      (n, i) => `
      <button type="button" class="news-row" data-news-idx="${i}">
        <div>
          <p style="margin:0;font-family:var(--font-mono);font-size:11.5px;color:var(--lgu-green)">${n.category} · ${n.date}</p>
          <p style="margin:3px 0;font-size:16px;font-weight:700">${n.title}</p>
          <p style="margin:0;font-size:13px;color:#475569">${n.summary}</p>
        </div>
        <span style="font-size:12px;color:#64748b">${n.location}</span>
      </button>
    `
    ).join('');
    newsList.querySelectorAll('[data-news-idx]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const evt = NEWS_EVENTS[Number(btn.getAttribute('data-news-idx'))];
        if (!evt) return;
        openModal(
          evt.title,
          `
          <p style="font-family:var(--font-mono);font-size:12px;color:var(--lgu-green);margin-top:0">${evt.category} · ${evt.date}</p>
          <p style="font-size:14px;color:#475569;line-height:1.6">${evt.summary}</p>
          <p style="font-size:12.5px;color:#64748b"><strong>Venue:</strong> ${evt.location}</p>
          <button type="button" class="btn-emerald" id="close-evt-btn" style="margin-top:8px">Close Notice</button>
          `
        );
        document.getElementById('close-evt-btn')?.addEventListener('click', closeModal);
      });
    });
  }
}

function initFaqAndHelp() {
  const faqList = document.getElementById('faq-list');
  const faqInput = document.getElementById('faq-search-input');

  function renderFaqs(query = '') {
    if (!faqList) return;
    const q = query.trim().toLowerCase();
    const items = FAQS.filter(
      (f) => f.q.toLowerCase().includes(q) || f.a.toLowerCase().includes(q) || f.topic.toLowerCase().includes(q)
    );
    faqList.innerHTML = items.length
      ? items
          .map(
            (f, i) => `
        <div class="faq-item ${i === 0 ? 'open' : ''}">
          <button type="button" class="faq-trigger" aria-expanded="${i === 0}">
            <div>
              <span style="font-family:var(--font-mono);font-size:11px;color:#64748b;display:block">${f.topic}</span>
              <strong style="font-size:14.5px;color:var(--ink-dark)">${f.q}</strong>
            </div>
            <span aria-hidden="true">▾</span>
          </button>
          <p class="faq-answer">${f.a}</p>
        </div>
      `
          )
          .join('')
      : `<p style="padding:20px;margin:0;text-align:center;font-size:13px;color:#64748b">No FAQ matched "${query}".</p>`;

    faqList.querySelectorAll('.faq-trigger').forEach((btn) => {
      btn.addEventListener('click', () => {
        const item = btn.parentElement;
        const open = item?.classList.toggle('open');
        btn.setAttribute('aria-expanded', String(Boolean(open)));
      });
    });
  }

  renderFaqs();
  faqInput?.addEventListener('input', () => {
    renderFaqs(faqInput instanceof HTMLInputElement ? faqInput.value : '');
  });

  // Floating Admissions Help Assistant
  const drawer = document.getElementById('help-drawer');
  const fab = document.getElementById('help-fab');
  const msgs = document.getElementById('help-messages');
  const helpForm = document.getElementById('help-form');
  const helpInput = document.getElementById('help-input');

  function replyHelp(text) {
    if (!msgs) return;
    const q = text.toLowerCase();
    let ans = 'Contact LGU Admissions at +92-42-37181821 or complete the 3-step Online Application above.';
    if (q.includes('fee')) ans = 'Undergraduate tuition ranges from PKR 96,000 to PKR 128,000/semester. Click "Fee & Eligibility" on any degree card for a scholarship breakdown.';
    else if (q.includes('test')) ans = 'LGU Entry Tests are held at DHA Phase VI campus. Applicants with 50+ NTS-NAT marks are exempt.';
    else if (q.includes('scholar')) ans = 'Merit waivers (25%–100%) are awarded for 75%+ Intermediate marks, alongside Armed Forces & sibling concessions.';
    else if (q.includes('bus') || q.includes('route')) ans = 'LGU operates 18 air-conditioned bus routes across Model Town, Johar Town, Gulberg, Cantt, and Shahdara.';

    msgs.innerHTML += `<div class="help-msg user">${text}</div><div class="help-msg bot">${ans}</div>`;
    msgs.scrollTop = msgs.scrollHeight;
  }

  fab?.addEventListener('click', () => drawer?.classList.toggle('open'));
  document.getElementById('help-close-btn')?.addEventListener('click', () => drawer?.classList.remove('open'));
  document.getElementById('open-help-from-faq')?.addEventListener('click', () => drawer?.classList.add('open'));

  document.querySelectorAll('[data-help-topic]').forEach((btn) => {
    btn.addEventListener('click', () => replyHelp(btn.getAttribute('data-help-topic') || ''));
  });

  helpForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!(helpInput instanceof HTMLInputElement) || !helpInput.value.trim()) return;
    replyHelp(helpInput.value.trim());
    helpInput.value = '';
  });
}

/* --------------------------------------------------------------------------
   9. BOOTSTRAP ALL MODULES ON DOM READY
   -------------------------------------------------------------------------- */
document.addEventListener('DOMContentLoaded', () => {
  initHeuristicsInspector();
  initSpotlight();
  renderPrograms();
  initAdmissionForm();
  initSearchAndNavigation();
  renderCampusAndNews();
  initFaqAndHelp();
  renderRecentTrail();

  // Filter Tabs Listeners
  document.querySelectorAll('#faculty-tabs .tab-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeFaculty = btn.getAttribute('data-faculty') || 'All';
      document.querySelectorAll('#faculty-tabs .tab-btn').forEach((b) => b.classList.toggle('active', b === btn));
      renderPrograms(true);
    });
  });

  document.querySelectorAll('#shift-tabs .tab-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeShift = btn.getAttribute('data-shift') || 'All';
      document.querySelectorAll('#shift-tabs .tab-btn').forEach((b) => b.classList.toggle('dark-active', b === btn));
      renderPrograms(true);
    });
  });

  document.getElementById('program-keyword-input')?.addEventListener('input', (e) => {
    if (e.target instanceof HTMLInputElement) {
      activeKeyword = e.target.value;
      renderPrograms(true);
    }
  });

  // Top-level Buttons & Modal Triggers
  document.getElementById('header-apply-btn')?.addEventListener('click', () => navigateTo('apply', 'Online Application'));
  document.getElementById('hero-apply-btn')?.addEventListener('click', () => navigateTo('apply', 'Online Application'));
  document.getElementById('hero-explore-btn')?.addEventListener('click', () => navigateTo('programs', 'Programs & Fees'));
  document.getElementById('hero-gallery-tour-btn')?.addEventListener('click', () => openGalleryModal(0));
  document.getElementById('quick-tour-btn')?.addEventListener('click', () => openGalleryModal(0));
  document.getElementById('quick-guide-btn')?.addEventListener('click', () => navigateTo('how-to-apply', 'How to Apply Guide'));
  document.getElementById('quick-fee-btn')?.addEventListener('click', () => openFeeModal(PROGRAMS[0]));
  document.getElementById('footer-fee-btn')?.addEventListener('click', () => openFeeModal(PROGRAMS[0]));
  document.getElementById('open-portal-nav')?.addEventListener('click', openPortalModal);
  document.getElementById('quick-portal-btn')?.addEventListener('click', openPortalModal);
  document.getElementById('footer-portal-btn')?.addEventListener('click', openPortalModal);
  document.getElementById('mobile-portal-btn')?.addEventListener('click', () => {
    document.getElementById('mobile-drawer')?.classList.remove('open');
    openPortalModal();
  });
  document.getElementById('open-viva-table-btn')?.addEventListener('click', openVivaAuditModal);
  document.getElementById('footer-audit-btn')?.addEventListener('click', openVivaAuditModal);
  document.getElementById('modal-close-x')?.addEventListener('click', closeModal);
  document.getElementById('modal-backdrop')?.addEventListener('click', (e) => {
    if (e.target === document.getElementById('modal-backdrop')) closeModal();
  });
  document.getElementById('mobile-menu-toggle')?.addEventListener('click', () => {
    const drawer = document.getElementById('mobile-drawer');
    const open = drawer?.classList.toggle('open');
    document.getElementById('mobile-menu-toggle')?.setAttribute('aria-expanded', String(Boolean(open)));
  });
});
