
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

            // BACKGROUND IMAGE — SMOOTH FADE EDGES
            if (settings.background_image) {

                const imageURL =
                    BASE + settings.background_image;

                const style = document.createElement("style");

                style.id = "blucky-dynamic-background";

                style.textContent = `

                    html {
                        min-height: 100%;
                        background: #0b1224;
                    }

                    body {
                        position: relative;
                        isolation: isolate;
                        background: transparent !important;
                    }

                    body::before {

                        content: "";

                        position: fixed;

                        inset: 0;

                        z-index: -1;

                        pointer-events: none;

                        background-image:

                            linear-gradient(
                                to bottom,
                                rgba(11,18,36,0.05) 0%,
                                rgba(11,18,36,0.00) 20%,
                                rgba(11,18,36,0.00) 65%,
                                rgba(11,18,36,0.95) 100%
                            ),

                            linear-gradient(
                                to right,
                                rgba(11,18,36,0.95) 0%,
                                rgba(11,18,36,0.00) 18%,
                                rgba(11,18,36,0.00) 82%,
                                rgba(11,18,36,0.95) 100%
                            ),

                            url("${imageURL}");

                        background-position: center;
                        background-size: cover;
                        background-repeat: no-repeat;

                    }

                `;

                const oldStyle = document.getElementById(
                    "blucky-dynamic-background"
                );

                if (oldStyle) {
                    oldStyle.remove();
                }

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
