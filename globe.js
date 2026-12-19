
import * as THREE from 'three';

import {
    languageMap,
    defaultLoveText
} from './languageMap.js';

import { EntranceAnimator } from './animations.js';
import { TextParticles } from './textParticles.js';

export class LoveGlobe {
    constructor(scene) {
        this.scene = scene;

        this.group = new THREE.Group();
        this.scene.add(this.group);

        this.radius = 3.2;

        this.animator = new EntranceAnimator(2.5);

        this.textParticles = new TextParticles(
            this.group,
            this.radius,
            this.animator
        );

        this.particles = this.textParticles.particles;
        this.targets = this.textParticles.targets;

        this.ready = false;

        this.createCore();
        this.createGlobe();
    }

    createCore() {
        const geometry = new THREE.SphereGeometry(
            this.radius, 64, 64
        );

        const material = new THREE.MeshBasicMaterial({
            color: 0x08020b
        });

        this.core = new THREE.Mesh(geometry, material);
        this.core.scale.setScalar(0.001);

        this.group.add(this.core);

        this.animator.add(
            this.core,
            new THREE.Vector3(0, 0, 0),
            0
        );
    }

    getPosition(lon, lat, radius) {
        const longitude = THREE.MathUtils.degToRad(lon);
        const latitude = THREE.MathUtils.degToRad(lat);

        return new THREE.Vector3(
            radius * Math.cos(latitude) * Math.sin(longitude),
            radius * Math.sin(latitude),
            radius * Math.cos(latitude) * Math.cos(longitude)
        );
    }

    getCountryCode(properties) {
        const possibleKeys = [
            'ISO3166-1-Alpha-3',
            'ISO_A3',
            'ADM0_A3',
            'SOV_A3',
            'GU_A3',
            'WB_A3',
            'ISO3',
            'iso_a3',
            'ISO3166-1-Alpha-2',
            'ISO_A2',
            'iso_a2'
        ];

        for (const key of possibleKeys) {
            const value = properties[key];

            if (!value || typeof value !== 'string') continue;

            const code = value.toUpperCase().trim();

            if (languageMap[code]) return code;
        }

        for (const value of Object.values(properties)) {
            if (typeof value !== 'string') continue;

            const code = value.toUpperCase().trim();

            if (languageMap[code]) return code;
        }

        const name = String(
            properties.ADMIN ||
            properties.name ||
            properties.NAME ||
            properties.SOVEREIGNT ||
            properties.FORMAL_EN ||
            ''
        ).toLowerCase();

        const nameMap = {
            'egypt': 'EGY',
            'united states': 'USA',
            'united states of america': 'USA',
            'united kingdom': 'GBR',
            'great britain': 'GBR',
            'canada': 'CAN',
            'australia': 'AUS',
            'france': 'FRA',
            'germany': 'DEU',
            'spain': 'ESP',
            'italy': 'ITA',
            'portugal': 'PRT',
            'brazil': 'BRA',
            'russia': 'RUS',
            'china': 'CHN',
            'japan': 'JPN',
            'south korea': 'KOR',
            'india': 'IND',
            'saudi arabia': 'SAU',
            'united arab emirates': 'ARE',
            'morocco': 'MAR',
            'algeria': 'DZA',
            'tunisia': 'TUN',
            'turkey': 'TUR',
            'türkiye': 'TUR',
            'greece': 'GRC',
            'netherlands': 'NLD',
            'sweden': 'SWE',
            'norway': 'NOR',
            'denmark': 'DNK',
            'poland': 'POL',
            'ukraine': 'UKR',
            'iran': 'IRN',
            'indonesia': 'IDN',
            'thailand': 'THA',
            'vietnam': 'VNM',
            'pakistan': 'PAK',
            'mexico': 'MEX',
            'argentina': 'ARG',
            'colombia': 'COL',
            'south africa': 'ZAF',
            'nigeria': 'NGA',
            'kenya': 'KEN',
            'switzerland': 'CHE',
            'austria': 'AUT',
            'belgium': 'BEL',
            'ireland': 'IRL',
            'new zealand': 'NZL'
        };

        return nameMap[name] || null;
    }

    isInside(lon, lat, points) {
        let inside = false;

        for (
            let i = 0, j = points.length - 1;
            i < points.length;
            j = i++
        ) {
            const xi = points[i][0];
            const yi = points[i][1];
            const xj = points[j][0];
            const yj = points[j][1];

            const intersects =
                ((yi > lat) !== (yj > lat)) &&
                (lon < (xj - xi) * (lat - yi) /
                ((yj - yi) || 0.000001) + xi);

            if (intersects) inside = !inside;
        }

        return inside;
    }

