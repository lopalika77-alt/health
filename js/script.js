const specialties = [
  {
    name: "Терапевт",
    group: "adult",
    audience: "Взрослым",
    description: "Первичная консультация при новых или общих жалобах. Помогает определить дальнейший маршрут.",
    topics: "первичный прием общее самочувствие профилактика температура слабость"
  },
  {
    name: "Кардиолог",
    group: "adult",
    audience: "Взрослым",
    description: "Плановые вопросы о сердце, сосудах и наблюдении по уже установленным рекомендациям.",
    topics: "сердце сосуды давление пульс кардиология"
  },
  {
    name: "Педиатр",
    group: "child",
    audience: "Детям",
    description: "Вопросы здоровья ребёнка, профилактические осмотры и плановое наблюдение.",
    topics: "ребенок дети подросток педиатрия"
  },
  {
    name: "Невролог",
    group: "adult",
    audience: "Взрослым",
    description: "Плановые вопросы о нервной системе, движении, чувствительности и повторяющейся головной боли.",
    topics: "нервная система головная боль движение чувствительность неврология"
  },
  {
    name: "Дерматолог",
    group: "all",
    audience: "Взрослым и детям",
    description: "Плановые вопросы о коже, волосах и ногтях.",
    topics: "кожа волосы ногти сыпь дерматология"
  },
  {
    name: "Эндокринолог",
    group: "adult",
    audience: "Взрослым",
    description: "Плановые вопросы о гормональной системе, обмене веществ и наблюдении.",
    topics: "гормоны обмен веществ эндокринология"
  },
  {
    name: "Не знаю, с чего начать",
    group: "adult",
    audience: "Начните с общего вопроса",
    description: "Терапевт или семейный врач часто помогает сориентироваться, если вопрос новый или направление пока неясно.",
    topics: "не знаю куда обратиться непонятно общий вопрос помощь"
  }
];

function normalizeText(value) {
  return value.trim().toLocaleLowerCase("ru-RU").replace(/ё/g, "е");
}

function initSpecialtyFinder() {
  const grid = document.querySelector("#specialty-grid");
  const search = document.querySelector("#specialty-search");
  const count = document.querySelector("#specialty-count");
  const empty = document.querySelector("#specialty-empty");
  const resetButton = document.querySelector("#specialty-reset");
  const filters = [...document.querySelectorAll("[data-specialty-filter]")];
  if (!grid || !search || !count || !empty) return;

  let selectedFilter = "all";

  function render() {
    const query = normalizeText(search.value);
    const matches = specialties.filter((specialty) => {
      const matchesFilter = selectedFilter === "all" ||
        specialty.group === selectedFilter ||
        specialty.group === "all";
      const searchableText = normalizeText(`${specialty.name} ${specialty.description} ${specialty.topics}`);
      return matchesFilter && (!query || searchableText.includes(query));
    });

    grid.replaceChildren();
    matches.forEach((specialty) => {
      const card = document.createElement("article");
      card.className = "specialty-card";

      const meta = document.createElement("div");
      meta.className = "specialty-card__meta";
      const number = specialties.indexOf(specialty) + 1;
      const numberLabel = document.createElement("span");
      numberLabel.className = "specialty-card__number";
      numberLabel.textContent = String(number).padStart(2, "0");
      const audience = document.createElement("span");
      audience.textContent = specialty.audience;
      meta.append(numberLabel, audience);

      const heading = document.createElement("h3");
      heading.textContent = specialty.name;
      const description = document.createElement("p");
      description.textContent = specialty.description;

      const footer = document.createElement("div");
      footer.className = "specialty-card__footer";
      const note = document.createElement("span");
      note.textContent = "Общий ориентир";
      const link = document.createElement("a");
      link.href = "#visit-guide";
      link.append(document.createTextNode("К визиту "));
      const arrow = document.createElement("span");
      arrow.setAttribute("aria-hidden", "true");
      arrow.textContent = "↗";
      link.append(arrow);
      footer.append(note, link);
      card.append(meta, heading, description, footer);
      grid.append(card);
    });

    const lastTwoDigits = matches.length % 100;
    const lastDigit = matches.length % 10;
    const noun = lastDigit === 1 && lastTwoDigits !== 11
      ? "направление"
      : lastDigit >= 2 && lastDigit <= 4 && (lastTwoDigits < 12 || lastTwoDigits > 14)
        ? "направления"
        : "направлений";
    count.textContent = `Найдено ${matches.length} ${noun}`;
    empty.hidden = matches.length > 0;
  }

  search.addEventListener("input", render);
  filters.forEach((button) => {
    button.addEventListener("click", () => {
      selectedFilter = button.dataset.specialtyFilter;
      filters.forEach((filter) => {
        const isActive = filter === button;
        filter.classList.toggle("is-active", isActive);
        filter.setAttribute("aria-pressed", String(isActive));
      });
      render();
    });
  });

  resetButton?.addEventListener("click", () => {
    search.value = "";
    selectedFilter = "all";
    filters.forEach((filter) => {
      const isActive = filter.dataset.specialtyFilter === "all";
      filter.classList.toggle("is-active", isActive);
      filter.setAttribute("aria-pressed", String(isActive));
    });
    render();
    search.focus();
  });

  render();
}

