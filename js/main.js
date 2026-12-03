'use strict';

(() => {
  const root = document.documentElement;
  const themeButton = document.getElementById('theme-toggle');
  const menuButton = document.getElementById('menu-toggle');
  const nav = document.getElementById('main-nav');
  const progress = document.getElementById('scroll-progress');

  // Restore the reader's theme preference.
  try {
    const savedTheme = localStorage.getItem('faruk-portfolio-theme');
    if (savedTheme === 'light' || savedTheme === 'dark') root.dataset.theme = savedTheme;
  } catch (_) {}

  function updateThemeLabel() {
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    themeButton.setAttribute('aria-label', 'Switch to ' + next + ' theme');
  }
  updateThemeLabel();

  themeButton.addEventListener('click', () => {
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem('faruk-portfolio-theme', root.dataset.theme); } catch (_) {}
    updateThemeLabel();
  });

  menuButton.addEventListener('click', () => {
    const expanded = menuButton.getAttribute('aria-expanded') === 'true';
    menuButton.setAttribute('aria-expanded', String(!expanded));
    menuButton.setAttribute('aria-label', expanded ? 'Open menu' : 'Close menu');
    nav.classList.toggle('is-open', !expanded);
  });

  nav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      nav.classList.remove('is-open');
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.setAttribute('aria-label', 'Open menu');
    });
  });

  // Allow keyboard users to dismiss the mobile navigation.
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && nav.classList.contains('is-open')) {
      nav.classList.remove('is-open');
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.setAttribute('aria-label', 'Open menu');
      menuButton.focus();
    }
  });

  const updateProgress = () => {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const percent = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
    progress.style.width = percent + '%';
  };
  window.addEventListener('scroll', updateProgress, { passive: true });
  updateProgress();

  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -35px 0px' });
    revealItems.forEach(item => observer.observe(item));
  } else {
    revealItems.forEach(item => item.classList.add('is-visible'));
  }


  // Build the resume from the same verified portfolio information.
  const resumeDialog = document.getElementById('resume-dialog');
  const resumePreview = document.getElementById('resume-preview');
  const openResumeButtons = [
    document.getElementById('open-resume-nav'),
    document.getElementById('open-resume-hero')
  ].filter(Boolean);
  const closeResumeButton = document.getElementById('close-resume');
  const downloadResumeButton = document.getElementById('download-resume');

  const resumeData = {
    name: 'Faruk Islam',
    headline: 'STORE & INVENTORY OPERATIONS PROFESSIONAL',
    contact: '+880 1717-259127  |  kmfarukislam@gmail.com  |  Dhaka, Bangladesh',
    photo: 'assets/Faruk%20Islam.png',
    summary: 'Store and Inventory Operations Professional with experience as Sr. Executive – Store at ALLEX FURNITURE since February 2022. Experienced in managing inventory operations involving more than 1,000 different items, conducting regular physical stock counts and stock reconciliation, and using Odoo ERP across multiple inventory and store functions. Skilled in goods receiving, physical inspection, inventory documentation, material distribution, store reporting, and staff supervision. Contributed to reducing stock discrepancies through inventory control and reconciliation activities.',
    competencies: ['Odoo ERP', 'Inventory control', 'Physical stock counting', 'Stock reconciliation', 'Goods receiving and inspection', 'Store documentation', 'Material distribution', 'Staff supervision', 'Inventory reporting'],
    role: 'Sr. Executive – Store',
    company: 'ALLEX FURNITURE',
    companyAddress: 'Hazi Abdul Hamid Road, Est Podordiya, North Badda, Dhaka-1212',
    period: '05 February 2022 – Present',
    experience: [
      'Manage day-to-day store operations covering raw materials and finished goods.',
      'Handle inventory operations involving more than 1,000 different items.',
      'Use Odoo ERP across multiple store and inventory functions, including goods receiving, stock entry, inventory transfers, purchase/requisition processes, reporting, and inventory checking.',
      'Conduct regular physical stock counts and stock reconciliation to support inventory accuracy.',
      'Supervise store staff and coordinate daily store activities.',
      'Receive and physically inspect raw materials and finished goods.',
      'Maintain store ledgers, registers, and inventory documentation.',
      'Prepare daily material reports, goods-receiving reports, and raw-material forwarding reports.',
      'Prepare store requisitions, purchase indents, and receiving notes.',
      'Coordinate finished-goods distribution according to requirements.',
      'Contribute to reducing stock discrepancies through stock checking and reconciliation.'
    ],
    education: [
      { degree: 'Bachelor of Arts (BA)', subject: 'Philosophy', institution: 'Gaibandha Govt. College', result: 'CGPA 2.52', year: '2024' },
      { degree: 'Higher Secondary Certificate (HSC)', subject: 'Humanities', institution: 'Bamondanga Abdul Haque Degree Collage', result: 'GPA 3.58', year: '2017' },
      { degree: 'Secondary School Certificate (SSC)', subject: 'Science', institution: 'Dhaniar Kura High School', result: 'GPA 3.72', year: '2015' }
    ],
    skills: [
      { title: 'Store & inventory operations', detail: 'Goods receiving and inspection; inventory control; physical stock counting; stock reconciliation; store documentation; material handling and distribution; staff supervision; daily store reporting.' },
      { title: 'ERP & software', detail: 'Odoo ERP; Microsoft Word; Microsoft Excel; Microsoft PowerPoint; Adobe Illustrator; Adobe Photoshop.' },
      { title: 'Administrative & collaboration', detail: 'Data entry and documentation; internet research and online tools; email communication; social media management; team collaboration.' }
    ],
    career: 'Seeking full-time, mid-level opportunities in Store Operations, Inventory Control, Warehouse Management, or Manufacturing in Dhaka, Bangladesh.',
    nationality: 'Bangladeshi',
    links: [
      { label: 'Facebook', url: 'https://www.facebook.com/FarukislamYT/' },
      { label: 'YouTube', url: 'https://www.youtube.com/@FarukislamYT' },
      { label: 'GitHub', url: 'https://github.com/farukislamyt/' },
      { label: 'Blogger', url: 'https://farukislamyt.blogspot.com/' }
    ]
  };

  function makeNode(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function addResumeSection(parent, title) {
    const section = makeNode('section', 'resume-doc-section');
    section.appendChild(makeNode('h3', '', title));
    parent.appendChild(section);
    return section;
  }

  function renderResume() {
    if (!resumePreview || resumePreview.childElementCount) return;
    const header = makeNode('header', 'resume-doc-header');
    const intro = document.createElement('div');
    intro.appendChild(makeNode('h1', '', resumeData.name));
    intro.appendChild(makeNode('p', 'resume-doc-headline', resumeData.headline));
    intro.appendChild(makeNode('p', 'resume-doc-contact', resumeData.contact));
    const photo = document.createElement('img');
    photo.className = 'resume-doc-photo';
    photo.src = resumeData.photo;
    photo.alt = 'Portrait of Faruk Islam';
    header.append(intro, photo);
    resumePreview.appendChild(header);

    const summary = addResumeSection(resumePreview, 'Professional summary');
    summary.appendChild(makeNode('p', '', resumeData.summary));

    const competency = addResumeSection(resumePreview, 'Core competencies');
    competency.appendChild(makeNode('p', '', resumeData.competencies.join(' • ')));

    const work = addResumeSection(resumePreview, 'Professional experience');
    work.appendChild(makeNode('p', 'resume-doc-role', resumeData.role + ' | ' + resumeData.company));
    work.appendChild(makeNode('p', 'resume-doc-meta', resumeData.period));
    work.appendChild(makeNode('p', 'resume-doc-meta', resumeData.companyAddress));
    const duties = document.createElement('ul');
    resumeData.experience.forEach(item => duties.appendChild(makeNode('li', '', item)));
    work.appendChild(duties);

    const education = addResumeSection(resumePreview, 'Education');
    resumeData.education.forEach(item => {
      const p = makeNode('p', 'resume-doc-education');
      const strong = makeNode('strong', '', item.degree + ' — ' + item.institution);
      p.appendChild(strong);
      p.appendChild(document.createElement('br'));
      p.appendChild(document.createTextNode(item.subject + ' | ' + item.result + ' | ' + item.year));
      education.appendChild(p);
    });

    const skillSection = addResumeSection(resumePreview, 'Technical & professional skills');
    const skillGrid = makeNode('div', 'resume-doc-skills');
    resumeData.skills.forEach(item => {
      const block = makeNode('div', 'resume-doc-skill');
      block.appendChild(makeNode('strong', '', item.title));
      block.appendChild(makeNode('span', '', item.detail));
      skillGrid.appendChild(block);
    });
    skillSection.appendChild(skillGrid);

    const career = addResumeSection(resumePreview, 'Career preferences');
    career.appendChild(makeNode('p', '', resumeData.career));

    const personal = addResumeSection(resumePreview, 'Additional information');
    personal.appendChild(makeNode('p', '', 'Nationality: ' + resumeData.nationality));

    const online = addResumeSection(resumePreview, 'Online profiles');
    const links = makeNode('div', 'resume-doc-links');
    resumeData.links.forEach(item => {
      const a = makeNode('a', '', item.label);
      a.href = item.url;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      links.appendChild(a);
    });
    online.appendChild(links);
  }

  function openResume() {
    renderResume();
    if (typeof resumeDialog.showModal === 'function') resumeDialog.showModal();
    else resumeDialog.setAttribute('open', '');
    closeResumeButton.focus();
  }
  openResumeButtons.forEach(button => button.addEventListener('click', openResume));
  closeResumeButton.addEventListener('click', () => resumeDialog.close());
  resumeDialog.addEventListener('click', event => {
    if (event.target === resumeDialog) resumeDialog.close();
  });
  downloadResumeButton.addEventListener('click', () => {
    renderResume();
    window.print();
  });

  const year = document.getElementById('year');
  year.textContent = new Date().getFullYear();
})();


  // Register the service worker for the static-site offline shell.
  if ('serviceWorker' in navigator && location.protocol === 'https:') {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('/sw.js').catch(error => {
        console.warn('Service worker registration failed:', error);
      });
    });
  }
