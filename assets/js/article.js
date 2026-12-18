(() => {
  const body = document.querySelector(".post-body");
  const toc = document.querySelector("[data-toc]");
  const list = document.querySelector("[data-toc-list]");
  const layout = document.querySelector("[data-reading-layout]");
  if (!body || !toc || !list || !layout) return;

  const headings = [...body.querySelectorAll("h2, h3")].filter((heading) => heading.textContent.trim());
  if (!headings.length) return;
  const links = [];
  let sectionList;

  headings.forEach((heading, index) => {
    // Preserve Markdown's generated/custom IDs so existing article links keep working.
    if (!heading.id) {
      const stem = heading.textContent.trim().toLowerCase().replace(/[^\p{L}\p{N}\s-]/gu, "").replace(/\s+/g, "-") || `section-${index + 1}`;
      let id = stem;
      let suffix = 2;
      while (document.getElementById(id)) id = `${stem}-${suffix++}`;
      heading.id = id;
    }
    heading.tabIndex = -1;
    const item = document.createElement("li");
    const link = document.createElement("a");
    link.href = `#${encodeURIComponent(heading.id)}`;
    link.textContent = heading.textContent;
    item.append(link);
    if (heading.tagName === "H3" && sectionList) {
      sectionList.append(item);
    } else {
      list.append(item);
      if (heading.tagName === "H2") {
        sectionList = document.createElement("ol");
        item.append(sectionList);
      }
    }
    link.addEventListener("click", () => {
      // Native anchors handle URL/history/scroll; focus follows keyboard navigation.
      heading.focus({ preventScroll: true });
    });
    links.push(link);
  });

  toc.hidden = false;
  layout.classList.add("has-toc");
  const details = toc.querySelector("details");
  const narrowScreen = window.matchMedia("(max-width: 1000px)");
  const setTocMode = () => { details.open = !narrowScreen.matches; };
  setTocMode();
  narrowScreen.addEventListener("change", setTocMode);

  let scheduled = false;
  let current = -1;
  const updateActive = () => {
    scheduled = false;
    const header = document.querySelector(".site-header");
    const offset = getComputedStyle(header).position === "sticky" ? header.getBoundingClientRect().height + 36 : 36;
    let index = 0;
    headings.forEach((heading, i) => { if (heading.getBoundingClientRect().top <= offset) index = i; });
    if (window.scrollY > 0 && window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2) index = headings.length - 1;
    if (index === current) return;
    current = index;
    links.forEach((link, i) => {
      if (i === index) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
  };
  const scheduleUpdate = () => {
    if (!scheduled) { scheduled = true; requestAnimationFrame(updateActive); }
  };
  window.addEventListener("scroll", scheduleUpdate, { passive: true });
  window.addEventListener("resize", scheduleUpdate, { passive: true });
  window.addEventListener("hashchange", scheduleUpdate);
  // Generated IDs may only become available after the browser's first anchor scroll.
  try {
    const target = document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (target && headings.includes(target)) target.scrollIntoView();
  } catch { /* A malformed fragment must not break the article. */ }
  updateActive();
})();
