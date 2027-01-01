(() => {
  const root = document.documentElement;
  const toggle = document.getElementById('theme');
  const system = matchMedia('(prefers-color-scheme: dark)');
  const read = () => { try { return localStorage.getItem('escai-theme'); } catch { return null; } };
  const setTheme = value => {
    root.dataset.theme = value;
    toggle.textContent = value === 'dark' ? 'Light theme' : 'Dark theme';
  };
  const saved = read();
  setTheme(saved === 'light' || saved === 'dark' ? saved : (system.matches ? 'dark' : 'light'));
  system.addEventListener('change', () => { if (!read()) setTheme(system.matches ? 'dark' : 'light'); });
  toggle.addEventListener('click', () => {
    const next = root.dataset.theme === 'light' ? 'dark' : 'light';
    setTheme(next);
    try { localStorage.setItem('escai-theme', next); } catch {}
  });

  // Illustration: the instrument keeps moving while the console view can be frozen.
  const real = document.getElementById('tool-real');
  const seen = document.getElementById('tool-seen');
  const button = document.getElementById('freeze');
  const note = document.getElementById('freeze-note');
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  let frozen = true, held = 0.1;
  const place = (el, t) => el.setAttribute('transform', `translate(${(t * 118).toFixed(1)} ${(t * 34).toFixed(1)})`);
  const phase = ms => still.matches ? 0.9 : (1 - Math.cos(ms / 1300)) / 2;
  const draw = ms => {
    const t = phase(ms);
    place(real, t);
    place(seen, frozen ? held : t);
    if (!still.matches) requestAnimationFrame(draw);
  };
  button.addEventListener('click', () => {
    frozen = !frozen;
    if (frozen && !still.matches) held = phase(performance.now());
    button.textContent = frozen ? 'Restore the view' : 'Freeze the view';
    note.textContent = frozen
      ? 'The view is frozen. The instrument is still moving.'
      : 'The view is live. Both sides match.';
    if (still.matches) draw(0);
  });
  still.addEventListener('change', () => requestAnimationFrame(draw));
  requestAnimationFrame(draw);
})();
