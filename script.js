// Script simples: marca automaticamente a página atual na navegação inferior.
document.addEventListener("DOMContentLoaded", () => {
  const current = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".pagination a").forEach(link => {
    if (link.getAttribute("href") === current) link.classList.add("active");
  });
});
