const specialties = [
  {
    name: "Терапевт",
    group: "adult",
    audience: "Взрослым",
    description: "Первичная консультация при новых или общих жалобах. Помогает определить дальнейший маршрут.",
    topics: "первичный прием общее самочувствие профилактика температура слабость сон усталость",
    tags: ["общие жалобы", "профилактика"]
  },
  {
    name: "Кардиолог",
    group: "adult",
    audience: "Взрослым",
    description: "Плановые вопросы о сердце, сосудах и наблюдении по уже установленным рекомендациям.",
    topics: "сердце сосуды давление пульс кардиология",
    tags: ["давление", "пульс"],
    safety: "При сильной боли в груди, одышке и потере сознания звоните 112."
  },
  {
    name: "Педиатр",
    group: "child",
    audience: "Детям",
    description: "Вопросы здоровья ребёнка, профилактические осмотры и плановое наблюдение.",
    topics: "ребенок дети подросток педиатрия",
    tags: ["дети", "профилактика"]
  },
  {
    name: "Невролог",
    group: "adult",
    audience: "Взрослым",
    description: "Плановые вопросы о нервной системе, движении, чувствительности и повторяющейся головной боли.",
    topics: "нервная система головная боль движение чувствительность неврология сон",
    tags: ["головная боль", "сон"],
    safety: "При внезапной слабости, нарушении речи или движений звоните 112."
  },
  {
    name: "Дерматолог",
    group: "all",
    audience: "Взрослым и детям",
    description: "Плановые вопросы о коже, волосах и ногтях.",
    topics: "кожа волосы ногти сыпь дерматология зуд",
    tags: ["кожа", "сыпь"]
  },
  {
    name: "Эндокринолог",
    group: "adult",
    audience: "Взрослым",
    description: "Плановые вопросы о гормональной системе, обмене веществ и наблюдении.",
    topics: "гормоны обмен веществ эндокринология щитовидная железа вес усталость",
    tags: ["гормоны", "обмен веществ"]
  },
  {
    name: "Гастроэнтеролог",
    group: "adult",
    audience: "Взрослым",
    description: "Плановые вопросы о пищеварении, животе и питании.",
    topics: "живот пищеварение желудок кишечник питание гастроэнтерология",
    tags: ["пищеварение", "питание"],
    safety: "При сильной боли в животе, кровотечении или неукротимой рвоте звоните 112."
  },
  {
    name: "Офтальмолог",
    group: "all",
    audience: "Взрослым и детям",
    description: "Плановые вопросы о зрении, усталости глаз и профилактических осмотрах.",
    topics: "зрение глаза офтальмолог усталость глаз",
    tags: ["зрение", "глаза"]
  },
  {
    name: "Психотерапевт",
    group: "adult",
    audience: "Взрослым",
    description: "Разговор о тревоге, стрессе, сне и настроении. Подбор метода обсуждается со специалистом.",
    topics: "тревога стресс настроение сон психотерапия психика",
    tags: ["тревога", "сон"],
    safety: "Если есть мысли о причинении вреда себе, не оставайтесь одни — звоните 112."
  },
  {
    name: "Не знаю, с чего начать",
    group: "adult",
    audience: "Начните с общего вопроса",
    description: "Терапевт или семейный врач часто помогает сориентироваться, если вопрос новый или направление пока неясно.",
    topics: "не знаю куда обратиться непонятно общий вопрос помощь",
    tags: ["общий вопрос"]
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
  const topicButtons = [...document.querySelectorAll("[data-specialty-topic]")];
  if (!grid || !search || !count || !empty) return;

  let selectedFilter = "all";

  function render() {
    const query = normalizeText(search.value);
    const matches = specialties.filter((specialty) => {
      const matchesFilter = selectedFilter === "all" ||
        specialty.group === selectedFilter ||
        specialty.group === "all";
      const searchableText = normalizeText(`${specialty.name} ${specialty.description} ${specialty.topics} ${(specialty.tags || []).join(" ")}`);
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

      const tags = document.createElement("div");
      tags.className = "specialty-card__tags";
      (specialty.tags || []).forEach((tag) => {
        const tagNode = document.createElement("span");
        tagNode.textContent = tag;
        tags.append(tagNode);
      });
      if (specialty.safety) {
        const safety = document.createElement("span");
        safety.className = "specialty-card__safety";
        safety.textContent = "срочно — 112";
        safety.title = specialty.safety;
        tags.append(safety);
      }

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
      card.append(meta, heading, description, tags, footer);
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

  topicButtons.forEach((button) => {
    button.addEventListener("click", () => {
      search.value = button.dataset.specialtyTopic;
      selectedFilter = "all";
      filters.forEach((filter) => {
        const isActive = filter.dataset.specialtyFilter === "all";
        filter.classList.toggle("is-active", isActive);
        filter.setAttribute("aria-pressed", String(isActive));
      });
      render();
    });
  });

  topicButtons.forEach((button) => {
    button.addEventListener("click", () => {
      search.value = button.dataset.specialtyTopic;
      selectedFilter = "all";
      filters.forEach((filter) => {
        const isActive = filter.dataset.specialtyFilter === "all";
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

function initQuestionBuilder() {
  const input = document.querySelector("#question-input");
  const addButton = document.querySelector("#question-add");
  const list = document.querySelector("#question-list");
  const empty = document.querySelector("#question-empty");
  if (!input || !addButton || !list || !empty) return;

  const examples = [
    "Какова цель этого шага?",
    "Когда ждать изменений или повторно связаться?",
    "На что обратить внимание?"
  ];
  let exampleIndex = 0;

  function updateEmpty() {
    empty.hidden = list.children.length > 0;
    if (!empty.hidden) {
      empty.textContent = `Пока список пуст — можно добавить пример: «${examples[exampleIndex % examples.length]}».`;
    }
  }

  function addQuestion(text) {
    const clean = text.trim().slice(0, 140);
    if (!clean) {
      input.focus();
      return;
    }
    const item = document.createElement("li");
    const label = document.createElement("span");
    label.textContent = clean;
    const remove = document.createElement("button");
    remove.type = "button";
    remove.className = "question-builder__remove";
    remove.setAttribute("aria-label", `Удалить вопрос: ${clean}`);
    remove.textContent = "×";
    remove.addEventListener("click", () => {
      item.remove();
      updateEmpty();
    });
    item.append(label, remove);
    list.append(item);
    input.value = "";
    input.focus();
    updateEmpty();
  }

  addButton.addEventListener("click", () => addQuestion(input.value));
  input.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      addQuestion(input.value);
    }
  });

  updateEmpty();
}

function initJournalFilters() {
  const filters = [...document.querySelectorAll("[data-journal-filter]")];
  const articles = [...document.querySelectorAll("[data-article-category]")];
  const search = document.querySelector("#journal-search");
  const empty = document.querySelector("#journal-empty");
  if (!filters.length || !articles.length || !empty) return;

  let activeCategory = "all";

  function apply() {
    const query = normalizeText(search ? search.value : "");
    let visibleCount = 0;
    articles.forEach((article) => {
      const matchesCategory = activeCategory === "all" || article.dataset.articleCategory === activeCategory;
      const text = normalizeText(article.textContent || "");
      const matchesQuery = !query || text.includes(query);
      const isVisible = matchesCategory && matchesQuery;
      article.hidden = !isVisible;
      if (isVisible) visibleCount += 1;
    });
    empty.hidden = visibleCount > 0;
  }

  filters.forEach((button) => {
    button.addEventListener("click", () => {
      activeCategory = button.dataset.journalFilter;
      filters.forEach((filter) => {
        const isActive = filter === button;
        filter.classList.toggle("is-active", isActive);
        filter.setAttribute("aria-pressed", String(isActive));
      });
      apply();
    });
  });

  search?.addEventListener("input", apply);
}

const WELLBEING_STORAGE_KEY = "healthcare-wellbeing-v1";

function initWellbeing() {
  const form = document.querySelector("#wellbeing-form");
  const weekStrip = document.querySelector("#wellbeing-week");
  const weekBadge = document.querySelector("#wellbeing-week-badge");
  const weekHint = document.querySelector("#wellbeing-week-hint");
  const status = document.querySelector("#wellbeing-status");
  const reset = document.querySelector("#wellbeing-reset");
  const summaryTitle = document.querySelector("#wellbeing-summary-title");
  const summaryText = document.querySelector("#wellbeing-summary-text");
  const spark = document.querySelector(".wellbeing-spark");
  const sleep = document.querySelector("#wellbeing-sleep");
  const sleepOut = document.querySelector("#wellbeing-sleep-out");
  const energy = document.querySelector("#wellbeing-energy");
  const energyOut = document.querySelector("#wellbeing-energy-out");
  if (!form || !weekStrip || !weekBadge || !status || !sleep || !energy) return;

  const emotionOptions = [...document.querySelectorAll(".emotion-option")];
  const focusOptions = [...document.querySelectorAll(".focus-chip")];
  const dayNames = ["Вс", "Пн", "Вт", "Ср", "Чт", "Пт", "Сб"];

  function toKey(date) {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, "0");
    const d = String(date.getDate()).padStart(2, "0");
    return `${y}-${m}-${d}`;
  }

  function readEntries() {
    try {
      const parsed = JSON.parse(window.localStorage.getItem(WELLBEING_STORAGE_KEY) || "{}");
      return parsed && typeof parsed === "object" ? parsed : {};
    } catch (error) {
      return {};
    }
  }

  function writeEntries(entries) {
    try {
      window.localStorage.setItem(WELLBEING_STORAGE_KEY, JSON.stringify(entries));
      return true;
    } catch (error) {
      return false;
    }
  }

  let entries = readEntries();

  function selectedEmotion() {
    const active = emotionOptions.find((option) => option.getAttribute("aria-pressed") === "true");
    if (!active) return null;
    return {
      value: Number(active.dataset.emotion),
      emoji: active.dataset.emoji,
      name: active.dataset.name
    };
  }

  function selectedFocus() {
    return focusOptions
      .filter((option) => option.getAttribute("aria-pressed") === "true")
      .map((option) => option.dataset.focus);
  }

  function updateOutputs() {
    sleepOut.textContent = `${String(Number(sleep.value)).replace(".", ",")} ч`;
    energyOut.textContent = `${energy.value} / 5`;
  }

  function lastSevenDays() {
    const days = [];
    const today = new Date();
    today.setHours(12, 0, 0, 0);
    for (let offset = 6; offset >= 0; offset -= 1) {
      const date = new Date(today);
      date.setDate(today.getDate() - offset);
      days.push(date);
    }
    return days;
  }

  function renderWeek() {
    const days = lastSevenDays();
    const todayKey = toKey(days[days.length - 1]);
    weekStrip.replaceChildren();
    let count = 0;

    days.forEach((date) => {
      const key = toKey(date);
      const entry = entries[key];
      const day = document.createElement("div");
      day.className = "week-day";
      if (entry) {
        day.classList.add("has-entry");
        count += 1;
      }
      if (key === todayKey) day.classList.add("is-today");

      const label = document.createElement("span");
      label.className = "week-day__label";
      label.textContent = key === todayKey ? "Сегодня" : dayNames[date.getDay()];

      const dot = document.createElement("span");
      dot.className = "week-day__dot";
      dot.textContent = entry ? entry.emoji || "🙂" : "·";

      const meta = document.createElement("span");
      meta.className = "week-day__meta";
      meta.textContent = entry ? `${String(entry.sleep).replace(".", ",")} ч` : "—";

      day.append(label, dot, meta);
      weekStrip.append(day);
    });

    const noun = count % 10 === 1 && count % 100 !== 11
      ? "запись"
      : count % 10 >= 2 && count % 10 <= 4 && (count % 100 < 12 || count % 100 > 14)
        ? "записи"
        : "записей";
    weekBadge.textContent = `${count} ${noun}`;
    if (weekHint) {
      weekHint.textContent = count
        ? "Нажмите на день ещё раз после обновления, чтобы записать новое самочувствие."
        : "Добавьте первую запись — и здесь появится недельная картина.";
    }
    renderSummary(days);
  }

  function renderSummary(days) {
    if (!summaryTitle || !summaryText) return;
    const recent = days.map((date) => entries[toKey(date)]).filter(Boolean);
    if (!recent.length) {
      summaryTitle.textContent = "Готово к записи";
      summaryText.textContent = "Вернитесь через несколько дней и посмотрите, как меняется ваше самочувствие.";
      return;
    }
    const avgEmotion = recent.reduce((sum, entry) => sum + entry.emotion, 0) / recent.length;
    const avgSleep = recent.reduce((sum, entry) => sum + entry.sleep, 0) / recent.length;
    const avgEnergy = recent.reduce((sum, entry) => sum + entry.energy, 0) / recent.length;
    summaryTitle.textContent = "Наблюдения за 7 дней";
    summaryText.textContent = `Записей: ${recent.length}. Настроение в среднем ${avgEmotion.toFixed(1)} из 5, энергия — ${avgEnergy.toFixed(1)} из 5, сон — ${avgSleep.toFixed(1).replace(".", ",")} ч. Это ваши заметки, а не оценка здоровья: обсудите их с врачом, если хотите.`;

    if (spark) {
      const bars = [...spark.children];
      const values = days.map((date) => {
        const entry = entries[toKey(date)];
        return entry ? entry.energy : 0;
      });
      bars.forEach((bar, index) => {
        const value = values[index] || 0;
        bar.style.setProperty("--h", `${value ? 18 + value * 15 : 8}%`);
      });
    }
  }

  emotionOptions.forEach((option) => {
    option.addEventListener("click", () => {
      emotionOptions.forEach((other) => {
        other.setAttribute("aria-pressed", String(other === option));
      });
    });
  });

  focusOptions.forEach((option) => {
    option.addEventListener("click", () => {
      const isPressed = option.getAttribute("aria-pressed") === "true";
      option.setAttribute("aria-pressed", String(!isPressed));
    });
  });

  sleep.addEventListener("input", updateOutputs);
  energy.addEventListener("input", updateOutputs);

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const emotion = selectedEmotion();
    if (!emotion) {
      status.textContent = "Выберите, как вы себя чувствуете, — это поможет сохранить запись.";
      return;
    }
    const key = toKey(new Date());
    entries[key] = {
      emotion: emotion.value,
      emoji: emotion.emoji,
      name: emotion.name,
      sleep: Number(sleep.value),
      energy: Number(energy.value),
      focus: selectedFocus()
    };
    const saved = writeEntries(entries);
    status.textContent = saved
      ? "День сохранён в этом браузере. Спасибо, что замечаете себя."
      : "Не удалось сохранить в браузере — запись останется до закрытия страницы.";
    renderWeek();
  });

  reset?.addEventListener("click", () => {
    entries = {};
    try {
      window.localStorage.removeItem(WELLBEING_STORAGE_KEY);
    } catch (error) {
      // хранилище недоступно — достаточно очистить состояние страницы
    }
    emotionOptions.forEach((option) => option.setAttribute("aria-pressed", "false"));
    focusOptions.forEach((option) => option.setAttribute("aria-pressed", "false"));
    sleep.value = "7";
    energy.value = "3";
    updateOutputs();
    status.textContent = "Дневник очищен.";
    renderWeek();
  });

  updateOutputs();
  renderWeek();
}

function initBreathing() {
  const toggle = document.querySelector("#breathe-toggle");
  const panel = document.querySelector(".breathe");
  const caption = document.querySelector("#breathe-caption");
  if (!toggle || !panel || !caption) return;

  let timer = null;
  let phase = 0;

  function stop() {
    if (timer) window.clearInterval(timer);
    timer = null;
    panel.classList.remove("is-running");
    toggle.setAttribute("aria-pressed", "false");
    toggle.textContent = "Начать дыхание";
    caption.textContent = "Нажмите «Начать»";
  }

  function step() {
    caption.textContent = phase % 2 === 0 ? "Вдох…" : "Выдох…";
    phase += 1;
  }

  toggle.addEventListener("click", () => {
    if (timer) {
      stop();
      return;
    }
    phase = 0;
    panel.classList.add("is-running");
    toggle.setAttribute("aria-pressed", "true");
    toggle.textContent = "Остановить";
    step();
    timer = window.setInterval(step, 4000);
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
      ? "Проверка пройдена. Можно отправить сообщение."
      : "Проверка пройдена. Заполните имя, корректный email, текст сообщения и подтвердите согласие.";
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
initQuestionBuilder();
initJournalFilters();
initWellbeing();
initBreathing();
initNavigation();
initContactForm();
initAvailabilityCheck();
