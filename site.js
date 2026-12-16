{
  const $ = id => document.getElementById(id);

  // Brick train
  const colors = ['red', 'yellow', 'blue', 'green', 'orange', 'purple'];
  let n = 0;
  const cars = [..."LEO’S BUILDS"].map(c => c === ' ' ? '<i class="gap"></i>' : `<i class="car ${colors[n++ % 6]}">${c}</i>`).join('');
  const set = `<div class="set" aria-hidden="true"><i class="engine"></i>${cars}<i class="engine end"></i></div>`;
  $('train').innerHTML = set.repeat(4);

  // Shape changer
  const order = [2, 1, 4, 5, 3, 6];
  let at = 0;
  const label = () => {
    const name = SHAPES[at];
    $('name').textContent = name || '';
    $('name').hidden = !name;
    $('build').alt = name ? `The eight-piece build as: ${name}` : 'One of the shapes the eight-piece build can make';
  };
  label();
  $('next').addEventListener('click', () => {
    at = (at + 1) % order.length;
    const img = $('build');
    img.classList.remove('flip');
    void img.offsetWidth;
    img.src = `images/build-${order[at]}.webp`;
    img.classList.add('flip');
    label();
    $('count').textContent = `Shape ${at + 1} of the 6 pictured here. Can you find all 15?`;
  });
  order.forEach(i => { new Image().src = `images/build-${i}.webp`; });

  // Shop
  document.querySelectorAll('[data-buy]').forEach(p => {
    const link = SHOP[p.dataset.buy];
    if (!link) return;
    const a = document.createElement('a');
    a.className = 'btn';
    a.href = link;
    a.textContent = 'Buy this tin';
    p.replaceChildren(a);
  });

  // Videos load from YouTube only after someone presses play
  if (/(^|\.)leosbuilds\.com$|\.github\.io$/.test(location.hostname)) {
    $('player').addEventListener('click', e => {
      e.preventDefault();
      const f = document.createElement('iframe');
      f.className = 'player';
      f.src = 'https://www.youtube-nocookie.com/embed/videoseries?list=PLJIePss7FMQ6Ix7Nfac0wmIhgyKb3G-gQ&autoplay=1';
      f.title = "Leo's Builds videos";
      f.allow = 'autoplay; encrypted-media; picture-in-picture';
      f.allowFullscreen = true;
      f.referrerPolicy = 'strict-origin-when-cross-origin';
      $('player').replaceWith(f);
      f.focus();
    });
  }

  // Space crawl runs only while it is on screen
  if ('IntersectionObserver' in window) {
    const watch = new IntersectionObserver(es => es.forEach(e => $('crawl').classList.toggle('run', e.isIntersecting)), { threshold: .2 });
    watch.observe($('about'));
  } else $('crawl').classList.add('run');
}
