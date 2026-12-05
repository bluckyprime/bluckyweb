
(() => {
  "use strict";

  const BASE = "/bluckyweb/";

  function removeOldBackgrounds() {
    document.querySelectorAll(".site-background")
      .forEach(element => element.remove());

    const old = document.getElementById(
      "blucky-background-layer"
    );

    if (old) old.remove();
  }

  function applyBackground(imageURL) {
    removeOldBackgrounds();

    document.documentElement.style.background = "#0b1224";
    document.body.style.background = "transparent";

    const layer = document.createElement("div");
    layer.id = "blucky-background-layer";

    Object.assign(layer.style, {
      position: "fixed",
      inset: "0",
      width: "100%",
      height: "100%",
      zIndex: "-1",
      pointerEvents: "none",
      overflow: "hidden",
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
        filter: "brightness(0.65)"
      });

      layer.appendChild(image);
    }

    document.body.prepend(layer);
  }

  function applyProfileImage(settings) {
    if (!settings || !settings.profile_image) return;

    const path = String(
      settings.profile_image
    ).replace(/^\/+/, "");

    const url = BASE + path;

    document.querySelectorAll(
      "img[data-site-profile], img.profile-image, " +
      "img.profile-photo, #profileImage, #profile-image"
    ).forEach(image => {
      image.src = url;
    });
  }

  function applyTextVisibility() {
    if (document.getElementById("blucky-v72-text")) return;

    const style = document.createElement("style");
    style.id = "blucky-v72-text";

    style.textContent = `
      h1,h2,h3,h4,h5,h6 {
        color: #f7f9ff !important;
      }

      p,li,label,small,figcaption {
        color: #dce5f5;
      }

      strong,b {
        color: #ffffff;
      }

      a {
        color: #83b5ff;
      }

      a:hover {
        color: #b5d4ff;
      }

      .subtitle,.description,.muted,
      .text-muted,.section-description {
        color: #bdcbe0 !important;
      }

      nav a,header a {
        color: #eaf1ff;
      }

      button {
        color: #ffffff;
      }
    `;

    document.head.appendChild(style);
  }

  async function start() {
    applyTextVisibility();

    let boot = null;

    try {
      if (window.__BLUCKY_BOOT) {
        boot = await Promise.race([
          window.__BLUCKY_BOOT,
          new Promise(resolve => {
            setTimeout(() => resolve(null), 10000);
          })
        ]);
      }
    } catch (error) {
      console.warn("Boot warning:", error);
    }

    const settings = boot && boot.settings
      ? boot.settings
      : {};

    const imageURL =
      boot && boot.backgroundImage
        ? boot.backgroundImage.src
        : null;

    applyBackground(imageURL);
    applyProfileImage(settings);

    try {
      if (document.fonts && document.fonts.ready) {
        await document.fonts.ready;
      }
    } catch (error) {
      console.warn("Font loading warning:", error);
    }

    document.documentElement.classList.remove("bp-loading");
    document.documentElement.classList.add("bp-ready");

    console.log("BLUCKY PRIME V7.2 ready.");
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
