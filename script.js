
/* ========================================
   POLÍCIA MILITAR — SITE INSTITUCIONAL
   Scripts gerais
======================================== */

document.addEventListener("DOMContentLoaded", () => {

    // Atualiza automaticamente o ano do rodapé
    const anoAtual = new Date().getFullYear();

    document.querySelectorAll(".ano-atual").forEach(elemento => {
        elemento.textContent = anoAtual;
    });

    // Identifica a página atual no menu
    const paginaAtual = window.location.pathname.split("/").pop();

    document.querySelectorAll(".menu a").forEach(link => {
        const destino = link.getAttribute("href");

        if (destino === paginaAtual) {
            link.style.color = "#36a2eb";
        }
    });

    // Efeito suave nos links internos
    document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener("click", evento => {
            const id = link.getAttribute("href");
            const destino = document.querySelector(id);

            if (destino) {
                evento.preventDefault();

                destino.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
            }
        });
    });

});