function initVisitChecklist() {
  const list = document.querySelector("#visit-checklist");
  const progress = document.querySelector("#visit-progress");
  const progressBar = document.querySelector("#visit-progress-bar");
  const reset = document.querySelector("#visit-reset");
  const print = document.querySelector("#visit-print");
  const modeButtons = [...document.querySelectorAll("[data-visit-type]")];
  if (!list || !progress || !reset || !modeButtons.length) return;

  const itemsByType = {
    first: [
      "Запишите, когда и как началось то, что хотите обсудить.",
      "Подготовьте список принимаемых лекарств и известных аллергий.",
      "Возьмите результаты прошлых обследований, если они есть.",
      "Сформулируйте вопросы, которые хотите задать врачу."
    ],
    followup: [
      "Вспомните, что изменилось с момента прошлого приёма.",
      "Подготовьте список лекарств, которые принимаете сейчас.",
      "Возьмите новые результаты обследований, если они есть.",
      "Запишите вопросы о дальнейшем плане и рекомендациях."
    ]
  };

  function updateProgress() {
    const checkboxes = [...list.querySelectorAll('input[type="checkbox"]')];
    const checkedCount = checkboxes.filter((checkbox) => checkbox.checked).length;
    progress.textContent = `${checkedCount} / ${checkboxes.length}`;
    progress.setAttribute("aria-valuenow", String(checkedCount));
    progress.setAttribute("aria-valuemax", String(checkboxes.length));
    if (progressBar) progressBar.style.width = `${checkboxes.length ? checkedCount / checkboxes.length * 100 : 0}%`;
  }

  function renderItems(type) {
    list.replaceChildren();
    itemsByType[type].forEach((text, index) => {
      const item = document.createElement("li");
      const label = document.createElement("label");
      const checkbox = document.createElement("input");
      const description = document.createElement("span");

      checkbox.type = "checkbox";
      checkbox.id = `visit-check-${index}`;
      checkbox.addEventListener("change", updateProgress);
      description.textContent = text;
      label.htmlFor = checkbox.id;
      label.append(checkbox, description);
      item.append(label);
      list.append(item);
    });
    updateProgress();
  }

  modeButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const type = button.dataset.visitType;
      if (!itemsByType[type]) return;
      modeButtons.forEach((modeButton) => {
        const isSelected = modeButton === button;
        modeButton.classList.toggle("is-active", isSelected);
        modeButton.setAttribute("aria-pressed", String(isSelected));
      });
      renderItems(type);
    });
  });

  reset.addEventListener("click", () => {
    list.querySelectorAll('input[type="checkbox"]').forEach((checkbox) => {
      checkbox.checked = false;
    });
    updateProgress();
  });

  print?.addEventListener("click", () => window.print());

  renderItems("first");
}

function initJournalFilters() {
  const filters = [...document.querySelectorAll("[data-journal-filter]")];
  const articles = [...document.querySelectorAll("[data-article-category]")];
  const empty = document.querySelector("#journal-empty");
  if (!filters.length || !articles.length || !empty) return;

  filters.forEach((button) => {
    button.addEventListener("click", () => {
      const category = button.dataset.journalFilter;
      let visibleCount = 0;
      filters.forEach((filter) => {
        const isActive = filter === button;
        filter.classList.toggle("is-active", isActive);
        filter.setAttribute("aria-pressed", String(isActive));
      });
      articles.forEach((article) => {
        const isVisible = category === "all" || article.dataset.articleCategory === category;
        article.hidden = !isVisible;
        if (isVisible) visibleCount += 1;
      });
      empty.hidden = visibleCount > 0;
    });
  });
}

function initNavigation() {
  const menuToggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector("#main-nav");
  if (!menuToggle || !nav) return;

  function setNavOpen(isOpen) {
    nav.classList.toggle("open", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Закрыть меню" : "Открыть меню");
  }

  menuToggle.addEventListener("click", () => setNavOpen(!nav.classList.contains("open")));
  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setNavOpen(false));
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && nav.classList.contains("open")) {
      setNavOpen(false);
      menuToggle.focus();
    }
  });
  document.addEventListener("click", (event) => {
    if (nav.classList.contains("open") && !nav.contains(event.target) && !menuToggle.contains(event.target)) {
      setNavOpen(false);
    }
  });

  const navLinks = [...nav.querySelectorAll(".nav__link")];
  const sections = [...document.querySelectorAll("main section[id]")];
  if (!("IntersectionObserver" in window)) return;

  const sectionObserver = new IntersectionObserver((entries) => {
    const visible = entries
      .filter((entry) => entry.isIntersecting)
      .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
    if (!visible) return;
    navLinks.forEach((link) => {
      link.classList.toggle("active", link.getAttribute("href") === `#${visible.target.id}`);
    });
  }, { rootMargin: "-25% 0px -65%", threshold: [0, .2, .5] });
  sections.forEach((section) => sectionObserver.observe(section));
}

