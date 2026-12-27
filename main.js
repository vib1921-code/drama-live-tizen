(function () {
  var active = false;
  var x = window.innerWidth / 2;
  var y = window.innerHeight / 2;

  var cursor = document.createElement('div');

  cursor.style.cssText =
    'position:fixed;width:22px;height:22px;' +
    'background:white;border:3px solid black;' +
    'border-radius:50%;pointer-events:none;' +
    'z-index:2147483647;display:none;' +
    'transform:translate(-50%,-50%);' +
    'box-shadow:0 0 8px black;';

  document.documentElement.appendChild(cursor);

  function update() {
    x = Math.max(1, Math.min(window.innerWidth - 1, x));
    y = Math.max(1, Math.min(window.innerHeight - 1, y));
    cursor.style.left = x + 'px';
    cursor.style.top = y + 'px';
  }

  window.addEventListener('keydown', function (e) {
    var k = e.keyCode;

    if (k === 404 || e.key === 'ColorF1Green') {
      active = !active;
      cursor.style.display = active ? 'block' : 'none';
      update();
      e.preventDefault();
      e.stopImmediatePropagation();
      return;
    }

    if (!active) return;

    if ([37, 38, 39, 40, 13].indexOf(k) === -1) return;

    e.preventDefault();
    e.stopImmediatePropagation();

    if (k === 37) x -= 25;
    if (k === 38) y -= 25;
    if (k === 39) x += 25;
    if (k === 40) y += 25;

    update();

    if (k === 13) {
      var el = document.elementFromPoint(x, y);

      if (el) {
        if (el.focus) el.focus();

        ['mousedown', 'mouseup', 'click'].forEach(
          function (type) {
            var ev = document.createEvent('MouseEvents');

            ev.initMouseEvent(
              type, true, true, window, 1,
              x, y, x, y,
              false, false, false, false, 0, null
            );

            el.dispatchEvent(ev);
          }
        );
      }
    }
  }, true);
})();
