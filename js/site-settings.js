
(() => {

    "use strict";

    const BASE = "/bluckyweb/";

    async function loadSiteSettings() {

        try {

            const response = await fetch(
                BASE + "data/site-settings.json?v=" + Date.now(),
                { cache: "no-store" }
            );

            if (!response.ok) {
                throw new Error("Settings could not be loaded.");
            }

            const settings = await response.json();

            // PROFILE IMAGE
            if (settings.profile_image) {

                const profileURL =
                    BASE + settings.profile_image;

                document.querySelectorAll(
                    ".profile-trigger img, .profile-expanded img"
                ).forEach(img => {

                    img.src = profileURL;
                    img.style.objectFit = "contain";

                });

            }

            // REMOVE OLD DYNAMIC BACKGROUND STYLE
            const oldStyle = document.getElementById(
                "blucky-dynamic-background"
            );

            if (oldStyle) {
                oldStyle.remove();
            }

            // REMOVE OLD BACKGROUND LAYER
            const oldLayer = document.getElementById(
                "blucky-background-layer"
            );

            if (oldLayer) {
                oldLayer.remove();
            }

            // DARK BLUE BASE
            document.documentElement.style.background =
                "#0b1224";

            document.body.style.background =
                "#0b1224";

            document.body.style.position = "relative";
            document.body.style.isolation = "isolate";

            // CREATE NEW BACKGROUND LAYER
            if (settings.background_image) {

                const imageURL =
                    BASE + settings.background_image;

                const layer = document.createElement("div");

                layer.id = "blucky-background-layer";

                const image = document.createElement("img");

                image.src = imageURL;
                image.alt = "";

                image.draggable = false;

                layer.appendChild(image);

                document.body.prepend(layer);

                const style = document.createElement("style");

                style.id = "blucky-dynamic-background";

                style.textContent = `

                    #blucky-background-layer {

                        position: fixed;
                        inset: 0;

                        width: 100%;
                        height: 100%;

                        z-index: -1;

                        display: flex;
                        align-items: center;
                        justify-content: center;

                        overflow: hidden;

                        pointer-events: none;

                        background: #0b1224;

                    }

                    #blucky-background-layer img {

                        width: 100%;
                        height: 100%;

                        object-fit: contain;
                        object-position: center;

                        display: block;

                        opacity: 1;

                        filter:
                            drop-shadow(
                                0 0 18px rgba(65, 120, 255, 0.18)
                            )
                            drop-shadow(
                                0 0 40px rgba(75, 75, 220, 0.10)
                            );

                    }

                    html {
                        background: #0b1224 !important;
                    }

                    body {
                        background: transparent !important;
                        isolation: isolate;
                    }

                `;

                document.head.appendChild(style);

            }

        } catch (error) {

            console.error(
                "BLUCKY settings error:",
                error
            );

        }

    }

    if (document.readyState === "loading") {

        document.addEventListener(
            "DOMContentLoaded",
            loadSiteSettings
        );

    } else {

        loadSiteSettings();

    }

})();
