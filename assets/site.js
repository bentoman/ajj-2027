
const navItems = [
  ['Home', 'index.html'],
  ['Call for Papers', 'cfp.html'],
  ['Theme', 'theme.html'],
  ['Awards', 'cfp.html#awards'],
  ['Practical', 'practical.html']
];

const current = (
  location.pathname.split('/').pop() || 'index.html'
).toLowerCase();

document.querySelectorAll('[data-header]').forEach(header => {
  header.innerHTML = `
    <div class="wrap nav-wrap">
      <a class="brand" href="index.html">
        <span>AJJ</span>2027
      </a>

      <button class="nav-toggle"
        type="button"
        aria-expanded="false"
        aria-controls="main-nav">
        Menu
      </button>

      <nav class="main-nav"
        id="main-nav"
        aria-label="Main navigation">

        ${navItems.map(([label, url]) => `
          <a href="${url}"${current === url
            ? ' aria-current="page"' : ''}>
            ${label}
          </a>
        `).join('')}

        <a class="nav-cta"
          href="registration.html"${current === 'registration.html'
            ? ' aria-current="page"' : ''}>
          Registration
        </a>

      </nav>
    </div>
  `;

  const button = header.querySelector('.nav-toggle');
  const nav = header.querySelector('.main-nav');

  button.addEventListener('click', () => {
    const open =
      button.getAttribute('aria-expanded') === 'true';

    button.setAttribute('aria-expanded', String(!open));
    button.textContent = open ? 'Menu' : 'Close';
    nav.classList.toggle('open', !open);
  });
});

document.querySelectorAll('[data-footer]').forEach(footer => {
  footer.innerHTML = `
    <div class="wrap footer-inner">
      <div>
        <p><strong>AJJ 2027 · Shifting Borders</strong></p>

        <p>
          12–13 June 2027 · Nanzan University, Nagoya
        </p>

        <p class="footer-note">
          ajj2027.nanzan [at] gmail.com
        </p>
      </div>

      <div class="footer-links">
        <a href="theme.html">Conference theme</a>
        <a href="cfp.html">Call for Papers</a>
        <a href="cfp.html#awards">Presentation Awards</a>
        <a href="registration.html">Registration</a>
        <a href="practical.html">Practical information</a>
        <a href="https://www.ajj-online.net/">
          Official AJJ website
        </a>
      </div>
    </div>
  `;
});

window.AJJ = {
  loadProgram: async () => {
    const response = await fetch('data/program.json');

    if (!response.ok) {
      throw new Error('Program data could not be loaded.');
    }

    return response.json();
  },

  formatTime: value =>
    new Intl.DateTimeFormat('en-GB', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
      timeZone: 'Asia/Tokyo'
    }).format(new Date(value)),

  formatDay: value =>
    new Intl.DateTimeFormat('en-GB', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      timeZone: 'Asia/Tokyo'
    }).format(new Date(value)),

  escape: value =>
    String(value).replace(/[&<>'"]/g, c => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      "'": '&#39;',
      '"': '&quot;'
    }[c]))
};
