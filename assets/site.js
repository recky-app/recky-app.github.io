'use strict';
// Direct links and the address remain usable without JavaScript.
const watch = document.getElementById('watch');
const film = document.getElementById('film');
if (watch && film && typeof film.showModal === 'function') {
  const video = film.querySelector('video');
  watch.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    film.showModal();
    video.play().catch(() => { /* Native controls are still available. */ });
  });
  film.querySelector('button').addEventListener('click', () => film.close());
  film.addEventListener('click', event => {
    if (event.target === film) film.close();
  });
  film.addEventListener('close', () => {
    video.pause();
    video.currentTime = 0;
    watch.focus({preventScroll:true});
  });
}
const copy = document.getElementById('copy');
if (copy) {
  const email = document.getElementById('address');
  const msg = document.getElementById('msg');
  const ja = document.documentElement.lang === 'ja';
  copy.hidden = false;
  copy.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(email.textContent);
      msg.textContent = ja ? 'アドレスをコピーしました。' : 'Email address copied.';
    } catch {
      const selection = window.getSelection();
      const range = document.createRange();
      range.selectNodeContents(email);
      selection.removeAllRanges();
      selection.addRange(range);
      msg.textContent = ja ? '選択したアドレスをコピーしてください。' : 'Copy the selected address.';
    }
  });
}

// This page contains a fixed example. No data is entered or saved.
const control = document.querySelector('.switch');
if (control) {
  const options = [...control.querySelectorAll('button')];
  const panels = options.map(button => document.getElementById(button.getAttribute('aria-controls')));
  function choose(index) {
    options.forEach((button, i) => {
      button.setAttribute('aria-pressed', String(i === index));
      panels[i].hidden = i !== index;
    });
  }
  if (panels.every(Boolean)) {
    options.forEach((button, index) => button.addEventListener('click', () => choose(index)));
    choose(0);
    control.hidden = false;
  }
}
