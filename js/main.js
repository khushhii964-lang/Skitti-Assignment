// Scale the 1440px desktop canvas to the window width.
const setScale = () => {
  const width = document.documentElement.clientWidth;
  document.documentElement.style.setProperty('--scale', width >= 1024 ? width / 1440 : 1);
};
setScale();
addEventListener('resize', setScale);

// Mobile menu
const nav = document.querySelector('.nav');
const toggle = document.querySelector('.nav__toggle');
const setMenu = (open) => {
  nav.classList.toggle('is-open', open);
  toggle.setAttribute('aria-expanded', String(open));
};
toggle.addEventListener('click', () => setMenu(!nav.classList.contains('is-open')));
nav.querySelectorAll('nav a').forEach((a) => a.addEventListener('click', () => setMenu(false)));
addEventListener('keydown', (e) => e.key === 'Escape' && setMenu(false));

// Demo form: submits through Netlify Forms when hosted on Netlify.
const form = document.querySelector('.form');
const status = form.querySelector('.form__status');
form.addEventListener('submit', async (event) => {
  event.preventDefault();
  status.textContent = 'Sending…';
  try {
    const response = await fetch('/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams(new FormData(form)).toString(),
    });
    if (!response.ok) throw new Error(String(response.status));
    form.reset();
    status.textContent = 'Thank you. Your request has been sent.';
  } catch {
    status.textContent = 'Preview only: the request was not sent.';
  }
});
