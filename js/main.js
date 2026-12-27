// Force scroll to top on page reload
window.addEventListener("beforeunload", () => {
  window.scrollTo(0, 0);
});

// Automatically show the expanded IPM description
document.addEventListener(
  "toggle",
  (event) => {
    const panel = event.target;

    if (panel.matches?.('article[aria-labelledby="ipm-title"] details[open]')) {
      panel.scrollIntoView({
        behavior: "instant",
        block: "nearest",
      });
    }
  },
  true,
);
