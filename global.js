const root = new URL('./', import.meta.url);
const nav = document.createElement('nav');
nav.innerHTML = '<a class="brand" href="'+root+'" aria-label="Huiyu Yie home"><svg viewBox="0 0 64 48" width="58" height="44" aria-hidden="true"><path fill="currentColor" d="M3 5h17v1q-6 0-6 4v12h18V10q0-4-6-4V5h16v1q-5 0-5 4v25q0 4 5 4v1H26v-1q6 0 6-4V24H14v11q0 4 6 4v1H3v-1q6 0 6-4V10q0-4-6-4Z"/><path fill="var(--accent)" stroke="var(--surface)" stroke-width="1.1" d="M24 11h17v2q-6 0-4 4l8 12 8-13q2-3-4-3v-2h14v2q-5 0-8 5L46 32v8q0 3 7 3v2H34v-2q7 0 7-3v-8L30 17q-3-4-6-4Z"/></svg></a>';
for (const [path, name] of [['','Home'],['projects/','Projects'],['resume/','Resume'],['contact/','Contact']]) {
  const link = document.createElement('a');
  link.href = new URL(path, root);
  link.textContent = name;
  if (location.pathname.replace(/index\.html$/, '') === link.pathname) link.setAttribute('aria-current','page');
  nav.append(link);
}
document.body.prepend(nav);
document.body.insertAdjacentHTML('beforeend', `<footer>
  <div class="socials"></div>
  <a href="${root}meta/">Site stats</a>
</footer>`);
const socialLinks = `
<a href="mailto:huiyuyie@gmail.com" title="huiyuyie@gmail.com"><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="3"/><path d="m3 6 9 7 9-7"/></svg>Email</a>
<a href="https://github.com/huiyuyie"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .3a12 12 0 0 0-3.79 23.39c.6.11.82-.26.82-.58v-2.24c-3.34.72-4.04-1.42-4.04-1.42-.55-1.39-1.34-1.76-1.34-1.76-1.09-.75.08-.73.08-.73 1.21.09 1.84 1.24 1.84 1.24 1.07 1.83 2.81 1.3 3.49.99.11-.78.42-1.3.76-1.6-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.12-.3-.54-1.52.12-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.29-1.55 3.3-1.23 3.3-1.23.66 1.66.24 2.88.12 3.18a4.64 4.64 0 0 1 1.24 3.22c0 4.61-2.81 5.62-5.48 5.92.43.38.81 1.11.81 2.24v3.29c0 .32.22.7.83.58A12 12 0 0 0 12 .3Z"/></svg>GitHub</a>
<a href="https://www.linkedin.com/in/huiyuyie/"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" d="M3 1h18q2 0 2 2v18q0 2-2 2H3q-2 0-2-2V3q0-2 2-2ZM4 9h3.3v11H4Zm1.65-5.4a1.9 1.9 0 1 0 0 3.8 1.9 1.9 0 1 0 0-3.8ZM9.6 9v11H13v-5.5c0-3.5 4-3.6 4 0V20h3.4v-6.4c0-6.2-5.8-5.6-7.5-3.2V9Z"/></svg>LinkedIn</a>`;
document.querySelectorAll('.socials').forEach(group => group.innerHTML = socialLinks);
nav.insertAdjacentHTML('beforeend', `<label class="theme">
  <svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true">
  <g class="sun"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/></g>
  <path class="moon" d="M20.8 14A9 9 0 0 1 10 3.2 9 9 0 1 0 20.8 14Z"/></svg>
  <select aria-label="Theme"><option value="light dark">Auto</option><option value="light">Light</option><option value="dark">Dark</option></select></label>`);
const theme = nav.querySelector('select');
const syncIcon = () => {
  const dark = theme.value === 'dark' || (theme.value === 'light dark' && matchMedia('(prefers-color-scheme: dark)').matches);
  theme.parentElement.classList.toggle('night', dark);
  theme.title = 'Theme · ' + theme.selectedOptions[0].text;
};
matchMedia('(prefers-color-scheme: dark)').addEventListener('change',syncIcon);
try { theme.value = localStorage.colorScheme || 'light dark'; } catch {}
if (!theme.value) theme.value = 'light dark';
syncIcon();
theme.addEventListener('change',syncIcon);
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
    projects = await (await fetch(new URL('lib/projects.json?v=hy27b', root))).json();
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
      [p.title,p.description,p.category,p.detail,p.tools,p.authors,p.award,p.year].join(' ').toLowerCase().includes(query));
    grid.replaceChildren();
    if (year) document.querySelector('output').textContent = matches.length + ' of ' + projects.length;
    if (!matches.length) grid.textContent = 'No matches. Try another year or search term.';
    for (const p of matches.slice(0,limit)) {
      const item = document.createElement('article');
      item.innerHTML = `<img loading="lazy" src="${root}images/${useDarkCovers() && p.darkImage ? p.darkImage : p.image}" alt="">
        <div class="tag">${p.category} · ${p.year}</div>
        <h3>${p.title}</h3><p>${p.description}</p>`;
      if (!year && p.award) item.querySelector('h3').insertAdjacentHTML('beforebegin','<span class="award">✧ Honors</span>');
      if (year && p.award) item.querySelector('h3').insertAdjacentHTML('beforebegin', '<span class="award">✧ ' + p.award + ' · Top 4 of 69</span>');
      if (year && p.detail) {
        item.insertAdjacentHTML('beforeend', `<details><summary>Project details</summary>
          <p>${p.detail}</p><p class="methods">${p.tools}</p>
          ${p.authors ? '<p>Authors · ' + p.authors + '</p>' : ''}</details>`);
      }
      const links = document.createElement('div');
      links.className = 'resources';
      for (const [url,label] of [[p.url,p.action || 'View Code'],[p.code,'View Code'],[p.paper,'Read Paper']]) {
        if (!url) continue;
        const link = document.createElement('a');
        link.href = url;
        link.textContent = label + ' ↗';
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        links.append(link);
      }
      if (!year && !links.children.length) {
        const link = document.createElement('a');
        link.href = new URL('projects/#' + p.image.split('.')[0],root);
        link.textContent = 'Project details →';
        links.append(link);
      }
      if (year && p.action) {
        const open = links.firstElementChild;
        open.textContent = p.action + ' →';
        open.addEventListener('click', event => {
          if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
          event.preventDefault();
          const dialog = document.createElement('dialog');
          dialog.setAttribute('aria-label', p.title);
          dialog.innerHTML = `<header><strong>${p.title}</strong><a href="${p.url}" target="_blank" rel="noopener">Full page ↗</a><button type="button" aria-label="Close preview">×</button></header><iframe title="${p.title}" src="${p.url}"></iframe>`;
          document.body.append(dialog);
          dialog.querySelector('button').onclick = () => dialog.close();
          dialog.onclose = () => dialog.remove();
          dialog.showModal();
        });
      }
      item.id = p.image.split('.')[0];
      if (links.children.length) item.append(links);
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
  if (year && location.hash) {
    const target = document.getElementById(location.hash.slice(1));
    if (target?.matches('.projects article')) {
      target.querySelector('details')?.setAttribute('open','');
      target.scrollIntoView();
    }
  }
}

// The internship begins January 5 in San Diego (Pacific Standard Time).
if (Date.now() >= Date.parse('2027-01-05T00:00:00-08:00')) {
  document.querySelectorAll('[data-incoming]').forEach(label => label.remove());
}