let contactCaptchaVerified = false;

function updateContactSubmitState() {
  const form = document.querySelector("#contact-form");
  const submit = document.querySelector("#contact-submit");
  const status = document.querySelector("#contact-captcha-status");
  if (!form || !submit || !status) return;

  const isFormValid = form.checkValidity();
  submit.disabled = !contactCaptchaVerified || !isFormValid;
  if (contactCaptchaVerified) {
    status.dataset.state = "verified";
    status.textContent = isFormValid
      ? "Проверка пройдена. Можно отправить контакты."
      : "Проверка пройдена. Заполните имя, корректный email и подтвердите согласие.";
  }
}

function setContactCaptchaState(isVerified, message, state) {
  contactCaptchaVerified = isVerified;
  const submit = document.querySelector("#contact-submit");
  const status = document.querySelector("#contact-captcha-status");
  if (!submit || !status) return;

  if (!isVerified) {
    submit.disabled = true;
    status.dataset.state = state;
    status.textContent = message;
    return;
  }
  updateContactSubmitState();
}

function onContactTurnstileSuccess() {
  setContactCaptchaState(true);
}

function onContactTurnstileExpired() {
  setContactCaptchaState(false, "Срок проверки истёк. Пожалуйста, дождитесь новой проверки.", "expired");
}

function onContactTurnstileError() {
  setContactCaptchaState(false, "Проверка не загрузилась. Попробуйте обновить страницу позже.", "error");
}

function initContactForm() {
  const form = document.querySelector("#contact-form");
  const setupStatus = document.querySelector("#contact-form-setup");
  const captcha = document.querySelector("#contact-turnstile");
  const captchaStatus = document.querySelector("#contact-captcha-status");
  if (!form || !setupStatus || !captcha || !captchaStatus) return;

  const endpoint = form.dataset.endpoint || "";
  const siteKey = form.dataset.sitekey || "";
  if (!/^https:\/\/formsubmit\.app\/f\/[A-Za-z0-9_-]+\/?$/.test(endpoint) || !siteKey || siteKey.startsWith("REPLACE_")) return;

  form.action = endpoint;
  form.hidden = false;
  setupStatus.hidden = true;
  form.addEventListener("input", updateContactSubmitState);
  form.addEventListener("change", updateContactSubmitState);

  const script = document.createElement("script");
  script.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
  script.async = true;
  script.onload = () => {
    if (!window.turnstile) {
      onContactTurnstileError();
      return;
    }

    try {
      captchaStatus.textContent = "Проверка запущена автоматически. Если Cloudflare попросит, нажмите галочку.";
      window.turnstile.render(captcha, {
        sitekey: siteKey,
        appearance: "always",
        callback: onContactTurnstileSuccess,
        "expired-callback": onContactTurnstileExpired,
        "error-callback": onContactTurnstileError,
      });
    } catch (error) {
      onContactTurnstileError();
    }
  };
  script.onerror = onContactTurnstileError;
  document.head.appendChild(script);
}

function initAvailabilityCheck() {
  const status = document.querySelector("#site-status");
  if (!status) return;

  const setState = (state, text) => {
    status.dataset.state = state;
    status.textContent = text;
  };

  if (!("fetch" in window)) {
    setState("unavailable", "Сайт открыт");
    return;
  }

  const controller = typeof AbortController === "function" ? new AbortController() : null;
  const timeoutId = controller ? window.setTimeout(() => controller.abort(), 4000) : 0;

  fetch("api/health", {
    method: "GET",
    headers: { Accept: "application/json" },
    cache: "no-store",
    credentials: "omit",
    signal: controller ? controller.signal : undefined
  })
    .then((response) => {
      if (!response.ok) throw new Error("Unexpected status");
      return response.json();
    })
    .then((data) => {
      if (!data || data.status !== "ok") throw new Error("Unexpected payload");
      const release = typeof data.release === "string" && data.release.trim()
        ? data.release.trim().slice(0, 64)
        : "";
      setState("available", release ? "Сайт доступен · версия " + release : "Сайт доступен");
    })
    .catch(() => {
      setState("unavailable", "Сайт открыт");
    })
    .finally(() => {
      if (timeoutId) window.clearTimeout(timeoutId);
    });
}

initSpecialtyFinder();
initVisitChecklist();
initJournalFilters();
initNavigation();
initContactForm();
initAvailabilityCheck();
