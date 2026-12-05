// @ts-nocheck
import { Camera, Mesh, Plane, Program, Renderer, Texture, Transform } from 'ogl';
import { useEffect, useRef, useState } from 'react';

import './CircularGallery.css';

function debounce(func, wait) {
    let timeout;
    return function (...args) {
        clearTimeout(timeout);
        timeout = setTimeout(() => func.apply(this, args), wait);
    };
}

function lerp(p1, p2, t) {
    return p1 + (p2 - p1) * t;
}

function autoBind(instance) {
    const proto = Object.getPrototypeOf(instance);
    Object.getOwnPropertyNames(proto).forEach(key => {
        if (key !== 'constructor' && typeof instance[key] === 'function') {
            instance[key] = instance[key].bind(instance);
        }
    });
}

function createTextTexture(gl, text, font = 'bold 30px monospace', color = 'black') {
    const canvas = document.createElement('canvas');
    const context = canvas.getContext('2d');
    context.font = font;
    const metrics = context.measureText(text);
    const textWidth = Math.ceil(metrics.width);
    const textHeight = Math.ceil(parseInt(font, 10) * 1.2);
    canvas.width = textWidth + 20;
    canvas.height = textHeight + 20;
    context.font = font;
    context.fillStyle = color;
    context.textBaseline = 'middle';
    context.textAlign = 'center';
    context.clearRect(0, 0, canvas.width, canvas.height);
    context.fillText(text, canvas.width / 2, canvas.height / 2);
    const texture = new Texture(gl, { generateMipmaps: false });
    texture.image = canvas;
    return { texture, width: canvas.width, height: canvas.height };
}

