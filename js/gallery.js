/* Draws the gallery grid from js/gallery-list.js and runs the full-screen viewer. */
(function () {
  var grid = document.getElementById('gallery'), viewer = document.getElementById('viewer');
  var picture = viewer.querySelector('img'), caption = viewer.querySelector('.caption'), count = viewer.querySelector('.count');
  var now = 0, startX = null, startY = 0;

  GALLERY.forEach(function (entry, i) {
    var item = document.createElement('li'), button = document.createElement('button'), img = document.createElement('img'), words = document.createElement('p');
    img.loading = 'lazy';
    img.decoding = 'async';
    img.alt = entry.alt;
    img.src = entry.small || entry.file;
    button.type = 'button';
    button.setAttribute('aria-haspopup', 'dialog');
    button.onclick = function () { show(i); viewer.showModal(); };
    words.textContent = entry.caption;
    button.appendChild(img);
    item.appendChild(button);
    item.appendChild(words);
    grid.appendChild(item);
  });

  function show(i) {
    now = (i + GALLERY.length) % GALLERY.length;
    picture.src = GALLERY[now].file;
    picture.alt = GALLERY[now].alt;
    caption.textContent = GALLERY[now].caption;
    count.textContent = (now + 1) + ' of ' + GALLERY.length;
  }

  viewer.querySelector('.prev').onclick = function () { show(now - 1); };
  viewer.querySelector('.next').onclick = function () { show(now + 1); };
  viewer.querySelector('.close').onclick = function () { viewer.close(); };
  viewer.addEventListener('close', function () { grid.querySelectorAll('button')[now].focus(); });
  viewer.addEventListener('keydown', function (e) { // Escape and Tab are handled by the browser
    if (e.key === 'ArrowLeft') show(now - 1);
    else if (e.key === 'ArrowRight') show(now + 1);
    else if (e.key === 'Home') show(0);
    else if (e.key === 'End') show(GALLERY.length - 1);
    else return;
    e.preventDefault();
  });

  // swipe with one finger; two fingers still zoom
  viewer.addEventListener('touchstart', function (e) {
    startX = e.touches.length === 1 ? e.touches[0].clientX : null;
    startY = e.touches[0].clientY;
  }, { passive: true });
  viewer.addEventListener('touchend', function (e) {
    if (startX === null || (window.visualViewport && visualViewport.scale > 1.05)) return;
    var x = e.changedTouches[0].clientX - startX, y = e.changedTouches[0].clientY - startY;
    startX = null;
    if (Math.abs(x) > 45 && Math.abs(x) > Math.abs(y) * 1.5) show(now + (x < 0 ? 1 : -1));
  });
})();
