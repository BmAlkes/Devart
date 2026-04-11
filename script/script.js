


window.addEventListener("load", () => {
    const videoHero = document.querySelector(".hero video");
const videoFooter = document.querySelector("footer video");
console.log(videoFooter)
  videoHero.src = "img/video-hero.mp4";
  videoHero.autoplay = true;
  videoHero.muted = true;
  videoHero.loop = true;

  videoFooter.src = "img/video-footer.mp4";
  videoFooter.autoplay = true;
  videoFooter.muted = true;
  videoFooter.loop = true;
});
