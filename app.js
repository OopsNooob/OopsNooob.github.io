(function () {
  "use strict";

  const config = window.LINKTREE_CONFIG;
  if (!config || !config.profile || !Array.isArray(config.links)) {
    return;
  }

  const SVG_NS = "http://www.w3.org/2000/svg";
  const FALLBACK_MONOGRAM_URI =
    "data:image/svg+xml," +
    encodeURIComponent(
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">' +
        '<rect width="120" height="120" fill="#1FAD6C"/>' +
        '<text x="50%" y="54%" dominant-baseline="middle" text-anchor="middle" ' +
        'fill="#FFFFFF" font-family="Arial, sans-serif" font-weight="800" font-size="46">DK</text>' +
      "</svg>"
    );

  // Build SVG elements strictly from trusted static definitions (never config text)
  function svgEl(tag, attrs) {
    const el = document.createElementNS(SVG_NS, tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (key) {
        el.setAttribute(key, String(attrs[key]));
      });
    }
    return el;
  }

  function createBrandIconSvg(id, size) {
    const s = size || 24;
    const svg = svgEl("svg", {
      viewBox: "0 0 24 24",
      width: s,
      height: s,
      fill: "currentColor",
      "aria-hidden": "true",
    });

    switch (id) {
      case "youtube":
        svg.appendChild(
          svgEl("path", {
            d: "M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46A2.78 2.78 0 0 0 1.46 6.42 29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58 2.78 2.78 0 0 0 1.95 1.96C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.96A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58ZM9.75 15.02V8.98L15.5 12l-5.75 3.02Z",
          })
        );
        break;
      case "facebook":
        svg.appendChild(
          svgEl("path", {
            d: "M13.5 21v-8.1h2.72l.41-3.16H13.5V7.72c0-.92.26-1.54 1.57-1.54h1.68V3.35A22.5 22.5 0 0 0 14.3 3.2c-2.43 0-4.1 1.48-4.1 4.2v2.34H7.45v3.16H10.2V21h3.3Z",
          })
        );
        break;
      case "github":
        svg.appendChild(
          svgEl("path", {
            d: "M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.15-1.11-1.46-1.11-1.46-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.89 1.53 2.34 1.09 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02a9.56 9.56 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.69-4.57 4.94.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0 0 12 2Z",
          })
        );
        break;
      case "linkedin":
        svg.appendChild(
          svgEl("path", {
            d: "M6.94 8.5H3.56V19.5h3.38V8.5ZM5.25 3.5a1.96 1.96 0 1 0 0 3.92 1.96 1.96 0 0 0 0-3.92ZM20.44 13.02c0-3.09-1.65-4.52-3.85-4.52a3.32 3.32 0 0 0-3.02 1.66V8.5h-3.38c.04.95 0 11 0 11h3.38v-6.14c0-.33.02-.66.12-.89.26-.66.86-1.34 1.87-1.34 1.32 0 1.85 1 1.85 2.48V19.5h3.38l-.35-6.48Z",
          })
        );
        break;
      case "instagram":
        svg.setAttribute("fill", "none");
        svg.setAttribute("stroke", "currentColor");
        svg.setAttribute("stroke-width", "2.1");
        svg.setAttribute("stroke-linecap", "round");
        svg.setAttribute("stroke-linejoin", "round");
        svg.appendChild(svgEl("rect", { x: 3.5, y: 3.5, width: 17, height: 17, rx: 5 }));
        svg.appendChild(svgEl("circle", { cx: 12, cy: 12, r: 4 }));
        svg.appendChild(svgEl("circle", { cx: 17.2, cy: 6.8, r: 1, fill: "currentColor", stroke: "none" }));
        break;
      case "x":
        svg.appendChild(
          svgEl("path", {
            d: "M18.24 2.25h3.31l-7.23 8.26 8.5 11.24h-6.66l-5.21-6.82-5.97 6.82H1.67l7.73-8.84L1.25 2.25h6.83l4.71 6.23 5.45-6.23Zm-1.16 17.52h1.83L7.08 4.13H5.12l11.96 15.64Z",
          })
        );
        break;
      case "email":
        svg.setAttribute("fill", "none");
        svg.setAttribute("stroke", "currentColor");
        svg.setAttribute("stroke-width", "2.2");
        svg.setAttribute("stroke-linecap", "round");
        svg.setAttribute("stroke-linejoin", "round");
        svg.appendChild(svgEl("rect", { x: 3, y: 5, width: 18, height: 14, rx: 3 }));
        svg.appendChild(svgEl("path", { d: "M4 7l8 6 8-6" }));
        break;
      case "share":
      default:
        svg.setAttribute("fill", "none");
        svg.setAttribute("stroke", "currentColor");
        svg.setAttribute("stroke-width", "2.3");
        svg.setAttribute("stroke-linecap", "round");
        svg.setAttribute("stroke-linejoin", "round");
        svg.appendChild(svgEl("path", { d: "M12 15V4" }));
        svg.appendChild(svgEl("path", { d: "M7.5 8.5L12 4l4.5 4.5" }));
        svg.appendChild(svgEl("path", { d: "M5 14v4.2A1.8 1.8 0 0 0 6.8 20h10.4a1.8 1.8 0 0 0 1.8-1.8V14" }));
        break;
    }

    return svg;
  }

  function createPlatformBadge(id) {
    const badge = document.createElement("span");
    badge.className = "platform-badge platform-badge--" + id;
    badge.setAttribute("aria-hidden", "true");
    const sizeMap = {
      youtube: 25,
      facebook: 24,
      github: 25,
      linkedin: 23,
      instagram: 23,
      x: 20,
      email: 22,
      share: 21,
    };
    badge.appendChild(createBrandIconSvg(id, sizeMap[id] || 22));
    return badge;
  }

  function createDotsIcon() {
    const svg = svgEl("svg", {
      viewBox: "0 0 24 24",
      width: 20,
      height: 20,
      fill: "currentColor",
      "aria-hidden": "true",
    });
    svg.appendChild(svgEl("circle", { cx: 12, cy: 5.5, r: 1.8 }));
    svg.appendChild(svgEl("circle", { cx: 12, cy: 12, r: 1.8 }));
    svg.appendChild(svgEl("circle", { cx: 12, cy: 18.5, r: 1.8 }));
    return svg;
  }

  // Glossy coral-pink 3D pushpin SVG sticker for the pinned YouTube card
  function createPushpinSvg() {
    const svg = svgEl("svg", {
      viewBox: "0 0 64 64",
      class: "sticker-pushpin",
      "aria-hidden": "true",
    });
    const defs = svgEl("defs");

    const headGrad = svgEl("radialGradient", { id: "pinHead", cx: "35%", cy: "30%", r: "65%" });
    headGrad.appendChild(svgEl("stop", { offset: "0%", "stop-color": "#FFD1E0" }));
    headGrad.appendChild(svgEl("stop", { offset: "45%", "stop-color": "#FF6C9A" }));
    headGrad.appendChild(svgEl("stop", { offset: "100%", "stop-color": "#D62860" }));

    const stemGrad = svgEl("linearGradient", { id: "pinStem", x1: "0%", y1: "0%", x2: "100%", y2: "100%" });
    stemGrad.appendChild(svgEl("stop", { offset: "0%", "stop-color": "#FF9BBB" }));
    stemGrad.appendChild(svgEl("stop", { offset: "100%", "stop-color": "#B81D4E" }));

    const needleGrad = svgEl("linearGradient", { id: "pinNeedle", x1: "0%", y1: "0%", x2: "100%", y2: "0%" });
    needleGrad.appendChild(svgEl("stop", { offset: "0%", "stop-color": "#FFFFFF" }));
    needleGrad.appendChild(svgEl("stop", { offset: "55%", "stop-color": "#C7D2CC" }));
    needleGrad.appendChild(svgEl("stop", { offset: "100%", "stop-color": "#6F7F77" }));

    defs.appendChild(headGrad);
    defs.appendChild(stemGrad);
    defs.appendChild(needleGrad);
    svg.appendChild(defs);

    // Metallic needle tip
    svg.appendChild(
      svgEl("path", {
        d: "M24 38 L14 54 L19 52 L29 41 Z",
        fill: "url(#pinNeedle)",
        stroke: "#143627",
        "stroke-width": "1.6",
        "stroke-linejoin": "round",
      })
    );
    // Contact shadow dot
    svg.appendChild(svgEl("ellipse", { cx: 15, cy: 55, rx: 5.5, ry: 2.2, fill: "#143627", opacity: "0.28" }));
    // Pushpin collar base
    svg.appendChild(
      svgEl("ellipse", {
        cx: 31,
        cy: 34,
        rx: 13.5,
        ry: 8.5,
        transform: "rotate(-32 31 34)",
        fill: "url(#pinStem)",
        stroke: "#143627",
        "stroke-width": "2",
      })
    );
    // Pushpin neck
    svg.appendChild(
      svgEl("path", {
        d: "M28 24 L42 15 L47 23 L33 32 Z",
        fill: "url(#pinStem)",
        stroke: "#143627",
        "stroke-width": "1.8",
        "stroke-linejoin": "round",
      })
    );
    // Pushpin glossy rounded top cap
    svg.appendChild(
      svgEl("ellipse", {
        cx: 41,
        cy: 17,
        rx: 12,
        ry: 9,
        transform: "rotate(-32 41 17)",
        fill: "url(#pinHead)",
        stroke: "#143627",
        "stroke-width": "2",
      })
    );
    // Specular glass highlight
    svg.appendChild(
      svgEl("ellipse", {
        cx: 38,
        cy: 13.5,
        rx: 5.5,
        ry: 2.5,
        transform: "rotate(-32 38 13.5)",
        fill: "#FFFFFF",
        opacity: "0.85",
      })
    );

    return svg;
  }

  function isSafeHttpsUrl(url) {
    return typeof url === "string" && /^https:\/\/\S+/i.test(url.trim());
  }

  // -------------------- Populate Profile & Dual Avatar --------------------

  const nameEl = document.getElementById("profile-name");
  const subtitleEl = document.getElementById("profile-subtitle");
  const headingEl = document.getElementById("socials-heading");
  const topAvatarImg = document.getElementById("top-avatar-img");
  const topAvatarToggle = document.getElementById("top-avatar-toggle");
  const avatarFlipBtn = document.getElementById("avatar-flip-btn");
  const avatarPrimaryImg = document.getElementById("avatar-primary");
  const avatarSecondaryImg = document.getElementById("avatar-secondary");
  const avatarBadgeImg = document.getElementById("avatar-badge-img");

  if (nameEl) nameEl.textContent = config.profile.name;
  if (subtitleEl) subtitleEl.textContent = config.profile.subtitle;
  if (headingEl) headingEl.textContent = config.profile.sectionTitle;

  let activePrimarySrc = config.profile.primaryAvatar;
  let primaryFailedOnce = false;

  if (avatarPrimaryImg) {
    avatarPrimaryImg.src = config.profile.primaryAvatar;
    avatarPrimaryImg.alt = config.profile.primaryAvatarAlt || config.profile.name;
    avatarPrimaryImg.addEventListener("error", function () {
      if (!primaryFailedOnce) {
        primaryFailedOnce = true;
        activePrimarySrc = config.profile.secondaryAvatar;
        avatarPrimaryImg.src = config.profile.secondaryAvatar;
        avatarPrimaryImg.classList.add("pixel-art");
      } else {
        activePrimarySrc = FALLBACK_MONOGRAM_URI;
        avatarPrimaryImg.src = FALLBACK_MONOGRAM_URI;
        avatarPrimaryImg.classList.remove("pixel-art");
      }
      syncAvatarBadge();
    });
  }

  if (avatarSecondaryImg) {
    avatarSecondaryImg.src = config.profile.secondaryAvatar;
    avatarSecondaryImg.alt = config.profile.secondaryAvatarAlt || config.profile.name;
  }

  if (topAvatarImg) {
    topAvatarImg.src = config.profile.secondaryAvatar;
  }

  let isFlipped = false;

  function syncAvatarBadge() {
    if (!avatarBadgeImg) return;
    if (isFlipped) {
      // Main shows MelonK chibi -> badge previews GitHub avatar
      avatarBadgeImg.src = activePrimarySrc;
      avatarBadgeImg.classList.toggle("pixel-art", activePrimarySrc === config.profile.secondaryAvatar);
    } else {
      // Main shows GitHub avatar -> badge previews MelonK chibi
      avatarBadgeImg.src = config.profile.secondaryAvatar;
      avatarBadgeImg.classList.add("pixel-art");
    }
  }

  function toggleAvatarFlip() {
    isFlipped = !isFlipped;
    if (avatarFlipBtn) {
      avatarFlipBtn.classList.toggle("is-flipped", isFlipped);
      avatarFlipBtn.setAttribute("aria-pressed", String(isFlipped));
    }
    syncAvatarBadge();
  }

  if (avatarFlipBtn) {
    avatarFlipBtn.addEventListener("click", toggleAvatarFlip);
  }
  if (topAvatarToggle) {
    topAvatarToggle.addEventListener("click", toggleAvatarFlip);
  }
  syncAvatarBadge();

  // -------------------- Toast & Clipboard Helpers --------------------

  const toastEl = document.getElementById("toast");
  let toastTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add("is-visible");
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toastEl.classList.remove("is-visible");
    }, 2400);
  }

  function fallbackCopy(text) {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.top = "-9999px";
    textarea.style.left = "-9999px";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.focus();
    textarea.select();
    textarea.setSelectionRange(0, text.length);
    let ok = false;
    try {
      ok = document.execCommand("copy");
    } catch (_err) {
      ok = false;
    }
    document.body.removeChild(textarea);
    return ok;
  }

  async function copyText(text) {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === "function" && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch (_err) {
        // Fall through to legacy execCommand
      }
    }
    return fallbackCopy(text);
  }

  // -------------------- Action / Share Sheet Modal --------------------

  const modalEl = document.getElementById("action-modal");
  const modalIconEl = document.getElementById("modal-icon");
  const modalTitleEl = document.getElementById("modal-title");
  const modalSubtitleEl = document.getElementById("modal-subtitle");
  const modalUrlInput = document.getElementById("modal-url-input");
  const modalCopyBtn = document.getElementById("modal-copy-btn");
  const modalCopyLabel = document.getElementById("modal-copy-label");
  const modalOpenBtn = document.getElementById("modal-open-btn");
  const modalOpenLabel = document.getElementById("modal-open-label");
  const modalNativeShareBtn = document.getElementById("modal-native-share-btn");
  const modalCloseBtn = document.getElementById("modal-close");

  let lastTriggerEl = null;
  let currentModalPayload = null;

  function openActionModal(payload, triggerEl) {
    if (!modalEl || !payload) return;
    currentModalPayload = payload;
    lastTriggerEl = triggerEl || document.activeElement;

    modalIconEl.replaceChildren(createPlatformBadge(payload.iconId));
    modalTitleEl.textContent = payload.title;
    modalSubtitleEl.textContent = payload.subtitle || "";
    modalUrlInput.value = payload.copyValue;
    modalCopyLabel.textContent = payload.copyButtonLabel || "Sao chép liên kết";

    if (payload.openHref) {
      modalOpenBtn.href = payload.openHref;
      modalOpenLabel.textContent = payload.openButtonLabel || "Mở liên kết";
      if (payload.openInNewTab) {
        modalOpenBtn.setAttribute("target", "_blank");
        modalOpenBtn.setAttribute("rel", "noopener noreferrer");
      } else {
        modalOpenBtn.removeAttribute("target");
        modalOpenBtn.removeAttribute("rel");
      }
      modalOpenBtn.hidden = false;
    } else {
      modalOpenBtn.hidden = true;
    }

    modalNativeShareBtn.hidden = typeof navigator.share !== "function";
    modalEl.hidden = false;
    document.body.style.overflow = "hidden";
    modalCloseBtn.focus({ preventScroll: true });
  }

  function closeActionModal() {
    if (!modalEl || modalEl.hidden) return;
    modalEl.hidden = true;
    document.body.style.overflow = "";
    currentModalPayload = null;
    if (lastTriggerEl && typeof lastTriggerEl.focus === "function") {
      lastTriggerEl.focus({ preventScroll: true });
    }
    lastTriggerEl = null;
  }

  if (modalCloseBtn) {
    modalCloseBtn.addEventListener("click", closeActionModal);
  }
  document.querySelectorAll("[data-modal-close]").forEach(function (el) {
    el.addEventListener("click", closeActionModal);
  });
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && modalEl && !modalEl.hidden) {
      closeActionModal();
    }
  });

  if (modalCopyBtn) {
    modalCopyBtn.addEventListener("click", async function () {
      if (!currentModalPayload) return;
      const value = currentModalPayload.copyValue;
      const copied = await copyText(value);
      if (copied) {
        showToast(currentModalPayload.toastMessage || "Đã sao chép: " + value);
      } else {
        modalUrlInput.focus();
        modalUrlInput.select();
        modalUrlInput.setSelectionRange(0, value.length);
        showToast("Hãy giữ/Ctrl+C để sao chép đường dẫn");
      }
    });
  }

  if (modalNativeShareBtn) {
    modalNativeShareBtn.addEventListener("click", async function () {
      if (!currentModalPayload || typeof navigator.share !== "function") return;
      try {
        await navigator.share({
          title: currentModalPayload.title,
          text: currentModalPayload.shareText || currentModalPayload.title,
          url: currentModalPayload.shareUrl || undefined,
        });
      } catch (_err) {
        // User cancelled share sheet
      }
    });
  }

  // Top-right Share button opens Share Sheet for current page URL
  const topShareBtn = document.getElementById("top-share-btn");
  if (topShareBtn) {
    topShareBtn.addEventListener("click", function () {
      const pageUrl = window.location.href;
      openActionModal(
        {
          iconId: "share",
          title: config.profile.name,
          subtitle: config.profile.subtitle,
          copyValue: pageUrl,
          copyButtonLabel: "Sao chép liên kết trang",
          toastMessage: "Đã sao chép liên kết trang!",
          openHref: "",
          shareText: config.profile.name + " (" + config.profile.subtitle + ")",
          shareUrl: pageUrl,
        },
        topShareBtn
      );
    });
  }

  // -------------------- Render Social Pill List --------------------

  const socialListEl = document.getElementById("social-list");
  if (socialListEl) {
    config.links.forEach(function (item) {
      if (!isSafeHttpsUrl(item.url)) return;

      const li = document.createElement("li");
      li.className = "link-card" + (item.pinned ? " link-card--pinned" : "");

      if (item.pinned) {
        li.appendChild(createPushpinSvg());
      }

      const anchor = document.createElement("a");
      anchor.className = "link-card__main";
      anchor.href = item.url;
      anchor.target = "_blank";
      anchor.rel = "noopener noreferrer";
      anchor.setAttribute("aria-label", item.label + " (" + (item.handle || item.url) + ")");

      anchor.appendChild(createPlatformBadge(item.id));

      const textWrap = document.createElement("span");
      textWrap.className = "link-card__text";

      const labelEl = document.createElement("span");
      labelEl.className = "link-card__label";
      labelEl.textContent = item.label;
      textWrap.appendChild(labelEl);

      anchor.appendChild(textWrap);

      const moreBtn = document.createElement("button");
      moreBtn.type = "button";
      moreBtn.className = "link-card__more";
      moreBtn.setAttribute("aria-label", "Tùy chọn cho " + item.label);
      moreBtn.appendChild(createDotsIcon());
      moreBtn.addEventListener("click", function () {
        openActionModal(
          {
            iconId: item.id,
            title: item.label,
            subtitle: item.handle || "",
            copyValue: item.url,
            copyButtonLabel: "Sao chép liên kết",
            toastMessage: "Đã sao chép link " + item.label,
            openHref: item.url,
            openButtonLabel: "Mở " + item.label,
            openInNewTab: true,
            shareText: item.label + " — " + config.profile.name,
            shareUrl: item.url,
          },
          moreBtn
        );
      });

      li.appendChild(anchor);
      li.appendChild(moreBtn);
      socialListEl.appendChild(li);
    });
  }

  // -------------------- Render Dedicated Email Card --------------------

  const emailSlotEl = document.getElementById("email-slot");
  if (emailSlotEl && config.email && config.email.user && config.email.domain) {
    const emailAddress = config.email.user + "@" + config.email.domain;
    const mailtoUrl = "mailto:" + emailAddress;

    const card = document.createElement("div");
    card.className = "link-card link-card--email";

    const mainBtn = document.createElement("button");
    mainBtn.type = "button";
    mainBtn.className = "link-card__main";
    mainBtn.setAttribute("aria-label", "Sao chép email liên hệ " + emailAddress);

    mainBtn.appendChild(createPlatformBadge("email"));

    const textWrap = document.createElement("span");
    textWrap.className = "link-card__text";

    const labelEl = document.createElement("span");
    labelEl.className = "link-card__label";
    labelEl.textContent = config.email.label || "Contact Email";

    const subEl = document.createElement("span");
    subEl.className = "link-card__sub";
    subEl.textContent = emailAddress;

    textWrap.appendChild(labelEl);
    textWrap.appendChild(subEl);
    mainBtn.appendChild(textWrap);

    mainBtn.addEventListener("click", async function () {
      const copied = await copyText(emailAddress);
      if (copied) {
        showToast("Đã sao chép: " + emailAddress);
      } else {
        openActionModal(
          {
            iconId: "email",
            title: config.email.label || "Contact Email",
            subtitle: config.profile.name,
            copyValue: emailAddress,
            copyButtonLabel: "Sao chép email",
            toastMessage: "Đã sao chép: " + emailAddress,
            openHref: mailtoUrl,
            openButtonLabel: "Gửi email",
            openInNewTab: false,
            shareText: "Email liên hệ: " + emailAddress,
          },
          mainBtn
        );
      }
    });

    const moreBtn = document.createElement("button");
    moreBtn.type = "button";
    moreBtn.className = "link-card__more";
    moreBtn.setAttribute("aria-label", "Tùy chọn cho " + (config.email.label || "Contact Email"));
    moreBtn.appendChild(createDotsIcon());
    moreBtn.addEventListener("click", function () {
      openActionModal(
        {
          iconId: "email",
          title: config.email.label || "Contact Email",
          subtitle: config.profile.name,
          copyValue: emailAddress,
          copyButtonLabel: "Sao chép email",
          toastMessage: "Đã sao chép: " + emailAddress,
          openHref: mailtoUrl,
          openButtonLabel: "Mở ứng dụng Mail",
          openInNewTab: false,
          shareText: "Email liên hệ: " + emailAddress,
        },
        moreBtn
      );
    });

    card.appendChild(mainBtn);
    card.appendChild(moreBtn);
    emailSlotEl.appendChild(card);
  }

  // -------------------- Render Footer Social Icons --------------------

  const footerEl = document.getElementById("footer-socials");
  if (footerEl) {
    const linkById = Object.create(null);
    config.links.forEach(function (item) {
      linkById[item.id] = item;
    });

    const ids = Array.isArray(config.footerIds)
      ? config.footerIds
      : config.links.map(function (item) {
          return item.id;
        });

    ids.forEach(function (id) {
      const item = linkById[id];
      if (!item || !isSafeHttpsUrl(item.url)) return;

      const a = document.createElement("a");
      a.className = "footer-icon-link";
      a.href = item.url;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.setAttribute("aria-label", item.label);
      a.title = item.label;
      a.appendChild(createBrandIconSvg(item.id, 22));
      footerEl.appendChild(a);
    });
  }
})();
