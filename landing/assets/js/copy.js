document.querySelectorAll('[data-copy]').forEach(function (button) {
  button.addEventListener('click', function () {
    navigator.clipboard.writeText(button.dataset.copy).then(function () {
      var label = button.querySelector('[data-copy-label]');
      label.textContent = 'Copied';
      window.setTimeout(function () { label.textContent = 'Copy'; }, 1800);
    });
  });
});
