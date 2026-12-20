/* Outils partagés par les exemples : nom du client, panier, défilement. */
const $ = i => document.getElementById(i), $$ = s => [...document.querySelectorAll(s)];
const calme = matchMedia('(prefers-reduced-motion: reduce)');
const eur = n => n.toLocaleString('fr-FR', {style: 'currency', currency: 'EUR', maximumFractionDigits: 0});
const borne = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));

/* ?nom=Chez Léa affiche l'exemple au nom du client */
{
  const nom = (new URLSearchParams(location.search).get('nom') || '').trim().slice(0, 40);
  if (nom) { $$('[data-nom]').forEach(e => e.textContent = nom); document.title = nom; }
  const ajuste = () => $$('h1[data-nom]').forEach(e => { e.style.fontSize = ''; if (e.scrollWidth > e.clientWidth + 1) e.style.fontSize = parseFloat(getComputedStyle(e).fontSize) * e.clientWidth / e.scrollWidth * .97 + 'px'; });
  document.fonts?.ready.then(ajuste); addEventListener('resize', ajuste);
}

const CATALOGUE = {
  theiere: ['La théière', 145], tasse: ['La tasse et sa soucoupe', 52], vase: ['Le vase', 168], assiettes: ['Les cinq assiettes', 190],
  derby: ['Le derby', 420], bottine: ['La bottine', 490], mocassin: ['Le mocassin', 395],
  'huile-25': ["Huile d'olive, 25 cl", 16], 'huile-50': ["Huile d'olive, 50 cl", 27], 'huile-150': ["Huile d'olive, trois fois 50 cl", 74],
  'jarre-blanche': ['Jarre blanche', 120], 'jarre-bleue': ['Jarre bleue', 140], 'jarre-terre': ['Jarre terre cuite', 95]
};

/* Panier : la clé est « produit » ou « produit|pointure » */
const panier = new Map();
let majPanier = () => {}, ajoute = () => {};
if (document.querySelector('[data-panier]')) {
  document.body.insertAdjacentHTML('beforeend', `<dialog id="panier" aria-labelledby="p-nom"><div class="tete"><h2 id="p-nom">Panier</h2><button class="l" type="button" data-ferme>Fermer</button></div><div id="lignes"></div><div class="tot"><span>Total</span><span class="num" id="somme"></span></div><button class="b" type="button" id="payer">Passer commande</button><p id="info" role="status"></p></dialog>`);
  majPanier = () => {
    const n = [...panier.values()].reduce((a, b) => a + b, 0);
    $$('[data-nb]').forEach(e => e.textContent = n);
    $('lignes').innerHTML = [...panier].map(([k, q]) => {
      const [id, opt] = k.split('|'), [nom, px] = CATALOGUE[id];
      return `<div class="art"><img src="img/${id.startsWith('huile') ? 'huile' : id}.webp" alt=""><div><h3>${nom}</h3>${opt ? `<small>Pointure ${opt}</small>` : ''}<div class="qte"><button type="button" data-pas="-1" data-k="${k}" aria-label="Retirer : ${nom}">−</button><output>${q}</output><button type="button" data-pas="1" data-k="${k}" aria-label="Ajouter : ${nom}">+</button></div></div><span class="num">${eur(px * q)}</span></div>`;
    }).join('') || '<p>Votre panier est vide pour le moment.</p>';
    $('somme').textContent = eur([...panier].reduce((s, [k, q]) => s + CATALOGUE[k.split('|')[0]][1] * q, 0));
    document.querySelector('#panier .tot').hidden = $('payer').hidden = !n;
    $('info').textContent = '';
  };
  ajoute = (k, d = 1, ouvre = true) => {
    const q = (panier.get(k) || 0) + d;
    if (q > 0) panier.set(k, q); else panier.delete(k);
    majPanier();
    if (ouvre && !$('panier').open) $('panier').showModal();
  };
  addEventListener('click', e => {
    const b = e.target.closest('button'), d = b ? b.dataset : {};
    if (d.ajoute) ajoute(d.ajoute);
    else if (d.pas) {
      ajoute(d.k, +d.pas, false);
      ($$('#lignes [data-k]').find(x => x.dataset.k === d.k && x.dataset.pas === d.pas) || document.querySelector('#panier [data-ferme]')).focus();
    }
    else if ('panier' in d) $('panier').showModal();
    else if ('ferme' in d) b.closest('dialog').close();
    else if (e.target.matches('dialog')) e.target.close();
  });
  $('payer').onclick = () => { $('info').textContent = "Site de démonstration : la commande s'arrête ici, aucun paiement n'est demandé."; };
  majPanier();
}

/* Groupe de boutons à choix unique */
const choix = (id, quand) => { const g = $(id); g.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; g.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b)); quand(b.dataset.v); }); };
