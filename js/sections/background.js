/* =========================================================
   MD SAGOR HOSSAIN — FUTURISTIC FLOWING WAVE BACKGROUND
   File: js/sections/background.js
========================================================= */

(() => {
    "use strict";

    /* =========================================
       01. ELEMENTS & INITIALIZATION
    ========================================= */

    const bgLayer = document.querySelector(".bg-layer");
    const canvas = document.getElementById("particle-canvas");

    if (!bgLayer || !canvas) return;

    if (bgLayer.dataset.initialized === "true") return;

    const ctx = canvas.getContext("2d", { alpha: true });

    if (!ctx) return;

    bgLayer.dataset.initialized = "true";

    const motionQuery = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );

    const mobile = window.innerWidth <= 768;

    const CONFIG = {
        particleCount: mobile ? 35 : 75,
        connectionDistance: mobile ? 85 : 125,

        colors: [
            "#00D9FF",
            "#168BFF",
            "#7357FF",
            "#A855F7",
            "#D5F5FF"
        ],

        mouseInfluence: 12
    };

    let width = 0;
    let height = 0;

    let dpr = Math.min(
        window.devicePixelRatio || 1,
        1.5
    );

    let particles = [];
    let animationFrame = null;
    let previousTime = 0;
    let visible = !document.hidden;

    let reducedMotion = motionQuery.matches;

    /* =========================================
       02. MOUSE PARALLAX
    ========================================= */

    const mouse = {
        x: 0,
        y: 0,
        targetX: 0,
        targetY: 0
    };

    window.addEventListener("pointermove", (event) => {
        mouse.targetX =
            (event.clientX / width - 0.5) * 2;

        mouse.targetY =
            (event.clientY / height - 0.5) * 2;
    }, { passive: true });

    window.addEventListener("pointerleave", () => {
        mouse.targetX = 0;
        mouse.targetY = 0;
    });

    /* =========================================
       03. CANVAS RESIZE
    ========================================= */

    function resize() {
        width = window.innerWidth;
        height = window.innerHeight;

        dpr = Math.min(
            window.devicePixelRatio || 1,
            1.5
        );

        canvas.width = Math.round(width * dpr);
        canvas.height = Math.round(height * dpr);

        canvas.style.width = `${width}px`;
        canvas.style.height = `${height}px`;

        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    /* =========================================
       04. CREATE PARTICLES
    ========================================= */

    function createParticles() {
        particles = [];

        for (let i = 0; i < CONFIG.particleCount; i++) {
            const color = CONFIG.colors[
                Math.floor(Math.random() * CONFIG.colors.length)
            ];

            particles.push({
                x: Math.random() * width,
                y: Math.random() * height,

                baseX: Math.random() * width,
                baseY: Math.random() * height,

                radius: Math.random() * 1.6 + 0.5,

                alpha: Math.random() * 0.55 + 0.2,

                speedX: (Math.random() - 0.5) * 0.22,
                speedY: (Math.random() - 0.5) * 0.18,

                phase: Math.random() * Math.PI * 2,

                pulseSpeed: Math.random() * 0.0015 + 0.0005,

                color
            });
        }
    }

    /* =========================================
       05. PARTICLE MOVEMENT
    ========================================= */

    function updateParticles(delta, time) {
        const movement = Math.min(delta, 40) / 16.67;

        particles.forEach(particle => {
            particle.x += particle.speedX * movement;
            particle.y += particle.speedY * movement;

            particle.phase += particle.pulseSpeed * delta;

            /* Wrap around screen */

            if (particle.x < -10) particle.x = width + 10;
            if (particle.x > width + 10) particle.x = -10;

            if (particle.y < -10) particle.y = height + 10;
            if (particle.y > height + 10) particle.y = -10;

            /* Subtle organic movement */

            particle.displayX =
                particle.x +
                Math.sin(time * 0.00035 + particle.phase) * 7;

            particle.displayY =
                particle.y +
                Math.cos(time * 0.0003 + particle.phase) * 7;
        });
    }

    /* =========================================
       06. PARTICLE CONNECTIONS
    ========================================= */

    function drawConnections() {
        const maxDistance = CONFIG.connectionDistance;

        for (let i = 0; i < particles.length; i++) {
            const a = particles[i];

            for (let j = i + 1; j < particles.length; j++) {
                const b = particles[j];

                const dx = a.displayX - b.displayX;
                const dy = a.displayY - b.displayY;

                const distance = Math.sqrt(dx * dx + dy * dy);

                if (distance > maxDistance) continue;

                const opacity =
                    (1 - distance / maxDistance) * 0.12;

                ctx.save();

                ctx.globalAlpha = opacity;

                const gradient = ctx.createLinearGradient(
                    a.displayX,
                    a.displayY,
                    b.displayX,
                    b.displayY
                );

                gradient.addColorStop(0, "#00D9FF");
                gradient.addColorStop(1, "#A855F7");

                ctx.strokeStyle = gradient;
                ctx.lineWidth = 0.7;

                ctx.beginPath();
                ctx.moveTo(a.displayX, a.displayY);
                ctx.lineTo(b.displayX, b.displayY);
                ctx.stroke();

                ctx.restore();
            }
        }
    }

    /* =========================================
       07. GLOW PARTICLES
    ========================================= */

    function drawParticles(time) {
        particles.forEach(particle => {
            const pulse = reducedMotion
                ? 1
                : 0.65 + Math.sin(particle.phase) * 0.35;

            const alpha = particle.alpha * pulse;

            ctx.save();

            ctx.globalAlpha = alpha;

            ctx.fillStyle = particle.color;

            ctx.shadowColor = particle.color;
            ctx.shadowBlur = particle.radius * 8;

            ctx.beginPath();

            ctx.arc(
                particle.displayX ?? particle.x,
                particle.displayY ?? particle.y,
                particle.radius,
                0,
                Math.PI * 2
            );

            ctx.fill();

            ctx.restore();
        });
    }

    /* =========================================
       08. BRIGHT LIGHT POINTS
    ========================================= */

    function drawLightPoints(time) {
        particles.forEach((particle, index) => {
            if (index % 9 !== 0) return;

            const x = particle.displayX ?? particle.x;
            const y = particle.displayY ?? particle.y;

            const pulse = reducedMotion
                ? 1
                : 0.5 + Math.sin(
                    time * 0.001 + particle.phase
                ) * 0.5;

            const radius = 2.2 * pulse;

            ctx.save();

            ctx.globalAlpha = 0.55 * pulse;

            ctx.fillStyle = "#B9F7FF";

            ctx.shadowColor = particle.color;
            ctx.shadowBlur = 18;

            ctx.beginPath();
            ctx.arc(x, y, radius, 0, Math.PI * 2);
            ctx.fill();

            /* Horizontal light flare */

            ctx.globalAlpha = 0.25 * pulse;

            ctx.fillRect(x - 7, y - 0.5, 14, 1);

            ctx.restore();
        });
    }

    /* =========================================
       09. MAIN RENDER
    ========================================= */

    function render(time) {
        if (!visible || reducedMotion) {
            animationFrame = null;
            return;
        }

        const delta = previousTime
            ? Math.min(time - previousTime, 40)
            : 16.67;

        previousTime = time;

        ctx.clearRect(0, 0, width, height);

        /* Smooth mouse movement */

        mouse.x += (mouse.targetX - mouse.x) * 0.025;
        mouse.y += (mouse.targetY - mouse.y) * 0.025;

        ctx.save();

        ctx.translate(
            mouse.x * CONFIG.mouseInfluence,
            mouse.y * CONFIG.mouseInfluence
        );

        updateParticles(delta, time);

        drawConnections();
        drawParticles(time);
        drawLightPoints(time);

        ctx.restore();

        animationFrame = requestAnimationFrame(render);
    }

    /* =========================================
       10. STATIC REDUCED-MOTION RENDER
    ========================================= */

    function renderStatic() {
        ctx.clearRect(0, 0, width, height);

        particles.forEach(particle => {
            particle.displayX = particle.x;
            particle.displayY = particle.y;
        });

        drawConnections();
        drawParticles(0);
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
       12. REDUCED MOTION CHANGE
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
        motionQuery.addEventListener(
            "change",
            handleMotionChange
        );
    } else {
        motionQuery.addListener(handleMotionChange);
    }

    /* =========================================
       13. VISIBILITY CONTROL
    ========================================= */

    document.addEventListener("visibilitychange", () => {
        visible = !document.hidden;

        if (visible) {
            start();
        } else {
            stop();
        }
    });

    /* =========================================
       14. RESIZE CONTROL
    ========================================= */

    let resizeTimer = null;

    window.addEventListener("resize", () => {
        clearTimeout(resizeTimer);

        resizeTimer = setTimeout(() => {
            resize();
            createParticles();

            if (reducedMotion) {
                renderStatic();
            }
        }, 120);

    }, { passive: true });

    /* =========================================
       15. PAGE LIFECYCLE
    ========================================= */

    window.addEventListener("pagehide", stop);

    window.addEventListener("pageshow", () => {
        visible = !document.hidden;

        if (visible) start();
    });

    /* =========================================
       16. INITIALIZE
    ========================================= */

    resize();
    createParticles();

    if (reducedMotion) {
        renderStatic();
    } else {
        start();
    }

})();
