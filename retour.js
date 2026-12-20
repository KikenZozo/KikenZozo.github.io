/* Sur chaque exemple : un lien pour revenir à la page de tous les styles. */
{
  const accueil = new URL('index.html', document.currentScript.src).href + '#styles';
  const place = document.querySelector('.h > span:first-child');
  const lien = css => { const a = document.createElement('a'); a.href = accueil; a.textContent = 'Tous les styles'; a.style.cssText = css; return a; };
  if (!new URLSearchParams(location.search).has('capture')) {
    if (place) {
      place.append(lien('text-decoration:underline;text-underline-offset:6px;text-decoration-thickness:1px'));
      document.querySelector('.pied')?.append(lien('min-height:44px;display:inline-flex;align-items:center;width:100%;text-underline-offset:5px'));
    } else document.body.append(lien('position:fixed;left:16px;bottom:16px;z-index:50;display:flex;align-items:center;min-height:44px;padding:0 20px;border-radius:99px;background:#0b0b0b;color:#fff;font:500 15px/1 "Segoe UI",system-ui,sans-serif;letter-spacing:0;text-transform:none;text-decoration:none;box-shadow:0 0 0 1px #ffffff40'));
  }
}
