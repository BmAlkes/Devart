const videoHero = document.querySelector(".hero video");
const videoFooter = document.querySelector("footer video");

window.addEventListener("load", () => {
  gsap.registerPlugin(ScrollTrigger, ScrollSmoother, SplitText);
  console.log(videoFooter);
  videoHero.src = "img/video-hero.mp4";
  videoHero.autoplay = true;
  videoHero.muted = true;
  videoHero.loop = true;

  videoFooter.src = "img/video-footer.mp4";
  videoFooter.autoplay = true;
  videoFooter.muted = true;
  videoFooter.loop = true;
  //   Quando rolo a pagina os retangulos descem visivel
  //Linha do tempo: 0:00:00
  const timeline = gsap.timeline({
    scrollTrigger: {
      trigger: ".transicao",
      //   markers: true,
      scrub: 3,
      start: "0% 0%",
      end: "+=3000",
      pin: true,
    },
  });
  timeline.to(".retangulos div", {
    y: 0,
    stagger: 0.2,
    duration: 4,
  });
  timeline.to(".secao2", {
    opacity: 1,
    duration: 0.1,
  });

  const split = new SplitText(".secao2 h2", {
    type: "chars",
    mask: "chars",
  });
  timeline.from(split.chars, {
    y: 100,
    stagger: 0.1,
  });
  //Animacoes dos textos surgem na secao 4
  const timeline2 = gsap.timeline({
    scrollTrigger: {
      trigger: ".secao4",
      markers: true,
      scrub: 2,
      end: "+=2000",
      pin: true,
    },
  });
 const textoSecao4 = document.querySelectorAll(".secao4 h2")
 textoSecao4.forEach((h2) => {
       const split2 = new SplitText(h2, {
        type: "chars",
       })
    timeline2.from(split2.chars, {
      opacity: 0,
      filter: "blur(20px)",
      stagger:{
        each: 0.1,
        from: "random",
      }
    });
     timeline2.to(split2.chars, {
      opacity: 0,
      stagger:{
        each: 0.2,
        from: "random",
      },
    },"+=5");
   })
});
