(() => {
  const root = document.documentElement;
  const theme = document.querySelector('.theme');
  const setTheme = dark => {
    root.dataset.theme = dark ? 'dark' : 'light';
    theme.setAttribute('aria-pressed', String(dark));
  };
  setTheme(root.dataset.theme === 'dark');
  theme.addEventListener('click', () => {
    setTheme(root.dataset.theme !== 'dark');
    try { localStorage.setItem('tan-theme', root.dataset.theme); } catch {}
  });

  const intro = document.querySelector('#intro');
  if (intro) {
    const open = document.querySelector('.intro-button');
    open.hidden = false;
    open.addEventListener('click', () => intro.showModal());
    intro.addEventListener('click', event => {
      const box = intro.getBoundingClientRect();
      if (event.target === intro && (event.clientX < box.left || event.clientX > box.right ||
          event.clientY < box.top || event.clientY > box.bottom)) intro.close();
    });
    const copy = document.querySelector('.copy');
    let reset;
    copy.addEventListener('click', async () => {
      const status = copy.nextElementSibling;
      try {
        await navigator.clipboard.writeText(copy.dataset.copy);
        status.textContent = '已复制昵称';
      } catch {
        status.textContent = copy.dataset.copy;
      }
      clearTimeout(reset);
      reset = setTimeout(() => { status.textContent = ''; }, 2400);
    });
  }

  const tabs = document.querySelector('.notebook .tabs');
  if (tabs) {
    tabs.hidden = false;
    const entries = [...document.querySelectorAll('.notebook [data-kind]')];
    const buttons = [...tabs.querySelectorAll('button')];
    const empty = document.querySelector('.notebook .empty');
    for (const button of buttons) {
      button.addEventListener('click', () => {
        const track = button.dataset.track;
        for (const b of buttons) b.setAttribute('aria-pressed', String(b === button));
        for (const entry of entries) entry.hidden = track !== 'all' && entry.dataset.kind !== track;
        empty.hidden = entries.some(item => item.classList.contains('post-item') && !item.hidden);
      });
    }
  }

  const categories = document.querySelector('[data-categories]');
  if (categories) {
    const links = [...document.querySelectorAll('.division-index a')];
    const sections = [...categories.querySelectorAll('.category')];
    const sync = () => {
      const selected = links.find(link => link.hash === location.hash) || links[0];
      for (const link of links) {
        if (link === selected) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      }
      for (const section of sections) {
        section.hidden = selected.hash ? selected.hash !== '#' + section.id : !section.querySelector('.post-item');
      }
      const empty = categories.querySelector(':scope > .empty');
      if (empty) empty.hidden = Boolean(selected.hash);
    };
    sync();
    window.addEventListener('hashchange', sync);
  }
})();
