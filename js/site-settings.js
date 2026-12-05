
(() => {
  "use strict";

  const BASE = "/bluckyweb/";

  function removeOldBackgrounds() {
    document.querySelectorAll(".site-background")
      .forEach(element => element.remove());

    const oldLayer = document.getElementById(
      "blucky-background-layer"
    );

    if (oldLayer) oldLayer.remove();
  }

  function applyTextVisibility() {
    if (document.getElementById("blucky-v7-visibility")) {
      return;
    }

    const style = document.createElement("style");
    style.id = "blucky-v7-visibility";

    style.textContent = `
      html {
        background: #0b1224 !important;
      }

      body {
        color: #f4f7ff !important;
        background: transparent !important;
        isolation: isolate;
      }

      h1, h2, h3, h4, h5, h6 {
        color: #f7f9ff !important;
        text-shadow: 0 1px 8px rgba(0,0,0,.18);
      }

      p, li, label, small, figcaption {
        color: #dce5f5;
      }

      strong, b {
        color: #ffffff;
      }

      a {
        color: #83b5ff;
      }

      a:hover {
        color: #b5d4ff;
      }

      .subtitle,
      .description,
      .muted,
      .text-muted,
      .section-description {
        color: #bdcbe0 !important;
      }

      nav a,
      header a {
        color: #eaf1ff;
      }

      input, textarea, select {
        color: #f4f7ff;
      }

      button {
        color: #ffffff;
      }

      button:disabled {
        opacity: .65;
      }
    `;

    document.head.appendChild(style);
  }

  function applyBackground(imageURL) {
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
      background: "#0b1224"
    });

    if (imageURL) {
      const image = new Image();
      image.src = imageURL;
      image.alt = "";

      Object.assign(image.style, {
        position: "absolute",
        inset: "0",
        width: "100%",
        height: "100%",
        objectFit: "contain",
        objectPosition: "center center",
        opacity: "0.32",
        filter: "brightness(0.65)",
        transform: "none"
      });

      layer.appendChild(image);
    }

    body.prepend(layer);
  }

  function applyProfileImage(settings) {
    if (!settings || !settings.profile_image) return;

    const cleanPath = String(
      settings.profile_image
    ).replace(/^\/+/, "");

    const url = BASE + cleanPath;

    document.querySelectorAll([
      "img[data-site-profile]",
      "img.profile-image",
      "img.profile-photo",
      "#profileImage",
      "#profile-image"
    ].join(",")).forEach(image => {
      image.src = url;
    });
  }

  async function waitForCriticalAssets() {
    try {
      if (document.fonts && document.fonts.ready) {
        await document.fonts.ready;
      }
    } catch (error) {
      console.warn("Font loading warning:", error);
    }

    const criticalImages = Array.from(
      document.querySelectorAll(
        ".profile-trigger img, .profile-expanded img"
      )
    );

    await Promise.all(
      criticalImages.map(image => {
        if (image.complete) {
          return image.decode
            ? image.decode().catch(() => {})
            : Promise.resolve();
        }

        return new Promise(resolve => {
          image.addEventListener("load", resolve, { once: true });
          image.addEventListener("error", resolve, { once: true });
        });
      })
    );
  }

  async function start() {
    applyTextVisibility();

    let boot = null;

    try {
      if (window.__BLUCKY_BOOT) {
        boot = await Promise.race([
          window.__BLUCKY_BOOT,
          new Promise(resolve => {
            setTimeout(() => resolve(null), 8000);
          })
        ]);
      }
    } catch (error) {
      console.warn("Boot loading warning:", error);
    }

    const settings = boot && boot.settings
      ? boot.settings
      : {};

    const backgroundImage =
      boot && boot.backgroundImage
        ? boot.backgroundImage.src
        : null;

    applyBackground(backgroundImage);
    applyProfileImage(settings);

    await waitForCriticalAssets();

    document.documentElement.classList.remove("bp-loading");
    document.documentElement.classList.add("bp-ready");

    console.log("BLUCKY PRIME V7 ready.");
  }

  if (document.readyState === "loading") {
    document.addEventListener(
      "DOMContentLoaded",
      start,
      { once: true }
    );
  } else {
    start();
  }

})();
