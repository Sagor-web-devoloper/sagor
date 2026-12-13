/* =========================================================
   MD SAGOR HOSSAIN — FUTURISTIC FLOWING WAVE BACKGROUND
   File: js/sections/background.js (Mobile Optimized)
========================================================= */

(() => {
    "use strict";

    /* =========================================
       1. ELEMENTS & INITIALIZATION
    ========================================= */

    const bgLayer = document.querySelector(".bg-layer");
    const canvas = document.getElementById("particle-canvas");

    if (!bgLayer || !canvas || bgLayer.dataset.initialized === "true") {
        return;
    }

    const ctx = canvas.getContext("2d", { alpha: true });

    if (!ctx) return;

    bgLayer.dataset.initialized = "true";

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    const PALETTE = [
        "#00D9FF",
        "#168BFF",
        "#7357FF",
        "#A855F7",
        "#D5F5FF"
    ];

    const MOUSE_INFLUENCE = 12;

    let width = 0;
    let height = 0;
    let isMobile = window.innerWidth <= 768;
    let dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.25 : 1.5);

    let particleCount = isMobile ? 28 : 70;
    let connectionDistance = isMobile ? 75 : 120;
    let maxDistanceSq = connectionDistance * connectionDistance;

    let particles = [];
    let animationFrame = null;
    let previousTime = 0;
    let visible = !document.hidden;
    let reducedMotion = motionQuery.matches;

    /* =========================================
       2. MOUSE PARALLAX (DESKTOP / POINTER)
    ========================================= */

    const mouse = {
        x: 0,
        y: 0,
        targetX: 0,
        targetY: 0
    };

    window.addEventListener(
        "pointermove",
        (event) => {
            if (isMobile || !width || !height) return;

            mouse.targetX = (event.clientX / width - 0.5) * 2;
            mouse.targetY = (event.clientY / height - 0.5) * 2;
        },
        { passive: true }
    );

    window.addEventListener("pointerleave", () => {
        mouse.targetX = 0;
        mouse.targetY = 0;
    });

    /* =========================================
       3. CANVAS RESIZE
    ========================================= */

    function updateViewportMetrics() {
        width = window.innerWidth;
        height = window.innerHeight;
        isMobile = width <= 768;

        dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.25 : 1.5);
        particleCount = isMobile ? 28 : 70;
        connectionDistance = isMobile ? 75 : 120;
        maxDistanceSq = connectionDistance * connectionDistance;
    }

    function resize() {
        updateViewportMetrics();

        canvas.width = Math.round(width * dpr);
        canvas.height = Math.round(height * dpr);

        canvas.style.width = `${width}px`;
        canvas.style.height = `${height}px`;

        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    /* =========================================
       4. CREATE PARTICLES
    ========================================= */

    function createParticles() {
        particles = [];

        for (let i = 0; i < particleCount; i++) {
            const color = PALETTE[Math.floor(Math.random() * PALETTE.length)];
            const x = Math.random() * width;
            const y = Math.random() * height;

            particles.push({
                x,
                y,
                displayX: x,
                displayY: y,
                radius: Math.random() * 1.5 + 0.5,
                alpha: Math.random() * 0.5 + 0.2,
                speedX: (Math.random() - 0.5) * 0.22,
                speedY: (Math.random() - 0.5) * 0.18,
                phase: Math.random() * Math.PI * 2,
                pulseSpeed: Math.random() * 0.0014 + 0.0005,
                color
            });
        }
    }

    /* =========================================
       5. PARTICLE MOVEMENT
    ========================================= */

    function updateParticles(delta, time) {
        const movement = Math.min(delta, 40) / 16.67;
        const waveX = time * 0.00035;
        const waveY = time * 0.0003;
        const amplitude = isMobile ? 4 : 7;

        for (let i = 0; i < particles.length; i++) {
            const p = particles[i];

            p.x += p.speedX * movement;
            p.y += p.speedY * movement;
            p.phase += p.pulseSpeed * delta;

            if (p.x < -10) p.x = width + 10;
            else if (p.x > width + 10) p.x = -10;

            if (p.y < -10) p.y = height + 10;
            else if (p.y > height + 10) p.y = -10;

            p.displayX = p.x + Math.sin(waveX + p.phase) * amplitude;
            p.displayY = p.y + Math.cos(waveY + p.phase) * amplitude;
        }
    }

    /* =========================================
       6. PARTICLE CONNECTIONS (BATCHED)
    ========================================= */

    function drawConnections() {
        ctx.save();
        ctx.lineWidth = 0.7;
        ctx.strokeStyle = "#38BDF8";

        for (let i = 0; i < particles.length; i++) {
            const a = particles[i];

            for (let j = i + 1; j < particles.length; j++) {
                const b = particles[j];
                const dx = a.displayX - b.displayX;
                const dy = a.displayY - b.displayY;
                const distSq = dx * dx + dy * dy;

                if (distSq > maxDistanceSq) continue;

                const distance = Math.sqrt(distSq);
                ctx.globalAlpha = (1 - distance / connectionDistance) * 0.12;

                ctx.beginPath();
                ctx.moveTo(a.displayX, a.displayY);
                ctx.lineTo(b.displayX, b.displayY);
                ctx.stroke();
            }
        }

        ctx.restore();
    }

    /* =========================================
       7. GLOW PARTICLES
    ========================================= */

    function drawParticles() {
        ctx.save();

        for (let i = 0; i < particles.length; i++) {
            const p = particles[i];
            const pulse = reducedMotion ? 1 : 0.65 + Math.sin(p.phase) * 0.35;

            ctx.globalAlpha = p.alpha * pulse;
            ctx.fillStyle = p.color;

            if (!isMobile) {
                ctx.shadowColor = p.color;
                ctx.shadowBlur = p.radius * 7;
            }

            ctx.beginPath();
            ctx.arc(p.displayX, p.displayY, p.radius, 0, Math.PI * 2);
            ctx.fill();
        }

        ctx.restore();
    }

    /* =========================================
       8. BRIGHT LIGHT POINTS
    ========================================= */

    function drawLightPoints(time) {
        if (isMobile) return;

        ctx.save();
        ctx.fillStyle = "#B9F7FF";

        for (let i = 0; i < particles.length; i += 9) {
            const p = particles[i];
            const pulse = reducedMotion
                ? 1
                : 0.5 + Math.sin(time * 0.001 + p.phase) * 0.5;
            const radius = 2.1 * pulse;

            ctx.globalAlpha = 0.55 * pulse;
            ctx.shadowColor = p.color;
            ctx.shadowBlur = 16;

            ctx.beginPath();
            ctx.arc(p.displayX, p.displayY, radius, 0, Math.PI * 2);
            ctx.fill();

            ctx.shadowBlur = 0;
            ctx.globalAlpha = 0.25 * pulse;
            ctx.fillRect(p.displayX - 7, p.displayY - 0.5, 14, 1);
        }

        ctx.restore();
    }

    /* =========================================
       9. MAIN RENDER
    ========================================= */

    function render(time) {
        if (!visible || reducedMotion) {
            animationFrame = null;
            return;
        }

        const delta = previousTime ? Math.min(time - previousTime, 40) : 16.67;
        previousTime = time;

        ctx.clearRect(0, 0, width, height);

        if (!isMobile) {
            mouse.x += (mouse.targetX - mouse.x) * 0.025;
            mouse.y += (mouse.targetY - mouse.y) * 0.025;
        } else {
            mouse.x = 0;
            mouse.y = 0;
        }

        ctx.save();
        ctx.translate(mouse.x * MOUSE_INFLUENCE, mouse.y * MOUSE_INFLUENCE);

        updateParticles(delta, time);
        drawConnections();
        drawParticles();
        drawLightPoints(time);

        ctx.restore();

        animationFrame = requestAnimationFrame(render);
    }

    /* =========================================
       10. STATIC REDUCED-MOTION RENDER
    ========================================= */

    function renderStatic() {
        ctx.clearRect(0, 0, width, height);

        for (let i = 0; i < particles.length; i++) {
            particles[i].displayX = particles[i].x;
            particles[i].displayY = particles[i].y;
        }

        drawConnections();
        drawParticles();
        drawLightPoints(0);
    }

    /* =========================================
       11. ANIMATION CONTROL
    ========================================= */

    function start() {
        if (!visible || reducedMotion) {
            renderStatic();
            return;
        }

        if (animationFrame !== null) return;

        previousTime = 0;
        animationFrame = requestAnimationFrame(render);
    }

    function stop() {
        if (animationFrame !== null) {
            cancelAnimationFrame(animationFrame);
            animationFrame = null;
        }
    }

    /* =========================================
       12. EVENTS & LIFECYCLE
    ========================================= */

    function handleMotionChange(event) {
        reducedMotion = event.matches;
        stop();

        if (reducedMotion) {
            renderStatic();
        } else if (visible) {
            start();
        }
    }

    if (motionQuery.addEventListener) {
        motionQuery.addEventListener("change", handleMotionChange);
    } else {
        motionQuery.addListener(handleMotionChange);
    }

    document.addEventListener("visibilitychange", () => {
        visible = !document.hidden;

        if (visible) {
            start();
        } else {
            stop();
        }
    });

    let resizeTimer = null;

    window.addEventListener(
        "resize",
        () => {
            clearTimeout(resizeTimer);

            resizeTimer = setTimeout(() => {
                resize();
                createParticles();

                if (reducedMotion) {
                    renderStatic();
                } else if (visible) {
                    stop();
                    start();
                }
            }, 140);
        },
        { passive: true }
    );

    window.addEventListener("pagehide", stop);

    window.addEventListener("pageshow", () => {
        visible = !document.hidden;
        if (visible) start();
    });

    /* =========================================
       13. INITIALIZE
    ========================================= */

    resize();
    createParticles();

    if (reducedMotion) {
        renderStatic();
    } else {
        start();
    }
})();