(() => {
  const input = document.querySelector("[data-search]");
  const items = [...document.querySelectorAll("[data-post]")];
  const buttons = [...document.querySelectorAll("[data-filter]")];
  const count = document.querySelector("[data-count]");
  const list = document.querySelector("[data-archive]");
  const groups = [...document.querySelectorAll("[data-archive-group]")];
  if (!input) return;

  const knownTracks = buttons.map((button) => button.dataset.filter);
  const readTrack = () => knownTracks.includes(location.hash.slice(1)) ? location.hash.slice(1) : "all";
  let track = readTrack();
  const normalize = (value) => value.normalize("NFKC").toLocaleLowerCase();
  const searchable = new Map(items.map((item) => [item, normalize(`${item.textContent} ${item.dataset.searchText || ""}`)]));

  const update = () => {
    const query = normalize(input.value.trim());
    let visible = 0;
    for (const item of items) {
      const matchesTrack = track === "all" || item.dataset.track === track;
      const matchesQuery = !query || searchable.get(item).includes(query);
      item.hidden = !(matchesTrack && matchesQuery);
      if (!item.hidden) visible += 1;
    }
    buttons.forEach((button) => {
      const selected = button.dataset.filter === track;
      button.classList.toggle("active", selected);
      button.setAttribute("aria-pressed", String(selected));
    });
    for (const group of groups) {
      const matched = [...group.querySelectorAll("[data-post]")].filter((item) => !item.hidden).length;
      group.hidden = matched === 0;
      const groupCount = group.querySelector("[data-group-count]");
      if (groupCount) groupCount.textContent = `${matched} 篇`;
    }
    if (count) count.textContent = `${visible} / ${items.length} 篇`;
    if (list) list.hidden = visible === 0;
  };

  buttons.forEach((button) => button.addEventListener("click", () => {
    track = button.dataset.filter;
    history.replaceState(null, "", `#${track}`);
    update();
  }));
  input.addEventListener("input", update);
  window.addEventListener("hashchange", () => { track = readTrack(); update(); });
  update();
})();
