const services = [
  { number: '01', title: 'Facility Maintenance & Repairs', text: 'Property and facility maintenance, including repair of chute plates, replacement of damaged liners, rollers and conveyor bolts.', icon: '⌂' },
  { number: '02', title: 'Portable Buildings & Structures', text: 'Portable buildings for temporary offices, classrooms, site accommodation and related site requirements.', icon: '▤' },
  { number: '03', title: 'Plumbing Fixtures & Installations', text: 'Plumbing fixture installations and full-system upgrades designed for comfort, efficiency and compliance.', icon: '◉' },
  { number: '04', title: 'Structural Construction', text: 'Structural construction including walls, roofing and core structural elements.', icon: '▥' },
  { number: '05', title: 'Deep Cleaning Services', text: 'Deep cleaning for offices, industrial facilities and communal areas, including cleaning equipment and material supply.', icon: '✳' }
];

const app = document.querySelector('#app');
app.innerHTML = `
  <div class="announcement"><span class="announcement-dot"></span> FACILITY MAINTENANCE · CONSTRUCTION · CLEANING</div>
  <header class="site-header">
    <a class="brand" href="#home" aria-label="Pyramid Settings home">
      <img class="brand-mark" src="./assets/pyramid-settings-logo.png" alt="Pyramid Settings logo">
      <span class="brand-copy"><strong>PYRAMID</strong><small>SETTINGS (PTY) LTD</small></span>
    </a>
    <button class="menu-toggle" aria-label="Open navigation" aria-expanded="false"><span></span><span></span></button>
    <nav class="nav">
      <a href="#home" class="active">Home</a><a href="#about">About</a><a href="#services">Services</a><a href="#approach">Our approach</a><a href="#contact" class="nav-cta">Let's talk <span>↗</span></a>
    </nav>
  </header>

  <main>
    <section class="hero" id="home">
      <div class="hero-image"></div><div class="hero-shade"></div>
      <div class="hero-content wrap">
        <div class="eyebrow light"><span></span> BUILDING TODAY. SHAPING TOMORROW.</div>
        <h1>Building today.<br><em>Shaping tomorrow.</em></h1>
        <p class="hero-lead">Pyramid Settings (Pty) Ltd was established in 2021. The company provides maintenance and repair services, portable buildings, plumbing installations, structural construction and deep cleaning.</p>
        <div class="hero-actions"><a class="button button-gold" href="#services">Explore our services <span>↗</span></a><a class="text-link light-link" href="#about">Discover Pyramid Settings <span>→</span></a></div>
      </div>
      <div class="hero-caption"><span>01 / 05</span><span>Facility maintenance · structural construction · deep cleaning</span></div>
      <div class="hero-vertical">PYRAMID SETTINGS — CORPORATE ESSENTIAL</div>
    </section>

    <section class="intro section wrap" id="about">
      <div class="section-kicker">01 / WHO WE ARE</div>
      <div class="intro-grid">
        <div><p class="overline">Maintenance, construction and site services</p><h2>Practical services for<br><em>buildings and sites.</em></h2></div>
        <div class="intro-copy"><p class="large-copy">Established in 2021, Pyramid Settings (Pty) Ltd provides services for residential, commercial and industrial environments.</p><p>The company profile covers facility maintenance and repairs, portable buildings and structures, plumbing fixtures and installations, structural construction and deep cleaning.</p><a class="text-link" href="#contact">Start a conversation <span>→</span></a></div>
      </div>
      <div class="principles"><div><b>01</b><span>Quality<br>craftsmanship</span></div><div><b>02</b><span>Customised<br>solutions</span></div><div><b>03</b><span>Efficiency<br>& safety</span></div><div class="principles-note">Pyramid Settings<br>(Pty) Ltd<br>Established 2021</div></div>
    </section>

    <section class="services-section section" id="services">
      <div class="wrap">
        <div class="section-heading"><div><div class="section-kicker">02 / WHAT WE DO</div><p class="overline">Company services</p><h2>Services that keep<br><em>things working.</em></h2></div><p class="heading-note">Services described in the company profile, from repairs and construction to cleaning.</p></div>
        <div class="services-grid">${services.map(s => `<article class="service-card"><div class="service-top"><span>${s.number}</span><span class="service-icon">${s.icon}</span></div><h3>${s.title}</h3><p>${s.text}</p><a href="#contact" aria-label="Enquire about ${s.title}">Enquire about this service <span>↗</span></a></article>`).join('')}</div>
      </div>
    </section>

    <section class="feature section" id="approach">
      <div class="feature-photo"></div><div class="feature-panel"><div class="section-kicker">03 / OUR APPROACH</div><p class="overline">Health, safety and quality</p><h2>Quality work.<br><em>Safe delivery.</em></h2><p>The company profile identifies quality workmanship, customised solutions, efficiency and safety as key reasons clients should choose Pyramid Settings.</p><ul><li><span>01</span> Follow applicable safety standards</li><li><span>02</span> Assess project risks</li><li><span>03</span> Use appropriate PPE and equipment</li></ul><a class="button button-dark" href="#contact">Discuss your requirements <span>↗</span></a></div>
    </section>

    <section class="cta-band"><div class="wrap cta-inner"><div><div class="section-kicker light">LET'S GET TO WORK</div><h2>Have a project<br>in mind?</h2></div><div class="cta-right"><p>Use the enquiry form to outline the work you need. Contact details and enquiry routing can be added when confirmed by the company.</p><a class="button button-gold" href="#contact">Make an enquiry <span>↗</span></a></div></div></section>

    <section class="contact section wrap" id="contact">
      <div class="section-kicker">04 / GET IN TOUCH</div><div class="contact-grid"><div><p class="overline">Your next step starts here</p><h2>Let's talk<br><em>about your project.</em></h2><p class="contact-intro">Share the service you are enquiring about and a short description of the work. This demonstration form does not send messages.</p><div class="contact-detail"><span>COMPANY</span><strong>Pyramid Settings (Pty) Ltd</strong></div><div class="contact-detail"><span>CONTACT DETAILS</span><strong>To be confirmed by Pyramid Settings</strong></div></div>
        <form class="enquiry-form"><label>Your name<input name="name" required placeholder="How should we address you?"></label><label>Email address<input name="email" type="email" required placeholder="you@company.com"></label><label>Service of interest<select name="service" required><option value="">Select a service</option>${services.map(s=>`<option>${s.title}</option>`).join('')}<option>General enquiry</option></select></label><label>Tell us about your requirements<textarea name="message" rows="4" required placeholder="A short description of your project..."></textarea></label><button class="button button-dark" type="submit">Prepare enquiry <span>↗</span></button><p class="form-note">Demonstration only — this form does not send or store enquiries.</p><p class="form-feedback" role="status" aria-live="polite"></p></form>
      </div>
    </section>
  </main>
  <footer class="footer"><div class="wrap footer-top"><a class="brand brand-footer" href="#home"><img class="brand-mark" src="./assets/pyramid-settings-logo.png" alt="Pyramid Settings logo"><span class="brand-copy"><strong>PYRAMID</strong><small>SETTINGS (PTY) LTD</small></span></a><p>Building today. Shaping tomorrow.</p><a href="#home" class="back-top">BACK TO TOP ↑</a></div><div class="wrap footer-bottom"><span>© <span id="year"></span> Pyramid Settings (Pty) Ltd. All rights reserved.</span><span>Website concept by <strong>Synexis Technologies</strong> · Beyond the Expected.</span></div></footer>
`;

document.querySelector('#year').textContent = new Date().getFullYear();
const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
toggle.addEventListener('click', () => {
  const open = toggle.getAttribute('aria-expanded') !== 'true';
  toggle.setAttribute('aria-expanded', String(open));
  nav.classList.toggle('open', open);
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open'); toggle.setAttribute('aria-expanded', 'false');
}));
const observer = new IntersectionObserver(entries => entries.forEach(entry => {
  if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target); }
}), { threshold: 0.12 });
document.querySelectorAll('.service-card, .intro-grid, .principles, .section-heading, .feature-panel, .contact-grid').forEach(el => observer.observe(el));
document.querySelector('.enquiry-form').addEventListener('submit', event => {
  event.preventDefault();
  const form = event.currentTarget;
  if (!form.reportValidity()) return;
  form.querySelector('.form-feedback').textContent = 'Thank you. This demonstration form is working locally; connect the approved company email or enquiry service before launch.';
  form.reset();
});
