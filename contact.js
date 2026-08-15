/* ============================================================
   HIMACHAL PETROCHEMICALS
   CONTACT PAGE
   PREMIUM MOTION ENGINE v3.0
   Combined + Optimized Animation System
   No external animation library required
============================================================ */

(() => {

    "use strict";


    /* ============================================================
       CONFIG
    ============================================================ */

    const CONFIG = {

        loaderDuration: 2200,

        revealThreshold: 0.12,

        parallaxStrength: 0.18,

        cursorEnabled: true,

        magneticEnabled: true,

        tiltEnabled: true,

        rippleEnabled: true,

        imageReveal: true,

        pageTransitions: true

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


    const lerp = (start, end, amount) =>
        start + (end - start) * amount;


    /* ============================================================
       DEVICE / MOTION
    ============================================================ */

    const MOBILE =
        window.matchMedia("(max-width: 768px)").matches;


    const TABLET =
        window.matchMedia("(max-width: 1024px)").matches;


    const REDUCED =
        window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;


    /* ============================================================
       ELEMENTS
    ============================================================ */

    const navbar =
        $("nav");


    const hero =
        $(".hero");


    const heroContent =
        $(".hero-content") ||
        $(".hero .content");


    const loader =
        $(".loader");


    /* ============================================================
       MASTER MOTION CSS
    ============================================================ */

    const motionCSS =
        document.createElement("style");


    motionCSS.id =
        "hp-contact-motion-engine";


    motionCSS.textContent = `

        /* ========================================================
           GLOBAL
        ======================================================== */

        html {
            scroll-behavior: smooth;
        }


        body {
            overflow-x: hidden;
        }


        /* ========================================================
           SCROLL PROGRESS
        ======================================================== */

        #hp-scroll-progress {

            position: fixed;

            top: 0;
            left: 0;

            width: 0%;

            height: 3px;

            background:
                linear-gradient(
                    90deg,
                    #b45309,
                    #d97706,
                    #f59e0b,
                    #fbbf24
                );

            z-index: 100000;

            transform-origin: left center;

            box-shadow:
                0 0 12px
                rgba(245,158,11,.65);

            pointer-events: none;

        }


        /* ========================================================
           LOADER
        ======================================================== */

        #hp-contact-loader {

            position: fixed;

            inset: 0;

            width: 100%;
            height: 100%;

            display: flex;

            align-items: center;

            justify-content: center;

            background:

                radial-gradient(
                    circle at center,
                    rgba(217,119,6,.12),
                    transparent 32%
                ),

                #020617;

            z-index: 999999;

            overflow: hidden;

            transition:
                opacity 1s
                cubic-bezier(.77,0,.18,1),

                visibility 1s ease;

        }


        #hp-contact-loader.hp-loaded {

            opacity: 0;

            visibility: hidden;

            pointer-events: none;

        }


        #hp-contact-loader::before {

            content: "";

            position: absolute;

            width: 420px;
            height: 420px;

            border-radius: 50%;

            border:
                1px solid
                rgba(245,158,11,.18);

            animation:
                hpLoaderRing
                4s linear infinite;

        }


        #hp-contact-loader::after {

            content: "";

            position: absolute;

            width: 650px;
            height: 650px;

            border-radius: 50%;

            border:
                1px solid
                rgba(245,158,11,.08);

            animation:
                hpLoaderRingReverse
                6s linear infinite;

        }


        .hp-loader-content {

            position: relative;

            z-index: 2;

            text-align: center;

            color: white;

        }


        .hp-loader-logo {

            width: 100px;
            height: 100px;

            margin: 0 auto 22px;

            border-radius: 50%;

            display: flex;

            align-items: center;

            justify-content: center;

            border:
                1px solid
                rgba(245,158,11,.6);

            box-shadow:
                0 0 40px
                rgba(245,158,11,.12);

            animation:
                hpLoaderLogo
                1.5s
                cubic-bezier(.16,1,.3,1)
                forwards;

        }


        .hp-loader-logo img {

            max-width: 72px;

            max-height: 72px;

            object-fit: contain;

        }


        .hp-loader-title {

            margin: 0;

            font-size: 30px;

            font-weight: 900;

            letter-spacing: 4px;

            opacity: 0;

            transform:
                translateY(15px);

            animation:
                hpLoaderText
                .8s
                .25s
                ease forwards;

        }


        .hp-loader-subtitle {

            display: block;

            margin-top: 7px;

            color: #f59e0b;

            font-size: 11px;

            font-weight: 700;

            letter-spacing: 5px;

            opacity: 0;

            animation:
                hpLoaderText
                .8s
                .4s
                ease forwards;

        }


        .hp-loader-track {

            width: 280px;

            height: 2px;

            margin: 30px auto 15px;

            background:
                rgba(255,255,255,.12);

            overflow: hidden;

        }


        .hp-loader-bar {

            width: 0%;

            height: 100%;

            background:
                linear-gradient(
                    90deg,
                    #92400e,
                    #d97706,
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

            color: #64748b;

            font-size: 10px;

            letter-spacing: 2px;

            opacity: 0;

            animation:
                hpLoaderText
                .8s
                .55s
                ease forwards;

        }


        @keyframes hpLoaderRing {

            from {
                transform:
                    rotate(0deg)
                    scale(1);
            }

            to {
                transform:
                    rotate(360deg)
                    scale(1.06);
            }

        }


        @keyframes hpLoaderRingReverse {

            from {
                transform:
                    rotate(360deg);
            }

            to {
                transform:
                    rotate(0deg);
            }

        }


        @keyframes hpLoaderLogo {

            from {
                opacity: 0;
                transform:
                    scale(.45)
                    rotate(-25deg);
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
                width: 0%;
            }

            70% {
                width: 82%;
            }

            100% {
                width: 100%;
            }

        }


        /* ========================================================
           CUSTOM CURSOR
        ======================================================== */

        #hp-cursor-dot {

            position: fixed;

            width: 6px;
            height: 6px;

            border-radius: 50%;

            background: #f59e0b;

            pointer-events: none;

            z-index: 100002;

            transform:
                translate(-50%,-50%);

            box-shadow:
                0 0 18px
                rgba(245,158,11,.85);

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

            z-index: 100001;

            transform:
                translate(-50%,-50%);

            transition:
                width .25s ease,
                height .25s ease,
                background .25s ease,
                border-color .25s ease;

        }


        #hp-cursor-ring.active {

            width: 62px;
            height: 62px;

            background:
                rgba(245,158,11,.08);

            border-color:
                rgba(245,158,11,.95);

        }


        /* ========================================================
           HERO
        ======================================================== */

        .hero {

            overflow: hidden;

            position: relative;

        }


        .hero::after {

            content: "";

            position: absolute;

            inset: 0;

            background:

                radial-gradient(
                    circle at
                    var(--mouse-x,50%)
                    var(--mouse-y,50%),
                    rgba(245,158,11,.14),
                    transparent 30%
                );

            pointer-events: none;

            z-index: 2;

        }


        .hero-content,
        .hero .content {

            will-change:
                transform,
                opacity;

        }


        /* ========================================================
           SCROLL REVEAL
        ======================================================== */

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


        .hp-reveal-left {

            opacity: 0;

            transform:
                translateX(-70px);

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
                translateX(70px);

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


        /* ========================================================
           CONTACT CARDS
        ======================================================== */

        .info,
        .form-box,
        .contact-grid > div {

            position: relative;

            transform-style:
                preserve-3d;

            will-change:
                transform;

        }


        .hp-card-glow {

            position: absolute;

            width: 180px;
            height: 180px;

            border-radius: 50%;

            background:
                radial-gradient(
                    circle,
                    rgba(245,158,11,.18),
                    transparent 68%
                );

            pointer-events: none;

            transform:
                translate(-50%,-50%);

            opacity: 0;

            transition:
                opacity .35s ease;

            z-index: 0;

            filter:
                blur(5px);

        }


        .info > *,
        .form-box > * {

            position: relative;

            z-index: 1;

        }


        /* ========================================================
           FORM FIELDS
        ======================================================== */

        input,
        textarea,
        select {

            transition:
                border-color .35s ease,
                box-shadow .35s ease,
                transform .35s
                cubic-bezier(.16,1,.3,1);

        }


        input.hp-focused,
        textarea.hp-focused,
        select.hp-focused {

            border-color:
                #d97706 !important;

            box-shadow:
                0 12px 35px
                rgba(217,119,6,.12),

                0 0 0 3px
                rgba(217,119,6,.06);

            transform:
                translateY(-2px);

        }


        /* ========================================================
           BUTTONS
        ======================================================== */

        .quote-btn,
        form button,
        button {

            position: relative;

            overflow: hidden;

            will-change:
                transform;

        }


        .hp-button-light {

            position: absolute;

            top: 0;

            left: -120%;

            width: 70%;

            height: 100%;

            background:
                linear-gradient(
                    90deg,
                    transparent,
                    rgba(255,255,255,.38),
                    transparent
                );

            transform:
                skewX(-20deg);

            pointer-events: none;

        }


        .hp-button-light.hp-sweep {

            animation:
                hpButtonSweep
                .75s
                ease forwards;

        }


        @keyframes hpButtonSweep {

            from {
                left: -120%;
            }

            to {
                left: 140%;
            }

        }


        .hp-ripple {

            position: absolute;

            border-radius: 50%;

            background:
                rgba(255,255,255,.28);

            transform:
                scale(0);

            pointer-events: none;

            animation:
                hpRipple
                .7s
                ease-out forwards;

        }


        @keyframes hpRipple {

            to {

                transform:
                    scale(2.8);

                opacity: 0;

            }

        }


        /* ========================================================
           NAVBAR
        ======================================================== */

        nav {

            transition:
                box-shadow .4s ease,
                background .4s ease,
                transform .4s ease;

        }


        nav.scrolled {

            box-shadow:
                0 12px 35px
                rgba(0,0,0,.14);

        }


        .nav-links a {

            position: relative;

            transition:
                color .3s ease,
                transform .3s ease;

        }


        .hp-nav-line {

            position: absolute;

            left: 0;
            bottom: -5px;

            width: 0;

            height: 2px;

            background:
                #d97706;

            transition:
                width .35s
                cubic-bezier(.16,1,.3,1);

        }


        .nav-links a:hover
        .hp-nav-line {

            width: 100%;

        }


        /* ========================================================
           LOGO
        ======================================================== */

        .logo,
        .logo img {

            will-change:
                transform;

        }


        .logo img {

            transition:
                transform .45s
                cubic-bezier(.16,1,.3,1);

        }


        /* ========================================================
           MAP
        ======================================================== */

        .map {

            overflow: hidden;

        }


        .map iframe {

            transition:
                transform .8s
                cubic-bezier(.16,1,.3,1),

                filter .8s ease;

        }


        /* ========================================================
           IMAGE REVEAL
        ======================================================== */

        img.hp-image-reveal {

            opacity: 0;

            transform:
                scale(1.04);

            transition:
                opacity .9s ease,
                transform 1s
                cubic-bezier(.16,1,.3,1);

        }


        img.hp-image-reveal.hp-image-loaded {

            opacity: 1;

            transform:
                scale(1);

        }


        /* ========================================================
           WHATSAPP
        ======================================================== */

        #hp-floating-whatsapp {

            position: fixed;

            right: 25px;
            bottom: 25px;

            width: 58px;
            height: 58px;

            border-radius: 50%;

            display: flex;

            align-items: center;
            justify-content: center;

            background:
                #25D366;

            color: white;

            font-size: 27px;

            text-decoration: none;

            z-index: 9990;

            opacity: 0;

            transform:
                scale(.5)
                translateY(25px);

            transition:
                opacity .6s ease,
                transform .6s
                cubic-bezier(.16,1,.3,1);

            box-shadow:
                0 12px 35px
                rgba(37,211,102,.35);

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
                hpWhatsAppPulse
                2s
                infinite;

        }


        @keyframes hpWhatsAppPulse {

            0% {
                transform: scale(1);
                opacity: .8;
            }

            70% {
                transform: scale(1.35);
                opacity: 0;
            }

            100% {
                opacity: 0;
            }

        }


        /* ========================================================
           BACK TO TOP
        ======================================================== */

        #hp-top {

            position: fixed;

            right: 25px;
            bottom: 95px;

            width: 44px;
            height: 44px;

            border-radius: 50%;

            border:
                1px solid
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
                opacity .4s ease,
                visibility .4s ease,
                transform .4s ease,
                background .3s ease;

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


        #hp-top svg {

            position: absolute;

            inset: 0;

            width: 100%;
            height: 100%;

            transform:
                rotate(-90deg);

        }


        #hp-top circle {

            fill: none;

            stroke:
                #f59e0b;

            stroke-width: 2;

            stroke-dasharray: 163;

            stroke-dashoffset: 163;

            transition:
                stroke-dashoffset .1s linear;

        }


        /* ========================================================
           EXIT TRANSITION
        ======================================================== */

        body.hp-exit {

            opacity: 0;

            transform:
                scale(.985);

            transition:
                opacity .43s ease,
                transform .43s
                cubic-bezier(.16,1,.3,1);

        }


        /* ========================================================
           MOBILE
        ======================================================== */

        @media(max-width:768px) {

            #hp-cursor-dot,
            #hp-cursor-ring {

                display: none;

            }


            .hero::after {

                display: none;

            }


            #hp-floating-whatsapp {

                right: 18px;
                bottom: 18px;

            }


            #hp-top {

                right: 18px;
                bottom: 88px;

            }


            .hp-card-glow {

                display: none;

            }

        }


        /* ========================================================
           REDUCED MOTION
        ======================================================== */

        @media(prefers-reduced-motion:reduce) {

            html {
                scroll-behavior: auto;
            }


            *,
            *::before,
            *::after {

                animation-duration:
                    .01ms !important;

                animation-iteration-count:
                    1 !important;

                transition-duration:
                    .01ms !important;

            }

        }

    `;


    document.head.appendChild(
        motionCSS
    );


    /* ============================================================
       SCROLL PROGRESS BAR
    ============================================================ */

    let progressBar =
        $("#hp-scroll-progress");


    if (!progressBar) {

        progressBar =
            document.createElement("div");

        progressBar.id =
            "hp-scroll-progress";

        document.body.appendChild(
            progressBar
        );

    }


    /* ============================================================
       FLOATING WHATSAPP
    ============================================================ */

    let floatingWhatsApp =
        $("#hp-floating-whatsapp");


    if (!floatingWhatsApp) {

        floatingWhatsApp =
            document.createElement("a");

        floatingWhatsApp.id =
            "hp-floating-whatsapp";

        floatingWhatsApp.href =
            "https://wa.me/919779820212";

        floatingWhatsApp.target =
            "_blank";

        floatingWhatsApp.rel =
            "noopener noreferrer";

        floatingWhatsApp.innerHTML =
            `<i class="fa-brands fa-whatsapp"></i>`;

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
        $("#hp-top");


    if (!backTop) {

        backTop =
            document.createElement("button");

        backTop.id =
            "hp-top";

        backTop.type =
            "button";

        backTop.setAttribute(
            "aria-label",
            "Back to top"
        );

        backTop.innerHTML = `

            <svg viewBox="0 0 56 56">

                <circle
                    cx="28"
                    cy="28"
                    r="26">
                </circle>

            </svg>

            <i class="fa-solid fa-arrow-up"></i>

        `;

        document.body.appendChild(
            backTop
        );

    }


    /* ============================================================
       SCROLL ENGINE
    ============================================================ */

    let scrollTicking =
        false;


    const updateScrollUI =
        () => {

            const scroll =
                window.scrollY;


            const documentHeight =
                document.documentElement.scrollHeight -
                window.innerHeight;


            const progress =
                documentHeight > 0
                    ? scroll / documentHeight
                    : 0;


            progressBar.style.width =
                `${progress * 100}%`;


            if (floatingWhatsApp) {

                floatingWhatsApp.classList.toggle(
                    "show",
                    scroll > 350
                );

            }


            if (backTop) {

                backTop.classList.toggle(
                    "show",
                    scroll > 500
                );

            }


            const circle =
                $("#hp-top circle");


            if (circle) {

                const circumference =
                    163;

                circle.style.strokeDashoffset =
                    circumference -
                    (
                        circumference *
                        progress
                    );

            }


            if (navbar) {

                navbar.classList.toggle(
                    "scrolled",
                    scroll > 40
                );

            }


            scrollTicking =
                false;

        };


    window.addEventListener(
        "scroll",
        () => {

            if (!scrollTicking) {

                requestAnimationFrame(
                    updateScrollUI
                );

                scrollTicking =
                    true;

            }

        },
        {
            passive: true
        }
    );


    /* ============================================================
       BACK TOP ACTION
    ============================================================ */

    backTop.addEventListener(
        "click",
        () => {

            window.scrollTo({

                top: 0,

                behavior:
                    REDUCED
                        ? "auto"
                        : "smooth"

            });

        }
    );


    /* ============================================================
       CINEMATIC LOADER
    ============================================================ */

    if (!loader) {

        const newLoader =
            document.createElement("div");

        newLoader.id =
            "hp-contact-loader";

        newLoader.innerHTML = `

            <div class="hp-loader-content">

                <div class="hp-loader-logo">

                    <img
                        src="images/ChatGPT Image Aug 2, 2026, 10_39_13 PM.png"
                        alt="Himachal Petrochemicals"
                    >

                </div>

                <h2 class="hp-loader-title">
                    HIMACHAL
                </h2>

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

        document.body.prepend(
            newLoader
        );

    }
    else {

        loader.id =
            "hp-contact-loader";

    }


    const activeLoader =
        $("#hp-contact-loader");


    /* ============================================================
       CURSOR ENGINE
    ============================================================ */

    let cursorDot = null;
    let cursorRing = null;


    if (
        CONFIG.cursorEnabled &&
        !MOBILE &&
        !REDUCED
    ) {

        cursorDot =
            document.createElement("div");

        cursorDot.id =
            "hp-cursor-dot";


        cursorRing =
            document.createElement("div");

        cursorRing.id =
            "hp-cursor-ring";


        document.body.appendChild(
            cursorDot
        );

        document.body.appendChild(
            cursorRing
        );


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


                if (hero) {

                    const rect =
                        hero.getBoundingClientRect();


                    const x =
                        (
                            event.clientX -
                            rect.left
                        ) /
                        rect.width *
                        100;


                    const y =
                        (
                            event.clientY -
                            rect.top
                        ) /
                        rect.height *
                        100;


                    hero.style.setProperty(
                        "--mouse-x",
                        `${x}%`
                    );


                    hero.style.setProperty(
                        "--mouse-y",
                        `${y}%`
                    );

                }

            },
            {
                passive: true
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


        const interactive =
            $$(
                `
                a,
                button,
                input,
                textarea,
                select,
                .info,
                .form-box,
                .map
                `
            );


        interactive.forEach(
            element => {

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

            }
        );

    }


    /* ============================================================
       HERO INTRO
    ============================================================ */

    if (
        heroContent &&
        !REDUCED
    ) {

        heroContent.style.opacity =
            "0";


        heroContent.style.transform =
            "translateY(50px)";


        setTimeout(
            () => {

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

            },
            CONFIG.loaderDuration + 150
        );

    }


    /* ============================================================
       HERO MOUSE DEPTH
    ============================================================ */

    if (
        hero &&
        heroContent &&
        !MOBILE &&
        !REDUCED
    ) {

        let targetX = 0;
        let targetY = 0;

        let currentX = 0;
        let currentY = 0;


        hero.addEventListener(
            "mousemove",
            event => {

                const rect =
                    hero.getBoundingClientRect();


                targetX =
                    (
                        event.clientX -
                        rect.left -
                        rect.width / 2
                    ) /
                    rect.width;


                targetY =
                    (
                        event.clientY -
                        rect.top -
                        rect.height / 2
                    ) /
                    rect.height;

            }
        );


        hero.addEventListener(
            "mouseleave",
            () => {

                targetX = 0;
                targetY = 0;

            }
        );


        const heroMotion =
            () => {

                currentX =
                    lerp(
                        currentX,
                        targetX,
                        .06
                    );


                currentY =
                    lerp(
                        currentY,
                        targetY,
                        .06
                    );


                heroContent.style.transform =
                    `
                    translate3d(
                        ${currentX * 12}px,
                        ${currentY * 10}px,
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
        !MOBILE &&
        !REDUCED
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
                        center calc(
                            50% +
                            ${
                                scroll *
                                CONFIG.parallaxStrength
                            }px
                        )
                        `;

                }

            },
            {
                passive: true
            }
        );

    }


    /* ============================================================
       SCROLL REVEAL
    ============================================================ */

    const revealTargets =
        $$(
            `
            .feature-card,
            .about-text,
            .about-image,
            .card,
            .sec h2,
            .stats .container > div,
            .footer-grid > div,
            .about-features .feature,
            .contact-grid,
            .info,
            .form-box,
            .map,
            .copyright
            `
        );


    revealTargets.forEach(
        (element, index) => {

            element.classList.add(
                "hp-reveal"
            );


            element.style.transitionDelay =
                `${Math.min(index * .06, .35)}s`;

        }
    );


    if (
        "IntersectionObserver" in window &&
        !REDUCED
    ) {

        const revealObserver =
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


                            revealObserver.unobserve(
                                entry.target
                            );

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

    }
    else {

        revealTargets.forEach(
            element => {

                element.classList.add(
                    "hp-visible"
                );

            }
        );

    }


    /* ============================================================
       CONTACT CARD 3D TILT + GLOW
    ============================================================ */

    const contactCards =
        $$(
            `
            .info,
            .form-box,
            .contact-grid > div
            `
        );


    if (
        CONFIG.tiltEnabled &&
        !MOBILE &&
        !REDUCED
    ) {

        contactCards.forEach(
            card => {

                if (
                    !card.querySelector(
                        ".hp-card-glow"
                    )
                ) {

                    const glow =
                        document.createElement(
                            "div"
                        );

                    glow.className =
                        "hp-card-glow";

                    card.appendChild(
                        glow
                    );

                }


                const glow =
                    card.querySelector(
                        ".hp-card-glow"
                    );


                let targetRX = 0;
                let targetRY = 0;

                let currentRX = 0;
                let currentRY = 0;

                let hovering = false;


                card.addEventListener(
                    "mouseenter",
                    () => {

                        hovering = true;

                        glow.style.opacity =
                            "1";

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
                            -6;


                        glow.style.left =
                            `${x}px`;


                        glow.style.top =
                            `${y}px`;

                    }
                );


                card.addEventListener(
                    "mouseleave",
                    () => {

                        hovering = false;

                        targetRX = 0;
                        targetRY = 0;

                        glow.style.opacity =
                            "0";

                    }
                );


                const animateCard =
                    () => {

                        currentRX =
                            lerp(
                                currentRX,
                                targetRX,
                                .09
                            );


                        currentRY =
                            lerp(
                                currentRY,
                                targetRY,
                                .09
                            );


                        if (
                            hovering ||
                            Math.abs(currentRX) > .01 ||
                            Math.abs(currentRY) > .01
                        ) {

                            card.style.transform =
                                `
                                perspective(1200px)
                                rotateX(${currentRX}deg)
                                rotateY(${currentRY}deg)
                                translateY(
                                    ${hovering ? -7 : 0}px
                                )
                                `;

                        }


                        requestAnimationFrame(
                            animateCard
                        );

                    };


                animateCard();

            }
        );

    }


    /* ============================================================
       FORM FIELD ENGINE
    ============================================================ */

    $$(
        "input, textarea, select"
    ).forEach(
        field => {

            field.addEventListener(
                "focus",
                () => {

                    field.classList.add(
                        "hp-focused"
                    );

                }
            );


            field.addEventListener(
                "blur",
                () => {

                    field.classList.remove(
                        "hp-focused"
                    );

                }
            );


            field.addEventListener(
                "input",
                () => {

                    if (
                        REDUCED ||
                        typeof field.animate !==
                        "function"
                    ) return;


                    field.animate(
                        [
                            {
                                boxShadow:
                                    `
                                    0 12px 35px
                                    rgba(217,119,6,.16)
                                    `
                            },

                            {
                                boxShadow:
                                    `
                                    0 5px 16px
                                    rgba(217,119,6,.07)
                                    `
                            }
                        ],
                        {
                            duration: 420,

                            easing:
                                "cubic-bezier(.16,1,.3,1)"
                        }
                    );

                }
            );

        }
    );


    /* ============================================================
       BUTTON ENGINE
    ============================================================ */

    const buttons =
        $$(
            `
            .quote-btn,
            .wbtn,
            .about-btn,
            .read-btn,
            .whatsapp-btn,
            form button,
            button
            `
        );


    buttons.forEach(
        button => {

            if (
                !button.querySelector(
                    ".hp-button-light"
                )
            ) {

                const shine =
                    document.createElement(
                        "span"
                    );

                shine.className =
                    "hp-button-light";

                button.appendChild(
                    shine
                );

            }


            const shine =
                button.querySelector(
                    ".hp-button-light"
                );


            button.addEventListener(
                "mouseenter",
                () => {

                    if (REDUCED) return;


                    shine.classList.remove(
                        "hp-sweep"
                    );


                    void shine.offsetWidth;


                    shine.classList.add(
                        "hp-sweep"
                    );

                }
            );


            if (
                CONFIG.rippleEnabled
            ) {

                button.addEventListener(
                    "click",
                    event => {

                        if (REDUCED) return;


                        const rect =
                            button.getBoundingClientRect();


                        const diameter =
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
                            `${diameter}px`;


                        ripple.style.height =
                            `${diameter}px`;


                        ripple.style.left =
                            `
                            ${
                                event.clientX -
                                rect.left -
                                diameter / 2
                            }px
                            `;


                        ripple.style.top =
                            `
                            ${
                                event.clientY -
                                rect.top -
                                diameter / 2
                            }px
                            `;


                        button.appendChild(
                            ripple
                        );


                        setTimeout(
                            () => {

                                ripple.remove();

                            },
                            800
                        );

                    }
                );

            }

        }
    );


    /* ============================================================
       MAGNETIC BUTTON ENGINE
    ============================================================ */

    if (
        CONFIG.magneticEnabled &&
        !MOBILE &&
        !REDUCED
    ) {

        buttons.forEach(
            button => {

                let currentX = 0;
                let currentY = 0;

                let targetX = 0;
                let targetY = 0;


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
                            ) *
                            .13;


                        targetY =
                            (
                                event.clientY -
                                rect.top -
                                rect.height / 2
                            ) *
                            .16;

                    }
                );


                button.addEventListener(
                    "mouseleave",
                    () => {

                        targetX = 0;
                        targetY = 0;

                    }
                );


                const animateButton =
                    () => {

                        currentX =
                            lerp(
                                currentX,
                                targetX,
                                .15
                            );


                        currentY =
                            lerp(
                                currentY,
                                targetY,
                                .15
                            );


                        button.style.transform =
                            `
                            translate3d(
                                ${currentX}px,
                                ${currentY}px,
                                0
                            )
                            `;


                        requestAnimationFrame(
                            animateButton
                        );

                    };


                animateButton();

            }
        );

    }


    /* ============================================================
       NAV LINK MICRO MOTION
    ============================================================ */

    $$(".nav-links a").forEach(
        link => {

            link.addEventListener(
                "mouseenter",
                () => {

                    if (!MOBILE) {

                        link.style.transform =
                            "translateY(-2px)";

                    }

                }
            );


            link.addEventListener(
                "mouseleave",
                () => {

                    link.style.transform =
                        "translateY(0)";

                }
            );


            if (
                !link.querySelector(
                    ".hp-nav-line"
                )
            ) {

                const line =
                    document.createElement(
                        "span"
                    );

                line.className =
                    "hp-nav-line";

                link.appendChild(
                    line
                );

            }

        }
    );


    /* ============================================================
       LOGO DEPTH
    ============================================================ */

    const logo =
        $(".logo");


    const logoImage =
        $(".logo img");


    if (
        logo &&
        logoImage &&
        !MOBILE &&
        !REDUCED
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
                    translate3d(
                        ${x * 6}px,
                        ${y * 5}px,
                        0
                    )
                    scale(1.035)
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
       MAP MOTION
    ============================================================ */

    const map =
        $(".map");


    const iframe =
        $(".map iframe");


    if (
        map &&
        iframe &&
        !MOBILE &&
        !REDUCED
    ) {

        map.addEventListener(
            "mouseenter",
            () => {

                iframe.style.transform =
                    "scale(1.035)";

                iframe.style.filter =
                    `
                    saturate(1.08)
                    contrast(1.04)
                    `;

            }
        );


        map.addEventListener(
            "mouseleave",
            () => {

                iframe.style.transform =
                    "scale(1)";

                iframe.style.filter =
                    "";

            }
        );

    }


    /* ============================================================
       IMAGE REVEAL
    ============================================================ */

    if (
        CONFIG.imageReveal
    ) {

        $$("img").forEach(
            image => {

                if (
                    image.closest(
                        "#hp-contact-loader"
                    )
                ) return;


                if (
                    image.complete
                ) {

                    return;

                }


                image.classList.add(
                    "hp-image-reveal"
                );


                image.addEventListener(
                    "load",
                    () => {

                        image.classList.add(
                            "hp-image-loaded"
                        );

                    },
                    {
                        once: true
                    }
                );

            }
        );

    }


    /* ============================================================
       ABOUT / CONTACT IMAGE PARALLAX
    ============================================================ */

    const aboutImage =
        $(".about-image");


    if (
        aboutImage &&
        !MOBILE &&
        !REDUCED
    ) {

        let ticking =
            false;


        const updateImage =
            () => {

                const rect =
                    aboutImage.getBoundingClientRect();


                const center =
                    rect.top +
                    rect.height / 2;


                const distance =
                    center -
                    window.innerHeight / 2;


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


                ticking =
                    false;

            };


        window.addEventListener(
            "scroll",
            () => {

                if (!ticking) {

                    requestAnimationFrame(
                        updateImage
                    );

                    ticking =
                        true;

                }

            },
            {
                passive: true
            }
        );

    }


    /* ============================================================
       FOOTER STAGGER
    ============================================================ */

    $$(".footer-grid > div").forEach(
        (column, index) => {

            column.style.transitionDelay =
                `${index * 130}ms`;

        }
    );


    /* ============================================================
       SMOOTH INTERNAL LINKS
    ============================================================ */

    $$(
        'a[href^="#"]'
    ).forEach(
        link => {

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
                    ) return;


                    const target =
                        document.querySelector(
                            targetID
                        );


                    if (!target) return;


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
                            REDUCED
                                ? "auto"
                                : "smooth"

                    });

                }
            );

        }
    );


    /* ============================================================
       PAGE EXIT TRANSITION
    ============================================================ */

    if (
        CONFIG.pageTransitions &&
        !REDUCED
    ) {

        $$("a").forEach(
            link => {

                link.addEventListener(
                    "click",
                    event => {

                        const href =
                            link.getAttribute(
                                "href"
                            );


                        if (
                            !href ||
                            href.startsWith("#") ||
                            href.startsWith("tel:") ||
                            href.startsWith("mailto:") ||
                            href.startsWith("https://wa.me") ||
                            href.startsWith("javascript:") ||
                            link.target === "_blank"
                        ) {

                            return;

                        }


                        event.preventDefault();


                        document.body.classList.add(
                            "hp-exit"
                        );


                        setTimeout(
                            () => {

                                window.location.href =
                                    href;

                            },
                            430
                        );

                    }
                );

            }
        );

    }


    /* ============================================================
       SCROLL VELOCITY
    ============================================================ */

    if (
        hero &&
        heroContent &&
        !MOBILE &&
        !REDUCED
    ) {

        let lastScroll =
            window.scrollY;


        let velocity =
            0;


        const velocityLoop =
            () => {

                const current =
                    window.scrollY;


                velocity =
                    current -
                    lastScroll;


                lastScroll =
                    current;


                if (
                    window.scrollY <
                    window.innerHeight
                ) {

                    const amount =
                        clamp(
                            velocity * .15,
                            -12,
                            12
                        );


                    heroContent.style.marginTop =
                        `${amount}px`;

                }


                requestAnimationFrame(
                    velocityLoop
                );

            };


        velocityLoop();

    }


    /* ============================================================
       FORM SUBMIT FEEDBACK
    ============================================================ */

    const form =
        $("form");


    if (form) {

        form.addEventListener(
            "submit",
            () => {

                const submitButton =
                    $("button[type='submit']", form);


                if (
                    !submitButton ||
                    REDUCED ||
                    typeof submitButton.animate !==
                    "function"
                ) return;


                submitButton.animate(
                    [
                        {
                            transform:
                                "scale(1)"
                        },

                        {
                            transform:
                                "scale(.96)"
                        },

                        {
                            transform:
                                "scale(1)"
                        }
                    ],
                    {
                        duration: 350,

                        easing:
                            "cubic-bezier(.16,1,.3,1)"
                    }
                );

            }
        );

    }


    /* ============================================================
       LOADER FINISH
    ============================================================ */

    window.addEventListener(
        "load",
        () => {

            if (!activeLoader)
                return;


            setTimeout(
                () => {

                    activeLoader.classList.add(
                        "hp-loaded"
                    );


                    setTimeout(
                        () => {

                            if (
                                activeLoader &&
                                activeLoader.parentNode
                            ) {

                                activeLoader.remove();

                            }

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


    console.log(
        "%c HIMACHAL PETROCHEMICALS ",
        `
        background:#0f172a;
        color:#f59e0b;
        font-weight:900;
        padding:8px 14px;
        border-radius:5px;
        `
    );


    console.log(
        "%c Contact Premium Motion Engine v3.0 ✓ ",
        `
        color:#d97706;
        font-weight:bold;
        `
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