(() => {
  const list = document.getElementById('publications');
  if (!list) return;
  const tabs = list.querySelector('.tabs');
  const papers = [...list.querySelectorAll('.paper')];
  function filter(topic) {
    for (const button of tabs.children) {
      button.setAttribute('aria-pressed', String(button.dataset.topic === topic));
    }
    for (const paper of papers) paper.hidden = topic !== '' && topic !== paper.dataset.topic;
  }
  tabs.hidden = false;
  tabs.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (button) filter(button.dataset.topic);
  });
  window.addEventListener('hashchange', () => {
    const target = papers.find(paper => '#' + paper.id === location.hash);
    if (!target?.hidden) return;
    filter('');
    target.scrollIntoView();
  });

  const dialog = list.querySelector('.figure-view');
  for (const link of list.querySelectorAll('.diagram')) {
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      const img = link.querySelector('img');
      dialog.querySelector('img').src = img.src;
      dialog.querySelector('img').alt = img.alt;
      dialog.querySelector('h3').textContent = link.closest('.paper').dataset.topic + ' · 方法示意图';
      dialog.querySelector('p').textContent = img.alt + '。';
      dialog.showModal();
    });
  }
  dialog.addEventListener('click', event => {
    if (event.target === dialog && !dialog.matches(':hover')) dialog.close();
  });

  for (const button of list.querySelectorAll('[data-cite]')) {
    if (!navigator.clipboard?.writeText) continue;
    button.hidden = false;
    const source = button.parentElement.querySelector('[data-bib]');
    const status = button.nextElementSibling;
    button.addEventListener('click', async () => {
      button.disabled = true;
      status.textContent = '正在读取引用…';
      try {
        const response = await fetch(source.href, {signal: AbortSignal.timeout(9000)});
        if (!response.ok) throw new Error();
        const citation = (await response.text()).trim();
        if (!/^@article\s*\{/i.test(citation)) throw new Error();
        await navigator.clipboard.writeText(citation);
        status.textContent = '已复制';
      } catch {
        status.textContent = '请打开「引用信息」手动复制。';
      } finally {
        button.disabled = false;
      }
    });
  }
})();
