(function () {
  var selected = null;

  function items() {
    return Array.prototype.slice.call(
      document.querySelectorAll(
        'button, a, input, select, [role="button"], [tabindex]'
      )
    ).filter(function (el) {
      return el.getBoundingClientRect().width > 0 &&
             el.getBoundingClientRect().height > 0 &&
             !el.disabled;
    });
  }

  function focusItem(el) {
    if (!el) return;
    if (selected) selected.style.outline = '';
    selected = el;
    el.style.outline = '3px solid #00ff88';
    el.focus();
    el.scrollIntoView({ block: 'nearest' });
  }

  document.addEventListener('keydown', function (e) {
    var list = items();
    if (!list.length) return;

    var i = list.indexOf(selected);
    var key = e.keyCode;

    if (key === 37 || key === 38) {
      e.preventDefault();
      focusItem(list[Math.max(0, i - 1)]);
    }

    if (key === 39 || key === 40) {
      e.preventDefault();
      focusItem(list[(i + 1) % list.length]);
    }

    if (key === 13 && selected) {
      e.preventDefault();
      selected.click();
    }

    if (key === 404) {
      focusItem(list[0]);
    }
  }, true);
})();
