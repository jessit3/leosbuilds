{
  // Checkout links come from shop.js
  document.querySelectorAll('[data-guide]').forEach(p => {
    const links = GUIDES[p.dataset.guide] || {};
    if (!links.gbp) return;
    const make = (href, text, cls) => {
      const a = document.createElement('a');
      a.className = cls;
      a.href = href;
      a.target = '_blank';
      a.rel = 'noopener';
      a.textContent = text;
      return a;
    };
    const kids = [make(links.gbp, 'Buy for £3', 'btn')];
    if (links.usd) kids.push(make(links.usd, 'Buy for $4', 'btn sky'));
    p.classList.add('guide-links');
    p.replaceChildren(...kids);
  });

  // Piece checker: each tick box's value is how many of that piece the build needs
  document.querySelectorAll('.pieces').forEach(box => {
    const total = Number(box.dataset.total);
    const tally = box.querySelector('.tally');
    const show = () => {
      const have = [...box.querySelectorAll('input:checked')].reduce((n, i) => n + Number(i.value), 0);
      tally.textContent = have === total ? `You've got all ${total}. Time to build!` : have ? `${have} of ${total} pieces found` : '';
    };
    box.addEventListener('change', show);
    show(); // browsers can restore ticks on reload
  });
}
