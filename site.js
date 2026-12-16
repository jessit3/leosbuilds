{
  const $ = id => document.getElementById(id);

  // Brick train
  const colors = ['red', 'yellow', 'blue', 'green', 'orange', 'purple'];
  let n = 0;
  const cars = [..."LEO’S BUILDS"].map(c => c === ' ' ? '<i class="gap"></i>' : `<i class="car ${colors[n++ % 6]}">${c}</i>`).join('');
  const set = `<div class="set" aria-hidden="true"><i class="engine"></i>${cars}<i class="engine end"></i></div>`;
  $('train').innerHTML = set.repeat(4);

  // Shape changer (names and lines are Leo's)
  const shapes = [
    ['car', 'Car', 'Vroom vroom!'],
    ['catamaran', 'Catamaran', 'The colors of your pieces might vary.'],
    ['tank', 'Tank', "That's a turret sticking up in the middle!"],
    ['snake', 'Snake', 'Sssssss...'],
    ['tow', 'Tow Truck', 'Zoom zoom!'],
    ['steam', 'Steamship', 'Nice and slow.'],
    ['kart', 'Go Kart', 'Or bumper car!'],
    ['cruise', 'Cruise Ship', 'Or an ocean liner.'],
    ['fire', 'Fire Engine', 'Use your imagination!'],
    ['tug', 'Tug Boat', 'Small scale, of course.'],
    ['jet', 'Jet Ski', 'Also known as a wave runner.'],
    ['battleship', 'Battleship', 'Hit or miss?'],
    ['sports', 'Sports Car', 'Can you make this super fast?']
  ];
  let at = 0;
  $('next').addEventListener('click', () => {
    at = (at + 1) % shapes.length;
    const [file, name, line] = shapes[at];
    const img = $('build');
    img.classList.remove('flip');
    void img.offsetWidth;
    img.src = `images/shape-${file}.webp`;
    img.alt = `The eight-piece build as: ${name}`;
    img.classList.add('flip');
    $('name').textContent = name;
    $('count').textContent = line;
    new Image().src = `images/shape-${shapes[(at + 1) % shapes.length][0]}.webp`;
  });
  new Image().src = `images/shape-${shapes[1][0]}.webp`;

  // Shop
  document.querySelectorAll('[data-buy]').forEach(p => {
    const links = SHOP[p.dataset.buy] || {};
    if (!links.post) return;
    const make = (href, text, cls) => {
      const a = document.createElement('a');
      a.className = cls;
      a.href = href;
      a.textContent = text;
      return a;
    };
    const kids = [make(links.post, 'Buy with UK post (£12)', 'btn')];
    if (links.pickup) kids.push(make(links.pickup, 'Pick up in Thanet (£10)', 'btn sky'));
    p.classList.add('buy-links');
    p.replaceChildren(...kids);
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
