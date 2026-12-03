
import * as THREE from
"https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js";

// =================================
// 1. THREE.JS 3D ANIMATION
// =================================

const container = document.getElementById("three-container");

const scene = new THREE.Scene();

const camera = new THREE.PerspectiveCamera(
    45,
    1,
    0.1,
    100
);

camera.position.z = 7;

const renderer = new THREE.WebGLRenderer({
    alpha: true,
    antialias: true
});

renderer.setPixelRatio(
    Math.min(window.devicePixelRatio, 2)
);

container.appendChild(renderer.domElement);

// 3D sphere

const geometry = new THREE.IcosahedronGeometry(2, 3);

const material = new THREE.MeshStandardMaterial({
    color: 0x3976ff,
    wireframe: true,
    emissive: 0x241080,
    emissiveIntensity: 0.8
});

const sphere = new THREE.Mesh(geometry, material);

scene.add(sphere);

// Inner sphere

const innerGeometry = new THREE.SphereGeometry(1.3, 32, 32);

const innerMaterial = new THREE.MeshBasicMaterial({
    color: 0x713cff,
    transparent: true,
    opacity: 0.12,
    wireframe: true
});

const innerSphere = new THREE.Mesh(
    innerGeometry,
    innerMaterial
);

scene.add(innerSphere);

// Lighting

const light1 = new THREE.PointLight(0x3976ff, 100);
light1.position.set(4, 4, 5);
scene.add(light1);

const light2 = new THREE.PointLight(0xa348ff, 80);
light2.position.set(-4, -3, 4);
scene.add(light2);

// Resize renderer

function resizeScene() {
    const width = container.clientWidth;
    const height = container.clientHeight;

    camera.aspect = width / height;
    camera.updateProjectionMatrix();

    renderer.setSize(width, height);
}

resizeScene();

window.addEventListener("resize", resizeScene);

// Animation

const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;

function animate() {
    requestAnimationFrame(animate);

    if (!reducedMotion) {
        sphere.rotation.x += 0.002;
        sphere.rotation.y += 0.004;

        innerSphere.rotation.y -= 0.003;
        innerSphere.rotation.x += 0.002;
    }

    renderer.render(scene, camera);
}

animate();

// =================================
// 2. TYPING ANIMATION
// =================================

const typingText = document.getElementById("typing-text");

const words = [
    "CSE Student",
    "Java Developer",
    "Web Developer",
    "Tech Enthusiast"
];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {

    if (reducedMotion) {
        typingText.textContent = words[0];
        return;
    }

    const currentWord = words[wordIndex];

    if (deleting) {
        charIndex--;
    } else {
        charIndex++;
    }

    typingText.textContent =
        currentWord.substring(0, charIndex);

    let speed = deleting ? 50 : 100;

    if (!deleting && charIndex === currentWord.length) {
        deleting = true;
        speed = 1300;
    }

    if (deleting && charIndex === 0) {
        deleting = false;

        wordIndex = (wordIndex + 1) % words.length;

        speed = 400;
    }

    setTimeout(typeEffect, speed);
}

typeEffect();

// =================================
// 3. MOBILE NAVIGATION
// =================================

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

menuToggle.addEventListener("click", () => {

    const isOpen = navLinks.classList.toggle("active");

    menuToggle.setAttribute(
        "aria-expanded",
        String(isOpen)
    );
});

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("active");

        menuToggle.setAttribute(
            "aria-expanded",
            "false"
        );
    });

});

// =================================
// 4. SCROLL REVEAL ANIMATION
// =================================

const revealElements = document.querySelectorAll(".reveal");

if (reducedMotion) {
    revealElements.forEach(element => {
        element.classList.add("show");
    });
} else {

    const observer = new IntersectionObserver(
        (entries, observer) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("show");

                    observer.unobserve(entry.target);
                }

            });

        },
        {
            threshold: 0.12
        }
    );

    revealElements.forEach(element => {
        observer.observe(element);
    });
}
