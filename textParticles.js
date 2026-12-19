
import * as THREE from 'three';

export class TextParticles {
    constructor(group, radius, animator) {
        this.group = group;
        this.radius = radius;
        this.animator = animator;

        this.particles = [];
        this.targets = [];
    }

    createCountryText(lon, lat, text, getPosition) {
        if (!text || !text.trim()) return;

        const canvas = document.createElement('canvas');

        canvas.width = 512;
        canvas.height = 128;

        const ctx = canvas.getContext('2d');

        ctx.clearRect(0, 0, canvas.width, canvas.height);

        ctx.font = 'bold 46px Arial';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';

        ctx.fillStyle = '#ffb3e6';
        ctx.shadowColor = '#ff1493';
        ctx.shadowBlur = 12;

        ctx.fillText(text, 256, 64, 490);

        const texture = new THREE.CanvasTexture(canvas);
        texture.colorSpace = THREE.SRGBColorSpace;

        const material = new THREE.SpriteMaterial({
            map: texture,
            transparent: true,
            depthTest: true,
            depthWrite: false
        });

        const sprite = new THREE.Sprite(material);

        const position = getPosition(
            lon,
            lat,
            this.radius + 0.06
        );

        sprite.scale.set(0.55, 0.14, 1);

        sprite.userData = {
            countryLongitude: lon,
            countryLatitude: lat,
            originalPosition: position.clone()
        };

        this.group.add(sprite);

        this.animator.add(
            sprite,
            position,
            0.5 + Math.random() * 1.5
        );

        this.particles.push(sprite);
        this.targets.push(position.clone());
    }

    update() {
        this.particles.forEach((particle, index) => {
            const target = particle.userData.target;

            if (target) {
                particle.position.lerp(target, 0.08);

                if (particle.position.distanceTo(target) < 0.01) {
                    particle.position.copy(target);
                    delete particle.userData.target;
                }
            }
        });
    }

    assemble() {
        this.particles.forEach((particle, index) => {
            particle.userData.target = this.targets[index].clone();
        });
    }

    scatter() {
        this.assemble();
    }

    clear() {
        this.particles.forEach(particle => {
            this.group.remove(particle);

            particle.material.map?.dispose();
            particle.material.dispose();
        });

        this.particles = [];
        this.targets = [];
    }

    getCount() {
        return this.particles.length;
    }
}
