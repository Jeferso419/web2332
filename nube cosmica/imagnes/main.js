import * as THREE from 'three';

/** * 1. PARÁMETROS GLOBALES 
 * Edita estos valores para personalizar el look 
 */
const PARAMS = {
    count: 60000,
    size: 0.012,
    radius: 5,
    branches: 3,
    spin: 1.2,
    randomness: 0.25,
    insideColor: '#ff6030', // Naranja núcleo
    outsideColor: '#1b3984' // Azul exterior
};

/** * 2. ESCENA Y CÁMARA 
 */
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 100);
camera.position.set(3, 3, 3); // Posición en 3D
camera.lookAt(0, 0, 0);

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
document.body.appendChild(renderer.domElement);

/** * 3. GENERACIÓN DE LA GALAXIA 
 */
const geometry = new THREE.BufferGeometry();
const positions = new Float32Array(PARAMS.count * 3);
const colors = new Float32Array(PARAMS.count * 3);

const colorInside = new THREE.Color(PARAMS.insideColor);
const colorOutside = new THREE.Color(PARAMS.outsideColor);

for (let i = 0; i < PARAMS.count; i++) {
    const i3 = i * 3;

    // Cálculo de posición en espiral
    const radius = Math.random() * PARAMS.radius;
    const spinAngle = radius * PARAMS.spin;
    const branchAngle = (i % PARAMS.branches) / PARAMS.branches * Math.PI * 2;

    // Dispersión aleatoria (Randomness)
    const randomX = Math.pow(Math.random(), 3) * (Math.random() < 0.5 ? 1 : -1) * PARAMS.randomness * radius;
    const randomY = Math.pow(Math.random(), 3) * (Math.random() < 0.5 ? 1 : -1) * PARAMS.randomness * radius;
    const randomZ = Math.pow(Math.random(), 3) * (Math.random() < 0.5 ? 1 : -1) * PARAMS.randomness * radius;

    positions[i3 + 0] = Math.cos(branchAngle + spinAngle) * radius + randomX;
    positions[i3 + 1] = randomY;
    positions[i3 + 2] = Math.sin(branchAngle + spinAngle) * radius + randomZ;

    // Mezcla de colores profesional
    const mixedColor = colorInside.clone();
    mixedColor.lerp(colorOutside, radius / PARAMS.radius);

    colors[i3 + 0] = mixedColor.r;
    colors[i3 + 1] = mixedColor.g;
    colors[i3 + 2] = mixedColor.b;
}

geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

const material = new THREE.PointsMaterial({
    size: PARAMS.size,
    sizeAttenuation: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    vertexColors: true
});

const galaxy = new THREE.Points(geometry, material);
scene.add(galaxy);

/** * 4. EVENTOS Y ANIMACIÓN 
 */
window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});

const animate = () => {
    // Rotación suave constante
    galaxy.rotation.y += 0.001;

    renderer.render(scene, camera);
    requestAnimationFrame(animate);
};

animate();