    getPolygonCenter(points) {
        const validPoints = points.filter(
            p => Array.isArray(p) &&
            Number.isFinite(p[0]) &&
            Number.isFinite(p[1])
        );

        if (validPoints.length < 3) return null;

        const lons = validPoints.map(p => p[0]);
        const lats = validPoints.map(p => p[1]);

        const minLon = Math.min(...lons);
        const maxLon = Math.max(...lons);
        const minLat = Math.min(...lats);
        const maxLat = Math.max(...lats);

        let best = null;
        let bestDistance = -1;

        for (let x = 1; x < 40; x++) {
            for (let y = 1; y < 40; y++) {
                const lon = minLon + (maxLon - minLon) * x / 40;
                const lat = minLat + (maxLat - minLat) * y / 40;

                if (!this.isInside(lon, lat, validPoints)) continue;

                let distance = Infinity;

                for (const point of validPoints) {
                    const d = Math.hypot(
                        lon - point[0],
                        lat - point[1]
                    );

                    distance = Math.min(distance, d);
                }

                if (distance > bestDistance) {
                    bestDistance = distance;
                    best = { lon, lat };
                }
            }
        }

        if (!best) {
            let lon = 0;
            let lat = 0;

            validPoints.forEach(point => {
                lon += point[0];
                lat += point[1];
            });

            best = {
                lon: lon / validPoints.length,
                lat: lat / validPoints.length
            };
        }

        return best;
    }

    getPolygonArea(points) {
        let area = 0;

        for (let i = 0; i < points.length - 1; i++) {
            area +=
                points[i][0] * points[i + 1][1] -
                points[i + 1][0] * points[i][1];
        }

        return Math.abs(area / 2);
    }

    addEntranceAnimation(object, target, delay = 0) {
        this.animator.add(object, target, delay);
    }

    drawCountryBorder(points) {
        const positions = [];

        points.forEach(([lon, lat]) => {
            const point = this.getPosition(
                lon,
                lat,
                this.radius + 0.025
            );

            positions.push(point.x, point.y, point.z);
        });

        const geometry = new THREE.BufferGeometry();

        geometry.setAttribute(
            'position',
            new THREE.Float32BufferAttribute(positions, 3)
        );

        const material = new THREE.LineBasicMaterial({
            color: 0xff1493,
            transparent: true,
            opacity: 0.65,
            depthTest: true
        });

        const line = new THREE.Line(geometry, material);

        this.group.add(line);

        this.addEntranceAnimation(
            line,
            new THREE.Vector3(0, 0, 0),
            Math.random() * 1.5
        );
    }

    async createGlobe() {
        try {
            const response = await fetch('./data/countries.geojson');

            if (!response.ok) {
                throw new Error(
                    'Could not load countries.geojson: ' + response.status
                );
            }

            const world = await response.json();

            if (!world.features || !Array.isArray(world.features)) {
                throw new Error(
                    'Invalid GeoJSON format: features missing'
                );
            }

            let countryCount = 0;

            world.features.forEach(country => {
                const properties = country.properties || {};

                const code = this.getCountryCode(properties);

                const loveText = code
                    ? languageMap[code]
                    : defaultLoveText;

                const geometry = country.geometry;

                if (!geometry) return;

                let polygons = [];

                if (geometry.type === 'Polygon') {
                    polygons = [geometry.coordinates];
                } else if (geometry.type === 'MultiPolygon') {
                    polygons = geometry.coordinates;
                } else {
                    return;
                }

                let largestPolygon = null;
                let largestArea = 0;

                polygons.forEach(polygon => {
                    const ring = polygon[0];

                    if (!ring || ring.length < 4) return;

                    this.drawCountryBorder(ring);

                    const area = this.getPolygonArea(ring);

                    if (area > largestArea) {
                        largestArea = area;
                        largestPolygon = ring;
                    }
                });

                if (largestPolygon) {
                    const center = this.getPolygonCenter(largestPolygon);

                    if (center) {
                        this.textParticles.createCountryText(
                            center.lon,
                            center.lat,
                            loveText || defaultLoveText,
                            (lon, lat, radius) =>
                                this.getPosition(lon, lat, radius)
                        );
                    }

                    countryCount++;
                }
            });

            this.updateCounters();

            this.ready = true;

            console.log('Countries loaded:', countryCount);
            console.log('Words created:', this.particles.length);

            const loading = document.getElementById('loading');

            if (loading) {
                loading.style.transition = 'opacity 0.8s ease';
                loading.style.opacity = '0';

                setTimeout(() => {
                    loading.style.display = 'none';
                }, 800);
            }

        } catch (error) {
            console.error('Globe loading error:', error);

            const loading = document.getElementById('loading');

            if (loading) {
                loading.innerHTML =
                    '<h2>ERROR LOADING COUNTRIES</h2><p>Check countries.geojson</p>';
            }
        }
    }

    updateCounters() {
        const count = document.getElementById('particle-count');
        const languages = document.getElementById('language-count');

        if (count) {
            count.textContent = this.particles.length;
        }

        if (languages) {
            languages.textContent = Object.keys(languageMap).length;
        }
    }

    update(delta = 0.016) {
        this.animator.update(delta);
        this.textParticles.update();
    }

    scatter() {
        this.textParticles.scatter();
    }

    assemble() {
        this.textParticles.assemble();
    }
}
