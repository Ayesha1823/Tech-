/* ===================================================================
   TECH RIWAAYAT — SITE SCRIPT
   Mobile nav, scroll effects, data-driven sections, contact form UI.
   =================================================================== */
(function(){
  "use strict";

  /* ---------- HEADER SCROLL STATE ---------- */
  const header = document.getElementById("siteHeader");
  const backToTop = document.getElementById("backToTop");
  function onScroll(){
    const y = window.scrollY;
    header.classList.toggle("scrolled", y > 10);
    backToTop.classList.toggle("visible", y > 500);
  }
  document.addEventListener("scroll", onScroll, { passive:true });
  onScroll();
  backToTop.addEventListener("click", () => window.scrollTo({ top:0, behavior:"smooth" }));

  /* ---------- MOBILE HAMBURGER MENU ---------- */
  const hamburger = document.getElementById("hamburgerBtn");
  const mainNav = document.getElementById("mainNav");
  function closeMenu(){
    mainNav.classList.remove("open");
    hamburger.setAttribute("aria-expanded", "false");
    hamburger.setAttribute("aria-label", "Open menu");
  }
  function toggleMenu(){
    const isOpen = mainNav.classList.toggle("open");
    hamburger.setAttribute("aria-expanded", String(isOpen));
    hamburger.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
  }
  hamburger.addEventListener("click", toggleMenu);
  mainNav.addEventListener("click", (e) => {
    if (e.target.matches(".nav-link")) closeMenu();
  });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeMenu(); });

  /* ---------- ACTIVE NAV LINK ON SCROLL ---------- */
  const navLinks = Array.from(document.querySelectorAll(".nav-link"));
  const sections = navLinks
    .map(l => document.querySelector(l.getAttribute("href")))
    .filter(Boolean);

  const navObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting){
        const id = "#" + entry.target.id;
        navLinks.forEach(l => l.classList.toggle("is-active", l.getAttribute("href") === id));
      }
    });
  }, { rootMargin: "-45% 0px -50% 0px", threshold: 0 });
  sections.forEach(s => navObserver.observe(s));

  /* ---------- SCROLL REVEAL ---------- */
  const revealEls = document.querySelectorAll(".reveal");
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting){
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  revealEls.forEach(el => revealObserver.observe(el));

  /* ---------- FOOTER YEAR ---------- */
  document.getElementById("year").textContent = new Date().getFullYear();

  /* ===================================================================
     DATA — reusable component sources
     =================================================================== */
  const services = [
    { icon:"code",      name:"Custom Software Development", desc:"Purpose-built systems designed around how your team actually operates, not a generic template." },
    { icon:"globe",     name:"Web Application Development", desc:"Fast, responsive web apps and dashboards built for reliability at scale." },
    { icon:"briefcase", name:"Business Management Software", desc:"Inventory, staff, billing and operations, brought together in one connected system." },
    { icon:"cart",      name:"POS Software", desc:"Point-of-sale systems for retail and restaurants, built for speed at the counter." },
    { icon:"layers",    name:"CRM & ERP Solutions", desc:"Track leads, resources and workflows across departments in a single source of truth." },
    { icon:"terminal",  name:"React / Next.js Development", desc:"Modern, performant front ends built with the same stack top products run on." },
    { icon:"palette",   name:"UI/UX Design", desc:"Interfaces designed for clarity first — usable on day one, without a manual." },
    { icon:"database",  name:"E-Commerce Development", desc:"Storefronts, checkout and inventory systems built to convert and scale." },
  ];

  const industries = [
    { icon:"store",  name:"Retail" },
    { icon:"cart",   name:"Restaurants" },
    { icon:"home",   name:"Real Estate" },
    { icon:"sun",    name:"Solar Companies" },
    { icon:"car",    name:"Automotive" },
    { icon:"book",   name:"Education" },
    { icon:"heart",  name:"Healthcare" },
    { icon:"wrench", name:"Service Businesses" },
  ];

  const whyUs = [
    { icon:"palette", title:"Custom Solutions", desc:"Built around your workflow, not the other way around." },
    { icon:"scale",   title:"Affordable Pricing", desc:"Transparent quotes with no hidden scope changes." },
    { icon:"code",    title:"Modern Technology", desc:"A current, well-supported stack built to last." },
    { icon:"phone",   title:"Responsive Support", desc:"Real people, real answers, fast turnaround." },
    { icon:"layers",  title:"Scalable Software", desc:"Systems that grow with your business, not against it." },
    { icon:"cursor",  title:"User-Friendly Design", desc:"Interfaces your team can use without training." },
    { icon:"clock",   title:"On-Time Delivery", desc:"Clear milestones, tracked and delivered on schedule." },
    { icon:"shield",  title:"Long-Term Reliability", desc:"Code that's documented, tested, and easy to hand off." },
  ];

  const process = [
    { title:"Requirement Gathering", desc:"We listen first — understanding your operations, goals and constraints." },
    { title:"Planning", desc:"Scope, timeline and technical approach, laid out clearly before we begin." },
    { title:"UI/UX Design", desc:"Wireframes and interface designs reviewed with you before development starts." },
    { title:"Development", desc:"Clean, incremental builds with regular check-ins along the way." },
    { title:"Testing", desc:"Functional, device and performance testing before anything ships." },
    { title:"Deployment", desc:"A smooth, low-risk launch with rollback plans in place." },
    { title:"Support & Maintenance", desc:"Ongoing updates, monitoring and fixes after launch." },
  ];

  const projects = [
    { name:"RetailFlow POS", desc:"A multi-branch point-of-sale and inventory system for a retail chain.", tags:["React","Node.js","PostgreSQL"], hue:"#1F6F5C" },
    { name:"TableTurn Restaurant OS", desc:"Order management, kitchen display and billing for a restaurant group.", tags:["Next.js","Firebase"], hue:"#D89B3D" },
    { name:"EstateBridge Portal", desc:"A property listing and CRM platform for a real estate agency.", tags:["React","Express.js","Supabase"], hue:"#8A5CF6" },
    { name:"SunTrack Solar CRM", desc:"Lead tracking and installation scheduling for a solar energy provider.", tags:["Next.js","PostgreSQL"], hue:"#E8846A" },
    { name:"CarelineHealth", desc:"Appointment booking and patient records for a multi-clinic healthcare group.", tags:["React","Node.js","Firebase"], hue:"#3A7CA5" },
    { name:"AutoLot Dealer Manager", desc:"Inventory and sales pipeline software for an automotive dealership.", tags:["Next.js","Express.js"], hue:"#1F6F5C" },
  ];

  const techStack = [
    { name:"React.js",     hue:"#1F6F5C" },
    { name:"Next.js",      hue:"#0E141B" },
    { name:"JavaScript",   hue:"#D89B3D" },
    { name:"HTML5",        hue:"#E8846A" },
    { name:"CSS3",         hue:"#3A7CA5" },
    { name:"Tailwind CSS", hue:"#2C8C74" },
    { name:"Node.js",      hue:"#4C8C4A" },
    { name:"Express.js",   hue:"#5A5F66" },
    { name:"Firebase",     hue:"#D8873D" },
    { name:"Supabase",     hue:"#1F6F5C" },
    { name:"PostgreSQL",   hue:"#3A5C8C" },
    { name:"UI/UX Design", hue:"#8A5CF6" },
  ];

  const testimonials = [
    { name:"Hassan Raza", company:"Founder, RetailFlow", review:"Tech Riwaayat rebuilt our POS from the ground up. Checkout is faster and we finally have real inventory visibility across branches.", rating:5, hue:"#1F6F5C" },
    { name:"Ayesha Malik", company:"Ops Manager, TableTurn", review:"Clear communication throughout. They understood our kitchen workflow before writing a single line of code.", rating:5, hue:"#D89B3D" },
    { name:"Bilal Ahmed", company:"Director, EstateBridge", review:"The CRM they built has genuinely changed how our agents follow up on leads. Support after launch has been excellent too.", rating:4, hue:"#8A5CF6" },
  ];

  /* ===================================================================
     RENDERERS
     =================================================================== */
  function initials(name){
    return name.split(" ").map(w => w[0]).join("").slice(0,2).toUpperCase();
  }

  function renderServices(){
    const grid = document.getElementById("servicesGrid");
    grid.innerHTML = services.map(s => `
      <article class="service-card reveal">
        <div class="service-icon"><svg viewBox="0 0 24 24"><use href="#icon-${s.icon}"/></svg></div>
        <h3>${s.name}</h3>
        <p>${s.desc}</p>
        <a href="#contact" class="learn-more">Learn More
          <svg viewBox="0 0 24 24"><use href="#icon-arrow-right"/></svg>
        </a>
      </article>
    `).join("");
  }

  function renderIndustries(){
    const grid = document.getElementById("industriesGrid");
    grid.innerHTML = industries.map(i => `
      <article class="industry-card reveal">
        <div class="industry-icon"><svg viewBox="0 0 24 24"><use href="#icon-${i.icon}"/></svg></div>
        <h3>${i.name}</h3>
      </article>
    `).join("");
  }

  function renderWhyUs(){
    const grid = document.getElementById("whyGrid");
    grid.innerHTML = whyUs.map(w => `
      <article class="why-card reveal">
        <div class="why-icon"><svg viewBox="0 0 24 24"><use href="#icon-${w.icon}"/></svg></div>
        <h3>${w.title}</h3>
        <p>${w.desc}</p>
      </article>
    `).join("");
  }

  function renderProcess(){
    const track = document.getElementById("processTrack");
    const steps = process.map((p, i) => `
      <div class="process-step reveal">
        <div class="process-num">${String(i+1).padStart(2,"0")}</div>
        <h3>${p.title}</h3>
        <p>${p.desc}</p>
      </div>
    `).join("");
    track.insertAdjacentHTML("beforeend", steps);
  }

  function projectThumb(hue, index){
    return `
      <svg viewBox="0 0 400 300" class="project-thumb" role="img" aria-label="Project preview">
        <rect width="400" height="300" fill="${hue}"/>
        <rect width="400" height="300" fill="url(#thumbGrad${index})"/>
        <rect x="24" y="24" width="352" height="252" rx="12" fill="rgba(255,255,255,0.08)"/>
        <rect x="44" y="48" width="140" height="10" rx="5" fill="rgba(255,255,255,0.55)"/>
        <rect x="44" y="66" width="90" height="8" rx="4" fill="rgba(255,255,255,0.3)"/>
        <rect x="44" y="100" width="150" height="80" rx="8" fill="rgba(255,255,255,0.14)"/>
        <rect x="206" y="100" width="150" height="38" rx="8" fill="rgba(255,255,255,0.14)"/>
        <rect x="206" y="146" width="150" height="34" rx="8" fill="rgba(255,255,255,0.14)"/>
        <rect x="44" y="196" width="312" height="60" rx="8" fill="rgba(255,255,255,0.1)"/>
        <defs>
          <linearGradient id="thumbGrad${index}" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stop-color="#000" stop-opacity="0"/>
            <stop offset="1" stop-color="#000" stop-opacity="0.28"/>
          </linearGradient>
        </defs>
      </svg>
    `;
  }

  function renderProjects(){
    const grid = document.getElementById("projectsGrid");
    grid.innerHTML = projects.map((p, i) => `
      <article class="project-card reveal">
        ${projectThumb(p.hue, i)}
        <div class="project-body">
          <h3>${p.name}</h3>
          <p>${p.desc}</p>
          <div class="tech-tags">${p.tags.map(t => `<span>${t}</span>`).join("")}</div>
          <a href="#contact" class="project-link">View Project
            <svg viewBox="0 0 24 24"><use href="#icon-arrow-right"/></svg>
          </a>
        </div>
      </article>
    `).join("");
  }

  function renderTech(){
    const grid = document.getElementById("techGrid");
    grid.innerHTML = techStack.map(t => `
      <div class="tech-badge reveal">
        <div class="tech-mono" style="background:${t.hue}">${t.name.slice(0,2)}</div>
        <span>${t.name}</span>
      </div>
    `).join("");
  }

  function starRow(rating){
    return Array.from({length:5}).map((_, i) => `
      <svg viewBox="0 0 24 24" style="opacity:${i < rating ? 1 : 0.25}"><use href="#icon-star"/></svg>
    `).join("");
  }

  function renderTestimonials(){
    const grid = document.getElementById("testimonialsGrid");
    grid.innerHTML = testimonials.map(t => `
      <article class="testimonial-card reveal">
        <span class="quote-icon"><svg viewBox="0 0 24 24"><use href="#icon-quote"/></svg></span>
        <p class="review">"${t.review}"</p>
        <div class="stars">${starRow(t.rating)}</div>
        <div class="testimonial-person">
          <div class="avatar" style="background:${t.hue}">${initials(t.name)}</div>
          <div>
            <strong>${t.name}</strong>
            <span>${t.company}</span>
          </div>
        </div>
      </article>
    `).join("");
  }

  function renderFooterServices(){
    const list = document.getElementById("footerServices");
    list.innerHTML = services.slice(0,6).map(s => `<li><a href="#services">${s.name}</a></li>`).join("");
  }

  renderServices();
  renderIndustries();
  renderWhyUs();
  renderProcess();
  renderProjects();
  renderTech();
  renderTestimonials();
  renderFooterServices();

  // Re-observe reveal elements created dynamically after initial render
  document.querySelectorAll(".reveal:not(.is-visible)").forEach(el => revealObserver.observe(el));

  /* ---------- CONTACT FORM (UI only — no backend) ---------- */
  const form = document.getElementById("contactForm");
  const status = document.getElementById("formStatus");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!form.checkValidity()){
      status.style.color = "#B3462C";
      status.textContent = "Please fill in all required fields.";
      form.reportValidity();
      return;
    }
    const name = document.getElementById("cf-name").value.trim();
    status.style.color = "#1F6F5C";
    status.textContent = `Thanks, ${name.split(" ")[0]}! Your message has been noted — we'll be in touch within one business day.`;
    form.reset();
  });

})();
