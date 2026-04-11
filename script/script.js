import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";

gsap.registerPlugin(ScrollTrigger, ScrollSmoother, SplitText);

// =====================
// SELETORES GLOBAIS
// =====================
const videoHero   = document.querySelector(".hero video");
const videoFooter = document.querySelector("footer video");

// =====================
// HELPER: configura vídeo
// =====================
function setupVideo(el, src) {
  el.src        = src;
  el.autoplay   = true;
  el.muted      = true;
  el.loop       = true;
  el.playsInline = true;
}

// =====================
// THREE.JS
// =====================
function initThreeJS() {
  const scene  = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(
    40,
    window.innerWidth / window.innerHeight,
    0.1,
    1000
  );
  camera.position.z = 4;

  const renderizador = new THREE.WebGLRenderer({ alpha: true, antialias: true });
  renderizador.setSize(window.innerWidth, window.innerHeight);
  renderizador.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  document.querySelector(".divDiamante").appendChild(renderizador.domElement);

  // Redimensionamento responsivo
  window.addEventListener("resize", () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderizador.setSize(window.innerWidth, window.innerHeight);
  });

  // Carrega modelo do diamante
  let diamante = null;
  const gltfLoader = new GLTFLoader();
  gltfLoader.load("./diamond.glb", (gltf) => {
    diamante = gltf.scene;
    diamante.position.z = -10;
    diamante.position.y = 2;

    const timeLineDiamante = gsap.timeline({
      scrollTrigger: {
        trigger: ".animacaoFooter",
        scrub: 2,
        end: "+=3000",
      },
    });

    timeLineDiamante
      .to(diamante.position, { y: 1, duration: 2 })
      .to(diamante.position, { x: 0, duration: 2 }, "<")
      .to(diamante.rotation, { y: 2, x: 4.7, duration: 0.3 })
      .to(diamante.position, { z: 3, y: 0 })
      .to("footer", { opacity: 1 });

    scene.add(diamante);
  });

  // Carrega textura HDRI
  new THREE.TextureLoader().load("./img/hdri.webp", (texture) => {
    texture.mapping = THREE.EquirectangularReflectionMapping;
    const pmrem  = new THREE.PMREMGenerator(renderizador);
    scene.environment = pmrem.fromEquirectangular(texture).texture;
  });

  // Loop de renderização
  (function animate() {
    requestAnimationFrame(animate);
    if (diamante) diamante.rotation.y += 0.01;
    renderizador.render(scene, camera);
  })();
}

// =====================
// ANIMAÇÕES GSAP
// =====================
function initAnimacoes() {

  // --- Hero h2: letras surgem uma por uma (igual à secao2) ---
  const splitHero = new SplitText(".conteudo h2", {
    type: "chars",
    mask: "chars",
  });
  gsap.from(splitHero.chars, {
    y: 100,
    stagger: 0.04,
    duration: 0.9,
    ease: "power3.out",
    delay: 0.3,
  });

  // --- Timeline 1: pin da .transicao ---
  // Retângulos descem cobrindo o hero → revela a secao2
  const timelineTransicao = gsap.timeline({
    scrollTrigger: {
      trigger: ".transicao",
      scrub: 3,
      start: "0% 0%",
      end: "+=3000",
      pin: true,
    },
  });

  timelineTransicao
    .to(".retangulos div", { y: 0, stagger: 0.2, duration: 4 })
    .to(".secao2",         { opacity: 1, duration: 0.1 });

  const splitSecao2 = new SplitText(".secao2 h2", {
    type: "chars",
    mask: "chars",
  });
  timelineTransicao.from(splitSecao2.chars, { y: 100, stagger: 0.1 });

  // --- Timeline 2: pin do .animacaoFooter ---
  // Textos da secao4 aparecem e desaparecem um por um
  const timelineFooter = gsap.timeline({
    scrollTrigger: {
      trigger: ".animacaoFooter",
      scrub: 2,
      end: "+=2000",
      pin: true,
    },
  });

  document.querySelectorAll(".secao4 h2").forEach((h2) => {
    const splitSecao4 = new SplitText(h2, { type: "chars" });

    timelineFooter
      .from(splitSecao4.chars, {
        opacity: 0,
        filter: "blur(20px)",
        stagger: { each: 0.1, from: "random" },
      })
      .to(
        splitSecao4.chars,
        {
          opacity: 0,
          stagger: { each: 0.2, from: "random" },
        },
        "+=5"
      );
  });
}

// =====================
// INIT
// =====================
window.addEventListener("load", () => {
  setupVideo(videoHero,   "img/video-hero.mp4");
  setupVideo(videoFooter, "img/video-footer.mp4");

  initAnimacoes();
  initThreeJS();
});
