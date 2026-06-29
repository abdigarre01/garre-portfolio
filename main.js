document.addEventListener('DOMContentLoaded', () => {
    renderExperience(); renderProjects(); renderSkills();
    setupContactForm(); setupMobileMenu();
});

function renderExperience() {
    const c = document.getElementById('experience-timeline');
    if (!c || !window.PORTFOLIO_DATA) return;
    c.innerHTML = window.PORTFOLIO_DATA.experience.map(e => `
        <div class="timeline-item"><div class="timeline-dot"></div>
            <div class="timeline-content">
                <h3>${e.title}</h3><div class="timeline-company">${e.company} — ${e.location}</div>
                <div class="timeline-date">${e.date}</div><p>${e.description}</p>
            </div>
        </div>`).join('');
}

function renderProjects() {
    const c = document.getElementById('projects-grid');
    if (!c || !window.PORTFOLIO_DATA) return;
    c.innerHTML = window.PORTFOLIO_DATA.projects.map(p => `
        <div class="project-card">
            <div class="project-image"><i class="fas fa-${p.icon}"></i></div>
            <div class="project-content">
                <span class="project-category">${p.category}</span>
                <h3>${p.title}</h3><p>${p.description}</p>
                <div class="project-tags">${p.technologies.map(t => `<span class="tag">${t}</span>`).join('')}</div>
                <div class="project-impact"><strong>Impact:</strong> ${p.impact}</div>
            </div>
        </div>`).join('');
}

function renderSkills() {
    const c = document.getElementById('skills-grid');
    if (!c || !window.PORTFOLIO_DATA) return;
    c.innerHTML = window.PORTFOLIO_DATA.skills.map(s => `
        <div class="skill-category"><h3>${s.category}</h3>
            <div class="skill-list">${s.items.map(i => `<span class="skill-tag">${i}</span>`).join('')}</div>
        </div>`).join('');
}

function setupContactForm() {
    const f = document.getElementById('contact-form');
    if (!f) return;
    f.addEventListener('submit', e => {
        e.preventDefault();
        const b = f.querySelector('button');
        b.textContent = 'Message Sent!';
        setTimeout(() => { f.reset(); b.textContent = 'Send Message'; }, 1800);
    });
}

function setupMobileMenu() {
    const b = document.querySelector('.mobile-menu-btn');
    const n = document.querySelector('.nav-links');
    if (b && n) b.addEventListener('click', () => n.style.display = n.style.display === 'flex' ? 'none' : 'flex');
}
