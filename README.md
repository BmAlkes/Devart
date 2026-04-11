# 🚀 Dotvizion Landing Page

A premium landing page for **Dotvizion**, built using **HTML, CSS, and Vanilla JavaScript**, enhanced with **GSAP** for animations and **Three.js** for immersive 3D visuals.

> Designing with precision, innovation with vision.

---

## 📸 Preview

![Dotvizion Preview](https://github.com/BmAlkes/Devart/blob/main/img/landingPage.png?raw=true)

---

## 🌐 Overview

This project represents a high-end digital experience designed to:

- create a strong first impression
- showcase technical and design capabilities
- deliver smooth animations and interactions
- communicate brand value clearly
- convert visitors into leads

The focus is not just visual — it's strategic.

---

## 🛠 Tech Stack

- HTML5  
- CSS3  
- JavaScript (Vanilla)  
- GSAP (animations)  
- Three.js (3D visuals)

No frameworks. Fully custom.

---

## ✨ Features

- Animated hero section
- Scroll-based animations (GSAP + ScrollTrigger)
- 3D background effects (Three.js)
- Premium dark UI
- Smooth transitions and microinteractions
- Responsive design
- Clean and scalable structure

---

## 📁 Project Structure

```bash
dotvizion-landing/
│
├── index.html
├── style.css
├── script.js
│
├── assets/
│   ├── images/
│   ├── icons/
│   ├── fonts/
│   └── textures/
│
├── js/
│   ├── animations.js
│   ├── three-scene.js
│   ├── scroll-effects.js
│   └── utils.js
│
├── css/
│   ├── reset.css
│   ├── variables.css
│   ├── global.css
│   └── sections.css
│
└── README.md
🧠 How It Works
GSAP (Animations)

GSAP is used to create:

hero entrance animations
section reveals on scroll
staggered text animations
smooth transitions
hover effects and microinteractions

Example:

gsap.from(".hero-title", {
  y: 80,
  opacity: 0,
  duration: 1.2,
  ease: "power3.out"
});
Three.js (3D Effects)

Three.js is used to create:

animated 3D backgrounds
particles and abstract shapes
depth and lighting effects
subtle movement based on user interaction

Example:

const scene = new THREE.Scene();

const camera = new THREE.PerspectiveCamera(
  75,
  window.innerWidth / window.innerHeight,
  0.1,
  1000
);

const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

const geometry = new THREE.SphereGeometry(1, 64, 64);
const material = new THREE.MeshStandardMaterial({ color: 0xffffff });

const sphere = new THREE.Mesh(geometry, material);
scene.add(sphere);

camera.position.z = 3;

function animate() {
  requestAnimationFrame(animate);
  sphere.rotation.y += 0.003;
  renderer.render(scene, camera);
}

animate();
📦 Setup

This is a static project — no build tools required.

1. Clone the repository
git clone https://github.com/your-username/dotvizion-landing.git
2. Open the project
cd dotvizion-landing
3. Run locally

Open index.html directly or use a local server (recommended).

🔗 CDN Dependencies
GSAP
<script src="https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/gsap.min.js"></script>
ScrollTrigger
<script src="https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/ScrollTrigger.min.js"></script>
Three.js
<script src="https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.min.js"></script>
📱 Responsive Design

Optimized for:

Desktop
Tablet
Mobile

Key considerations:

reduced 3D complexity on mobile
adjusted animation intensity
clear CTA visibility
readable typography
⚡ Performance Tips
optimize images
limit particle count
avoid heavy scenes
use animations with purpose
test on real devices
keep scripts lightweight
🎨 Visual Direction
dark, modern UI
glassmorphism effects
soft glow and gradients
strong contrast
minimal and elegant layout
cinematic feel
🔮 Future Improvements
contact form integration
CMS support
multilingual support
advanced shaders
loading screen animation
SEO enhancements
accessibility improvements
🧩 Positioning

This project is designed to show that Dotvizion is not just another web studio.

It represents:

precision in design
attention to detail
strong technical execution
modern digital thinking
high-end web experience
👨‍💻 Author

Dotvizion
Designing with precision, innovation with vision.

📄 License

This project is intended for Dotvizion branding and presentation purposes.