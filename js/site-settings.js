
(() => {
    "use strict";

    const BASE = "/bluckyweb/";

    const SETTINGS_URL =
        BASE + "data/site-settings.json?v=" + Date.now();

    // --------------------------------------------------------
    // REMOVE OLD BACKGROUND LAYERS
    // --------------------------------------------------------

    function removeOldLayers() {

        document
            .querySelectorAll(".site-background")
            .forEach(element => element.remove());

        const previous = document.getElementById(
            "blucky-background-layer"
        );

        if (previous) previous.remove();
    }

    removeOldLayers();

    // --------------------------------------------------------
    // TEXT VISIBILITY / CONTRAST
    // --------------------------------------------------------

    function applyTextVisibility() {

        if (document.getElementById("blucky-v6-visibility"))
            return;

        const style = document.createElement("style");

        style.id = "blucky-v6-visibility";

        style.textContent = `
            html {
                background: #0b1224 !important;
            }

            body {
                color: #f4f7ff !important;
                background: transparent !important;
                isolation: isolate;
            }

            /* Main headings */
            h1, h2, h3, h4, h5, h6 {
                color: #f7f9ff !important;
                text-shadow: 0 1px 8px rgba(0,0,0,.18);
            }

            /* Normal text */
            p, li, label, small, figcaption {
                color: #dce5f5;
            }

            /* Strong / emphasized text */
            strong, b {
                color: #ffffff;
            }

            /* Links */
            a {
                color: #83b5ff;
            }

            a:hover {
                color: #b5d4ff;
            }

            /* Secondary text */
            .subtitle,
            .description,
            .muted,
            .text-muted,
            .section-description {
                color: #bdcbe0 !important;
            }

            /* Navigation */
            nav a,
            header a {
                color: #eaf1ff;
            }

            /* Form text */
            input, textarea, select {
                color: #f4f7ff;
            }

            /* Keep buttons readable */
            button {
                color: #ffffff;
            }

            /* Keep disabled text distinguishable */
            button:disabled {
                opacity: .65;
            }
        `;

        document.head.appendChild(style);
    }

    // --------------------------------------------------------
    // BACKGROUND IMAGE
    // --------------------------------------------------------

    function applyBackground(imagePath) {

        if (!imagePath) return;

        removeOldLayers();

        const html = document.documentElement;
        const body = document.body;

        html.style.background = "#0b1224";
        body.style.background = "transparent";
        body.style.isolation = "isolate";

        const layer = document.createElement("div");

        layer.id = "blucky-background-layer";

        Object.assign(layer.style, {
            position: "fixed",
            inset: "0",
            width: "100%",
            height: "100%",
            zIndex: "-1",
            overflow: "hidden",
            pointerEvents: "none",
            background: "#0b1224"
        });

        const image = document.createElement("img");

        const cleanPath = String(imagePath).replace(/^\/+/, "");

        image.src =
            BASE + cleanPath + "?v=" + Date.now();

        image.alt = "";

        Object.assign(image.style, {
            position: "absolute",
            inset: "0",
            width: "100%",
            height: "100%",
            objectFit: "contain",
            objectPosition: "center center",

            // V6: faint background, reduced brightness
            opacity: "0.32",
            filter: "brightness(0.65)",

            // No strong glow that competes with text
            transform: "none"
        });

        image.onerror = () => {
            console.warn(
                "Background image failed to load:",
                image.src
            );
        };

        layer.appendChild(image);
        body.prepend(layer);
    }

    // --------------------------------------------------------
    // OPTIONAL PROFILE IMAGE
    // --------------------------------------------------------

    function applyProfileImage(imagePath) {

        if (!imagePath) return;

        const cleanPath = String(imagePath).replace(/^\/+/, "");

        const url =
            BASE + cleanPath + "?v=" + Date.now();

        const selectors = [
            "img[data-site-profile]",
            "img.profile-image",
            "img.profile-photo",
            "#profileImage",
            "#profile-image"
        ];

        document
            .querySelectorAll(selectors.join(","))
            .forEach(image => {
                image.src = url;
            });
    }

    // --------------------------------------------------------
    // LOAD SETTINGS
    // --------------------------------------------------------

    async function loadSettings() {

        applyTextVisibility();

        try {

            const response = await fetch(SETTINGS_URL, {
                cache: "no-store"
            });

            if (!response.ok) {
                throw new Error(
                    "Settings request failed: " + response.status
                );
            }

            const settings = await response.json();

            if (settings.background_image) {
                applyBackground(settings.background_image);
            }

            if (settings.profile_image) {
                applyProfileImage(settings.profile_image);
            }

            console.log("BLUCKY PRIME V6 settings loaded.");

        } catch (error) {

            console.error("BLUCKY settings error:", error);

            removeOldLayers();

            document.documentElement.style.background = "#0b1224";
            document.body.style.background = "transparent";
            document.body.style.isolation = "isolate";
        }
    }

    if (document.readyState === "loading") {
        document.addEventListener(
            "DOMContentLoaded",
            loadSettings,
            { once: true }
        );
    } else {
        loadSettings();
    }

})();
