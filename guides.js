{
  // Checkout links come from shop.js
  document.querySelectorAll('[data-guide]').forEach(p => {
    const link = GUIDES[p.dataset.guide];
    if (!link) return;
    const a = document.createElement('a');
    a.className = 'btn';
    a.href = link;
    a.textContent = 'Buy the guide';
    p.replaceChildren(a);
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
