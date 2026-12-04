// Individuals / organizations switch on /support/. Without JavaScript both
// panels stay visible and the switch stays hidden. #organizations or
// #individuals in the URL opens that panel.
const tablist = document.querySelector(".audience-switch");

if (tablist) {
  const tabs = [...tablist.querySelectorAll('[role="tab"]')];
  const panels = tabs.map((tab) => document.getElementById(tab.getAttribute("aria-controls")));

  const select = (index, { focus = false, updateHash = false } = {}) => {
    tabs.forEach((tab, i) => {
      const selected = i === index;
      tab.setAttribute("aria-selected", String(selected));
      tab.tabIndex = selected ? 0 : -1;
      tab.classList.toggle("button-outline", !selected);
      panels[i].hidden = !selected;
    });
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

  const fromHash = tabs.findIndex((tab) => `#${tab.id.replace("tab-", "")}` === location.hash);
  select(fromHash === -1 ? 0 : fromHash);
  tablist.hidden = false;
}
