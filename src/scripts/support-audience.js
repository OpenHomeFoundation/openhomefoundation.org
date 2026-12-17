// Individuals / organizations switch on /support/. Without JavaScript both
// panels stay visible and the switch's band stays hidden. The band takes the
// selected panel's background through data-audience. #organizations or
// #individuals in the URL opens that panel; a link to anything inside a panel
// (like #donate) opens that panel and scrolls to it.
const tablist = document.querySelector(".audience-switch");
const band = tablist?.closest("section");

if (tablist) {
  const tabs = [...tablist.querySelectorAll('[role="tab"]')];
  const panels = tabs.map((tab) => document.getElementById(tab.getAttribute("aria-controls")));

  const select = (index, { focus = false, updateHash = false } = {}) => {
    tabs.forEach((tab, i) => {
      const selected = i === index;
      tab.setAttribute("aria-selected", String(selected));
      tab.tabIndex = selected ? 0 : -1;
      panels[i].hidden = !selected;
    });
    band.dataset.audience = tabs[index].id.replace("tab-", "");
    if (focus) tabs[index].focus();
    if (updateHash) history.replaceState(null, "", `#${tabs[index].id.replace("tab-", "")}`);
  };

  tabs.forEach((tab, i) => {
    tab.addEventListener("click", () => select(i, { updateHash: true }));
    tab.addEventListener("keydown", (e) => {
      const keys = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 };
      let next;
      if (e.key in keys) next = (i + keys[e.key] + tabs.length) % tabs.length;
      else if (e.key === "Home") next = 0;
      else if (e.key === "End") next = tabs.length - 1;
      else return;
      e.preventDefault();
      select(next, { focus: true, updateHash: true });
    });
  });

  // Which tab a hash belongs to: a tab's own name, or an element in its panel.
  const tabForHash = (hash) => {
    const byName = tabs.findIndex((tab) => `#${tab.id.replace("tab-", "")}` === hash);
    if (byName !== -1) return { index: byName };
    const target = hash.length > 1 && document.getElementById(decodeURIComponent(hash.slice(1)));
    const index = target ? panels.findIndex((panel) => panel.contains(target)) : -1;
    return index === -1 ? null : { index, target };
  };

  const openHash = () => {
    const match = tabForHash(location.hash);
    if (!match) return;
    select(match.index);
    match.target?.scrollIntoView();
  };

  const initial = tabForHash(location.hash);
  select(initial ? initial.index : 0);
  band.hidden = false;
  initial?.target?.scrollIntoView();
  window.addEventListener("hashchange", openHash);
}
