/* ============================================================
   HIMACHAL PETROCHEMICALS
   PREMIUM MOTION ENGINE
   Version 2.0
   No external animation library required
============================================================ */

(() => {

    "use strict";


    /* ============================================================
       GLOBAL CONFIG
    ============================================================ */

    const CONFIG = {
        loaderDuration: 2200,
        revealThreshold: 0.12,
        parallaxStrength: 0.18,
        cursorEnabled: true,
        magneticEnabled: true,
        tiltEnabled: true
    };


    /* ============================================================
       DEVICE / MOTION CHECK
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
       UTILITY
    ============================================================ */

    const clamp = (value, min, max) =>
        Math.min(Math.max(value, min), max);


    const lerp = (start, end, amount) =>
        start + (end - start) * amount;


    /* ============================================================
       MASTER STYLE INJECTION
    ============================================================ */

    const motionCSS = document.createElement("style");

    motionCSS.id = "hp-motion-engine";

    motionCSS.textContent = `

        /* ============================================
           ROOT
        ============================================ */

        html {
            scroll-behavior: smooth;
        }


        /* ============================================
           SCROLL PROGRESS
        ============================================ */

        #hp-scroll-progress {
            position: fixed;
            top: 0;
            left: 0;
            width: 0%;
            height: 3px;
            background: linear-gradient(
                90deg,
                #d97706,
                #f59e0b,
                #fbbf24
            );
            z-index: 100000;
            transform-origin: left center;
            box-shadow:
                0 0 10px rgba(245,158,11,.55);
            pointer-events: none;
        }


        /* ============================================
           CINEMATIC LOADER
        ============================================ */

        #hp-loader {

            position: fixed;

            inset: 0;

            width: 100%;
            height: 100%;

            background:
                radial-gradient(
                    circle at center,
                    rgba(217,119,6,.08),
                    transparent 35%
                ),
                #020617;

            display: flex;

            align-items: center;

            justify-content: center;

            z-index: 999999;

            overflow: hidden;

            transition:
                opacity 1s cubic-bezier(.77,0,.18,1),
                visibility 1s ease;

        }


        #hp-loader::before {

            content: "";

            position: absolute;

            width: 500px;
            height: 500px;

            border-radius: 50%;

            border: 1px solid
                rgba(245,158,11,.15);

            animation:
                loaderRing 3s linear infinite;

        }


        #hp-loader::after {

            content: "";

            position: absolute;

            width: 700px;
            height: 700px;

            border-radius: 50%;

            border: 1px solid
                rgba(245,158,11,.07);

            animation:
                loaderRingReverse 5s linear infinite;

        }


        #hp-loader.hp-loaded {

            opacity: 0;

            visibility: hidden;

            pointer-events: none;

        }


        .hp-loader-content {

            position: relative;

            z-index: 2;

            text-align: center;

            color: white;

        }


        .hp-loader-mark {

            width: 90px;
            height: 90px;

            margin: 0 auto 25px;

            border-radius: 50%;

            border:
                1px solid
                rgba(245,158,11,.6);

            display: flex;

            align-items: center;

            justify-content: center;

            color: #f59e0b;

            font-size: 34px;

            position: relative;

            animation:
                loaderMark 1.8s
                cubic-bezier(.2,.8,.2,1)
                forwards;

        }


        .hp-loader-mark::before {

            content: "";

            position: absolute;

            inset: -8px;

            border-radius: 50%;

            border:
                1px solid
                rgba(245,158,11,.2);

            animation:
                loaderPulse 2s
                ease-in-out infinite;

        }


        .hp-loader-title {

            font-size: 32px;

            font-weight: 900;

            letter-spacing: 3px;

            margin: 0;

            opacity: 0;

            transform: translateY(15px);

            animation:
                loaderText .8s
                .3s ease forwards;

        }


        .hp-loader-subtitle {

            display: block;

            color: #d97706;

            font-size: 12px;

            font-weight: 700;

            letter-spacing: 5px;

            margin-top: 7px;

            opacity: 0;

            animation:
                loaderText .8s
                .45s ease forwards;

        }


        .hp-loader-track {

            width: 280px;

            height: 2px;

            background:
                rgba(255,255,255,.12);

            margin: 32px auto 15px;

            overflow: hidden;

        }


        .hp-loader-bar {

            width: 0%;

            height: 100%;

            background:
                linear-gradient(
                    90deg,
                    #b45309,
                    #f59e0b,
                    #fbbf24
                );

            animation:
                loaderProgress
                ${CONFIG.loaderDuration}ms
                cubic-bezier(.4,0,.2,1)
                forwards;

        }


        .hp-loader-status {

            font-size: 11px;

            color: #64748b;

            letter-spacing: 2px;

            text-transform: uppercase;

            opacity: 0;

            animation:
                loaderText .8s
                .6s ease forwards;

        }


        @keyframes loaderRing {

            from {
                transform: rotate(0deg) scale(1);
            }

            to {
                transform: rotate(360deg) scale(1.05);
            }

        }


        @keyframes loaderRingReverse {

            from {
                transform: rotate(360deg);
            }

            to {
                transform: rotate(0deg);
            }

        }


        @keyframes loaderMark {

            from {
                opacity: 0;
                transform: scale(.5) rotate(-20deg);
            }

            to {
                opacity: 1;
                transform: scale(1) rotate(0);
            }

        }


        @keyframes loaderPulse {

            0%,100% {
                transform: scale(1);
                opacity: .8;
            }

            50% {
                transform: scale(1.15);
                opacity: 0;
            }

        }


        @keyframes loaderText {

            to {
                opacity: 1;
                transform: translateY(0);
            }

        }


        @keyframes loaderProgress {

            0% {
                width: 0%;
            }

            70% {
                width: 82%;
            }

            100% {
                width: 100%;
            }

        }


        /* ============================================
           CURSOR
        ============================================ */

        #hp-cursor-dot {

            position: fixed;

            width: 6px;
            height: 6px;

            border-radius: 50%;

            background: #f59e0b;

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
                background .25s ease,
                border .25s ease;

        }


        #hp-cursor-ring.active {

            width: 60px;
            height: 60px;

            background:
                rgba(245,158,11,.08);

            border-color:
                rgba(245,158,11,.9);

        }


        /* ============================================
           HERO
        ============================================ */

        .hero {

            overflow: hidden;

        }


        .hero::after {

            content: "";

            position: absolute;

            inset: 0;

            background:
                radial-gradient(
                    circle at var(--mouse-x,50%)
                    var(--mouse-y,50%),
                    rgba(245,158,11,.12),
                    transparent 28%
                );

            pointer-events: none;

            z-index: 2;

            opacity: .8;

        }


        .hero .content {

            will-change: transform;

        }


        .hero .badge {

            overflow: hidden;

        }


        /* ============================================
           REVEAL SYSTEM
        ============================================ */

        .hp-reveal {

            opacity: 0;

            transform:
                translateY(70px);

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


        .hp-reveal-left {

            opacity: 0;

            transform:
                translateX(-80px);

            transition:
                opacity 1s ease,
                transform 1s
                cubic-bezier(.16,1,.3,1);

        }


        .hp-reveal-left.hp-visible {

            opacity: 1;

            transform:
                translateX(0);

        }


        .hp-reveal-right {

            opacity: 0;

            transform:
                translateX(80px);

            transition:
                opacity 1s ease,
                transform 1s
                cubic-bezier(.16,1,.3,1);

        }


        .hp-reveal-right.hp-visible {

            opacity: 1;

            transform:
                translateX(0);

        }


        /* ============================================
           STATS
        ============================================ */

        .stats {

            position: relative;

            overflow: hidden;

        }


        .stats::before {

            content: "";

            position: absolute;

            width: 250px;
            height: 250px;

            border-radius: 50%;

            background:
                rgba(255,255,255,.08);

            top: -150px;
            left: -100px;

            animation:
                statOrb 8s
                ease-in-out infinite;

        }


        .stats::after {

            content: "";

            position: absolute;

            width: 300px;
            height: 300px;

            border-radius: 50%;

            background:
                rgba(255,255,255,.05);

            right: -150px;
            bottom: -180px;

            animation:
                statOrb 10s
                ease-in-out
                infinite reverse;

        }


        .stats .container {

            position: relative;

            z-index: 2;

        }


        .stats .container > div {

            transition:
                transform .4s ease;

        }


        .stats .container > div:hover {

            transform:
                translateY(-8px);

        }


        @keyframes statOrb {

            0%,100% {
                transform:
                    translate(0,0)
                    scale(1);
            }

            50% {
                transform:
                    translate(30px,-20px)
                    scale(1.1);
            }

        }


        /* ============================================
           FEATURE CARDS
        ============================================ */

        .feature-card {

            transform-style:
                preserve-3d;

            perspective:
                1000px;

            will-change:
                transform;

        }


        .feature-icon {

            transform:
                translateZ(25px);

            transition:
                transform .5s
                cubic-bezier(.16,1,.3,1);

        }


        .feature-card:hover
        .feature-icon {

            transform:
                translateZ(45px)
                scale(1.08);

        }


        /* ============================================
           PRODUCT CARDS
        ============================================ */

        .card {

            position: relative;

            transform-style:
                preserve-3d;

            will-change:
                transform;

        }


        .card::before {

            content: "";

            position: absolute;

            inset: 0;

            border-radius: inherit;

            background:
                linear-gradient(
                    120deg,
                    transparent 30%,
                    rgba(255,255,255,.35),
                    transparent 70%
                );

            transform:
                translateX(-120%);

            transition:
                transform .8s ease;

            pointer-events: none;

            z-index: 5;

        }


        .card:hover::before {

            transform:
                translateX(120%);

        }


        .card img {

            will-change:
                transform;

        }


        /* ============================================
           ABOUT IMAGE
        ============================================ */

        .about-image {

            will-change:
                transform;

        }


        .about-image img {

            transition:
                transform 1s
                cubic-bezier(.16,1,.3,1);

        }


        .about-image:hover img {

            transform:
                scale(1.04);

        }


        /* ============================================
           MAGNETIC BUTTONS
        ============================================ */

        .hp-magnetic {

            will-change:
                transform;

        }


        /* ============================================
           FLOATING WHATSAPP
        ============================================ */

        #hp-floating-whatsapp {

            position: fixed;

            right: 25px;

            bottom: 25px;

            width: 58px;
            height: 58px;

            border-radius: 50%;

            background:
                #25D366;

            color: white;

            display: flex;

            align-items: center;

            justify-content: center;

            font-size: 28px;

            box-shadow:
                0 12px 35px
                rgba(37,211,102,.35);

            z-index: 9990;

            opacity: 0;

            transform:
                scale(.5)
                translateY(30px);

            transition:
                opacity .6s ease,
                transform .6s
                cubic-bezier(.16,1,.3,1);

        }


        #hp-floating-whatsapp.show {

            opacity: 1;

            transform:
                scale(1)
                translateY(0);

        }


        #hp-floating-whatsapp::before {

            content: "";

            position: absolute;

            inset: -6px;

            border-radius: 50%;

            border:
                1px solid
                rgba(37,211,102,.45);

            animation:
                whatsappPulse 2s
                infinite;

        }


        @keyframes whatsappPulse {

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


        /* ============================================
           BACK TO TOP
        ============================================ */

        #hp-back-top {

            position: fixed;

            right: 25px;

            bottom: 95px;

            width: 42px;
            height: 42px;

            border-radius: 50%;

            border: 1px solid
                rgba(217,119,6,.3);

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
                translateY(15px);

            transition:
                all .4s ease;

        }


        #hp-back-top.show {

            opacity: 1;

            visibility: visible;

            transform:
                translateY(0);

        }


        #hp-back-top:hover {

            background:
                #d97706;

            transform:
                translateY(-4px);

        }


        /* ============================================
           TEXT LINE REVEAL
        ============================================ */

        .hp-line-reveal {

            overflow: hidden;

        }


        .hp-line-reveal > * {

            transform:
                translateY(110%);

            transition:
                transform 1s
                cubic-bezier(.16,1,.3,1);

        }


        .hp-line-reveal.hp-visible > * {

            transform:
                translateY(0);

        }


        /* ============================================
           MOBILE
        ============================================ */

        @media(max-width:768px) {

            #hp-cursor-dot,
            #hp-cursor-ring {

                display: none;

            }

            #hp-floating-whatsapp {

                right: 18px;
                bottom: 18px;

            }

            #hp-back-top {

                right: 18px;
                bottom: 88px;

            }

            .hero::after {

                display: none;

            }

        }


        /* ============================================
           REDUCED MOTION
        ============================================ */

        @media(prefers-reduced-motion:reduce) {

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

    document.head.appendChild(motionCSS);



    /* ============================================================
       SCROLL PROGRESS BAR
    ============================================================ */

    const progressBar =
        document.createElement("div");

    progressBar.id =
        "hp-scroll-progress";

    document.body.appendChild(progressBar);


    let scrollTicking = false;


    const updateScrollUI = () => {

        const scrollTop =
            window.scrollY;

        const scrollHeight =
            document.documentElement.scrollHeight -
            window.innerHeight;


        const progress =
            scrollHeight > 0
                ? (scrollTop / scrollHeight) * 100
                : 0;


        progressBar.style.width =
            `${progress}%`;


        if (
            floatingWhatsApp &&
            scrollTop > 400
        ) {

            floatingWhatsApp.classList.add("show");

        }
        else if (floatingWhatsApp) {

            floatingWhatsApp.classList.remove("show");

        }


        if (
            backTop &&
            scrollTop > 600
        ) {

            backTop.classList.add("show");

        }
        else if (backTop) {

            backTop.classList.remove("show");

        }


        scrollTicking = false;

    };


    window.addEventListener("scroll", () => {

        if (!scrollTicking) {

            requestAnimationFrame(
                updateScrollUI
            );

            scrollTicking = true;

        }

    }, {
        passive: true
    });



    /* ============================================================
       CINEMATIC LOADER CREATION
    ============================================================ */

    const loader =
        document.createElement("div");

    loader.id = "hp-loader";


    loader.innerHTML = `

        <div class="hp-loader-content">

            <div class="logo">

                <a href="index.html">

                    <img src="images/ChatGPT Image Aug 2, 2026, 10_39_13 PM.png"
                        alt="Himachal Petrochemicals">

                </a>
                 <h2 class="hp-loader-title">
                HIMACHAL
            </h2>

            </div>
             <span class="hp-loader-subtitle">
                PETROCHEMICALS
            </span>

           

            <div class="hp-loader-track">

                <div class="hp-loader-bar"></div>

            </div>

            <div class="hp-loader-status">
                ENGINEERING QUALITY • SINCE 1990
            </div>

        </div>

    `;


    document.body.prepend(loader);



    /* ============================================================
       CURSOR SYSTEM
    ============================================================ */

    let cursorDot = null;
    let cursorRing = null;


    if (
        CONFIG.cursorEnabled &&
        !isMobile &&
        !reducedMotion
    ) {

        cursorDot =
            document.createElement("div");

        cursorDot.id =
            "hp-cursor-dot";


        cursorRing =
            document.createElement("div");

        cursorRing.id =
            "hp-cursor-ring";


        document.body.appendChild(cursorDot);
        document.body.appendChild(cursorRing);


        let mouseX = window.innerWidth / 2;
        let mouseY = window.innerHeight / 2;

        let dotX = mouseX;
        let dotY = mouseY;

        let ringX = mouseX;
        let ringY = mouseY;


        window.addEventListener("mousemove", e => {

            mouseX = e.clientX;
            mouseY = e.clientY;


            const hero =
                document.querySelector(".hero");


            if (hero) {

                const rect =
                    hero.getBoundingClientRect();


                if (
                    e.clientY >= rect.top &&
                    e.clientY <= rect.bottom
                ) {

                    const px =
                        ((e.clientX - rect.left)
                            / rect.width) * 100;

                    const py =
                        ((e.clientY - rect.top)
                            / rect.height) * 100;


                    hero.style.setProperty(
                        "--mouse-x",
                        `${px}%`
                    );

                    hero.style.setProperty(
                        "--mouse-y",
                        `${py}%`
                    );

                }

            }

        });


        const cursorLoop = () => {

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


            cursorDot.style.left =
                `${dotX}px`;

            cursorDot.style.top =
                `${dotY}px`;


            cursorRing.style.left =
                `${ringX}px`;

            cursorRing.style.top =
                `${ringY}px`;


            requestAnimationFrame(
                cursorLoop
            );

        };


        cursorLoop();


        const interactiveElements =
            document.querySelectorAll(`
                a,
                button,
                .card,
                .feature-card,
                .feature-icon
            `);


        interactiveElements.forEach(element => {

            element.addEventListener(
                "mouseenter",
                () => {

                    cursorRing.classList.add(
                        "active"
                    );

                }
            );


            element.addEventListener(
                "mouseleave",
                () => {

                    cursorRing.classList.remove(
                        "active"
                    );

                }
            );

        });

    }



    /* ============================================================
       HERO MOUSE DEPTH
    ============================================================ */

    const hero =
        document.querySelector(".hero");

    const heroContent =
        document.querySelector(".hero .content");


    if (
        hero &&
        heroContent &&
        !isMobile &&
        !reducedMotion
    ) {

        let heroMouseX = 0;
        let heroMouseY = 0;

        let heroCurrentX = 0;
        let heroCurrentY = 0;


        hero.addEventListener(
            "mousemove",
            event => {

                const rect =
                    hero.getBoundingClientRect();


                heroMouseX =
                    ((event.clientX -
                        rect.left) /
                        rect.width -
                        .5);


                heroMouseY =
                    ((event.clientY -
                        rect.top) /
                        rect.height -
                        .5);

            }
        );


        hero.addEventListener(
            "mouseleave",
            () => {

                heroMouseX = 0;
                heroMouseY = 0;

            }
        );


        const heroMotion = () => {

            heroCurrentX =
                lerp(
                    heroCurrentX,
                    heroMouseX,
                    .06
                );


            heroCurrentY =
                lerp(
                    heroCurrentY,
                    heroMouseY,
                    .06
                );


            heroContent.style.transform =
                `
                translate3d(
                    ${heroCurrentX * 12}px,
                    ${heroCurrentY * 10}px,
                    0
                )
                `;


            requestAnimationFrame(
                heroMotion
            );

        };


        heroMotion();

    }



    /* ============================================================
       HERO PARALLAX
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
                        `center calc(50% + ${scroll * CONFIG.parallaxStrength}px)`;

                }

            },
            {
                passive: true
            }
        );

    }



    /* ============================================================
       HERO INTRO ANIMATION
    ============================================================ */

    if (heroContent && !reducedMotion) {

        heroContent.style.opacity =
            "0";

        heroContent.style.transform =
            "translateY(50px)";


        setTimeout(() => {

            heroContent.style.transition =
                `
                opacity 1.2s
                cubic-bezier(.16,1,.3,1),

                transform 1.2s
                cubic-bezier(.16,1,.3,1)
                `;


            heroContent.style.opacity =
                "1";


            heroContent.style.transform =
                "translateY(0)";


        }, CONFIG.loaderDuration + 150);

    }



    /* ============================================================
       SCROLL REVEAL
    ============================================================ */

    const revealTargets =
        document.querySelectorAll(`
            .feature-card,
            .about-text,
            .about-image,
            .card,
            .sec h2,
            .stats .container > div,
            .footer-grid > div,
            .about-features .feature
        `);


    revealTargets.forEach(
        (element, index) => {

            if (reducedMotion) {

                element.classList.add(
                    "hp-visible"
                );

                return;

            }


            element.classList.add(
                "hp-reveal"
            );


            element.style.transitionDelay =
                `${Math.min(index * .06, .35)}s`;

        }
    );


    const revealObserver =
        new IntersectionObserver(
            entries => {

                entries.forEach(
                    entry => {

                        if (
                            entry.isIntersecting
                        ) {

                            entry.target.classList.add(
                                "hp-visible"
                            );


                            revealObserver.unobserve(
                                entry.target
                            );

                        }

                    }
                );

            },
            {
                threshold:
                    CONFIG.revealThreshold,

                rootMargin:
                    "0px 0px -40px 0px"
            }
        );


    revealTargets.forEach(
        element => {

            revealObserver.observe(
                element
            );

        }
    );



    /* ============================================================
       FEATURE CARD 3D TILT
    ============================================================ */

    const featureCards =
        document.querySelectorAll(
            ".feature-card"
        );


    if (
        CONFIG.tiltEnabled &&
        !isMobile &&
        !reducedMotion
    ) {

        featureCards.forEach(card => {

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


                    const rotateY =
                        ((x -
                            rect.width / 2) /
                            rect.width) *
                        8;


                    const rotateX =
                        ((y -
                            rect.height / 2) /
                            rect.height) *
                        -8;


                    card.style.transform =
                        `
                        translateY(-12px)
                        perspective(1000px)
                        rotateX(${rotateX}deg)
                        rotateY(${rotateY}deg)
                        scale(1.015)
                        `;

                }
            );


            card.addEventListener(
                "mouseleave",
                () => {

                    card.style.transform =
                        "";

                }
            );

        });

    }



    /* ============================================================
       PRODUCT CARD 3D TILT
    ============================================================ */

    const productCards =
        document.querySelectorAll(
            ".card"
        );


    if (
        !isMobile &&
        !reducedMotion
    ) {

        productCards.forEach(card => {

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


                    const rotateY =
                        ((x -
                            rect.width / 2) /
                            rect.width) *
                        4;


                    const rotateX =
                        ((y -
                            rect.height / 2) /
                            rect.height) *
                        -4;


                    card.style.transform =
                        `
                        translateY(-8px)
                        perspective(1000px)
                        rotateX(${rotateX}deg)
                        rotateY(${rotateY}deg)
                        `;

                }
            );


            card.addEventListener(
                "mouseleave",
                () => {

                    card.style.transform =
                        "";

                }
            );

        });

    }



    /* ============================================================
       PRODUCT IMAGE ZOOM
    ============================================================ */

    document.querySelectorAll(
        ".card img"
    ).forEach(image => {

        image.style.transition =
            `
            transform .8s
            cubic-bezier(.16,1,.3,1)
            `;


        const parent =
            image.closest(".card");


        if (!parent) return;


        parent.addEventListener(
            "mouseenter",
            () => {

                image.style.transform =
                    "scale(1.07)";

            }
        );


        parent.addEventListener(
            "mouseleave",
            () => {

                image.style.transform =
                    "scale(1)";

            }
        );

    });



    /* ============================================================
       MAGNETIC BUTTONS
    ============================================================ */

    const magneticElements =
        document.querySelectorAll(`
            .btn,
            .wbtn,
            .quote-btn,
            .about-btn,
            .read-btn,
            .whatsapp-btn
        `);


    if (
        CONFIG.magneticEnabled &&
        !isMobile &&
        !reducedMotion
    ) {

        magneticElements.forEach(button => {

            button.classList.add(
                "hp-magnetic"
            );


            button.addEventListener(
                "mousemove",
                event => {

                    const rect =
                        button.getBoundingClientRect();


                    const x =
                        event.clientX -
                        (rect.left +
                        rect.width / 2);


                    const y =
                        event.clientY -
                        (rect.top +
                        rect.height / 2);


                    button.style.transform =
                        `
                        translate(
                            ${x * .15}px,
                            ${y * .2}px
                        )
                        `;

                }
            );


            button.addEventListener(
                "mouseleave",
                () => {

                    button.style.transform =
                        "";

                }
            );

        });

    }



    /* ============================================================
       RIPPLE CLICK
    ============================================================ */

    const rippleButtons =
        document.querySelectorAll(`
            .btn,
            .wbtn,
            .quote-btn,
            .about-btn,
            .read-btn,
            .whatsapp-btn
        `);


    rippleButtons.forEach(button => {

        button.style.position =
            "relative";

        button.style.overflow =
            "hidden";


        button.addEventListener(
            "click",
            event => {

                const ripple =
                    document.createElement(
                        "span"
                    );


                const rect =
                    button.getBoundingClientRect();


                const diameter =
                    Math.max(
                        rect.width,
                        rect.height
                    );


                ripple.style.cssText = `
                    position:absolute;
                    width:${diameter}px;
                    height:${diameter}px;
                    left:${event.clientX - rect.left - diameter / 2}px;
                    top:${event.clientY - rect.top - diameter / 2}px;
                    border-radius:50%;
                    background:rgba(255,255,255,.3);
                    pointer-events:none;
                    transform:scale(0);
                    animation:hpRipple .65s ease-out;
                `;


                button.appendChild(
                    ripple
                );


                setTimeout(
                    () => ripple.remove(),
                    700
                );

            }
        );

    });


    const rippleCSS =
        document.createElement("style");


    rippleCSS.textContent = `

        @keyframes hpRipple {

            to {
                transform:scale(2.5);
                opacity:0;
            }

        }

    `;


    document.head.appendChild(
        rippleCSS
    );



    /* ============================================================
       COUNTER ENGINE
    ============================================================ */

    const statElements =
        document.querySelectorAll(
            ".stats h3"
        );


    const animateNumber =
        element => {

            const finalText =
                element.textContent.trim();


            const numberMatch =
                finalText.match(
                    /[\d.]+/
                );


            if (!numberMatch)
                return;


            const target =
                parseFloat(
                    numberMatch[0]
                );


            const prefix =
                finalText.substring(
                    0,
                    finalText.indexOf(
                        numberMatch[0]
                    )
                );


            const suffix =
                finalText.substring(
                    finalText.indexOf(
                        numberMatch[0]
                    ) +
                    numberMatch[0].length
                );


            const duration =
                1800;


            const start =
                performance.now();


            const update =
                now => {

                    const progress =
                        clamp(
                            (now - start) /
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
                        target * eased;


                    element.textContent =
                        prefix +
                        Math.floor(value) +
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
                            finalText;

                    }

                };


            requestAnimationFrame(
                update
            );

        };


    const statsSection =
        document.querySelector(
            ".stats"
        );


    if (statsSection) {

        const statsObserver =
            new IntersectionObserver(
                entries => {

                    entries.forEach(
                        entry => {

                            if (
                                entry.isIntersecting
                            ) {

                                statElements.forEach(
                                    (stat,index) => {

                                        setTimeout(
                                            () => {
                                                animateNumber(
                                                    stat
                                                );
                                            },
                                            index * 150
                                        );

                                    }
                                );


                                statsObserver.unobserve(
                                    statsSection
                                );

                            }

                        }
                    );

                },
                {
                    threshold:.4
                }
            );


        statsObserver.observe(
            statsSection
        );

    }



    /* ============================================================
       FEATURE ICON FLOAT
    ============================================================ */

    if (!reducedMotion) {

        document.querySelectorAll(
            ".feature-icon"
        ).forEach(
            (icon,index) => {

                icon.style.animation =
                    `
                    hpIconFloat
                    3s
                    ease-in-out
                    ${index * .15}s
                    infinite
                    `;

            }
        );


        const iconCSS =
            document.createElement("style");


        iconCSS.textContent = `

            @keyframes hpIconFloat {

                0%,100% {
                    transform:
                        translateY(0);
                }

                50% {
                    transform:
                        translateY(-8px);
                }

            }

        `;


        document.head.appendChild(
            iconCSS
        );

    }



    /* ============================================================
       ABOUT IMAGE PARALLAX
    ============================================================ */

    const aboutImage =
        document.querySelector(
            ".about-image"
        );


    if (
        aboutImage &&
        !isMobile &&
        !reducedMotion
    ) {

        let aboutTicking =
            false;


        const updateAbout =
            () => {

                const rect =
                    aboutImage.getBoundingClientRect();


                const viewport =
                    window.innerHeight;


                const center =
                    rect.top +
                    rect.height / 2;


                const distance =
                    center -
                    viewport / 2;


                const movement =
                    clamp(
                        -distance * .035,
                        -15,
                        15
                    );


                aboutImage.style.transform =
                    `
                    translateY(
                        ${movement}px
                    )
                    `;


                aboutTicking =
                    false;

            };


        window.addEventListener(
            "scroll",
            () => {

                if (!aboutTicking) {

                    requestAnimationFrame(
                        updateAbout
                    );

                    aboutTicking =
                        true;

                }

            },
            {
                passive:true
            }
        );

    }



    /* ============================================================
       NAVBAR MOTION
    ============================================================ */

    const navbar =
        document.querySelector(
            "nav"
        );


    if (navbar) {

        window.addEventListener(
            "scroll",
            () => {

                if (
                    window.scrollY >
                    50
                ) {

                    navbar.style.boxShadow =
                        `
                        0 10px 35px
                        rgba(0,0,0,.14)
                        `;

                }
                else {

                    navbar.style.boxShadow =
                        `
                        0 3px 18px
                        rgba(0,0,0,.08)
                        `;

                }

            },
            {
                passive:true
            }
        );

    }



    /* ============================================================
       NAV LINK MICRO MOTION
    ============================================================ */

    document.querySelectorAll(
        ".nav-links a"
    ).forEach(link => {

        link.style.transition =
            `
            color .3s ease,
            transform .3s ease
            `;


        link.addEventListener(
            "mouseenter",
            () => {

                link.style.transform =
                    "translateY(-2px)";

            }
        );


        link.addEventListener(
            "mouseleave",
            () => {

                link.style.transform =
                    "translateY(0)";

            }
        );

    });



    /* ============================================================
       FLOATING WHATSAPP
    ============================================================ */

    let floatingWhatsApp =
        document.querySelector(
            "#hp-floating-whatsapp"
        );


    if (!floatingWhatsApp) {

        floatingWhatsApp =
            document.createElement(
                "a"
            );


        floatingWhatsApp.id =
            "hp-floating-whatsapp";


        floatingWhatsApp.href =
            "https://wa.me/919779820212";


        floatingWhatsApp.target =
            "_blank";


        floatingWhatsApp.rel =
            "noopener";


        floatingWhatsApp.innerHTML =
            `
            <i class="fa-brands fa-whatsapp"></i>
            `;


        floatingWhatsApp.setAttribute(
            "aria-label",
            "Contact Himachal Petrochemicals on WhatsApp"
        );


        document.body.appendChild(
            floatingWhatsApp
        );

    }



    /* ============================================================
       BACK TO TOP
    ============================================================ */

    let backTop =
        document.querySelector(
            "#hp-back-top"
        );


    if (!backTop) {

        backTop =
            document.createElement(
                "button"
            );


        backTop.id =
            "hp-back-top";


        backTop.type =
            "button";


        backTop.innerHTML =
            `
            <i class="fa-solid fa-arrow-up"></i>
            `;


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

                behavior:"smooth"

            });

        }
    );



    /* ============================================================
       SECTION TITLE REVEAL
    ============================================================ */

    document.querySelectorAll(
        ".sec h2"
    ).forEach(title => {

        if (reducedMotion)
            return;


        title.style.opacity =
            "0";

        title.style.transform =
            "translateY(30px)";


        title.style.transition =
            `
            opacity .8s ease,
            transform .8s
            cubic-bezier(.16,1,.3,1)
            `;


        const titleObserver =
            new IntersectionObserver(
                entries => {

                    entries.forEach(
                        entry => {

                            if (
                                entry.isIntersecting
                            ) {

                                title.style.opacity =
                                    "1";


                                title.style.transform =
                                    "translateY(0)";


                                titleObserver.unobserve(
                                    title
                                );

                            }

                        }
                    );

                },
                {
                    threshold:.2
                }
            );


        titleObserver.observe(
            title
        );

    });



    /* ============================================================
       CARD STAGGER
    ============================================================ */

    const cardGroups = [
        ".cards .card",
        ".features-grid .feature-card",
        ".about-features .feature"
    ];


    cardGroups.forEach(
        selector => {

            const items =
                document.querySelectorAll(
                    selector
                );


            items.forEach(
                (item,index) => {

                    if (
                        !item.classList.contains(
                            "hp-reveal"
                        )
                    ) {

                        item.classList.add(
                            "hp-reveal"
                        );

                    }


                    item.style.transitionDelay =
                        `${index * .12}s`;

                }
            );

        }
    );



    /* ============================================================
       SMOOTH INTERNAL LINKS
    ============================================================ */

    document.querySelectorAll(
        'a[href^="#"]'
    ).forEach(link => {

        link.addEventListener(
            "click",
            event => {

                const targetID =
                    link.getAttribute(
                        "href"
                    );


                if (
                    !targetID ||
                    targetID === "#"
                )
                    return;


                const target =
                    document.querySelector(
                        targetID
                    );


                if (!target)
                    return;


                event.preventDefault();


                const offset =
                    navbar
                        ? navbar.offsetHeight
                        : 0;


                const targetTop =
                    target.getBoundingClientRect()
                        .top +
                    window.pageYOffset -
                    offset;


                window.scrollTo({

                    top:
                        targetTop,

                    behavior:
                        "smooth"

                });

            }
        );

    });



    /* ============================================================
       LOADER FINISH
    ============================================================ */

    window.addEventListener(
        "load",
        () => {

            setTimeout(
                () => {

                    loader.classList.add(
                        "hp-loaded"
                    );


                    setTimeout(
                        () => {

                            loader.remove();

                        },
                        1100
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