class Title {
    constructor({ gl, plane, renderer, text, textColor = '#545050', font = '30px sans-serif' }) {
        autoBind(this);
        this.gl = gl;
        this.plane = plane;
        this.renderer = renderer;
        this.text = text;
        this.textColor = textColor;
        this.font = font;
        this.createMesh();
    }
    createMesh() {
        const { texture, width, height } = createTextTexture(this.gl, this.text, this.font, this.textColor);
        const geometry = new Plane(this.gl);
        const program = new Program(this.gl, {
            vertex: `
        attribute vec3 position;
        attribute vec2 uv;
        uniform mat4 modelViewMatrix;
        uniform mat4 projectionMatrix;
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
            fragment: `
        precision highp float;
        uniform sampler2D tMap;
        varying vec2 vUv;
        void main() {
          vec4 color = texture2D(tMap, vUv);
          if (color.a < 0.1) discard;
          gl_FragColor = color;
        }
      `,
            uniforms: { tMap: { value: texture } },
            transparent: true
        });
        this.mesh = new Mesh(this.gl, { geometry, program });
        const aspect = width / height;
        const textHeight = this.plane.scale.y * 0.15;
        const textWidth = textHeight * aspect;
        this.mesh.scale.set(textWidth, textHeight, 1);
        this.mesh.position.y = -this.plane.scale.y * 0.5 - textHeight * 0.5 - 0.05;
        this.mesh.setParent(this.plane);
    }
}

class Media {
    constructor({
        geometry,
        gl,
        image,
        index,
        length,
        renderer,
        scene,
        screen,
        text,
        link,
        viewport,
        bend,
        textColor,
        borderRadius = 0,
        font
    }) {
        this.extra = 0;
        this.geometry = geometry;
        this.gl = gl;
        this.image = image;
        this.index = index;
        this.length = length;
        this.renderer = renderer;
        this.scene = scene;
        this.screen = screen;
        this.text = text;
        this.link = link;
        this.viewport = viewport;
        this.bend = bend;
        this.textColor = textColor;
        this.borderRadius = borderRadius;
        this.font = font;
        this.createShader();
        this.createMesh();
        this.createTitle();
        this.onResize();
    }
    createShader() {
        const texture = new Texture(this.gl, {
            generateMipmaps: true
        });
        this.program = new Program(this.gl, {
            depthTest: false,
            depthWrite: false,
            vertex: `
        precision highp float;
        attribute vec3 position;
        attribute vec2 uv;
        uniform mat4 modelViewMatrix;
        uniform mat4 projectionMatrix;
        uniform float uTime;
        uniform float uSpeed;
        varying vec2 vUv;
        void main() {
          vUv = uv;
          vec3 p = position;
          p.z = (sin(p.x * 4.0 + uTime) * 1.5 + cos(p.y * 2.0 + uTime) * 1.5) * (0.1 + uSpeed * 0.5);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
        }
      `,
            fragment: `
        precision highp float;
        uniform vec2 uImageSizes;
        uniform vec2 uPlaneSizes;
        uniform sampler2D tMap;
        uniform float uBorderRadius;
        varying vec2 vUv;
        
        float roundedBoxSDF(vec2 p, vec2 b, float r) {
          vec2 d = abs(p) - b;
          return length(max(d, vec2(0.0))) + min(max(d.x, d.y), 0.0) - r;
        }
        
        void main() {
          vec2 ratio = vec2(
            min((uPlaneSizes.x / uPlaneSizes.y) / (uImageSizes.x / uImageSizes.y), 1.0),
            min((uPlaneSizes.y / uPlaneSizes.x) / (uImageSizes.y / uImageSizes.x), 1.0)
          );
          vec2 uv = vec2(
            vUv.x * ratio.x + (1.0 - ratio.x) * 0.5,
            vUv.y * ratio.y + (1.0 - ratio.y) * 0.5
          );
          vec4 color = texture2D(tMap, uv);
          
          float d = roundedBoxSDF(vUv - 0.5, vec2(0.5 - uBorderRadius), uBorderRadius);
          
          // Smooth antialiasing for edges
          float edgeSmooth = 0.002;
          float alpha = 1.0 - smoothstep(-edgeSmooth, edgeSmooth, d);
          
          gl_FragColor = vec4(color.rgb, alpha);
        }
      `,
            uniforms: {
                tMap: { value: texture },
                uPlaneSizes: { value: [0, 0] },
                uImageSizes: { value: [0, 0] },
                uSpeed: { value: 0 },
                uTime: { value: 100 * Math.random() },
                uBorderRadius: { value: this.borderRadius }
            },
            transparent: true
        });
        const img = new Image();
        img.crossOrigin = 'anonymous';
        img.src = this.image;
        img.onload = () => {
            // Wait until the picture is fully decoded, then flag the texture for upload. Without the
            // explicit flag a fast scroll could leave the cards drawn black: the upload was skipped.
            const apply = (source: HTMLImageElement | ImageBitmap) => {
                texture.image = source;
                texture.needsUpdate = true;
                this.program.uniforms.uImageSizes.value = [img.naturalWidth, img.naturalHeight];
            };
            // Hand WebGL a ready, decoded bitmap (decoded off the main thread). Uploading a plain <img>
            // made the browser decode it again inside the draw loop, which stuttered the scroll.
            // A bitmap ignores WebGL's flip setting, so it is flipped here instead.
            if (typeof createImageBitmap === 'function') {
                createImageBitmap(img, { imageOrientation: 'flipY' })
                    .then((bmp) => {
                        texture.flipY = false;
                        apply(bmp);
                    })
                    .catch(() => apply(img));
            } else if (img.decode) img.decode().then(() => apply(img), () => apply(img));
            else apply(img);
        };
    }
    createMesh() {
        this.plane = new Mesh(this.gl, {
            geometry: this.geometry,
            program: this.program
        });
        this.plane.setParent(this.scene);
    }
    createTitle() {
        this.title = new Title({
            gl: this.gl,
            plane: this.plane,
            renderer: this.renderer,
            text: this.text,
            textColor: this.textColor,
            fontFamily: this.font
        });
    }
    update(scroll, direction) {
        this.plane.position.x = this.x - scroll.current - this.extra;

        const x = this.plane.position.x;
        const H = this.viewport.width / 2;

        if (this.bend === 0) {
            this.plane.position.y = 0;
            this.plane.rotation.z = 0;
        } else {
            const B_abs = Math.abs(this.bend);
            const R = (H * H + B_abs * B_abs) / (2 * B_abs);
            const effectiveX = Math.min(Math.abs(x), H);

            const arc = R - Math.sqrt(R * R - effectiveX * effectiveX);
            if (this.bend > 0) {
                this.plane.position.y = -arc;
                this.plane.rotation.z = -Math.sign(x) * Math.asin(effectiveX / R);
            } else {
                this.plane.position.y = arc;
                this.plane.rotation.z = Math.sign(x) * Math.asin(effectiveX / R);
            }
        }

        this.speed = scroll.current - scroll.last;
        this.program.uniforms.uTime.value += 0.04;
        this.program.uniforms.uSpeed.value = this.speed;

        const planeOffset = this.plane.scale.x / 2;
        const viewportOffset = this.viewport.width / 2;
        this.isBefore = this.plane.position.x + planeOffset < -viewportOffset;
        this.isAfter = this.plane.position.x - planeOffset > viewportOffset;
        if (direction === 'right' && this.isBefore) {
            this.extra -= this.widthTotal;
            this.isBefore = this.isAfter = false;
        }
        if (direction === 'left' && this.isAfter) {
            this.extra += this.widthTotal;
            this.isBefore = this.isAfter = false;
        }
    }
    onResize({ screen, viewport } = {}) {
        if (screen) this.screen = screen;
        if (viewport) {
            this.viewport = viewport;
            if (this.plane.program.uniforms.uViewportSizes) {
                this.plane.program.uniforms.uViewportSizes.value = [this.viewport.width, this.viewport.height];
            }
        }
        this.scale = this.screen.height / 1500;

        // Responsive scaling factors
        const isMobile = this.screen.width < 768;
        const baseHeight = isMobile ? 700 : 900;
        const baseWidth = isMobile ? 550 : 700;

        this.plane.scale.y = (this.viewport.height * (baseHeight * this.scale)) / this.screen.height;
        this.plane.scale.x = (this.viewport.width * (baseWidth * this.scale)) / this.screen.width;
        this.plane.program.uniforms.uPlaneSizes.value = [this.plane.scale.x, this.plane.scale.y];
        this.padding = 2;
        this.width = this.plane.scale.x + this.padding;

        // Recalculate extra based on new width
        const oldWidthTotal = this.widthTotal;
        this.widthTotal = this.width * this.length;
        if (oldWidthTotal > 0) {
            this.extra = (this.extra / oldWidthTotal) * this.widthTotal;
        }

        this.x = this.width * this.index;
    }
}

class App {
    constructor(
        container,
        {
            items,
            bend,
            textColor = '#ffffff',
            borderRadius = 0,
            font = 'bold 30px Figtree',
            scrollSpeed = 2,
            scrollEase = 0.05,
            onItemClick,
            onContextRestored
        } = {}
    ) {
        document.documentElement.classList.remove('no-js');
        this.container = container;
        this.scrollSpeed = scrollSpeed;
        this.scroll = { ease: scrollEase, current: 0, target: 0, last: 0 };
        this.onCheckDebounce = debounce(this.onCheck, 200);
        this.onItemClick = onItemClick;
        this.createRenderer();
        this.createCamera();
        this.createScene();
        this.onResize();
        this.createGeometry();
        this.createMedias(items, bend, textColor, borderRadius, font);
        // Only draw while the gallery is on screen. Scroll/drag input is still tracked
        // off-screen, so it looks exactly the same when you come back to it.
        this.visible = true;
        if (typeof IntersectionObserver !== 'undefined') {
            this.visibilityObserver = new IntersectionObserver((entries) => {
                // A fast scroll can deliver "came on screen" and "went off" in one batch:
                // the last entry is the current state (reading the first left it stuck off).
                const entry = entries[entries.length - 1];
                const wasVisible = this.visible;
                this.visible = entry.isIntersecting;
                // Coming back on screen: re-send any pictures that finished loading while it was off screen
                if (this.visible && !wasVisible && this.medias) {
                    this.medias.forEach((m) => {
                        const t = m.program.uniforms.tMap.value;
                        if (t.image) t.needsUpdate = true;
                    });
                }
            });
            this.visibilityObserver.observe(this.container);
        }
        // If the browser drops the WebGL context (low memory, phone tab in the background),
        // ask for it back and rebuild the gallery when it returns, instead of staying blank.
        const canvas = this.renderer.gl.canvas;
        this.onContextLost = (e) => {
            e.preventDefault();
            window.cancelAnimationFrame(this.raf);
        };
        this.onContextRestored = () => onContextRestored && onContextRestored();
        canvas.addEventListener('webglcontextlost', this.onContextLost);
        canvas.addEventListener('webglcontextrestored', this.onContextRestored);
        this.update();
        this.addEventListeners();
    }
    createRenderer() {
        this.renderer = new Renderer({
            alpha: true,
            antialias: true,
            dpr: Math.min(window.devicePixelRatio || 1, 2)
        });
        this.gl = this.renderer.gl;
        this.gl.clearColor(0, 0, 0, 0);
        this.container.appendChild(this.gl.canvas);
    }
    createCamera() {
        this.camera = new Camera(this.gl);
        this.camera.fov = 45;
        this.camera.position.z = 20;
    }
    createScene() {
        this.scene = new Transform();
    }
    createGeometry() {
        this.planeGeometry = new Plane(this.gl, {
            heightSegments: 50,
            widthSegments: 100
        });
    }
    createMedias(items, bend = 1, textColor, borderRadius, font) {
        const defaultItems = [
            { image: `https://picsum.photos/seed/1/800/600?grayscale`, text: 'Bridge' },
            { image: `https://picsum.photos/seed/2/800/600?grayscale`, text: 'Desk Setup' },
            { image: `https://picsum.photos/seed/3/800/600?grayscale`, text: 'Waterfall' },
            { image: `https://picsum.photos/seed/4/800/600?grayscale`, text: 'Strawberries' },
            { image: `https://picsum.photos/seed/5/800/600?grayscale`, text: 'Deep Diving' },
            { image: `https://picsum.photos/seed/16/800/600?grayscale`, text: 'Train Track' },
            { image: `https://picsum.photos/seed/17/800/600?grayscale`, text: 'Santorini' },
            { image: `https://picsum.photos/seed/8/800/600?grayscale`, text: 'Blurry Lights' },
            { image: `https://picsum.photos/seed/9/800/600?grayscale`, text: 'New York' },
            { image: `https://picsum.photos/seed/10/800/600?grayscale`, text: 'Good Boy' },
            { image: `https://picsum.photos/seed/21/800/600?grayscale`, text: 'Coastline' },
            { image: `https://picsum.photos/seed/12/800/600?grayscale`, text: 'Palm Trees' }
        ];
        const galleryItems = items && items.length ? items : defaultItems;
        this.mediasImages = galleryItems.concat(galleryItems);
        this.medias = this.mediasImages.map((data, index) => {
            return new Media({
                geometry: this.planeGeometry,
                gl: this.gl,
                image: data.image,
                index,
                length: this.mediasImages.length,
                renderer: this.renderer,
                scene: this.scene,
                screen: this.screen,
                text: data.text,
                link: data.link,
                viewport: this.viewport,
                bend,
                textColor,
                borderRadius,
                font
            });
        });
    }
    onTouchDown(e) {
        this.isDown = true;
        this.scroll.position = this.scroll.current;
        this.start = e.touches ? e.touches[0].clientX : e.clientX;
        this.startY = e.touches ? e.touches[0].clientY : e.clientY;
        this.hasDragged = false;
    }
    onTouchMove(e) {
        if (!this.isDown) return;
        const x = e.touches ? e.touches[0].clientX : e.clientX;
        const distance = (this.start - x) * (this.scrollSpeed * 0.025);
        if (Math.abs(this.start - x) > 5) {
            this.hasDragged = true;
        }
        this.scroll.target = this.scroll.position + distance;
    }
    onTouchUp(e) {
        if (!this.hasDragged && this.onItemClick) {
            const clientX = e.changedTouches ? e.changedTouches[0].clientX : e.clientX;
            const clientY = e.changedTouches ? e.changedTouches[0].clientY : e.clientY;
            this.handleClick(clientX, clientY);
        }
        this.isDown = false;
        this.onCheck();
    }
    handleClick(clientX, clientY) {
        if (!this.medias || !this.camera || !this.renderer) return;
        const rect = this.renderer.gl.canvas.getBoundingClientRect();
        const ndcX = ((clientX - rect.left) / rect.width) * 2 - 1;
        const ndcY = -((clientY - rect.top) / rect.height) * 2 + 1;
        const fov = (this.camera.fov * Math.PI) / 180;
        const halfH = Math.tan(fov / 2) * this.camera.position.z;
        const halfW = halfH * this.camera.aspect;
        const worldX = ndcX * halfW;
        const worldY = ndcY * halfH;
        let closestMedia = null;
        let closestDist = Infinity;
        for (const media of this.medias) {
            const px = media.plane.position.x;
            const py = media.plane.position.y;
            const hw = media.plane.scale.x / 2;
            const hh = media.plane.scale.y / 2;
            if (worldX >= px - hw && worldX <= px + hw && worldY >= py - hh && worldY <= py + hh) {
                const dist = Math.abs(worldX - px);
                if (dist < closestDist) {
                    closestDist = dist;
                    closestMedia = media;
                }
            }
        }
        if (closestMedia && closestMedia.link) {
            this.onItemClick(closestMedia.link);
        }
    }
    onWheel(e) {
        const delta = e.deltaY || e.wheelDelta || e.detail;
        if (!delta) return;
        // Remember where this burst of wheel input started, so onCheck can tell
        // whether the user actually asked to move.
        if (this.wheelStart === undefined || this.wheelStart === null) {
            this.wheelStart = this.scroll.target;
        }
        this.scroll.target += (delta > 0 ? this.scrollSpeed : -this.scrollSpeed) * 0.2;
        this.onCheckDebounce();
    }
    onCheck() {
        if (!this.medias || !this.medias[0]) return;
        const width = this.medias[0].width;
        let itemIndex = Math.round(this.scroll.target / width);
        // A trackpad sends dozens of wheel events per swipe, so the nudges above add
        // up to more than half a card and the rounding lands on the next one. A mouse
        // wheel sends one event per notch, which is far less than half a card, so the
        // rounding used to pull it straight back to the same card. If a wheel burst
        // moved at all but would land back where it started, step one card that way.
        if (this.wheelStart !== undefined && this.wheelStart !== null) {
            const startIndex = Math.round(this.wheelStart / width);
            const moved = this.scroll.target - this.wheelStart;
            if (itemIndex === startIndex && moved !== 0) {
                itemIndex += moved > 0 ? 1 : -1;
            }
            this.wheelStart = null;
        }
        this.scroll.target = width * itemIndex;
    }
    onResize() {
        this.screen = {
            width: this.container.clientWidth,
            height: this.container.clientHeight
        };
        this.renderer.setSize(this.screen.width, this.screen.height);
        this.camera.perspective({
            aspect: this.screen.width / this.screen.height
        });
        const fov = (this.camera.fov * Math.PI) / 180;
        const height = 2 * Math.tan(fov / 2) * this.camera.position.z;
        const width = height * this.camera.aspect;
        this.viewport = { width, height };
        if (this.medias) {
            this.medias.forEach(media => media.onResize({ screen: this.screen, viewport: this.viewport }));
        }
    }
    update() {
        this.scroll.current = lerp(this.scroll.current, this.scroll.target, this.scroll.ease);
        const direction = this.scroll.current > this.scroll.last ? 'right' : 'left';
        if (this.visible) {
            if (this.medias) {
                this.medias.forEach(media => media.update(this.scroll, direction));
            }
            this.renderer.render({ scene: this.scene, camera: this.camera });
        }
        this.scroll.last = this.scroll.current;
        this.raf = window.requestAnimationFrame(this.update.bind(this));
    }
    addEventListeners() {
        this.boundOnResize = this.onResize.bind(this);
        this.boundOnWheel = this.onWheel.bind(this);
        this.boundOnTouchDown = this.onTouchDown.bind(this);
        this.boundOnTouchMove = this.onTouchMove.bind(this);
        this.boundOnTouchUp = this.onTouchUp.bind(this);
        window.addEventListener('resize', this.boundOnResize);
        // The gallery's box can change size without the window resizing (fonts, lazy sections above it):
        // follow the box itself, so the drawing never stays at a stale or zero size
        if (typeof ResizeObserver !== 'undefined') {
            this.resizeObserver = new ResizeObserver(() => this.onResize());
            this.resizeObserver.observe(this.container);
        }
        window.addEventListener('mousewheel', this.boundOnWheel);
        window.addEventListener('wheel', this.boundOnWheel);
        window.addEventListener('mousedown', this.boundOnTouchDown);
        window.addEventListener('mousemove', this.boundOnTouchMove);
        window.addEventListener('mouseup', this.boundOnTouchUp);
        window.addEventListener('touchstart', this.boundOnTouchDown);
        window.addEventListener('touchmove', this.boundOnTouchMove);
        window.addEventListener('touchend', this.boundOnTouchUp);
    }
    destroy() {
        window.cancelAnimationFrame(this.raf);
        if (this.visibilityObserver) this.visibilityObserver.disconnect();
        if (this.resizeObserver) this.resizeObserver.disconnect();
        window.removeEventListener('resize', this.boundOnResize);
        window.removeEventListener('mousewheel', this.boundOnWheel);
        window.removeEventListener('wheel', this.boundOnWheel);
        window.removeEventListener('mousedown', this.boundOnTouchDown);
        window.removeEventListener('mousemove', this.boundOnTouchMove);
        window.removeEventListener('mouseup', this.boundOnTouchUp);
        window.removeEventListener('touchstart', this.boundOnTouchDown);
        window.removeEventListener('touchmove', this.boundOnTouchMove);
        window.removeEventListener('touchend', this.boundOnTouchUp);
        if (this.renderer && this.renderer.gl) {
            const gl = this.renderer.gl;
            if (this.onContextLost) gl.canvas.removeEventListener('webglcontextlost', this.onContextLost);
            if (this.onContextRestored) gl.canvas.removeEventListener('webglcontextrestored', this.onContextRestored);
            // Free the WebGL context right away. Browsers allow only a few at once and silently
            // drop the oldest, which is what left the gallery blank after a few visits.
            gl.getExtension('WEBGL_lose_context')?.loseContext();
            if (gl.canvas.parentNode) gl.canvas.parentNode.removeChild(gl.canvas);
        }
    }
}

export default function CircularGallery({
    items,
    bend = 3,
    textColor = '#ffffff',
    borderRadius = 0.05,
    font = 'bold 30px Figtree',
    scrollSpeed = 2,
    scrollEase = 0.05,
    onItemClick
}) {
    const containerRef = useRef(null);
    // Bumped when a lost WebGL context comes back, which rebuilds the gallery from scratch
    const [generation, setGeneration] = useState(0);
    useEffect(() => {
        const app = new App(containerRef.current, {
            items, bend, textColor, borderRadius, font, scrollSpeed, scrollEase, onItemClick,
            onContextRestored: () => setGeneration((g) => g + 1),
        });
        return () => {
            app.destroy();
        };
    }, [items, bend, textColor, borderRadius, font, scrollSpeed, scrollEase, onItemClick, generation]);
    return <div className="circular-gallery" ref={containerRef} style={{ cursor: onItemClick ? 'pointer' : 'grab' }} />;
}
