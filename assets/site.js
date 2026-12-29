(() => {
  const nav = document.querySelector(".nav");
  const pages = document.querySelector("#pages");
  const menu = document.querySelector(".menu");
  const jobs = document.querySelector(".jobs button");
  const employers = document.querySelector("#employers");
  const small = matchMedia("(max-width: 920px)");

  function toggle(button, panel, open) {
    button.setAttribute("aria-expanded", String(open));
    panel.hidden = !open;
  }

  function closeMenus() {
    toggle(jobs, employers, false);
    toggle(menu, pages, !small.matches);
  }

  function resizeMenu() {
    menu.hidden = !small.matches;
    closeMenus();
  }

  jobs.hidden = false;
  resizeMenu();
  nav.classList.add("ready");
  small.addEventListener("change", resizeMenu);
  menu.addEventListener("click", () => {
    toggle(jobs, employers, false);
    toggle(menu, pages, pages.hidden);
  });
  jobs.addEventListener("click", () => toggle(jobs, employers, employers.hidden));
  document.addEventListener("click", (event) => {
    if (!nav.contains(event.target) || event.target.closest("a")) closeMenus();
    else if (!event.target.closest(".jobs")) toggle(jobs, employers, false);
  });
  document.addEventListener("focusin", (event) => {
    if (!nav.contains(event.target)) closeMenus();
    else if (!event.target.closest(".jobs")) toggle(jobs, employers, false);
  });
  nav.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      if (!employers.hidden) {
        toggle(jobs, employers, false);
        jobs.focus();
      } else if (small.matches && !pages.hidden) {
        closeMenus();
        menu.focus();
      }
    }
    if (event.target === jobs && event.key === "ArrowDown") {
      event.preventDefault();
      toggle(jobs, employers, true);
      employers.querySelector("a").focus();
    }
  });
  window.addEventListener("pageshow", closeMenus);

  const copy = document.querySelector("[data-copy]");
  if (copy && navigator.clipboard) {
    const address = document.querySelector(".connect a");
    const message = document.querySelector(".status");
    copy.hidden = false;
    copy.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(address.textContent.trim());
        message.textContent = "Email address copied.";
      } catch {
        const range = document.createRange();
        range.selectNodeContents(address);
        const selection = getSelection();
        selection.removeAllRanges();
        selection.addRange(range);
        message.textContent = "Email selected. Use Copy to save it.";
      }
    });
  }
})();
