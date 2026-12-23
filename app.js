/**
 * Dawid Zły — logika strony statycznej (app.js)
 * Renderuje treści z data.js, obsługuje nawigację, filtry,
 * click-to-load YouTube, lightbox, gry Z-SOFT i formularz kontaktowy.
 */
(function () {
  "use strict";

  const data = window.SITE_DATA;
  if (!data) return;

  const esc = (str) =>
    String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");

  /* ---------- 1. MOBILE MENU ---------- */
  const navToggle = document.getElementById("nav-toggle");
  const mobileMenu = document.getElementById("mobile-menu");

  function setMenuOpen(open) {
    if (!navToggle || !mobileMenu) return;
    navToggle.setAttribute("aria-expanded", String(open));
    navToggle.setAttribute("aria-label", open ? "Zamknij menu nawigacji" : "Otwórz menu nawigacji");
    mobileMenu.hidden = !open;
  }

  if (navToggle && mobileMenu) {
    navToggle.addEventListener("click", () => {
      const isOpen = navToggle.getAttribute("aria-expanded") === "true";
      setMenuOpen(!isOpen);
    });
    mobileMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setMenuOpen(false));
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !mobileMenu.hidden) setMenuOpen(false);
    });
  }

  /* ---------- 2. RENDER ALBUMS ---------- */
  const albumsGrid = document.getElementById("albums-grid");
  const platformLabels = {
    spotify: "Spotify",
    youtube: "YouTube",
    appleMusic: "Apple Music",
    bandcamp: "Bandcamp",
    other: "Więcej"
  };

  function renderAlbums(filter) {
    if (!albumsGrid) return;
    const list = filter === "all" ? data.albums : data.albums.filter((a) => a.era === filter);
    albumsGrid.innerHTML = list
      .map((album) => {
        const linkButtons = Object.entries(album.links || {})
          .filter(([, url]) => typeof url === "string" && url.trim() !== "")
          .map(([key, url]) =>
            '<a class="platform-link" href="' + esc(url) + '" target="_blank" rel="noopener noreferrer">' + esc(platformLabels[key] || key) + "</a>"
          )
          .join("");
        return (
          '<article class="album-card">' +
            '<div class="album-cover-wrap">' +
              '<img src="' + esc(album.cover) + '" alt="Okładka albumu ' + esc(album.title) + '" width="640" height="640" loading="lazy">' +
              '<span class="album-year-badge">' + esc(album.year) + "</span>" +
            "</div>" +
            '<div class="album-body">' +
              '<span class="album-type">' + esc(album.type) + "</span>" +
              '<h3 class="album-title">' + esc(album.title) + "</h3>" +
              '<p class="album-desc">' + esc(album.description) + "</p>" +
              (linkButtons ? '<div class="album-links">' + linkButtons + "</div>" : "") +
            "</div>" +
          "</article>"
        );
      })
      .join("");
  }

  renderAlbums("all");

  document.querySelectorAll("[data-album-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-album-filter]").forEach((b) => {
        b.classList.remove("is-active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("is-active");
      btn.setAttribute("aria-selected", "true");
      renderAlbums(btn.dataset.albumFilter);
    });
  });

  /* Featurings */
  const featList = document.getElementById("featurings-list");
  if (featList && Array.isArray(data.featurings)) {
    featList.innerHTML = data.featurings
      .map((f) =>
        "<li><div>" +
          '<span class="feat-year">' + esc(f.year) + "</span>" +
          '<span class="feat-title">' + esc(f.title) + "</span>" +
          '<span class="feat-context">' + esc(f.context) + "</span>" +
        "</div>" +
        (f.url ? '<a class="platform-link" href="' + esc(f.url) + '" target="_blank" rel="noopener noreferrer">Posłuchaj →</a>' : "") +
        "</li>"
      )
      .join("");
  }

  /* ---------- 3. RENDER DIGITAL PROJECTS ---------- */
  const projectsStack = document.getElementById("projects-stack");
  if (projectsStack && Array.isArray(data.projects)) {
    projectsStack.innerHTML = data.projects
      .map((p) => {
        let visualHtml = "";
        if (p.image) {
          const squareClass = p.id === "the-sound-of-kashubia" ? " is-square" : "";
          visualHtml =
            '<div class="project-visual' + squareClass + '">' +
              '<img src="' + esc(p.image) + '" alt="' + esc(p.imageAlt || p.name) + '" loading="lazy">' +
            "</div>";
        } else {
          visualHtml =
            '<div class="project-visual"><div class="radar-minimal-art" aria-hidden="true">' +
              '<svg viewBox="0 0 160 160" fill="none">' +
                '<circle cx="80" cy="80" r="66" stroke="currentColor" stroke-width="1.2" opacity="0.28"/>' +
                '<circle cx="80" cy="80" r="44" stroke="currentColor" stroke-width="1.2" opacity="0.45"/>' +
                '<circle cx="80" cy="80" r="22" stroke="currentColor" stroke-width="1.2" opacity="0.7"/>' +
                '<line x1="80" y1="8" x2="80" y2="152" stroke="currentColor" stroke-width="1" opacity="0.22"/>' +
                '<line x1="8" y1="80" x2="152" y2="80" stroke="currentColor" stroke-width="1" opacity="0.22"/>' +
                '<line x1="80" y1="80" x2="128" y2="38" stroke="currentColor" stroke-width="2"/>' +
                '<circle cx="80" cy="80" r="4.5" fill="currentColor"/>' +
                '<circle cx="116" cy="50" r="3.5" fill="currentColor"/>' +
              "</svg>" +
              "<span>Kaszuby · Pomorze · Informacje</span>" +
            "</div></div>";
        }

        const actionsHtml = (p.links || [])
          .filter((l) => l.url)
          .map((l) => {
            const isExternal = /^https?:\/\//i.test(l.url);
            const cls = l.primary ? "btn btn-primary btn-sm" : "btn btn-outline btn-sm";
            const attrs = isExternal ? ' target="_blank" rel="noopener noreferrer"' : "";
            const topicAttr = l.contactTopic ? ' data-select-topic="' + esc(l.contactTopic) + '"' : "";
            return '<a class="' + cls + '" href="' + esc(l.url) + '"' + attrs + topicAttr + ">" + esc(l.label) + "</a>";
          })
          .join("");

        return (
          '<article class="project-card" id="' + esc(p.id) + '">' +
            '<div class="project-layout">' +
              visualHtml +
              '<div class="project-content">' +
                '<div class="project-badges">' +
                  '<span class="badge">' + esc(p.category) + "</span>" +
                  '<span class="badge badge-status">' + esc(p.status) + "</span>" +
                "</div>" +
                '<h3 class="project-name">' + esc(p.name) + "</h3>" +
                '<p class="project-tagline">' + esc(p.tagline) + "</p>" +
                '<p class="project-purpose">' + esc(p.purpose) + "</p>" +
                '<p class="project-meta"><strong>Rola:</strong> ' + esc(p.role) + "</p>" +
                '<div class="project-actions">' + actionsHtml + "</div>" +
              "</div>" +
            "</div>" +
          "</article>"
        );
      })
      .join("");
  }

  /* ---------- 4. RENDER Z-SOFT GAMES (PRESERVED) ---------- */
  const zsoftGames = document.getElementById("zsoft-games");
  if (zsoftGames && data.zsoft && Array.isArray(data.zsoft.games)) {
    zsoftGames.innerHTML = data.zsoft.games
      .map((g) => {
        const dlBtn = g.downloadReady && g.downloadUrl
          ? '<a class="btn btn-neon-outline btn-sm" href="' + esc(g.downloadUrl) + '" target="_blank" rel="noopener noreferrer">DOWNLOAD</a>'
          : '<button class="btn btn-neon-outline btn-sm" type="button" data-download-notice="' + esc(g.downloadNotice || "Download link coming soon!") + '">DOWNLOAD</button>';
        return (
          '<div class="game-tile">' +
            '<img src="' + esc(g.image) + '" alt="' + esc(g.name) + '" loading="lazy">' +
            '<div class="game-tile-head"><h4>' + esc(g.name) + "</h4></div>" +
            '<div class="game-actions">' +
              '<button class="btn btn-neon btn-sm" type="button" data-play-game="' + esc(g.playUrl) + '">PLAY!</button>' +
              dlBtn +
            "</div>" +
          "</div>"
        );
      })
      .join("");
  }

  /* Game overlay modal */
  const gameOverlay = document.getElementById("game-overlay");
  const gameFrame = document.getElementById("game-frame");
  const closeGameBtn = document.getElementById("close-game");

  function openGame(url) {
    if (!gameOverlay || !gameFrame) return;
    gameFrame.src = url;
    gameOverlay.hidden = false;
    document.body.style.overflow = "hidden";
    if (gameOverlay.requestFullscreen) {
      gameOverlay.requestFullscreen().catch(() => {});
    }
    if (closeGameBtn) closeGameBtn.focus();
  }

  function closeGame() {
    if (!gameOverlay || !gameFrame) return;
    gameOverlay.hidden = true;
    gameFrame.src = "";
    document.body.style.overflow = "";
    if (document.fullscreenElement && document.exitFullscreen) {
      document.exitFullscreen().catch(() => {});
    }
  }

  document.addEventListener("click", (e) => {
    const playBtn = e.target.closest("[data-play-game]");
    if (playBtn) {
      openGame(playBtn.dataset.playGame);
      return;
    }
    const noticeBtn = e.target.closest("[data-download-notice]");
    if (noticeBtn) {
      alert(noticeBtn.dataset.downloadNotice);
    }
  });

  if (closeGameBtn) closeGameBtn.addEventListener("click", closeGame);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && gameOverlay && !gameOverlay.hidden) closeGame();
  });

  /* ---------- 5. SELECTED WORKS ---------- */
  const worksGrid = document.getElementById("works-grid");
  if (worksGrid && Array.isArray(data.selectedWorks)) {
    worksGrid.innerHTML = data.selectedWorks
      .map((w) =>
        '<article class="work-card">' +
          (w.image
            ? '<div class="work-placeholder"><img src="' + esc(w.image) + '" alt="' + esc(w.title) + '" loading="lazy"></div>'
            : '<div class="work-placeholder" aria-hidden="true"><span class="work-placeholder-num">' + esc(w.number) + "</span></div>") +
          '<div class="work-body">' +
            '<span class="work-cat">' + esc(w.category) + "</span>" +
            "<h3>" + esc(w.title) + "</h3>" +
            "<p>" + esc(w.description) + "</p>" +
            (w.tag ? '<div class="work-note">' + esc(w.tag) + "</div>" : "") +
          "</div>" +
        "</article>"
      )
      .join("");
  }

  /* ---------- 6. GALLERY & LIGHTBOX ---------- */
  const galleryGrid = document.getElementById("gallery-grid");
  let currentGalleryList = data.gallery || [];
  let lightboxIndex = 0;

  function renderGallery(filter) {
    if (!galleryGrid) return;
    currentGalleryList =
      filter === "all"
        ? data.gallery
        : data.gallery.filter((item) => {
            if (filter === "Podcast") return item.category === "Podcast" || item.category === "Za kulisami";
            if (filter === "Koncerty") return item.category === "Koncerty" || item.category === "Scena";
            return item.category === filter;
          });

    galleryGrid.innerHTML = currentGalleryList
      .map((item, idx) =>
        '<button class="gallery-item" type="button" data-lightbox-index="' + idx + '" aria-label="Powiększ zdjęcie: ' + esc(item.caption) + '">' +
          '<img src="' + esc(item.src) + '" alt="' + esc(item.alt) + '" loading="lazy">' +
          '<span class="gallery-overlay">' + esc(item.caption) + "</span>" +
        "</button>"
      )
      .join("");
  }

  renderGallery("all");

  document.querySelectorAll("[data-gallery-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-gallery-filter]").forEach((b) => {
        b.classList.remove("is-active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("is-active");
      btn.setAttribute("aria-selected", "true");
      renderGallery(btn.dataset.galleryFilter);
    });
  });

  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const lightboxClose = document.getElementById("lightbox-close");
  const lightboxPrev = document.getElementById("lightbox-prev");
  const lightboxNext = document.getElementById("lightbox-next");

  function showLightbox(index) {
    if (!lightbox || !currentGalleryList.length) return;
    lightboxIndex = (index + currentGalleryList.length) % currentGalleryList.length;
    const item = currentGalleryList[lightboxIndex];
    lightboxImg.src = item.src;
    lightboxImg.alt = item.alt;
    lightboxCaption.textContent = item.caption + " (" + (lightboxIndex + 1) + " / " + currentGalleryList.length + ")";
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
    if (lightboxClose) lightboxClose.focus();
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.hidden = true;
    document.body.style.overflow = "";
  }

  if (galleryGrid) {
    galleryGrid.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-lightbox-index]");
      if (btn) showLightbox(Number(btn.dataset.lightboxIndex));
    });
  }

  if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
  if (lightboxPrev) lightboxPrev.addEventListener("click", () => showLightbox(lightboxIndex - 1));
  if (lightboxNext) lightboxNext.addEventListener("click", () => showLightbox(lightboxIndex + 1));
  const lbBackdrop = lightbox ? lightbox.querySelector("[data-close-lightbox]") : null;
  if (lbBackdrop) lbBackdrop.addEventListener("click", closeLightbox);

  document.addEventListener("keydown", (e) => {
    if (!lightbox || lightbox.hidden) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") showLightbox(lightboxIndex - 1);
    if (e.key === "ArrowRight") showLightbox(lightboxIndex + 1);
  });

  /* ---------- 7. YOUTUBE VIDEOS (CLICK-TO-LOAD FACADE) ---------- */
  const videosGrid = document.getElementById("videos-grid");
  if (videosGrid && Array.isArray(data.videos)) {
    videosGrid.innerHTML = data.videos
      .map((v) =>
        '<article class="video-card">' +
          '<div class="yt-slot" data-yt-id="' + esc(v.youtubeId) + '" data-yt-title="' + esc(v.title) + '">' +
            '<button class="yt-facade" type="button" aria-label="Odtwórz wideo: ' + esc(v.title) + '">' +
              '<img src="https://i.ytimg.com/vi/' + esc(v.youtubeId) + '/hqdefault.jpg" alt="Miniatura wideo: ' + esc(v.title) + '" width="480" height="360" loading="lazy">' +
              '<span class="yt-play-btn" aria-hidden="true"></span>' +
            "</button>" +
          "</div>" +
          '<div class="video-meta">' +
            '<span class="video-tag">' + esc(v.category) + "</span>" +
            "<h4>" + esc(v.title) + "</h4>" +
            (v.note ? "<p>" + esc(v.note) + "</p>" : "") +
          "</div>" +
        "</article>"
      )
      .join("");

    videosGrid.addEventListener("click", (e) => {
      const facade = e.target.closest(".yt-facade");
      if (!facade) return;
      const slot = facade.closest(".yt-slot");
      if (!slot) return;
      const id = slot.dataset.ytId;
      const title = slot.dataset.ytTitle;
      slot.innerHTML =
        '<div class="yt-iframe-wrap">' +
          '<iframe src="https://www.youtube-nocookie.com/embed/' + encodeURIComponent(id) + '?autoplay=1&rel=0" title="' + esc(title) + '" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>' +
        "</div>";
    });
  }

  /* ---------- 8. COLLABORATION ---------- */
  const collabGrid = document.getElementById("collab-grid");
  if (collabGrid && Array.isArray(data.collaborations)) {
    collabGrid.innerHTML = data.collaborations
      .map((c) =>
        '<article class="collab-card">' +
          "<h3>" + esc(c.title) + "</h3>" +
          "<p>" + esc(c.description) + "</p>" +
          '<a class="text-link" href="#kontakt" data-select-topic="' + esc(c.topic) + '">Zapytaj o współpracę →</a>' +
        "</article>"
      )
      .join("");
  }

  const topicSelect = document.getElementById("cf-topic");
  document.addEventListener("click", (e) => {
    const trigger = e.target.closest("[data-select-topic]");
    if (trigger && topicSelect) {
      topicSelect.value = trigger.dataset.selectTopic;
    }
  });

  /* ---------- 9. SOCIAL LINKS (CONTACT & FOOTER) ---------- */
  const contactSocials = document.getElementById("contact-socials");
  const footerSocials = document.getElementById("footer-socials");

  if (Array.isArray(data.socials)) {
    if (contactSocials) {
      contactSocials.innerHTML = data.socials
        .map((s) => '<a class="social-pill" href="' + esc(s.url) + '" target="_blank" rel="noopener noreferrer">' + esc(s.name) + "</a>")
        .join("");
    }
    if (footerSocials) {
      footerSocials.innerHTML = data.socials
        .map((s) => '<a href="' + esc(s.url) + '" target="_blank" rel="noopener noreferrer">' + esc(s.name) + "</a>")
        .join("");
    }
  }

  /* ---------- 10. CONTACT FORM (WEB3FORMS) ---------- */
  const form = document.getElementById("contact-form");
  const statusEl = document.getElementById("cf-status");
  const submitBtn = document.getElementById("cf-submit");

  if (form && statusEl && submitBtn) {
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      statusEl.className = "form-status";
      statusEl.textContent = "";

      const hp = form.querySelector('input[name="botcheck"]');
      if (hp && hp.checked) return;

      const name = form.name.value.trim();
      const email = form.email.value.trim();
      const topic = form.topic.value;
      const message = form.message.value.trim();
      const consent = form.consent.checked;

      if (!name || !email || !message) {
        statusEl.classList.add("is-error");
        statusEl.textContent = "Uzupełnij wymagane pola: imię, e-mail i wiadomość.";
        return;
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        statusEl.classList.add("is-error");
        statusEl.textContent = "Podaj poprawny adres e-mail.";
        return;
      }

      if (!consent) {
        statusEl.classList.add("is-error");
        statusEl.textContent = "Zaznacz zgodę na przetwarzanie danych, aby wysłać wiadomość.";
        return;
      }

      const accessKey = (data.contact && data.contact.formAccessKey) || "";
      if (!accessKey || accessKey.indexOf("[UZUPEŁNIJ") !== -1) {
        statusEl.classList.add("is-error");
        statusEl.textContent =
          "Formularz wymaga wstawienia klucza Web3Forms w pliku data.js. Napisz bezpośrednio na: " +
          ((data.contact && data.contact.email) || "dawid.zlyy@gmail.com");
        return;
      }

      submitBtn.disabled = true;
      submitBtn.textContent = "Wysyłanie...";

      try {
        const res = await fetch(data.contact.formEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({
            access_key: accessKey,
            subject: "[Strona Dawid Zły] " + topic + " — " + name,
            from_name: name,
            email: email,
            topic: topic,
            message: message
          })
        });
        const json = await res.json();
        if (res.ok && json.success) {
          statusEl.classList.add("is-success");
          statusEl.textContent = "Dziękuję! Wiadomość została wysłana. Odezwę się najszybciej jak to możliwe.";
          form.reset();
        } else {
          throw new Error(json.message || "Błąd wysyłki");
        }
      } catch (err) {
        statusEl.classList.add("is-error");
        statusEl.textContent =
          "Nie udało się wysłać wiadomości. Spróbuj ponownie lub napisz bezpośrednio na " +
          ((data.contact && data.contact.email) || "dawid.zlyy@gmail.com") + ".";
      } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = "Wyślij wiadomość";
      }
    });
  }

  /* ---------- 11. SCROLL REVEAL ---------- */
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const reveals = document.querySelectorAll(".reveal");

  if (prefersReduced || !("IntersectionObserver" in window)) {
    reveals.forEach((el) => el.classList.add("is-visible"));
  } else {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -40px 0px" }
    );
    reveals.forEach((el) => io.observe(el));
  }

  /* Footer year */
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
})();
