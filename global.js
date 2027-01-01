const root = new URL('./', import.meta.url);
const nav = document.createElement('nav');
nav.innerHTML = '<a class="brand" href="'+root+'">HY</a>';
for (const [path, name] of [['','Home'],['projects/','Projects'],['resume/','Resume'],['contact/','Contact']]) {
  const link = document.createElement('a');
  link.href = new URL(path, root);
  link.textContent = name;
  if (location.pathname.replace(/index\.html$/, '') === link.pathname) link.setAttribute('aria-current','page');
  nav.append(link);
}
document.body.prepend(nav);
document.body.insertAdjacentHTML('beforeend', `<footer>
  <a href="mailto:huiyuyie@gmail.com">huiyuyie@gmail.com</a>
  <a href="https://github.com/huiyuyie">GitHub ↗</a>
  <a href="${root}meta/">Site stats</a>
  <select aria-label="Theme"><option value="light dark">Auto</option><option value="light">Light</option><option value="dark">Dark</option></select>
</footer>`);
const theme = document.querySelector('footer select');
try { theme.value = localStorage.colorScheme || 'light dark'; } catch {}
document.documentElement.style.colorScheme = theme.value;
theme.onchange = () => {
  document.documentElement.style.colorScheme = theme.value;
  try { localStorage.colorScheme = theme.value; } catch {}
};

const form = document.querySelector('form');
if (form) form.onsubmit = event => {
  event.preventDefault();
  location.href = form.action + '?subject=' + encodeURIComponent(form.subject.value) + '&body=' + encodeURIComponent(form.body.value);
};

export async function showProjects(limit) {
  const grid = document.querySelector('.projects');
  const search = document.querySelector('[type=search]');
  const year = document.querySelector('#year');
  let projects;
  try {
    projects = await (await fetch(new URL('lib/projects.json?v=35bc83b', root))).json();
  } catch {
    grid.innerHTML = '<a href="https://github.com/huiyuyie">Browse projects on GitHub ↗</a>';
    return;
  }
  if (year) {
    for (const y of new Set(projects.map(p => p.year))) year.add(new Option(y,y));
    search.oninput = year.onchange = render;
  }
  const systemDark = matchMedia('(prefers-color-scheme: dark)');
  function useDarkCovers() {
    return theme.value === 'dark' || (theme.value === 'light dark' && systemDark.matches);
  }
  function updateCovers() {
    const dark = useDarkCovers();
    for (const img of grid.querySelectorAll('img[data-dark]')) {
      const next = dark ? img.dataset.dark : img.dataset.light;
      if (img.src !== next) img.src = next;
    }
  }
  theme.addEventListener('change', updateCovers);
  systemDark.addEventListener('change', updateCovers);
  function render() {
    const query = search?.value.trim().toLowerCase() || '';
    const matches = projects.filter(p => (!year?.value || p.year === Number(year.value)) &&
      [p.title,p.description,p.category,p.detail,p.year].join(' ').toLowerCase().includes(query));
    grid.replaceChildren();
    if (year) document.querySelector('output').textContent = matches.length + ' of ' + projects.length;
    if (!matches.length) grid.textContent = 'No matches. Try another year or search term.';
    for (const p of matches.slice(0,limit)) {
      const item = document.createElement('article');
      item.innerHTML = `<img loading="lazy" src="${root}images/${useDarkCovers() && p.darkImage ? p.darkImage : p.image}" alt="">
        <div class="tag">${p.category} · ${p.year}</div>
        <h3>${p.title}</h3><p>${p.description}</p>`;
      if (p.url) item.insertAdjacentHTML('beforeend', `<a href="${p.url}">${p.url.startsWith('https://github.com/') ? 'View code' : 'Explore visualization'} ↗</a>`);
      if (p.detail) item.insertAdjacentHTML('beforeend', `<details><summary>Project notes</summary><p>${p.detail}</p></details>`);
      if (p.darkImage) {
        const img = item.querySelector('img');
        img.dataset.light = new URL('images/' + p.image, root).href;
        img.dataset.dark = new URL('images/' + p.darkImage, root).href;
        img.onerror = () => {
          if (img.src !== img.dataset.light) img.src = img.dataset.light;
        };
      }
      grid.append(item);
    }
  }
  render();
}

// The internship begins January 5 in San Diego (Pacific Standard Time).
if (Date.now() >= Date.parse('2027-01-05T00:00:00-08:00')) {
  document.querySelectorAll('[data-incoming]').forEach(label => label.remove());
}
