(function () {
  var SERVICE_KEYS = {
    content: "serviceContent",
    social: "serviceSocial",
    both: "serviceBoth",
    unsure: "serviceUnsure",
  };

  var KIND_KEYS = {
    image: "workKindImage",
    video: "workKindVideo",
    copy: "workKindCopy",
    social: "workKindSocial",
  };

  var formState = { tone: "", keys: [] };

  function currentLang() {
    return document.documentElement.dataset.lang === "en" ? "en" : "zh";
  }

  function t(key, lang) {
    var pack = window.I18N && window.I18N[lang || currentLang()];
    if (pack && Object.prototype.hasOwnProperty.call(pack, key)) return pack[key];
    return "";
  }

  function configuredEmail() {
    var raw = window.SITE_CONFIG && window.SITE_CONFIG.email;
    var email = String(raw || "").trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return "";
    return email;
  }

  function showConfiguredEmail() {
    var email = configuredEmail() || "xiedafa1995@gmail.com";
    document.querySelectorAll("[data-email]").forEach(function (el) {
      el.textContent = email;
    });
  }

  function setMeta(selector, value) {
    var el = document.querySelector(selector);
    if (el && value) el.setAttribute("content", value);
  }

  function oneLine(value) {
    return String(value || "").replace(/\s+/g, " ").trim();
  }

  function safeAsset(url) {
    if (typeof url !== "string") return "";
    var value = url.trim();
    if (value.indexOf("..") !== -1 || value.indexOf("\\") !== -1) return "";
    if (value.indexOf("assets/works/") === 0) return value;
    if (/^https:\/\/[^\s]+$/i.test(value)) return value;
    return "";
  }

  function videoType(url) {
    if (/\.webm($|\?)/i.test(url)) return "video/webm";
    if (/\.(ogg|ogv)($|\?)/i.test(url)) return "video/ogg";
    if (/\.mp4($|\?)/i.test(url)) return "video/mp4";
    return "";
  }

  function renderWorks() {
    var empty = document.getElementById("work-empty");
    var grid = document.getElementById("work-grid");
    if (!empty || !grid) return;

    var works = Array.isArray(window.WORKS) ? window.WORKS : [];
    if (!works.length) {
      empty.hidden = false;
      grid.hidden = true;
      grid.replaceChildren();
      return;
    }

    var lang = currentLang();
    empty.hidden = true;
    grid.hidden = false;
    grid.replaceChildren();

    works.forEach(function (work) {
      if (!work || typeof work !== "object") return;
      var card = document.createElement("article");
      card.className = "work-card";

      var src = safeAsset(work.src);
      var poster = safeAsset(work.poster);
      if (work.kind === "video" && src) {
        var video = document.createElement("video");
        video.controls = true;
        video.playsInline = true;
        video.preload = "metadata";
        if (poster) video.poster = poster;
        var source = document.createElement("source");
        source.src = src;
        var type = videoType(src);
        if (type) source.type = type;
        video.appendChild(source);
        card.appendChild(video);
      } else if (src && work.kind !== "copy") {
        var img = document.createElement("img");
        img.src = src;
        img.alt = lang === "en" ? work.altEn || work.titleEn || "" : work.altZh || work.titleZh || "";
        img.loading = "lazy";
        img.decoding = "async";
        card.appendChild(img);
      }

      var kind = document.createElement("p");
      kind.className = "work-kind";
      kind.textContent = t(KIND_KEYS[work.kind] || "workKindOther", lang);

      var title = document.createElement("h3");
      var titleText = lang === "en" ? work.titleEn || work.titleZh || "" : work.titleZh || work.titleEn || "";
      title.textContent = titleText || kind.textContent;

      card.append(kind, title);

      var note = lang === "en" ? work.noteEn || work.noteZh || "" : work.noteZh || work.noteEn || "";
      if (note) {
        var noteEl = document.createElement("p");
        noteEl.textContent = note;
        card.appendChild(noteEl);
      }

      var excerpt = lang === "en" ? work.textEn || work.textZh || "" : work.textZh || work.textEn || "";
      if (excerpt) {
        var quote = document.createElement("blockquote");
        quote.textContent = excerpt;
        card.appendChild(quote);
      }

      grid.appendChild(card);
    });
  }

  function paintStatus() {
    var el = document.getElementById("form-status");
    if (!el) return;
    el.className = "form-status" + (formState.tone ? " " + formState.tone : "");
    if (!formState.keys.length) {
      el.textContent = "";
      return;
    }
    var lang = currentLang();
    el.textContent = formState.keys
      .map(function (key) {
        return t(key, lang);
      })
      .filter(Boolean)
      .join("\n");
  }

  function applyLanguage(lang) {
    if (lang !== "en" && lang !== "zh") lang = "zh";
    document.documentElement.lang = lang === "en" ? "en" : "zh-CN";
    document.documentElement.dataset.lang = lang;

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var value = t(el.getAttribute("data-i18n"), lang);
      if (value) el.textContent = value;
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach(function (el) {
      var value = t(el.getAttribute("data-i18n-placeholder"), lang);
      if (value) el.setAttribute("placeholder", value);
    });

    document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
      var value = t(el.getAttribute("data-i18n-aria"), lang);
      if (value) el.setAttribute("aria-label", value);
    });

    var title = t("metaTitle", lang);
    if (title) document.title = title;
    setMeta('meta[name="description"]', t("metaDescription", lang));
    setMeta('meta[property="og:title"]', title);
    setMeta('meta[property="og:description"]', t("metaDescription", lang));
    setMeta('meta[property="og:locale"]', lang === "en" ? "en_US" : "zh_CN");
    setMeta('meta[name="twitter:title"]', title);
    setMeta('meta[name="twitter:description"]', t("metaDescription", lang));

    document.querySelectorAll("[data-lang-btn]").forEach(function (btn) {
      var on = btn.getAttribute("data-lang-btn") === lang;
      btn.setAttribute("aria-pressed", on ? "true" : "false");
    });

    try {
      localStorage.setItem("lyly-lang", lang);
    } catch (err) {
      /* private mode */
    }

    showConfiguredEmail();
    renderWorks();
    paintStatus();
  }

  function clearInvalid() {
    document.querySelectorAll(".field.is-invalid").forEach(function (field) {
      field.classList.remove("is-invalid");
      var control = field.querySelector("input, select, textarea");
      if (control) control.removeAttribute("aria-invalid");
    });
  }

  function markInvalid(id) {
    var control = document.getElementById(id);
    if (!control) return;
    var field = control.closest(".field");
    if (field) field.classList.add("is-invalid");
    control.setAttribute("aria-invalid", "true");
  }

  function buildMailto(data, email) {
    var lang = currentLang();
    var sep = lang === "en" ? ": " : "：";
    var service = t(SERVICE_KEYS[data.service] || "serviceUnsure", lang);
    var budget = data.budget || t("budgetEmpty", lang);
    var lines = [
      t("labelName", lang) + sep + data.name,
      t("labelContact", lang) + sep + data.contact,
      t("labelService", lang) + sep + service,
      t("labelBudget", lang) + sep + budget,
      t("labelDescription", lang) + sep,
      data.description,
      "",
      t("mailSignoff", lang),
    ];
    var subject = t("subjectPrefix", lang) + data.name;
    return (
      "mailto:" +
      email +
      "?subject=" +
      encodeURIComponent(subject) +
      "&body=" +
      encodeURIComponent(lines.join("\n"))
    );
  }

  function bindForm() {
    var form = document.getElementById("order-form");
    var fallback = document.getElementById("mailto-fallback");
    var link = document.getElementById("mailto-link");
    if (!form || !link) return;

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      clearInvalid();

      var name = oneLine(form.name.value);
      var contact = oneLine(form.contact.value);
      var service = form.service.value;
      var budget = oneLine(form.budget.value);
      var description = form.description.value.replace(/\r\n/g, "\n").trim();
      var keys = [];
      var firstInvalid = "";

      if (!name) {
        keys.push("errName");
        markInvalid("name");
        firstInvalid = firstInvalid || "name";
      }
      if (!contact) {
        keys.push("errContact");
        markInvalid("contact");
        firstInvalid = firstInvalid || "contact";
      }
      if (!service) {
        keys.push("errService");
        markInvalid("service");
        firstInvalid = firstInvalid || "service";
      }
      if (!description) {
        keys.push("errDescription");
        markInvalid("description");
        firstInvalid = firstInvalid || "description";
      }

      var email = configuredEmail();
      if (!email) keys.push("errEmail");

      if (keys.length) {
        formState = { tone: "is-error", keys: keys };
        paintStatus();
        if (fallback) fallback.hidden = true;
        if (firstInvalid) {
          var node = document.getElementById(firstInvalid);
          if (node) node.focus();
        }
        return;
      }

      var href = buildMailto(
        {
          name: name,
          contact: contact,
          service: service,
          budget: budget,
          description: description,
        },
        email
      );

      link.href = href;
      if (fallback) fallback.hidden = false;
      formState = { tone: "is-ok", keys: ["statusReady"] };
      paintStatus();
      link.click();
    });
  }

  function bindLanguage() {
    document.querySelectorAll("[data-lang-btn]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        applyLanguage(btn.getAttribute("data-lang-btn"));
      });
    });
  }

  function bindHeader() {
    var header = document.querySelector(".site-header");
    if (!header) return;
    var onScroll = function () {
      header.classList.toggle("is-scrolled", window.scrollY > 8);
    };
    onScroll();
    document.addEventListener("scroll", onScroll, { passive: true });
  }

  function bindSpy() {
    var links = Array.prototype.slice.call(document.querySelectorAll(".nav a[href^='#']"));
    var sections = links
      .map(function (link) {
        return document.querySelector(link.getAttribute("href"));
      })
      .filter(Boolean);
    if (!sections.length || !("IntersectionObserver" in window)) return;

    var spy = new IntersectionObserver(
      function (entries) {
        var visible = entries
          .filter(function (entry) {
            return entry.isIntersecting;
          })
          .sort(function (a, b) {
            return b.intersectionRatio - a.intersectionRatio;
          })[0];
        if (!visible) return;
        links.forEach(function (link) {
          if (link.getAttribute("href") === "#" + visible.target.id) {
            link.setAttribute("aria-current", "page");
          } else {
            link.removeAttribute("aria-current");
          }
        });
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: [0.1, 0.3, 0.6] }
    );

    sections.forEach(function (section) {
      spy.observe(section);
    });
  }

  var saved = "zh";
  try {
    var stored = localStorage.getItem("lyly-lang");
    if (stored === "en" || stored === "zh") saved = stored;
  } catch (err) {
    saved = document.documentElement.dataset.lang === "en" ? "en" : "zh";
  }

  applyLanguage(saved);
  bindLanguage();
  bindForm();
  bindHeader();
  bindSpy();
})();
