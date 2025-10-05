document.addEventListener("DOMContentLoaded", () => {
  const content = document.getElementById("content");
  const links = document.querySelectorAll(".nav-link");

  function loadSection(section) {
    fetch(`secciones/${section}`)
      .then(res => res.text())
      .then(html => content.innerHTML = `<div class="container">${html}</div>`);
  }

  loadSection("home.html");

  links.forEach(link => {
    link.addEventListener("click", () => {
      links.forEach(l => l.classList.remove("is-selected"));
      link.classList.add("is-selected");
      loadSection(link.dataset.section);
    });
  });
});
