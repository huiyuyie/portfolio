import { showProjects } from './global.js?v=35bc83b';
showProjects(3);

const stats = document.querySelector('#stats');
stats.addEventListener('toggle', async () => {
  if (!stats.open) return;
  const output = stats.querySelector('p');
  output.textContent = 'Loading…';
  try {
    const response = await fetch('https://api.github.com/users/huiyuyie');
    if (!response.ok) throw Error();
    const user = await response.json();
    output.textContent = user.public_repos + ' public repositories · ' + user.public_gists + ' public gists · ' + user.followers + ' followers · ' + user.following + ' following';
  } catch {
    output.textContent = 'Stats unavailable. Visit GitHub using the link below.';
  }
}, { once: true });
