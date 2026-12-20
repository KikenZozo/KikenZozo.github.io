/* Sur chaque exemple : un lien pour revenir à la page de tous les styles. */
{
  const accueil = new URL('index.html', document.currentScript.src).href + '#styles';
  const place = document.querySelector('.h > span:first-child');
  const lien = css => { const a = document.createElement('a'); a.href = accueil; a.textContent = 'Tous les styles'; a.style.cssText = css; return a; };
  if (!new URLSearchParams(location.search).has('capture')) {
    if (place) {
      place.append(lien('text-decoration:underline;text-underline-offset:6px;text-decoration-thickness:1px'));
      document.querySelector('.pied')?.append(lien('min-height:44px;display:inline-flex;align-items:center;width:100%;text-underline-offset:5px'));
    } else addEventListener('DOMContentLoaded', () => document.querySelector('.demo').append(' ', lien('color:inherit;font-weight:600;display:inline-block;padding:6px 8px;margin:-4px 0;text-decoration:underline;text-underline-offset:4px')));
  }
}
