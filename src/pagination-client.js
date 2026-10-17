export const paginationClient = String.raw`
function createPagination(container, label, navigate) {
  const nav = element("nav", undefined, "pagination");
  nav.setAttribute("aria-label", label + " pagination");
  const summary = element("span", "Loading…", "pagination-summary");
  summary.setAttribute("role", "status");
  const controls = element("div", undefined, "pagination-controls");
  nav.append(summary, controls);
  container.append(nav);
  let data = { page: 1, total_pages: 1, limit: 20, total: 0 }, loading = false;
  function render(next = data) {
    data = next;
    const focused = controls.contains(document.activeElement) ? document.activeElement.dataset.pageKey : null;
    const first = data.total ? (data.page - 1) * data.limit + 1 : 0;
    const last = Math.min(data.page * data.limit, data.total);
    summary.textContent = first + "–" + last + " of " + data.total;
    const buttons = [];
    function button(text, page, key, disabled = false) {
      const node = element("button", text);
      node.type = "button";
      node.dataset.pageKey = key;
      node.disabled = disabled || loading;
      node.setAttribute("aria-label", label + ": " + (key === "previous" ? "previous page" : key === "next" ? "next page" : "page " + page));
      if (key === String(data.page)) node.setAttribute("aria-current", "page");
      node.addEventListener("click", () => { if (page !== data.page) navigate(page); });
      buttons.push(node);
    }
    button("Previous", data.page - 1, "previous", data.page === 1);
    const pages = new Set([1, data.total_pages, data.page - 1, data.page, data.page + 1]);
    let previous = 0;
    for (const page of [...pages].filter(n => n >= 1 && n <= data.total_pages).sort((a, b) => a - b)) {
      if (page - previous > 1) buttons.push(element("span", "…", "pagination-gap"));
      button(String(page), page, String(page));
      previous = page;
    }
    button("Next", data.page + 1, "next", data.page === data.total_pages);
    controls.replaceChildren(...buttons);
    if (focused && !loading) {
      const target = buttons.find(node => node.dataset.pageKey === focused && !node.disabled) ||
        buttons.find(node => node.dataset.pageKey === String(data.page));
      target?.focus({ preventScroll: true });
    }
  }
  return {
    get page() { return data.page; },
    render,
    reset() { render({ page: 1, total_pages: 1, limit: 20, total: 0 }); },
    setLoading(value) {
      loading = value;
      nav.setAttribute("aria-busy", String(value));
      // Keep the focused button in the DOM while a request is pending.
      for (const node of controls.querySelectorAll("button")) {
        const key = node.dataset.pageKey;
        node.disabled = value || (key === "previous" && data.page === 1) ||
          (key === "next" && data.page === data.total_pages);
      }
    },
  };
}
`;
