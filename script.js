document.addEventListener("DOMContentLoaded", () => {
  const buttons = document.querySelectorAll("nav button");
  const items = document.querySelectorAll(".gallery-item");

  buttons.forEach(button => {
    button.addEventListener("click", () => {
      const filter = button.getAttribute("data-filter");

      items.forEach(item => {
        if (filter === "all" || item.classList.contains(filter)) {
          item.style.display = "block";
          item.style.opacity = "1";
          item.style.transition = "opacity 0.5s ease";
        } else {
          item.style.opacity = "0";
          setTimeout(() => item.style.display = "none", 500);
        }
      });
    });
  });
});
