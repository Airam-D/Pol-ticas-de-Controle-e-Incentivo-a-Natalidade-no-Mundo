document.addEventListener("DOMContentLoaded", () => {
  const cards = gsap.utils.toArray(".card-membro");
  const tempoPorCard = 1;
  const tempoDeTransicao = 0.5;

  const tl = gsap.timeline({
    repeat: -1,
  });

  cards.forEach((card, index) => {
    tl.to(
      card,
      {
        duration: tempoDeTransicao,
        opacity: 1,
        visibility: "visible",
        y: 0,
        ease: "power2.out",
      },
      `card${index}`
    ).to(
      card,
      {
        duration: tempoDeTransicao,
        opacity: 0,
        visibility: "hidden",
        y: 20,
        ease: "power2.in",
      },
      `+=${tempoPorCard}`
    );
  });

  tl.play();
});
