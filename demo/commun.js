// Partagé par les démos : maquette personnalisée et formulaires factices.
// Exemple : index.html?nom=Chez Léa&ville=Lyon&tel=04 65 71 00 12
{
  const q = new URLSearchParams(location.search);
  const all = s => document.querySelectorAll(s);
  for (const k of ['nom', 'ville']) if (q.get(k)) all(`[data-${k}]`).forEach(e => e.textContent = q.get(k));
  if (q.get('tel')) {
    all('[data-num]').forEach(e => e.textContent = q.get('tel'));
    all('[data-tel]').forEach(a => a.href = 'tel:' + q.get('tel').replace(/[^\d+]/g, ''));
  }
  if (q.get('nom')) all('.demo').forEach(e => e.textContent = 'Maquette de démonstration : proposition non officielle');
  all('form').forEach(f => f.addEventListener('submit', e => {
    e.preventDefault();
    f.querySelector('[role=status]').textContent = "Démonstration : rien n'a été envoyé. Sur le vrai site, cette demande arrive par e-mail.";
  }));
}
