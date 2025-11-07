document.addEventListener("DOMContentLoaded", () => {
  const titulo = document.getElementById("titulo-principal");
  const botao = document.getElementById("btn-entrar");
  const homeSection = document.getElementById("home-mapa");
  const analiseSection = document.getElementById("analise-global");

  function renderizarGraficos() {
    const ctx1Element = document.getElementById("graficoContinentes");
    const ctx2Element = document.getElementById("graficoContrastes");

    if (!ctx1Element || !ctx2Element) {
      return;
    }

    const ctx1 = ctx1Element.getContext("2d");
    new Chart(ctx1, {
      type: "bar",
      data: {
        labels: [
          "África",
          "Ásia",
          "América Latina",
          "Europa",
          "América do Norte",
        ],
        datasets: [
          {
            label: "Taxa de Natalidade Média (por 1000 hab.)",
            data: [35, 18, 15, 10, 12],
            backgroundColor: [
              "rgba(255, 99, 132, 0.8)",
              "rgba(54, 162, 235, 0.8)",
              "rgba(255, 206, 86, 0.8)",
              "rgba(75, 192, 192, 0.8)",
              "rgba(153, 102, 255, 0.8)",
            ],
            borderColor: "white",
            borderWidth: 1,
          },
        ],
      },
      options: {
        responsive: true,
        scales: {
          y: {
            beginAtZero: true,
            grid: { color: "rgba(255,255,255,0.1)" },
            ticks: { color: "white" },
          },
          x: {
            grid: { color: "rgba(255,255,255,0.1)" },
            ticks: { color: "white" },
          },
        },
        plugins: { legend: { labels: { color: "white" } } },
      },
    });

    const ctx2 = ctx2Element.getContext("2d");
    new Chart(ctx2, {
      type: "doughnut",
      data: {
        labels: [
          "Políticas de Incentivo (Ex: França)",
          "Políticas de Controle (Ex: China)",
          "Equilíbrio/Neutras",
        ],
        datasets: [
          {
            label: "Tipo de Política Global",
            data: [35, 25, 40],
            backgroundColor: ["#4CAF50", "#FF6347", "#FFCE56"],
            hoverOffset: 10,
          },
        ],
      },
      options: {
        responsive: true,
        plugins: { legend: { labels: { color: "white" } } },
      },
    });
  }

  botao.addEventListener("click", () => {
    gsap.to(homeSection, {
      duration: 1,
      opacity: 0,
      y: -100,
      ease: "power2.in",
      onComplete: () => {
        homeSection.style.display = "none";
        analiseSection.classList.remove("secao-oculta");

        renderizarGraficos();

        gsap.fromTo(
          analiseSection,
          { opacity: 0, y: 100 },
          {
            duration: 1,
            opacity: 1,
            y: 0,
            ease: "power2.out",
          }
        );

        gsap.from(".grafico-card", {
          duration: 1,
          opacity: 0,
          y: 50,
          stagger: 0.3,
          delay: 0.5,
        });

        gsap.to(window, {
          duration: 1.2,
          scrollTo: { y: analiseSection.offsetTop },
          ease: "power2.inOut",
        });
      },
    });
  });
});
