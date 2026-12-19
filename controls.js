
import {
    getTranslations,
    defaultLanguage
} from './translations.js';

export class GlobeControls {
    constructor(renderer, globe, cameraController) {
        this.renderer = renderer;
        this.globe = globe;
        this.cameraController = cameraController;

        this.rotating = true;
        this.dragging = false;

        this.previousX = 0;
        this.previousY = 0;

        this.language = defaultLanguage;
        this.translations = getTranslations(this.language);

        this.setupButtons();
        this.setupMouseControls();
    }

    setLanguage(language) {
        this.language = language;
        this.translations = getTranslations(language);

        this.updateButtonTexts();
    }

    updateButtonTexts() {
        const rotateButton = document.getElementById('rotate-btn');
        const scatterButton = document.getElementById('scatter-btn');
        const assembleButton = document.getElementById('assemble-btn');

        if (rotateButton) {
            rotateButton.textContent = this.rotating
                ? this.translations.pause
                : this.translations.resume;
        }

        if (scatterButton) {
            scatterButton.textContent = this.translations.scatter;
        }

        if (assembleButton) {
            assembleButton.textContent = this.translations.assemble;
        }
    }

    setupButtons() {
        const rotateButton = document.getElementById('rotate-btn');
        const scatterButton = document.getElementById('scatter-btn');
        const assembleButton = document.getElementById('assemble-btn');

        this.updateButtonTexts();

        if (rotateButton) {
            rotateButton.onclick = () => {
                this.rotating = !this.rotating;

                rotateButton.textContent = this.rotating
                    ? this.translations.pause
                    : this.translations.resume;
            };
        }

        if (scatterButton) {
            scatterButton.onclick = () => {
                this.cameraController.zoomIn();
            };
        }

        if (assembleButton) {
            assembleButton.onclick = () => {
                this.cameraController.zoomOut();
            };
        }
    }

    setupMouseControls() {
        const canvas = this.renderer.domElement;

        canvas.addEventListener('pointerdown', event => {
            this.dragging = true;

            this.previousX = event.clientX;
            this.previousY = event.clientY;

            canvas.setPointerCapture(event.pointerId);
        });

        canvas.addEventListener('pointerup', () => {
            this.dragging = false;
        });

        canvas.addEventListener('pointercancel', () => {
            this.dragging = false;
        });

        canvas.addEventListener('pointermove', event => {
            if (!this.dragging) return;

            const dx = event.clientX - this.previousX;
            const dy = event.clientY - this.previousY;

            this.globe.group.rotation.y += dx * 0.005;
            this.globe.group.rotation.x += dy * 0.005;

            this.previousX = event.clientX;
            this.previousY = event.clientY;
        });
    }

    update() {
        if (this.rotating && !this.dragging) {
            this.globe.group.rotation.y += 0.001;
        }
    }
}
