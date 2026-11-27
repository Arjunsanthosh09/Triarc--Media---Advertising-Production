(function () {
  'use strict';
  var grid = document.getElementById('filmsGrid');
  var header = document.getElementById('filmsHeader');
  var section = document.getElementById('work');
  if (!grid || !section) return;

  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  var tiles = [];
  var ticking = false;

  function clamp(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }
  function ease(t) { return 1 - Math.pow(1 - t, 3); }   // easeOutCubic

  /* ---- add the helper layers + hover tilt to each tile ---- */
  function prep(tile) {
    if (tile.dataset.fx) return;
    tile.dataset.fx = '1';
    var inner = tile.querySelector('.tile-inner') || tile;

    var glare = document.createElement('span'); glare.className = 'fx-glare';
    var flash = document.createElement('span'); flash.className = 'fx-flash';
    inner.appendChild(glare); inner.appendChild(flash);

    if (!reduce) tile.classList.add('fx-s');
    tiles.push(tile);

    if (fine && !reduce) {
      var raf = 0;
      tile.addEventListener('mousemove', function (ev) {
        if (raf) return;
        raf = requestAnimationFrame(function () {
          raf = 0;
          var r = tile.getBoundingClientRect();
          var nx = (ev.clientX - r.left) / r.width;
          var ny = (ev.clientY - r.top) / r.height;
          tile.classList.remove('fx-reset');
          tile.style.setProperty('--fx-ry', ((nx - .5) * 12).toFixed(2) + 'deg');
          tile.style.setProperty('--fx-rx', ((.5 - ny) * 10).toFixed(2) + 'deg');
          tile.style.setProperty('--gx', (nx * 100) + '%');
          tile.style.setProperty('--gy', (ny * 100) + '%');
        });
      });
      tile.addEventListener('mouseleave', function () {
        tile.classList.add('fx-reset');
        tile.style.setProperty('--fx-rx', '0deg');
        tile.style.setProperty('--fx-ry', '0deg');
      });
    }
  }

  /* ---- scroll-linked update: runs on every scroll frame ---- */
  function update() {
    ticking = false;
    var vh = window.innerHeight;
    var sr = section.getBoundingClientRect();

    // skip all work when the section is far off screen
    if (sr.bottom < -200 || sr.top > vh + 200) return;

    // overall section progress (0 = entering, 1 = leaving)
    var prog = clamp((vh - sr.top) / (vh + sr.height));
    section.style.setProperty('--fx-prog', prog.toFixed(3));
    section.style.setProperty('--fx-scroll', (-sr.top * .35).toFixed(1));
    section.style.setProperty('--fx-drift', (prog * 2 - 1).toFixed(3));

    if (reduce) return;

    // header
    if (header) {
      var hr = header.getBoundingClientRect();
      var hp = ease(clamp((vh * .98 - hr.top) / (vh * .4)));
      header.style.setProperty('--hp', hp.toFixed(3));
    }

    // tiles
    for (var i = 0; i < tiles.length; i++) {
      var t = tiles[i];
      var r = t.getBoundingClientRect();
      if (r.bottom < -100 || r.top > vh + 100) continue;   // off screen

      var col = Array.prototype.indexOf.call(t.parentNode.children, t);
      var start = vh * 1.0 - col * 36;                      // stagger across the row
      var p = ease(clamp((start - r.top) / (vh * .42)));
      var out = clamp(r.bottom / (vh * .22));               // soft fade at the top edge
      var bell = 1 - Math.abs(p * 2 - 1);                   // flash peaks mid-landing

      t.style.setProperty('--p', p.toFixed(3));
      t.style.setProperty('--o', (p * (.35 + .65 * out)).toFixed(3));
      t.style.setProperty('--bell', (bell > .02 && p < .98 ? bell : 0).toFixed(3));
    }
  }

  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(update);
  }

  function scan() {
    var before = tiles.length;
    grid.querySelectorAll('.tile').forEach(prep);
    if (tiles.length !== before) onScroll();
  }

  scan();
  // films.js may build the tiles after load
  new MutationObserver(scan).observe(grid, { childList: true, subtree: true });
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', onScroll);
  update();
})();