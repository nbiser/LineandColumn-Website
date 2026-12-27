/* Runs on every page: the menu, the social links and the battle videos. */
(function () {
  /* menu on small screens */
  var menu = document.getElementById('menu'), menuButton = document.getElementById('menu-button');
  function open(yes) { menu.classList.toggle('open', yes); menuButton.setAttribute('aria-expanded', yes); }
  menuButton.onclick = function () { open(!menu.classList.contains('open')); };
  menu.addEventListener('click', function (e) { if (e.target.closest('a')) open(false); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && menu.classList.contains('open')) { open(false); menuButton.focus(); }
  });

  /* social links, from js/social-links.js */
  document.querySelectorAll('.social').forEach(function (list) {
    list.textContent = '';
    Object.keys(SOCIAL_LINKS).forEach(function (name) {
      var item = document.createElement('li'), address = SOCIAL_LINKS[name];
      if (address) {
        var link = document.createElement('a');
        link.href = address;
        link.textContent = name;
        item.appendChild(link);
      } else {
        var soon = document.createElement('small');
        soon.textContent = '(coming soon)';
        item.append(name + ' ', soon);
      }
      list.appendChild(item);
    });
  });

  /* Battle videos. Fades between the clips in turn; each one loads only when it is nearly needed.
     Visitors with reduced motion or data saving turned on keep the still picture unless they press play. */
  var hero = document.getElementById('battle'), button = document.getElementById('pause');
  var clips = ['field', 'desert', 'snow'], FADE = 1.6;
  var shape = matchMedia('(max-width:700px)').matches ? 'phone' : 'wide';
  var reduced = matchMedia('(prefers-reduced-motion:reduce)');
  var players = [], now = -1;
  var stopped = reduced.matches || !!(navigator.connection && navigator.connection.saveData) || remembered() === 'yes';

  // Remembers "paused" until the tab closes, so the next page stays paused too.
  function remembered() { try { return sessionStorage.getItem('paused'); } catch (e) { return null; } }
  function remember() { try { sessionStorage.setItem('paused', stopped ? 'yes' : 'no'); } catch (e) {} }

  function player(i) {
    if (players[i]) return players[i];
    var v = document.createElement('video');
    v.muted = true; v.playsInline = true; v.preload = 'auto';
    v.setAttribute('playsinline', ''); v.setAttribute('muted', ''); v.setAttribute('aria-hidden', 'true');
    [['webm', 'video/webm; codecs="av01.0.08M.08"'], ['mp4', 'video/mp4']].forEach(function (t) {
      var s = document.createElement('source');
      s.src = 'video/' + clips[i] + '-' + shape + '.' + t[0]; s.type = t[1];
      v.appendChild(s);
    });
    v.addEventListener('timeupdate', function () {
      if (i !== now || stopped || !v.duration) return;
      if (v.currentTime > 5) player((i + 1) % clips.length);
      if (v.duration - v.currentTime < FADE) show((i + 1) % clips.length);
    });
    hero.appendChild(v);
    return players[i] = v;
  }
  function show(i) {
    var v = player(i), old = players[now];
    now = i; v.currentTime = 0;
    v.play().then(function () {
      v.classList.add('on');
      if (old && old !== v) old.classList.remove('on');
    }).catch(function () {}); // if the browser will not play it, the picture stays
  }
  function label() {
    button.querySelector('.state').textContent = stopped ? 'Play' : 'Pause';
  }
  function set(stop) {
    stopped = stop; label();
    if (stopped) players.forEach(function (v) { v.pause(); });
    else if (now < 0) show(clips.indexOf(hero.dataset.start));
    else players[now].play().then(function () { players[now].classList.add('on'); }).catch(function () {});
  }
  button.onclick = function () { set(!stopped); remember(); };
  reduced.addEventListener('change', function () { if (reduced.matches) set(true); });
  button.hidden = false; label();
  // the page itself loads first, then the video
  function start() { if (!stopped && now < 0) show(clips.indexOf(hero.dataset.start)); }
  if (document.readyState === 'complete') start(); else addEventListener('load', start);
})();
