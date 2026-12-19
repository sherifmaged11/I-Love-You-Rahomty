
import * as THREE from 'three';

export class EntranceAnimator {
    constructor(duration = 2.5) {
        this.duration = duration;
        this.items = [];
    }

    add(object, target, delay = 0) {
        const direction = new THREE.Vector3(
            Math.random() - 0.5,
            Math.random() - 0.5,
            Math.random() - 0.5
        ).normalize();

        const distance = 8 + Math.random() * 5;

        const start = target.clone().add(
            direction.multiplyScalar(distance)
        );

        object.position.copy(start);

        this.items.push({
            object,
            start,
            target: target.clone(),
            delay,
            elapsed: 0
        });
    }

    update(delta = 0.016) {
        this.items = this.items.filter(item => {
            item.elapsed += delta;

            const progress = Math.max(
                0,
                Math.min(
                    1,
                    (item.elapsed - item.delay) / this.duration
                )
            );

            const eased = 1 - Math.pow(1 - progress, 3);

            item.object.position.lerpVectors(
                item.start,
                item.target,
                eased
            );

            if (progress >= 1) {
                item.object.position.copy(item.target);
                return false;
            }

            return true;
        });
    }

    remove(object) {
        this.items = this.items.filter(
            item => item.object !== object
        );
    }

    clear() {
        this.items = [];
    }

    isRunning() {
        return this.items.length > 0;
    }
}
