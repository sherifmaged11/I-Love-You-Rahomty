
import * as THREE from 'three';

import { LoveGlobe } from './globe.js';
import { CameraController } from './camera.js';
import { GlobeControls } from './controls.js';

// Main container
const container = document.getElementById('globe-container');

if (!container) {
    throw new Error('globe-container not found');
}

// Scene
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x030104);

// Renderer
const renderer = new THREE.WebGLRenderer({
    antialias: true,
    alpha: true
});

renderer.setPixelRatio(
    Math.min(window.devicePixelRatio, 2)
);

renderer.setSize(
    container.clientWidth,
    container.clientHeight
);

container.appendChild(renderer.domElement);

// Camera
const cameraController = new CameraController(
    container,
    renderer
);

const camera = cameraController.camera;

// Lighting
scene.add(
    new THREE.AmbientLight(0xffffff, 1)
);

const pinkLight = new THREE.PointLight(
    0xff1493,
    2,
    30
);

pinkLight.position.set(5, 5, 5);
scene.add(pinkLight);

// Globe
const globe = new LoveGlobe(scene);

// Controls
const controls = new GlobeControls(
    renderer,
    globe,
    cameraController
);

// Animation loop
const clock = new THREE.Clock();

function animate() {
    requestAnimationFrame(animate);

    const delta = Math.min(
        clock.getDelta(),
        0.05
    );

    controls.update();

    cameraController.update();

    globe.update(delta);

    renderer.render(scene, camera);
}

animate();
