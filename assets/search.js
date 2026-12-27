(() => {
  const field = document.querySelector(".search input");
  const posts = document.querySelector("#posts");
  const results = document.querySelector("#results");
  const heading = document.querySelector(".listing");
  const initial = heading.textContent;
  const entries = Array.from(results.children, row => ({
    row, text: (row.querySelector("a").textContent + " " + row.dataset.keywords).toLowerCase()
  }));

  function search() {
    const query = field.value.trim().toLowerCase();
    posts.hidden = !!query;
    results.hidden = !query;
    if (!query) {
      heading.textContent = initial;
      return;
    }
    const words = query.split(/\s+/);
    let count = 0;
    for (const {row, text} of entries) {
      row.hidden = !words.every(word => text.includes(word));
      if (!row.hidden) count++;
    }
    heading.textContent = count ? count + (count === 1 ? " result" : " results") : "No matching posts";
  }
  field.parentElement.hidden = false;
  field.addEventListener("input", search);
  window.addEventListener("pageshow", search);
})();
