/* ============================================================
   HIMACHAL PETROCHEMICALS
   CUSTOM LATEX FORMULATION
   PREMIUM MOTION ENGINE
   ============================================================ */

(() => {

    "use strict";


    /* ============================================================
       CONFIG
    ============================================================ */

    const CONFIG = {

        loaderDuration: 1800,

        revealOffset: "0px 0px -70px 0px",

        heroParallax: 0.16,

        cursor: true,

        magnetic: true,

        tilt: true,

        counters: true

    };


    /* ============================================================
       HELPERS
    ============================================================ */

    const $ = (selector, parent = document) =>
        parent.querySelector(selector);


    const $$ = (selector, parent = document) =>
        [...parent.querySelectorAll(selector)];


    const clamp = (value, min, max) =>
        Math.min(Math.max(value, min), max);


    const lerp = (a, b, amount) =>
        a + (b - a) * amount;


    /* ============================================================
       DEVICE CHECK
    ============================================================ */

    const isMobile =
        window.matchMedia("(max-width: 768px)").matches;


    const isTablet =
        window.matchMedia("(max-width: 1024px)").matches;


    const reducedMotion =
        window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;


    /* ============================================================
       MAIN ELEMENTS
    ============================================================ */

    const navbar = $("nav");

    const hero = $(".hero");

    const heroLeft = $(".hero-left");

    const heroRight = $(".hero-right");

    const logo = $(".logo");

    const stats = $(".stats");


    /* ============================================================
       MOTION CSS
    ============================================================ */

    const style = document.createElement("style");

    style.id = "hp-custom-motion";

    style.textContent = `

        /* =====================================================
           GLOBAL
        ===================================================== */

        html {
            scroll-behavior: smooth;
        }


        body {
            overflow-x: hidden;
        }


        /* =====================================================
           LOADER
        ===================================================== */

        #hp-loader {

            position: fixed;

            inset: 0;

            z-index: 999999;

            background:
                radial-gradient(
                    circle at center,
                    rgba(217,119,6,.12),
                    transparent 32%
                ),
                #020617;

            display: flex;

            align-items: center;

            justify-content: center;

            overflow: hidden;

            transition:
                opacity .9s ease,
                visibility .9s ease;

        }


        #hp-loader.loaded {

            opacity: 0;

            visibility: hidden;

            pointer-events: none;

        }


        #hp-loader::before {

            content: "";

            position: absolute;

            width: 420px;

            height: 420px;

            border-radius: 50%;

            border: 1px solid
                rgba(245,158,11,.25);

            animation:
                hpLoaderRotate
                5s linear infinite;

        }


        #hp-loader::after {

            content: "";

            position: absolute;

            width: 620px;

            height: 620px;

            border-radius: 50%;

            border: 1px solid
                rgba(245,158,11,.08);

            animation:
                hpLoaderRotateReverse
                8s linear infinite;

        }


        .hp-loader-inner {

            position: relative;

            z-index: 2;

            text-align: center;

            color: white;

        }


        .hp-loader-logo {

            width: 90px;

            height: 90px;

            object-fit: contain;

            margin: 0 auto 20px;

            filter:
                drop-shadow(
                    0 0 20px
                    rgba(245,158,11,.25)
                );

            animation:
                hpLoaderLogo
                1.2s
                cubic-bezier(.16,1,.3,1)
                forwards;

        }


        .hp-loader-title {

            font-size: 28px;

            letter-spacing: 4px;

            font-weight: 900;

            opacity: 0;

            transform:
                translateY(15px);

            animation:
                hpLoaderText
                .8s
                .2s
                ease
                forwards;

        }


        .hp-loader-subtitle {

            display: block;

            margin-top: 5px;

            color: #f59e0b;

            font-size: 11px;

            letter-spacing: 5px;

            font-weight: 700;

            opacity: 0;

            animation:
                hpLoaderText
                .8s
                .35s
                ease
                forwards;

        }


        .hp-loader-line {

            width: 250px;

            height: 2px;

            background:
                rgba(255,255,255,.1);

            margin: 30px auto 12px;

            overflow: hidden;

        }


        .hp-loader-progress {

            width: 0;

            height: 100%;

            background:
                linear-gradient(
                    90deg,
                    #b45309,
                    #f59e0b,
                    #fbbf24
                );

            animation:
                hpLoaderProgress
                ${CONFIG.loaderDuration}ms
                cubic-bezier(.4,0,.2,1)
                forwards;

        }


        .hp-loader-status {

            font-size: 10px;

            color: #64748b;

            letter-spacing: 2px;

            text-transform: uppercase;

        }


        @keyframes hpLoaderRotate {

            from {
                transform: rotate(0deg);
            }

            to {
                transform: rotate(360deg);
            }

        }


        @keyframes hpLoaderRotateReverse {

            from {
                transform: rotate(360deg);
            }

            to {
                transform: rotate(0deg);
            }

        }


        @keyframes hpLoaderLogo {

            from {
                opacity: 0;
                transform:
                    scale(.5)
                    rotate(-20deg);
            }

            to {
                opacity: 1;
                transform:
                    scale(1)
                    rotate(0);
            }

        }


        @keyframes hpLoaderText {

            to {
                opacity: 1;
                transform:
                    translateY(0);
            }

        }


        @keyframes hpLoaderProgress {

            0% {
                width: 0;
            }

            75% {
                width: 82%;
            }

            100% {
                width: 100%;
            }

        }


        /* =====================================================
           HERO MOUSE LIGHT
        ===================================================== */

        .hero {

            position: relative;

            isolation: isolate;

        }


        .hero::after {

            content: "";

            position: absolute;

            inset: 0;

            z-index: 0;

            pointer-events: none;

            background:
                radial-gradient(
                    circle 260px at
                    var(--hero-x,50%)
                    var(--hero-y,50%),
                    rgba(245,158,11,.13),
                    transparent 70%
                );

            opacity: 0;

            transition:
                opacity .4s ease;

        }


        .hero.hp-mouse-active::after {

            opacity: 1;

        }


        .hero-grid {

            position: relative;

            z-index: 2;

        }


        /* =====================================================
           HERO IMAGE
        ===================================================== */

        .hero-right {

            transform-style:
                preserve-3d;

            perspective:
                1200px;

        }


        .hero-right::before {

            content: "";

            position: absolute;

            inset: -15px;

            border-radius: 25px;

            border:
                1px solid
                rgba(245,158,11,.18);

            pointer-events: none;

            opacity: 0;

            transform:
                scale(.95);

            transition:
                opacity .5s ease,
                transform .5s ease;

        }


        .hero-right:hover::before {

            opacity: 1;

            transform:
                scale(1);

        }


        .hero-right img {

            will-change:
                transform;

        }


        /* =====================================================
           HERO BADGE
        ===================================================== */

        .badge {

            position: relative;

            overflow: hidden;

        }


        .badge::after {

            content: "";

            position: absolute;

            top: 0;

            left: -120%;

            width: 80%;

            height: 100%;

            background:
                linear-gradient(
                    90deg,
                    transparent,
                    rgba(255,255,255,.65),
                    transparent
                );

            transform:
                skewX(-20deg);

        }


        .badge.hp-shine::after {

            animation:
                hpBadgeShine
                1.1s
                ease;

        }


        @keyframes hpBadgeShine {

            to {
                left: 140%;
            }

        }


        /* =====================================================
           REVEAL
        ===================================================== */

        .hp-reveal {

            opacity: 0;

            transform:
                translateY(65px);

            transition:
                opacity 1s
                cubic-bezier(.16,1,.3,1),

                transform 1s
                cubic-bezier(.16,1,.3,1);

        }


        .hp-reveal.hp-visible {

            opacity: 1;

            transform:
                translateY(0);

        }


        .hp-left-reveal {

            opacity: 0;

            transform:
                translateX(-70px);

            transition:
                opacity 1s
                cubic-bezier(.16,1,.3,1),

                transform 1s
                cubic-bezier(.16,1,.3,1);

        }


        .hp-left-reveal.hp-visible {

            opacity: 1;

            transform:
                translateX(0);

        }


        .hp-right-reveal {

            opacity: 0;

            transform:
                translateX(70px);

            transition:
                opacity 1s
                cubic-bezier(.16,1,.3,1),

                transform 1s
                cubic-bezier(.16,1,.3,1);

        }


        .hp-right-reveal.hp-visible {

            opacity: 1;

            transform:
                translateX(0);

        }


        /* =====================================================
           CARDS
        ===================================================== */

        .card,
        .app-card,
        .process-card,
        .features div {

            position: relative;

            overflow: hidden;

        }


        .card::before,
        .app-card::before,
        .process-card::before,
        .features div::before {

            content: "";

            position: absolute;

            inset: 0;

            background:
                linear-gradient(
                    120deg,
                    transparent 25%,
                    rgba(255,255,255,.65),
                    transparent 75%
                );

            transform:
                translateX(-130%);

            pointer-events: none;

        }


        .card:hover::before,
        .app-card:hover::before,
        .process-card:hover::before,
        .features div:hover::before {

            animation:
                hpCardShine
                .8s
                ease;

        }


        @keyframes hpCardShine {

            to {
                transform:
                    translateX(130%);
            }

        }


        /* =====================================================
           CARD ICON
        ===================================================== */

        .card i,
        .app-card i,
        .process-card i {

            transition:
                transform .5s
                cubic-bezier(.16,1,.3,1);

        }


        .card:hover i,
        .app-card:hover i,
        .process-card:hover i {

            transform:
                translateY(-7px)
                scale(1.12)
                rotate(-4deg);

        }


        /* =====================================================
           GLOW
        ===================================================== */

        .hp-card-glow {

            position: absolute;

            width: 180px;

            height: 180px;

            border-radius: 50%;

            pointer-events: none;

            background:
                radial-gradient(
                    circle,
                    rgba(245,158,11,.25),
                    transparent 70%
                );

            transform:
                translate(-50%,-50%);

            opacity: 0;

            transition:
                opacity .3s ease;

            z-index: 0;

        }


        /* =====================================================
           SPECIFICATIONS
        ===================================================== */

        .spec-row {

            position: relative;

            overflow: hidden;

            transition:
                transform .35s ease,
                background .35s ease;

        }


        .spec-row::after {

            content: "";

            position: absolute;

            left: 0;

            bottom: 0;

            width: 0;

            height: 2px;

            background:
                #f59e0b;

            transition:
                width .5s
                cubic-bezier(.16,1,.3,1);

        }


        .spec-row:hover {

            transform:
                translateX(7px);

        }


        .spec-row:hover::after {

            width: 100%;

        }


        .spec-right {

            transition:
                color .3s ease;

        }


        .spec-row:hover
        .spec-right {

            color:
                #d97706;

        }


        /* =====================================================
           PROCESS
        ===================================================== */

        .process-card {

            transform-style:
                preserve-3d;

        }


        .process-card h3,
        .process-card p,
        .process-card i {

            position: relative;

            z-index: 2;

        }


        /* =====================================================
           FEATURES
        ===================================================== */

        .features div {

            transition:
                transform .35s ease,
                box-shadow .35s ease;

        }


        .features div:hover {

            transform:
                translateY(-5px);

            box-shadow:
                0 15px 30px
                rgba(0,0,0,.1);

        }


        /* =====================================================
           CTA
        ===================================================== */

        .cta {

            position: relative;

            overflow: hidden;

        }


        .cta::before {

            content: "";

            position: absolute;

            width: 500px;

            height: 500px;

            border-radius: 50%;

            border:
                1px solid
                rgba(255,255,255,.12);

            top: 50%;

            left: 50%;

            transform:
                translate(-50%,-50%);

            animation:
                hpCtaPulse
                5s
                ease-in-out
                infinite;

        }


        @keyframes hpCtaPulse {

            0%,100% {
                transform:
                    translate(-50%,-50%)
                    scale(.8);

                opacity: .3;
            }

            50% {
                transform:
                    translate(-50%,-50%)
                    scale(1.15);

                opacity: .7;
            }

        }


        .cta .container {

            position: relative;

            z-index: 2;

        }


        /* =====================================================
           BUTTONS
        ===================================================== */

        .hp-magnetic {

            will-change:
                transform;

        }


        .btn,
        .whatsapp-btn,
        .quote-btn {

            position: relative;

            overflow: hidden;

        }


        .hp-button-shine {

            position: absolute;

            top: 0;

            left: -120%;

            width: 70%;

            height: 100%;

            pointer-events: none;

            background:
                linear-gradient(
                    90deg,
                    transparent,
                    rgba(255,255,255,.4),
                    transparent
                );

            transform:
                skewX(-20deg);

        }


        .hp-button-shine.run {

            animation:
                hpButtonShine
                .8s
                ease;

        }


        @keyframes hpButtonShine {

            to {
                left: 140%;
            }

        }


        .hp-ripple {

            position: absolute;

            border-radius: 50%;

            background:
                rgba(255,255,255,.3);

            transform:
                scale(0);

            pointer-events: none;

            animation:
                hpRipple
                .7s
                ease-out
                forwards;

        }


        @keyframes hpRipple {

            to {

                transform:
                    scale(2.7);

                opacity: 0;

            }

        }


        /* =====================================================
           FLOATING WHATSAPP
        ===================================================== */

        #hp-whatsapp {

            position: fixed;

            right: 24px;

            bottom: 24px;

            width: 58px;

            height: 58px;

            border-radius: 50%;

            background:
                #25d366;

            color: white;

            display: flex;

            align-items: center;

            justify-content: center;

            font-size: 27px;

            z-index: 9990;

            box-shadow:
                0 15px 35px
                rgba(37,211,102,.3);

            opacity: 0;

            transform:
                scale(.5)
                translateY(25px);

            transition:
                opacity .5s ease,
                transform .6s
                cubic-bezier(.16,1,.3,1);

        }


        #hp-whatsapp.show {

            opacity: 1;

            transform:
                scale(1)
                translateY(0);

        }


        #hp-whatsapp::before {

            content: "";

            position: absolute;

            inset: -6px;

            border-radius: 50%;

            border:
                1px solid
                rgba(37,211,102,.5);

            animation:
                hpWhatsappPulse
                2s
                infinite;

        }


        @keyframes hpWhatsappPulse {

            0% {
                transform: scale(1);
                opacity: .8;
            }

            70% {
                transform: scale(1.3);
                opacity: 0;
            }

            100% {
                opacity: 0;
            }

        }


        /* =====================================================
           BACK TOP
        ===================================================== */

        #hp-top {

            position: fixed;

            right: 25px;

            bottom: 95px;

            width: 45px;

            height: 45px;

            border: 0;

            border-radius: 50%;

            background:
                #0f172a;

            color: white;

            display: flex;

            align-items: center;

            justify-content: center;

            cursor: pointer;

            z-index: 9989;

            opacity: 0;

            visibility: hidden;

            transform:
                translateY(20px);

            transition:
                .4s ease;

        }


        #hp-top.show {

            opacity: 1;

            visibility: visible;

            transform:
                translateY(0);

        }


        #hp-top:hover {

            background:
                #d97706;

            transform:
                translateY(-5px);

        }


        /* =====================================================
           CURSOR
        ===================================================== */

        #hp-cursor-dot {

            position: fixed;

            width: 6px;

            height: 6px;

            border-radius: 50%;

            background:
                #f59e0b;

            pointer-events: none;

            z-index: 100001;

            transform:
                translate(-50%,-50%);

            box-shadow:
                0 0 15px
                rgba(245,158,11,.7);

        }


        #hp-cursor-ring {

            position: fixed;

            width: 34px;

            height: 34px;

            border-radius: 50%;

            border:
                1px solid
                rgba(245,158,11,.6);

            pointer-events: none;

            z-index: 100000;

            transform:
                translate(-50%,-50%);

            transition:
                width .25s ease,
                height .25s ease,
                background .25s ease;

        }


        #hp-cursor-ring.active {

            width: 58px;

            height: 58px;

            background:
                rgba(245,158,11,.08);

        }


        /* =====================================================
           MOBILE
        ===================================================== */

        @media(max-width:768px){

            #hp-cursor-dot,
            #hp-cursor-ring {

                display:none;

            }

            #hp-whatsapp {

                right:18px;

                bottom:18px;

            }

            #hp-top {

                right:18px;

                bottom:88px;

            }

        }


        /* =====================================================
           REDUCED MOTION
        ===================================================== */

        @media(prefers-reduced-motion:reduce){

            *,
            *::before,
            *::after {

                animation-duration:
                    .01ms !important;

                animation-iteration-count:
                    1 !important;

                transition-duration:
                    .01ms !important;

                scroll-behavior:
                    auto !important;

            }

        }

    `;

    document.head.appendChild(style);


    /* ============================================================
       CINEMATIC LOADER
    ============================================================ */

    const loader =
        document.createElement("div");

    loader.id =
        "hp-loader";

    loader.innerHTML = `

        <div class="hp-loader-inner">

            <img
                class="hp-loader-logo"
                src="images/ChatGPT Image Aug 2, 2026, 10_39_13 PM.png"
                alt="Himachal Petrochemicals"
            >

            <div class="hp-loader-title">
                HIMACHAL
            </div>

            <span class="hp-loader-subtitle">
                PETROCHEMICALS
            </span>

            <div class="hp-loader-line">
                <div class="hp-loader-progress"></div>
            </div>

            <div class="hp-loader-status">
                CUSTOM RUBBER SOLUTIONS
            </div>

        </div>

    `;

    document.body.prepend(loader);


    /* ============================================================
       HERO INTRO
    ============================================================ */

    if (
        !reducedMotion &&
        heroLeft &&
        heroRight
    ) {

        heroLeft.style.opacity = "0";

        heroLeft.style.transform =
            "translateY(40px)";


        heroRight.style.opacity = "0";

        heroRight.style.transform =
            "translateY(50px) scale(.96)";


        setTimeout(() => {

            heroLeft.style.transition =
                "opacity 1s cubic-bezier(.16,1,.3,1), transform 1s cubic-bezier(.16,1,.3,1)";

            heroRight.style.transition =
                "opacity 1.1s .15s cubic-bezier(.16,1,.3,1), transform 1.1s .15s cubic-bezier(.16,1,.3,1)";


            heroLeft.style.opacity = "1";

            heroLeft.style.transform =
                "translateY(0)";


            heroRight.style.opacity = "1";

            heroRight.style.transform =
                "translateY(0) scale(1)";


            const badge =
                $(".badge");

            if (badge) {

                setTimeout(() => {

                    badge.classList.add(
                        "hp-shine"
                    );

                }, 700);

            }

        }, CONFIG.loaderDuration + 100);

    }


    /* ============================================================
       HERO MOUSE DEPTH
    ============================================================ */

    if (
        hero &&
        !isMobile &&
        !reducedMotion
    ) {

        let mouseX = 0;

        let mouseY = 0;

        let currentX = 0;

        let currentY = 0;


        hero.addEventListener(
            "mousemove",
            event => {

                const rect =
                    hero.getBoundingClientRect();


                mouseX =
                    (
                        event.clientX -
                        rect.left -
                        rect.width / 2
                    ) /
                    rect.width;


                mouseY =
                    (
                        event.clientY -
                        rect.top -
                        rect.height / 2
                    ) /
                    rect.height;


                hero.style.setProperty(
                    "--hero-x",
                    (
                        (
                            event.clientX -
                            rect.left
                        ) /
                        rect.width *
                        100
                    ) + "%"
                );


                hero.style.setProperty(
                    "--hero-y",
                    (
                        (
                            event.clientY -
                            rect.top
                        ) /
                        rect.height *
                        100
                    ) + "%"
                );


                hero.classList.add(
                    "hp-mouse-active"
                );

            }
        );


        hero.addEventListener(
            "mouseleave",
            () => {

                mouseX = 0;

                mouseY = 0;

                hero.classList.remove(
                    "hp-mouse-active"
                );

            }
        );


        const heroLoop = () => {

            currentX =
                lerp(
                    currentX,
                    mouseX,
                    .06
                );


            currentY =
                lerp(
                    currentY,
                    mouseY,
                    .06
                );


            if (heroLeft) {

                heroLeft.style.transform =
                    `
                    translate3d(
                        ${currentX * 8}px,
                        ${currentY * 6}px,
                        0
                    )
                    `;

            }


            if (heroRight) {

                heroRight.style.transform =
                    `
                    perspective(1200px)
                    rotateY(${currentX * 5}deg)
                    rotateX(${currentY * -4}deg)
                    translate3d(
                        ${currentX * -5}px,
                        ${currentY * -4}px,
                        0
                    )
                    `;

            }


            requestAnimationFrame(
                heroLoop
            );

        };


        heroLoop();

    }


    /* ============================================================
       HERO SCROLL PARALLAX
    ============================================================ */

    if (
        hero &&
        !isMobile &&
        !reducedMotion
    ) {

        window.addEventListener(
            "scroll",
            () => {

                const scroll =
                    window.scrollY;


                if (
                    scroll <
                    hero.offsetHeight
                ) {

                    hero.style.backgroundPosition =
                        `
                        center
                        calc(
                            50% +
                            ${scroll *
                            CONFIG.heroParallax}px
                        )
                        `;

                }

            },
            {
                passive:true
            }
        );

    }


    /* ============================================================
       SCROLL REVEAL
    ============================================================ */

    const revealSelectors = [

        ".product-image",

        ".product-info",

        ".features div",

        ".section-title",

        ".card",

        ".app-card",

        ".spec-table",

        ".spec-row",

        ".process-card",

        ".stat-box",

        ".cta h2",

        ".cta p",

        ".cta .hero-buttons",

        ".footer-grid > div",

        ".copyright"

    ];


    const revealElements = [];


    revealSelectors.forEach(
        selector => {

            $$(selector).forEach(
                element => {

                    if (
                        !revealElements.includes(
                            element
                        )
                    ) {

                        revealElements.push(
                            element
                        );

                    }

                }
            );

        }
    );


    revealElements.forEach(
        (element,index) => {

            element.classList.add(
                "hp-reveal"
            );


            element.style.transitionDelay =
                `${Math.min(
                    index * .055,
                    .35
                )}s`;

        }
    );


    if (
        reducedMotion ||
        !("IntersectionObserver" in window)
    ) {

        revealElements.forEach(
            element => {

                element.classList.add(
                    "hp-visible"
                );

            }
        );

    }
    else {

        const observer =
            new IntersectionObserver(
                entries => {

                    entries.forEach(
                        entry => {

                            if (
                                !entry.isIntersecting
                            ) return;


                            entry.target.classList.add(
                                "hp-visible"
                            );


                            observer.unobserve(
                                entry.target
                            );

                        }
                    );

                },
                {
                    threshold:
                        CONFIG.revealOffset ===
                        "0px 0px -70px 0px"
                            ? .08
                            : CONFIG.revealOffset,

                    rootMargin:
                        "0px 0px -70px 0px"
                }
            );


        revealElements.forEach(
            element =>
                observer.observe(element)
        );

    }


    /* ============================================================
       3D CARD ENGINE
    ============================================================ */

    const tiltCards = $$(
        ".card, .app-card, .process-card"
    );


    if (
        CONFIG.tilt &&
        !isMobile &&
        !reducedMotion
    ) {

        tiltCards.forEach(card => {

            const glow =
                document.createElement("span");

            glow.className =
                "hp-card-glow";

            card.appendChild(glow);


            let targetRX = 0;

            let targetRY = 0;

            let currentRX = 0;

            let currentRY = 0;

            let hovering = false;


            card.addEventListener(
                "mouseenter",
                () => {

                    hovering = true;

                    glow.style.opacity = "1";

                }
            );


            card.addEventListener(
                "mousemove",
                event => {

                    const rect =
                        card.getBoundingClientRect();


                    const x =
                        event.clientX -
                        rect.left;


                    const y =
                        event.clientY -
                        rect.top;


                    targetRY =
                        (
                            x -
                            rect.width / 2
                        ) /
                        rect.width *
                        7;


                    targetRX =
                        (
                            y -
                            rect.height / 2
                        ) /
                        rect.height *
                        -7;


                    glow.style.left =
                        x + "px";


                    glow.style.top =
                        y + "px";

                }
            );


            card.addEventListener(
                "mouseleave",
                () => {

                    hovering = false;

                    targetRX = 0;

                    targetRY = 0;

                    glow.style.opacity = "0";

                }
            );


            const animate = () => {

                currentRX =
                    lerp(
                        currentRX,
                        targetRX,
                        .1
                    );


                currentRY =
                    lerp(
                        currentRY,
                        targetRY,
                        .1
                    );


                card.style.transform =
                    `
                    perspective(1200px)
                    rotateX(${currentRX}deg)
                    rotateY(${currentRY}deg)
                    translateY(
                        ${hovering ? -8 : 0}px
                    )
                    `;


                requestAnimationFrame(
                    animate
                );

            };


            animate();

        });

    }


    /* ============================================================
       IMAGE PARALLAX
    ============================================================ */

    const images = $$(
        ".product-image img, .hero-right img"
    );


    if (
        !isMobile &&
        !reducedMotion
    ) {

        images.forEach(image => {

            const wrapper =
                image.parentElement;


            wrapper.addEventListener(
                "mousemove",
                event => {

                    const rect =
                        wrapper.getBoundingClientRect();


                    const x =
                        (
                            event.clientX -
                            rect.left -
                            rect.width / 2
                        ) /
                        rect.width;


                    const y =
                        (
                            event.clientY -
                            rect.top -
                            rect.height / 2
                        ) /
                        rect.height;


                    image.style.transform =
                        `
                        scale(1.035)
                        translate(
                            ${x * 8}px,
                            ${y * 8}px
                        )
                        `;

                }
            );


            wrapper.addEventListener(
                "mouseleave",
                () => {

                    image.style.transform =
                        "";

                }
            );

        });

    }


    /* ============================================================
       FEATURE ICON FLOAT
    ============================================================ */

    if (!reducedMotion) {

        $$(
            ".card i, .app-card i, .process-card i"
        ).forEach(
            (icon,index) => {

                icon.animate(
                    [
                        {
                            transform:
                                "translateY(0)"
                        },
                        {
                            transform:
                                "translateY(-6px)"
                        },
                        {
                            transform:
                                "translateY(0)"
                        }
                    ],
                    {
                        duration:
                            2600 +
                            index * 150,

                        iterations:
                            Infinity,

                        easing:
                            "ease-in-out"
                    }
                );

            }
        );

    }


    /* ============================================================
       SPECIFICATION ROWS
    ============================================================ */

    $$(".spec-row").forEach(
        (row,index) => {

            row.style.transitionDelay =
                `${index * 70}ms`;

        }
    );


    /* ============================================================
       MAGNETIC BUTTONS
    ============================================================ */

    const magneticButtons =
        $$(".btn, .whatsapp-btn, .quote-btn");


    if (
        CONFIG.magnetic &&
        !isMobile &&
        !reducedMotion
    ) {

        magneticButtons.forEach(button => {

            let tx = 0;

            let ty = 0;

            let targetX = 0;

            let targetY = 0;


            button.classList.add(
                "hp-magnetic"
            );


            button.addEventListener(
                "mousemove",
                event => {

                    const rect =
                        button.getBoundingClientRect();


                    targetX =
                        (
                            event.clientX -
                            rect.left -
                            rect.width / 2
                        ) * .13;


                    targetY =
                        (
                            event.clientY -
                            rect.top -
                            rect.height / 2
                        ) * .16;

                }
            );


            button.addEventListener(
                "mouseleave",
                () => {

                    targetX = 0;

                    targetY = 0;

                }
            );


            const animateButton = () => {

                tx =
                    lerp(
                        tx,
                        targetX,
                        .15
                    );


                ty =
                    lerp(
                        ty,
                        targetY,
                        .15
                    );


                button.style.transform =
                    `
                    translate3d(
                        ${tx}px,
                        ${ty}px,
                        0
                    )
                    `;


                requestAnimationFrame(
                    animateButton
                );

            };


            animateButton();

        });

    }


    /* ============================================================
       BUTTON SHINE + RIPPLE
    ============================================================ */

    magneticButtons.forEach(button => {

        const shine =
            document.createElement("span");

        shine.className =
            "hp-button-shine";


        button.appendChild(
            shine
        );


        button.addEventListener(
            "mouseenter",
            () => {

                if (reducedMotion)
                    return;


                shine.classList.remove(
                    "run"
                );


                void shine.offsetWidth;


                shine.classList.add(
                    "run"
                );

            }
        );


        button.addEventListener(
            "click",
            event => {

                if (reducedMotion)
                    return;


                const rect =
                    button.getBoundingClientRect();


                const size =
                    Math.max(
                        rect.width,
                        rect.height
                    );


                const ripple =
                    document.createElement(
                        "span"
                    );


                ripple.className =
                    "hp-ripple";


                ripple.style.width =
                    size + "px";


                ripple.style.height =
                    size + "px";


                ripple.style.left =
                    (
                        event.clientX -
                        rect.left -
                        size / 2
                    ) + "px";


                ripple.style.top =
                    (
                        event.clientY -
                        rect.top -
                        size / 2
                    ) + "px";


                button.appendChild(
                    ripple
                );


                setTimeout(
                    () => ripple.remove(),
                    800
                );

            }
        );

    });


    /* ============================================================
       NAVBAR
    ============================================================ */

    const handleNavbar =
        () => {

            if (!navbar)
                return;


            navbar.style.boxShadow =
                window.scrollY > 40
                    ? "0 10px 35px rgba(0,0,0,.14)"
                    : "0 3px 18px rgba(0,0,0,.08)";

        };


    window.addEventListener(
        "scroll",
        handleNavbar,
        {
            passive:true
        }
    );


    /* ============================================================
       NAV LINK MICRO MOTION
    ============================================================ */

    $$(".nav-links a").forEach(
        link => {

            link.addEventListener(
                "mouseenter",
                () => {

                    if (isMobile)
                        return;


                    link.style.transform =
                        "translateY(-2px)";

                }
            );


            link.addEventListener(
                "mouseleave",
                () => {

                    link.style.transform =
                        "";

                }
            );

        }
    );


    /* ============================================================
       LOGO DEPTH
    ============================================================ */

    const logoImage =
        $(".logo img");


    if (
        logo &&
        logoImage &&
        !isMobile &&
        !reducedMotion
    ) {

        logo.addEventListener(
            "mousemove",
            event => {

                const rect =
                    logo.getBoundingClientRect();


                const x =
                    (
                        event.clientX -
                        rect.left -
                        rect.width / 2
                    ) /
                    rect.width;


                const y =
                    (
                        event.clientY -
                        rect.top -
                        rect.height / 2
                    ) /
                    rect.height;


                logoImage.style.transform =
                    `
                    translate(
                        ${x * 5}px,
                        ${y * 4}px
                    )
                    scale(1.04)
                    `;

            }
        );


        logo.addEventListener(
            "mouseleave",
            () => {

                logoImage.style.transform =
                    "";

            }
        );

    }


    /* ============================================================
       STATS COUNTER
    ============================================================ */

    if (
        stats &&
        CONFIG.counters &&
        !reducedMotion
    ) {

        const statNumbers =
            $$(".stat-box h2");


        const animateCounter =
            element => {

                const original =
                    element.textContent.trim();


                const match =
                    original.match(
                        /[\d.]+/
                    );


                if (!match)
                    return;


                const target =
                    parseFloat(
                        match[0]
                    );


                const numberStart =
                    original.indexOf(
                        match[0]
                    );


                const prefix =
                    original.substring(
                        0,
                        numberStart
                    );


                const suffix =
                    original.substring(
                        numberStart +
                        match[0].length
                    );


                const duration =
                    1600;


                const start =
                    performance.now();


                const update =
                    now => {

                        const progress =
                            clamp(
                                (
                                    now -
                                    start
                                ) /
                                duration,
                                0,
                                1
                            );


                        const eased =
                            1 -
                            Math.pow(
                                1 - progress,
                                4
                            );


                        const value =
                            target *
                            eased;


                        element.textContent =
                            prefix +
                            (
                                target % 1 === 0
                                    ? Math.floor(value)
                                    : value.toFixed(1)
                            ) +
                            suffix;


                        if (
                            progress < 1
                        ) {

                            requestAnimationFrame(
                                update
                            );

                        }
                        else {

                            element.textContent =
                                original;

                        }

                    };


                requestAnimationFrame(
                    update
                );

            };


        const statsObserver =
            new IntersectionObserver(
                entries => {

                    if (
                        !entries[0].isIntersecting
                    )
                        return;


                    statNumbers.forEach(
                        (number,index) => {

                            setTimeout(
                                () => {

                                    animateCounter(
                                        number
                                    );

                                },
                                index * 160
                            );

                        }
                    );


                    statsObserver.disconnect();

                },
                {
                    threshold:.35
                }
            );


        statsObserver.observe(
            stats
        );

    }


    /* ============================================================
       FLOATING WHATSAPP
    ============================================================ */

    let whatsapp =
        $("#hp-whatsapp");


    if (!whatsapp) {

        whatsapp =
            document.createElement("a");


        whatsapp.id =
            "hp-whatsapp";


        whatsapp.href =
            "https://wa.me/919779820212";


        whatsapp.target =
            "_blank";


        whatsapp.rel =
            "noopener noreferrer";


        whatsapp.innerHTML =
            `<i class="fab fa-whatsapp"></i>`;


        whatsapp.setAttribute(
            "aria-label",
            "Contact Himachal Petrochemicals on WhatsApp"
        );


        document.body.appendChild(
            whatsapp
        );

    }


    /* ============================================================
       BACK TO TOP
    ============================================================ */

    let backTop =
        $("#hp-top");


    if (!backTop) {

        backTop =
            document.createElement(
                "button"
            );


        backTop.id =
            "hp-top";


        backTop.type =
            "button";


        backTop.innerHTML =
            `<i class="fa-solid fa-arrow-up"></i>`;


        backTop.setAttribute(
            "aria-label",
            "Back to top"
        );


        document.body.appendChild(
            backTop
        );

    }


    backTop.addEventListener(
        "click",
        () => {

            window.scrollTo({

                top:0,

                behavior:
                    reducedMotion
                        ? "auto"
                        : "smooth"

            });

        }
    );


    /* ============================================================
       SCROLL UI
    ============================================================ */

    let scrollTicking = false;


    const updateScrollUI =
        () => {

            const scroll =
                window.scrollY;


            if (scroll > 450) {

                whatsapp.classList.add(
                    "show"
                );

            }
            else {

                whatsapp.classList.remove(
                    "show"
                );

            }


            if (scroll > 600) {

                backTop.classList.add(
                    "show"
                );

            }
            else {

                backTop.classList.remove(
                    "show"
                );

            }


            scrollTicking = false;

        };


    window.addEventListener(
        "scroll",
        () => {

            if (
                !scrollTicking
            ) {

                requestAnimationFrame(
                    updateScrollUI
                );

                scrollTicking = true;

            }

        },
        {
            passive:true
        }
    );


    /* ============================================================
       CURSOR
    ============================================================ */

    if (
        CONFIG.cursor &&
        !isMobile &&
        !reducedMotion
    ) {

        const dot =
            document.createElement("div");


        const ring =
            document.createElement("div");


        dot.id =
            "hp-cursor-dot";


        ring.id =
            "hp-cursor-ring";


        document.body.appendChild(dot);

        document.body.appendChild(ring);


        let mouseX =
            window.innerWidth / 2;


        let mouseY =
            window.innerHeight / 2;


        let dotX =
            mouseX;


        let dotY =
            mouseY;


        let ringX =
            mouseX;


        let ringY =
            mouseY;


        window.addEventListener(
            "mousemove",
            event => {

                mouseX =
                    event.clientX;

                mouseY =
                    event.clientY;

            }
        );


        const cursorLoop =
            () => {

                dotX =
                    lerp(
                        dotX,
                        mouseX,
                        .35
                    );


                dotY =
                    lerp(
                        dotY,
                        mouseY,
                        .35
                    );


                ringX =
                    lerp(
                        ringX,
                        mouseX,
                        .12
                    );


                ringY =
                    lerp(
                        ringY,
                        mouseY,
                        .12
                    );


                dot.style.left =
                    dotX + "px";


                dot.style.top =
                    dotY + "px";


                ring.style.left =
                    ringX + "px";


                ring.style.top =
                    ringY + "px";


                requestAnimationFrame(
                    cursorLoop
                );

            };


        cursorLoop();


        const interactive =
            $$(
                "a, button, .card, .app-card, .process-card, .spec-row"
            );


        interactive.forEach(
            element => {

                element.addEventListener(
                    "mouseenter",
                    () => {

                        ring.classList.add(
                            "active"
                        );

                    }
                );


                element.addEventListener(
                    "mouseleave",
                    () => {

                        ring.classList.remove(
                            "active"
                        );

                    }
                );

            }
        );

    }


    /* ============================================================
       INTERNAL LINKS
    ============================================================ */

    $$('a[href^="#"]').forEach(
        link => {

            link.addEventListener(
                "click",
                event => {

                    const id =
                        link.getAttribute(
                            "href"
                        );


                    if (
                        !id ||
                        id === "#"
                    )
                        return;


                    const target =
                        $(id);


                    if (!target)
                        return;


                    event.preventDefault();


                    const offset =
                        navbar
                            ? navbar.offsetHeight
                            : 0;


                    const top =
                        target.getBoundingClientRect()
                            .top +
                        window.scrollY -
                        offset;


                    window.scrollTo({

                        top,

                        behavior:
                            reducedMotion
                                ? "auto"
                                : "smooth"

                    });

                }
            );

        }
    );


    /* ============================================================
       IMAGE LOADING REVEAL
    ============================================================ */

    $$("img").forEach(
        image => {

            if (image.complete)
                return;


            image.style.opacity =
                "0";


            image.style.transition =
                "opacity .7s ease";


            image.addEventListener(
                "load",
                () => {

                    image.style.opacity =
                        "1";

                },
                {
                    once:true
                }
            );

        }
    );


    /* ============================================================
       LOADER FINISH
    ============================================================ */

    window.addEventListener(
        "load",
        () => {

            setTimeout(
                () => {

                    loader.classList.add(
                        "loaded"
                    );


                    setTimeout(
                        () => {

                            loader.remove();

                        },
                        1000
                    );

                },
                CONFIG.loaderDuration
            );

        }
    );


    /* ============================================================
       INITIALIZATION
    ============================================================ */

    updateScrollUI();

    handleNavbar();


    console.log(
        "%c HIMACHAL PETROCHEMICALS ",
        "background:#0f172a;color:#f59e0b;font-weight:900;padding:8px 14px;border-radius:5px;"
    );


    console.log(
        "%c Custom Latex Motion Engine ✓ ",
        "color:#d97706;font-weight:bold;"
    );


})();

const menuToggle = document.getElementById("menuToggle");
const menuClose = document.getElementById("menuClose");
const mobileMenu = document.getElementById("mobileMenu");


// OPEN MENU
menuToggle.addEventListener("click", function () {

    mobileMenu.classList.add("active");

});


// CLOSE MENU
menuClose.addEventListener("click", function () {

    mobileMenu.classList.remove("active");

});


// CLOSE MENU WHEN LINK IS CLICKED
const mobileLinks = mobileMenu.querySelectorAll("a");

mobileLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        mobileMenu.classList.remove("active");

    });

});