
(() => {
    "use strict";

    const BASE = "/bluckyweb/";

    const SETTINGS_URL =
        BASE + "data/site-settings.json?v=" + Date.now();

    // --------------------------------------------------------
    // REMOVE OLD BACKGROUND SYSTEM
    // --------------------------------------------------------

    function removeOldBackgrounds() {

        // This is the important V5 fix.
        // The old CSS .site-background element contains
        // background.jpg in ::before and ::after.
        // Remove it completely so it cannot cover the new PNG.

        document
            .querySelectorAll(".site-background")
            .forEach(element => element.remove());

        // Remove an older generated layer if one exists.
        const previousLayer = document.getElementById(
            "blucky-background-layer"
        );

        if (previousLayer) {
            previousLayer.remove();
        }
    }

    // Remove old background as early as possible.
    removeOldBackgrounds();

    // --------------------------------------------------------
    // CREATE NEW BACKGROUND LAYER
    // --------------------------------------------------------

    function applyBackground(imagePath) {

        if (!imagePath) {
            return;
        }

        removeOldBackgrounds();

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
            background: "transparent"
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
            opacity: "0.96",
            filter:
                "drop-shadow(0 0 22px rgba(35, 110, 255, 0.28)) " +
                "drop-shadow(0 0 58px rgba(20, 75, 190, 0.18))"
        });

        image.onerror = () => {
            console.warn(
                "BLUCKY background image could not be loaded:",
                image.src
            );
        };

        layer.appendChild(image);

        // First child: stays behind the page content.
        body.prepend(layer);
    }

    // --------------------------------------------------------
    // OPTIONAL PROFILE IMAGE
    // --------------------------------------------------------

    function applyProfileImage(imagePath) {

        if (!imagePath) {
            return;
        }

        const cleanPath = String(imagePath).replace(/^\/+/, "");

        const imageUrl =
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
                image.src = imageUrl;
            });
    }

    // --------------------------------------------------------
    // LOAD SETTINGS
    // --------------------------------------------------------

    async function loadSettings() {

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

            console.log("BLUCKY site settings loaded.");

        } catch (error) {

            console.error(
                "BLUCKY settings error:",
                error
            );

            // Keep a clean dark background if settings fail.
            removeOldBackgrounds();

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
