
import * as THREE from 'three';

export class CameraController {
    constructor(container, renderer) {
        this.container = container;
        this.renderer = renderer;

        this.camera = new THREE.PerspectiveCamera(
            45,
            container.clientWidth / container.clientHeight,
            0.1,
            1000
        );

        this.camera.position.set(0, 0, 11);

        this.targetZoom = 11;
        this.minZoom = 4.5;
        this.maxZoom = 18;

        this.setupWheelZoom();
        this.setupResize();
    }

    setupWheelZoom() {
        this.renderer.domElement.addEventListener(
            'wheel',
            event => {
                event.preventDefault();

                this.targetZoom += event.deltaY * 0.004;

                this.targetZoom = THREE.MathUtils.clamp(
                    this.targetZoom,
                    this.minZoom,
                    this.maxZoom
                );
            },
            { passive: false }
        );
    }

    setupResize() {
        window.addEventListener('resize', () => {
            this.resize();
        });
    }

    resize() {
        const width = this.container.clientWidth;
        const height = this.container.clientHeight;

        if (!width || !height) return;

        this.camera.aspect = width / height;
        this.camera.updateProjectionMatrix();

        this.renderer.setSize(width, height);
    }

    zoomIn() {
        this.targetZoom = 5.5;
    }

    zoomOut() {
        this.targetZoom = 11;
    }

    update() {
        this.camera.position.z +=
            (this.targetZoom - this.camera.position.z) * 0.06;
    }
}
