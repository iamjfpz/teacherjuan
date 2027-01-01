const backLink = document.querySelector('[data-back]');
(() => {
  const nav = backLink?.closest('.site-path');
  if (!nav) return;
  const root = new URL('../../', document.currentScript.src);
  const page = location.pathname.slice(root.pathname.length);
  const lang = /^(spanish\/|games\/gira)/.test(page) ? 'es'
    : page.startsWith('french/') ? 'fr' : page.startsWith('portuguese/') ? 'pt' : 'en';
  const [name, position, back, home] = {
    es: ['Don Alonso', '0% 100%', 'Atrás', 'Inicio'],
    en: ['Cheeky Monkey', '100% 0%', 'Back', 'Home'],
    fr: ['Gaston', '50% 100%', 'Retour', 'Accueil'],
    pt: ['Luzia', '100% 100%', 'Voltar', 'Início']
  }[lang];
  const guide = document.createElement('a');
  guide.href = new URL('#' + lang, root);

  guide.ariaLabel = name;
  guide.style.cssText = 'background:transparent url(' + new URL('lounge/friends.webp',root) + ') ' + position + ' / 300% 200% no-repeat;width:54px;height:54px;padding:0;align-self:center;border-radius:0';
  if (lang === 'en') {
    guide.style.backgroundImage = 'url(' + new URL('guests/cheeky.webp',root) + ')';
    guide.style.backgroundSize = 'contain';
  }
  const start = nav.querySelector('a:last-child');
  if (!start || start === backLink) return;
  start.href = new URL('#welcome/' + lang, root);
  start.textContent = '⌂ ' + home;
  start.ariaLabel = home;
  backLink.textContent = '← ' + back;
  backLink.ariaLabel = back;
  nav.insertBefore(guide,start);
  if (backLink.href === root.href) backLink.href = guide.href;
})();
if (document.referrer && new URL(document.referrer).origin === location.origin && history.length > 1) {
  backLink.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    history.back();
  });
}
