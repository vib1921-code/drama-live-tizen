(function () {
  // Remote pointer diagnostic v1.0.2.
  if (window.__dramaRemote102) return;
  window.__dramaRemote102 = true;
  var active = true;
  var x = window.innerWidth / 2;
  var y = window.innerHeight / 2;
  var cursor = document.createElement('div');
  cursor.id = 'drama-remote-cursor';
  cursor.style.cssText = 'position:fixed;width:24px;height:24px;' +
    'background:white;border:3px solid black;border-radius:50%;' +
    'pointer-events:none;z-index:2147483647;display:block;' +
    'transform:translate(-50%,-50%);box-shadow:0 0 8px black;';

  var status = document.createElement('div');
  status.textContent = 'REMOTE 1.0.2 READY';
  status.style.cssText = 'position:fixed!important;top:14px!important;left:14px!important;z-index:2147483647!important;background:#111!important;color:#fff!important;padding:8px 14px!important;font:18px sans-serif!important;pointer-events:none!important;';
  var statusUntil = Date.now() + 15000;
  function update() {
    x = Math.max(1, Math.min(window.innerWidth - 1, x));
    y = Math.max(1, Math.min(window.innerHeight - 1, y));
    cursor.style.left = x + 'px';
    cursor.style.top = y + 'px';
    cursor.style.display = active ? 'block' : 'none';
  }

  function mount() {
    var root = document.body || document.documentElement;
    if (!root) return;
    if (cursor.parentNode !== root) root.appendChild(cursor);
    if (Date.now() < statusUntil) {
      if (status.parentNode !== root) root.appendChild(status);
    } else if (status.parentNode) status.parentNode.removeChild(status);
    update();
  }

  mount();
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mount);
  }
  window.addEventListener('resize', update);
  window.addEventListener('load', mount);
  setInterval(mount, 500);

  function selectAtCursor() {
    var el = document.elementFromPoint(x, y);
    if (!el) return;
    var target = el;
    while (target && target !== document.documentElement) {
      if (/^(A|BUTTON|INPUT|SELECT|TEXTAREA|LABEL)$/.test(target.tagName) ||
          target.getAttribute('role') === 'button' ||
          target.hasAttribute('tabindex')) break;
      target = target.parentElement;
    }
    if (target && target !== document.documentElement && target.focus) {
      try { target.focus(); } catch (err) {}
    }
    ['mousedown', 'mouseup', 'click'].forEach(function (type) {
      var ev = document.createEvent('MouseEvents');
      ev.initMouseEvent(type, true, true, window, 1,
        x, y, x, y, false, false, false, false, 0, null);
      el.dispatchEvent(ev);
    });
  }

  window.addEventListener('keydown', function (e) {
    var k = e.keyCode || e.which;
    var key = e.key || '';
    if (k === 404 || key === 'ColorF1Green') {
      active = !active;
      mount();
      e.preventDefault();
      e.stopImmediatePropagation();
      return;
    }
    if (!active) return;
    var left = k === 37 || key === 'ArrowLeft' || key === 'Left';
    var up = k === 38 || key === 'ArrowUp' || key === 'Up';
    var right = k === 39 || key === 'ArrowRight' || key === 'Right';
    var down = k === 40 || key === 'ArrowDown' || key === 'Down';
    var ok = k === 13 || key === 'Enter' || key === 'OK' || key === 'Select';
    if (!(left || up || right || down || ok)) return;
    status.textContent = 'REMOTE KEY ' + (key || k);
    statusUntil = Date.now() + 2500;
    e.preventDefault();
    e.stopImmediatePropagation();
    if (left) x -= 35;
    if (up) y -= 35;
    if (right) x += 35;
    if (down) y += 35;
    mount();
    if (ok && !e.repeat) selectAtCursor();
  }, true);
})();
