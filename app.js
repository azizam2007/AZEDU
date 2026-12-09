(function () {
  const { I18N, COURSES, BADGES } = window.AZEDU;

  const STORAGE_USERS = "azedu_users_v1";
  const STORAGE_SESSION = "azedu_session_v1";
  const STORAGE_LANG = "azedu_lang_v1";
  const STORAGE_THEME = "azedu_theme_v1";
  const STORAGE_SOUND = "azedu_sound_v1";

  const state = {
    lang: localStorage.getItem(STORAGE_LANG) || "uz",
    theme: localStorage.getItem(STORAGE_THEME) || "light",
    soundEnabled: localStorage.getItem(STORAGE_SOUND) !== "false",
    view: "learn", // learn | courses | badges | profile
    authTab: "login", // login | register
    authError: "",
    pendingGuestReward: null, // { xp, lessonId, perfect }
    activeLesson: null
  };

  let audioCtx = null;

  function applyTheme() {
    document.documentElement.setAttribute("data-theme", state.theme);
  }

  function toggleTheme() {
    state.theme = state.theme === "dark" ? "light" : "dark";
    localStorage.setItem(STORAGE_THEME, state.theme);
    applyTheme();
    render();
  }

  function toggleSound() {
    state.soundEnabled = !state.soundEnabled;
    localStorage.setItem(STORAGE_SOUND, String(state.soundEnabled));
    render();
  }

  function playSound(type) {
    if (!state.soundEnabled) return;
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      if (!audioCtx) audioCtx = new Ctx();
      if (audioCtx.state === "suspended") audioCtx.resume();

      const now = audioCtx.currentTime;
      const playTone = (freq, start, dur, gainVal, wave) => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = wave || "sine";
        osc.frequency.setValueAtTime(freq, now + start);
        gain.gain.setValueAtTime(0.001, now + start);
        gain.gain.exponentialRampToValueAtTime(gainVal, now + start + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.001, now + start + dur);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(now + start);
        osc.stop(now + start + dur + 0.02);
      };

      if (type === "correct") {
        playTone(523.25, 0, 0.14, 0.14, "sine");
        playTone(659.25, 0.1, 0.22, 0.16, "sine");
      } else if (type === "wrong") {
        playTone(220, 0, 0.16, 0.14, "triangle");
        playTone(174.61, 0.12, 0.24, 0.14, "triangle");
      } else if (type === "complete") {
        playTone(523.25, 0, 0.14, 0.14, "sine");
        playTone(659.25, 0.1, 0.14, 0.14, "sine");
        playTone(783.99, 0.2, 0.14, 0.15, "sine");
        playTone(1046.5, 0.3, 0.36, 0.18, "sine");
      }
    } catch {
      // Ignore audio errors on restricted devices
    }
  }

  function launchConfetti() {
    const existing = document.querySelector(".confetti-layer");
    if (existing) existing.remove();
    const layer = document.createElement("div");
    layer.className = "confetti-layer";
    const colors = ["#0d9488", "#f59e0b", "#3b82f6", "#10b981", "#ec4899"];
    for (let i = 0; i < 36; i++) {
      const piece = document.createElement("div");
      piece.className = "confetti-piece";
      piece.style.left = `${Math.random() * 100}%`;
      piece.style.background = colors[i % colors.length];
      piece.style.animationDelay = `${Math.random() * 0.5}s`;
      piece.style.transform = `rotate(${Math.random() * 360}deg)`;
      layer.appendChild(piece);
    }
    document.body.appendChild(layer);
    setTimeout(() => layer.remove(), 2800);
  }

  function t() {
    return I18N[state.lang] || I18N.uz;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function todayStr() {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
  }

  function yesterdayStr() {
    const d = new Date();
    d.setDate(d.getDate() - 1);
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
  }

  function getUsers() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_USERS)) || {};
    } catch {
      return {};
    }
  }

  function saveUsers(users) {
    localStorage.setItem(STORAGE_USERS, JSON.stringify(users));
  }

  function getCurrentUser() {
    const email = localStorage.getItem(STORAGE_SESSION);
    if (!email) return null;
    const users = getUsers();
    return users[email] || null;
  }

  function updateCurrentUser(mutator) {
    const email = localStorage.getItem(STORAGE_SESSION);
    if (!email) return;
    const users = getUsers();
    if (!users[email]) return;
    mutator(users[email]);
    saveUsers(users);
  }

  function setLang(lang) {
    state.lang = lang;
    localStorage.setItem(STORAGE_LANG, lang);
    render();
  }

  function speakText(text, langCode) {
    if (!("speechSynthesis" in window) || !text) return;
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = langCode || "en-US";
    utter.rate = 0.92;
    window.speechSynthesis.speak(utter);
  }

  function shuffleArray(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function renderLangSwitch() {
    const langs = [
      { code: "uz", label: "UZ" },
      { code: "ru", label: "RU" },
      { code: "en", label: "EN" }
    ];
    return `
      <div class="lang-switch" role="group" aria-label="Language">
        ${langs
          .map(
            (l) =>
              `<button class="lang-btn ${state.lang === l.code ? "active" : ""}" data-lang="${l.code}">${l.label}</button>`
          )
          .join("")}
      </div>
    `;
  }

  function renderUtilityButtons() {
    const tr = t();
    return `
      <button class="icon-btn" id="theme-toggle-btn" title="Theme">${state.theme === "dark" ? "☀️" : "🌙"}</button>
      <button class="icon-btn" id="sound-toggle-btn" title="${escapeHtml(state.soundEnabled ? tr.lesson.soundOn : tr.lesson.soundOff)}">${state.soundEnabled ? "🔊" : "🔇"}</button>
    `;
  }

  function renderAuth() {
    const tr = t();
    const isReg = state.authTab === "register";

    return `
      <div class="auth-page">
        <div class="auth-topbar">
          <div class="brand">
            <img class="brand-logo" src="assets/azedu-logo.jpg" alt="AZEDU" onerror="this.style.display='none'; this.nextElementSibling.style.display='grid';" />
            <div class="brand-mark" style="display:none;">AZ</div>
            <span>AZEDU</span>
          </div>
          <div style="display:flex; align-items:center; gap:8px;">
            ${renderUtilityButtons()}
            ${renderLangSwitch()}
          </div>
        </div>

        <div class="auth-container">
          <div class="auth-card anim-pop">
            <div class="auth-brand-hero">
              <img src="assets/azedu-logo.jpg" alt="AZEDU logo" onerror="this.style.display='none'" />
              <div>
                <div style="font-weight:800; font-size:1.1rem; letter-spacing:-0.02em;">AZEDU</div>
                <div style="font-size:0.82rem; color:var(--text-muted);">${escapeHtml(tr.brandTagline)}</div>
              </div>
            </div>
            <div class="auth-header">
              <h1>${escapeHtml(tr.auth.welcomeTitle)}</h1>
              <p>${escapeHtml(tr.auth.welcomeSub)}</p>
            </div>

            <div class="tabs">
              <button class="tab-btn ${!isReg ? "active" : ""}" data-auth-tab="login">${escapeHtml(tr.auth.loginTab)}</button>
              <button class="tab-btn ${isReg ? "active" : ""}" data-auth-tab="register">${escapeHtml(tr.auth.registerTab)}</button>
            </div>

            ${state.authError ? `<div class="form-error">${escapeHtml(state.authError)}</div>` : ""}

            <form id="auth-form">
              ${
                isReg
                  ? `
                <div class="form-group">
                  <label for="auth-name">${escapeHtml(tr.auth.nameLabel)}</label>
                  <input id="auth-name" class="form-control" type="text" placeholder="${escapeHtml(tr.auth.namePlaceholder)}" required />
                </div>
              `
                  : ""
              }
              <div class="form-group">
                <label for="auth-email">${escapeHtml(tr.auth.emailLabel)}</label>
                <input id="auth-email" class="form-control" type="email" placeholder="${escapeHtml(tr.auth.emailPlaceholder)}" required />
              </div>
              <div class="form-group">
                <label for="auth-password">${escapeHtml(tr.auth.passwordLabel)}</label>
                <input id="auth-password" class="form-control" type="password" placeholder="${escapeHtml(tr.auth.passwordPlaceholder)}" required />
              </div>
              <button type="submit" class="btn btn-primary btn-full">
                ${escapeHtml(isReg ? tr.auth.registerBtn : tr.auth.loginBtn)}
              </button>
            </form>
            <p class="auth-hint">${escapeHtml(tr.auth.demoHint)}</p>

            <div class="guest-trial-box">
              <button type="button" class="btn btn-secondary btn-full" id="guest-trial-btn">
                ✨ ${escapeHtml(tr.auth.tryFreeBtn)}
              </button>
              <p class="guest-trial-sub">${escapeHtml(tr.auth.tryFreeSub)}</p>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function renderTopbar(user) {
    const tr = t();
    const navItems = [
      { id: "learn", label: tr.nav.learn },
      { id: "courses", label: tr.nav.courses },
      { id: "badges", label: tr.nav.badges },
      { id: "profile", label: tr.nav.profile }
    ];

    return `
      <header class="topbar">
        <div class="topbar-inner">
          <div class="brand" data-nav="learn">
            <img class="brand-logo" src="assets/azedu-logo.jpg" alt="AZEDU" onerror="this.style.display='none'; this.nextElementSibling.style.display='grid';" />
            <div class="brand-mark" style="display:none;">AZ</div>
            <span>AZEDU</span>
          </div>
          <nav class="nav-links">
            ${navItems
              .map(
                (item) =>
                  `<button class="nav-btn ${state.view === item.id ? "active" : ""}" data-nav="${item.id}">${escapeHtml(item.label)}</button>`
              )
              .join("")}
          </nav>
          <div class="topbar-right">
            ${renderUtilityButtons()}
            ${renderLangSwitch()}
            <button class="nav-btn" id="logout-btn" title="${escapeHtml(tr.nav.logout)}">${escapeHtml(tr.nav.logout)}</button>
          </div>
        </div>
      </header>
    `;
  }

  function renderMobileBottomNav() {
    const tr = t();
    const items = [
      { id: "learn", icon: "📖", label: tr.nav.learn },
      { id: "courses", icon: "🌍", label: tr.nav.courses },
      { id: "badges", icon: "🏆", label: tr.nav.badges },
      { id: "profile", icon: "👤", label: tr.nav.profile }
    ];
    return `
      <nav class="mobile-bottom-nav" aria-label="Mobile Navigation">
        ${items
          .map(
            (item) => `
          <button class="mobile-nav-btn ${state.view === item.id ? "active" : ""}" data-nav="${item.id}">
            <span style="font-size:1.15rem;">${item.icon}</span>
            <span>${escapeHtml(item.label)}</span>
          </button>
        `
          )
          .join("")}
      </nav>
    `;
  }

  function getActiveStreak(user) {
    if (!user.lastActiveDate) return 0;
    const today = todayStr();
    const yest = yesterdayStr();
    if (user.lastActiveDate === today || user.lastActiveDate === yest) {
      return user.streak || 0;
    }
    return 0;
  }

  function renderStatsStrip(user) {
    const tr = t();
    const streak = getActiveStreak(user);
    const level = Math.floor((user.xp || 0) / 50) + 1;
    const todayDone = user.lastActiveDate === todayStr();

    return `
      <div class="stats-grid">
        <div class="stat-card">
          <div class="stat-icon streak">🔥</div>
          <div>
            <div class="stat-value">${streak} ${escapeHtml(tr.stats.days)}</div>
            <div class="stat-label">${escapeHtml(todayDone ? tr.stats.todayDone : tr.stats.todayTodo)}</div>
          </div>
        </div>
        <div class="stat-card">
          <div class="stat-icon xp">⚡</div>
          <div>
            <div class="stat-value">${user.xp || 0} XP</div>
            <div class="stat-label">${escapeHtml(tr.stats.xp)}</div>
          </div>
        </div>
        <div class="stat-card">
          <div class="stat-icon hearts">❤️</div>
          <div>
            <div class="stat-value">${user.hearts ?? 5} / 5</div>
            <div class="stat-label">${escapeHtml(tr.stats.hearts)}</div>
          </div>
        </div>
        <div class="stat-card">
          <div class="stat-icon">🎯</div>
          <div>
            <div class="stat-value">${escapeHtml(tr.stats.level)} ${level}</div>
            <div class="stat-label">${escapeHtml(user.name)}</div>
          </div>
        </div>
      </div>
    `;
  }

  function renderLearnView(user) {
    const tr = t();
    const course = COURSES.find((c) => c.id === user.activeCourseId) || COURSES[0];
    const allLessons = course.units.flatMap((u) => u.lessons);
    const completedInCourse = allLessons.filter((l) => user.completedLessons.includes(l.id)).length;
    const pct = allLessons.length ? Math.round((completedInCourse / allLessons.length) * 100) : 0;

    const unitsHtml = course.units
      .map((unit, uIdx) => {
        let unitUnlocked = true;
        const levelLabel = (tr.dashboard.levels && tr.dashboard.levels[unit.level]) || unit.level || "";

        const lessonsHtml = unit.lessons
          .map((lesson) => {
            const isCompleted = user.completedLessons.includes(lesson.id);
            const isUnlocked = unitUnlocked || isCompleted;
            if (!isCompleted) {
              unitUnlocked = false;
            }
            const cardClass = isCompleted ? "completed" : isUnlocked ? "" : "locked";
            const statusText = isCompleted
              ? `✓ ${tr.dashboard.completed}`
              : isUnlocked
              ? tr.dashboard.startLesson
              : `🔒 ${tr.dashboard.lockedLesson}`;

            return `
              <div class="lesson-card ${cardClass}">
                <div>
                  <div class="lesson-top">
                    <div class="lesson-title">${escapeHtml(lesson.title[state.lang])}</div>
                    <span class="lesson-xp">+${lesson.xpReward} XP</span>
                  </div>
                  <p class="lesson-status" style="margin-top:6px;">${escapeHtml(statusText)}</p>
                </div>
                <button
                  class="btn ${isCompleted ? "btn-secondary" : "btn-primary"} btn-full"
                  data-start-lesson="${lesson.id}"
                  ${!isUnlocked ? "disabled" : ""}
                >
                  ${escapeHtml(isCompleted ? tr.dashboard.reviewLesson : tr.dashboard.startLesson)}
                </button>
              </div>
            `;
          })
          .join("");

        return `
          <div class="unit-card">
            <div class="unit-header">
              <div>
                <div class="unit-meta-row">
                  <span class="unit-badge">${escapeHtml(tr.dashboard.unitPrefix)} ${uIdx + 1}</span>
                  ${levelLabel ? `<span class="level-pill level-${escapeHtml(unit.level)}">${escapeHtml(levelLabel)}</span>` : ""}
                </div>
                <h3 class="unit-title">${escapeHtml(unit.title[state.lang])}</h3>
              </div>
            </div>
            <div class="lessons-grid">${lessonsHtml}</div>
          </div>
        `;
      })
      .join("");

    return `
      ${renderStatsStrip(user)}
      <div class="course-banner">
        <div class="course-banner-left">
          <div class="course-flag-lg">${course.flag}</div>
          <div>
            <h2>${escapeHtml(course.name[state.lang])}</h2>
            <p>${escapeHtml(course.description[state.lang])}</p>
          </div>
        </div>
        <div class="course-progress-wrap">
          <div class="progress-meta">
            <span>${escapeHtml(tr.dashboard.progressLabel)}</span>
            <span>${completedInCourse} / ${allLessons.length} (${pct}%)</span>
          </div>
          <div class="progress-bar">
            <div class="progress-fill" style="width:${pct}%"></div>
          </div>
        </div>
        <button class="btn btn-secondary" data-nav="courses">${escapeHtml(tr.dashboard.changeCourse)}</button>
      </div>
      <div class="units-list">
        ${unitsHtml}
        <div class="advanced-teaser">
          <span>🎓 ${escapeHtml(tr.dashboard.advancedTeaser)}</span>
          <span class="level-pill">C1</span>
        </div>
      </div>
    `;
  }

  function renderCoursesView(user) {
    const tr = t();
    const COURSE_BG = {
      english: "assets/bg-english.jpg",
      german: "assets/bg-german.jpg",
      russian: "assets/bg-russian.svg",
      korean: "assets/bg-korean.svg",
      french: "assets/bg-french.svg",
      turkish: "assets/bg-turkish.svg"
    };
    return `
      <div class="section-header">
        <h2>${escapeHtml(tr.dashboard.selectCourseTitle)}</h2>
        <p>${escapeHtml(tr.dashboard.selectCourseSub)}</p>
      </div>
      <div class="courses-grid">
        ${COURSES.map((c) => {
          const total = c.units.reduce((acc, u) => acc + u.lessons.length, 0);
          const isActive = user.activeCourseId === c.id;
          const bgUrl = COURSE_BG[c.id] || "";
          return `
            <div class="course-card ${isActive ? "active" : ""}" data-select-course="${c.id}" style="background-image: url('${bgUrl}');">
              <div>
                <div class="course-card-head">
                  <span class="course-flag">${c.flag}</span>
                  ${isActive ? `<span class="active-pill">${escapeHtml(tr.dashboard.activeBadge)}</span>` : ""}
                </div>
                <h3 style="margin-top:14px; font-size:1.2rem;">${escapeHtml(c.name[state.lang])}</h3>
                <p class="course-desc-text">${escapeHtml(c.description[state.lang])}</p>
              </div>
              <div class="course-lessons-link">
                ${total} ${escapeHtml(tr.dashboard.lessonsCount)} →
              </div>
            </div>
          `;
        }).join("")}
      </div>
    `;
  }

  function getBadgeProgress(badge, user) {
    const u = { ...user, streak: getActiveStreak(user) };
    if (badge.id === "first_step") return { cur: Math.min(u.completedLessons.length, 1), max: 1, tier: "bronze" };
    if (badge.id === "streak_3") return { cur: Math.min(u.streak, 3), max: 3, tier: "silver" };
    if (badge.id === "xp_50") return { cur: Math.min(u.xp || 0, 50), max: 50, tier: "bronze" };
    if (badge.id === "perfect_score") return { cur: Math.min(u.perfectLessons || 0, 1), max: 1, tier: "silver" };
    if (badge.id === "level_up_b1_b2") {
      const done = u.completedLessons.some((id) => id.includes("-u3-") || id.includes("-u4-")) ? 1 : 0;
      return { cur: done, max: 1, tier: "gold" };
    }
    if (badge.id === "polyglot") {
      const langs = new Set(u.completedLessons.map((id) => id.split("-")[0]));
      return { cur: Math.min(langs.size, 2), max: 2, tier: "silver" };
    }
    if (badge.id === "scholar") return { cur: Math.min(u.completedLessons.length, 5), max: 5, tier: "gold" };
    return { cur: badge.check(u) ? 1 : 0, max: 1, tier: "bronze" };
  }

  function renderBadgesView(user) {
    const tr = t();
    const userForCheck = { ...user, streak: getActiveStreak(user) };

    return `
      <div class="section-header">
        <h2>${escapeHtml(tr.badges.title)}</h2>
        <p>${escapeHtml(tr.badges.subtitle)}</p>
      </div>
      <div class="badges-grid">
        ${BADGES.map((b) => {
          const unlocked = b.check(userForCheck);
          const prog = getBadgeProgress(b, user);
          const pct = Math.round((prog.cur / prog.max) * 100);
          const tierLabel = prog.tier === "gold" ? "🥇 Gold" : prog.tier === "silver" ? "🥈 Silver" : "🥉 Bronze";
          return `
            <div class="badge-card ${unlocked ? "unlocked" : "locked"}">
              <div class="badge-icon">${b.icon}</div>
              <div style="flex:1;">
                <div class="badge-title">
                  ${escapeHtml(b.title[state.lang])}
                  <span class="tier-pill tier-${prog.tier}">${tierLabel}</span>
                </div>
                <div class="badge-desc">${escapeHtml(b.desc[state.lang])}</div>
                <div class="badge-progress-wrap">
                  <div class="badge-progress-meta">
                    <span>${unlocked ? `✓ ${escapeHtml(tr.badges.unlocked)}` : `🔒 ${escapeHtml(tr.badges.locked)}`}</span>
                    <span>${prog.cur} / ${prog.max}</span>
                  </div>
                  <div class="badge-progress-bar">
                    <div class="badge-progress-fill" style="width:${pct}%"></div>
                  </div>
                </div>
              </div>
            </div>
          `;
        }).join("")}
      </div>
    `;
  }

  function renderProfileView(user) {
    const tr = t();
    const initial = (user.name || "A").charAt(0).toUpperCase();
    return `
      <div class="profile-card">
        <div class="profile-head">
          <div class="avatar-circle">${escapeHtml(initial)}</div>
          <div>
            <h2 style="font-size:1.25rem;">${escapeHtml(user.name)}</h2>
            <p style="color:var(--text-muted); font-size:0.9rem;">${escapeHtml(user.email)}</p>
          </div>
        </div>
        <div class="profile-rows">
          <div class="profile-row">
            <span>${escapeHtml(tr.profile.memberSince)}</span>
            <strong>${escapeHtml(user.createdAt || todayStr())}</strong>
          </div>
          <div class="profile-row">
            <span>${escapeHtml(tr.profile.completedLessons)}</span>
            <strong>${user.completedLessons.length}</strong>
          </div>
          <div class="profile-row">
            <span>${escapeHtml(tr.profile.currentStreak)}</span>
            <strong>🔥 ${getActiveStreak(user)} ${escapeHtml(tr.stats.days)}</strong>
          </div>
          <div class="profile-row">
            <span>${escapeHtml(tr.profile.totalXp)}</span>
            <strong>⚡ ${user.xp || 0} XP</strong>
          </div>
          <div class="profile-row">
            <span>${escapeHtml(tr.profile.interfaceLang)}</span>
            ${renderLangSwitch()}
          </div>
        </div>
        <button class="btn btn-danger-outline" id="reset-progress-btn">${escapeHtml(tr.profile.resetProgress)}</button>
      </div>
    `;
  }

  function startLesson(lessonId, options = {}) {
    const isGuest = Boolean(options.isGuest);
    const user = isGuest ? null : getCurrentUser();
    if (!isGuest && !user) return;

    const courseId = isGuest ? (options.courseId || "english") : user.activeCourseId;
    const course = COURSES.find((c) => c.id === courseId) || COURSES[0];
    let foundLesson = null;
    for (const u of course.units) {
      const l = u.lessons.find((item) => item.id === lessonId);
      if (l) {
        foundLesson = l;
        break;
      }
    }
    if (!foundLesson) return;

    state.activeLesson = {
      isGuest,
      courseId: course.id,
      speechLang: course.speechLang,
      lesson: foundLesson,
      queue: foundLesson.exercises.map((ex) => ({ ex, isReview: false })),
      index: 0,
      hearts: isGuest ? 5 : (user.hearts > 0 ? user.hearts : 5),
      mistakes: 0,
      finished: false,
      outOfHearts: false,
      showGuide: Boolean(foundLesson.guide),
      showVocabModal: false,
      guideMode: "flashcard",
      cardIndex: 0,
      cardFlipped: false,
      learnedVocab: [],
      newlyUnlockedBadges: []
    };
    initExerciseState();
    render();
  }

  function initExerciseState() {
    const al = state.activeLesson;
    if (!al) return;
    const item = al.queue[al.index];
    const ex = item ? item.ex : null;
    al.answered = false;
    al.isCorrect = false;
    al.correctDisplay = "";
    al.selectedOption = null;
    al.builderIndices = [];
    al.inputVal = "";

    if (ex && ex.type === "match") {
      al.matchState = {
        leftOrder: shuffleArray(ex.pairs.map((p, i) => ({ idx: i, text: p.left }))),
        rightOrder: shuffleArray(ex.pairs.map((p, i) => ({ idx: i, text: p.right[state.lang] }))),
        selectedLeft: null,
        selectedRight: null,
        matchedIds: [],
        wrongFlash: false
      };
    } else {
      al.matchState = null;
    }
  }

  function renderGuideContent(guide, interactive = false) {
    const tr = t();
    const al = state.activeLesson;
    const vocabList = guide.vocab || [];
    const learnedCount = al ? al.learnedVocab.length : 0;

    let bodyHtml = "";
    if (interactive && al && al.guideMode === "flashcard" && vocabList.length > 0) {
      const idx = Math.min(al.cardIndex, vocabList.length - 1);
      const card = vocabList[idx];
      const isLearned = al.learnedVocab.includes(idx);
      bodyHtml = `
        <div class="flashcard-stage">
          <div class="flashcard ${al.cardFlipped ? "flipped" : ""}" id="flashcard-el">
            <div class="flashcard-visual">${escapeHtml(card.visual || "📘")}</div>
            <div class="flashcard-term">${escapeHtml(card.term)}</div>
            ${
              al.cardFlipped
                ? `
              <div class="flashcard-meaning">${escapeHtml(card.meaning[state.lang])}</div>
              ${card.note ? `<div class="vocab-note" style="margin-top:6px;">${escapeHtml(card.note[state.lang])}</div>` : ""}
            `
                : `<div class="flashcard-hint">${escapeHtml(tr.lesson.tapToFlip)}</div>`
            }
          </div>
        </div>
        <div class="flashcard-controls">
          <button class="btn btn-secondary" id="card-prev-btn" ${idx === 0 ? "disabled" : ""}>← ${escapeHtml(tr.lesson.prevCard)}</button>
          <div style="display:flex; gap:8px;">
            <button class="btn btn-secondary" data-speak-term="${escapeHtml(card.term)}">🔊</button>
            <button class="btn ${isLearned ? "btn-primary" : "btn-secondary"}" id="card-learn-btn">
              ${isLearned ? "✓ " : ""}${escapeHtml(tr.lesson.markLearned)}
            </button>
          </div>
          <button class="btn btn-secondary" id="card-next-btn" ${idx >= vocabList.length - 1 ? "disabled" : ""}>${escapeHtml(tr.lesson.nextCard)} →</button>
        </div>
      `;
    } else {
      bodyHtml = `
        <div class="vocab-grid">
          ${vocabList
            .map((v, i) => {
              const isLearned = al && al.learnedVocab.includes(i);
              return `
              <div class="vocab-card ${isLearned ? "learned" : ""}">
                <div style="display:flex; gap:12px; align-items:flex-start;">
                  <div class="vocab-visual-badge">${escapeHtml(v.visual || "📘")}</div>
                  <div>
                    <div class="vocab-term">${escapeHtml(v.term)}</div>
                    <div class="vocab-meaning">${escapeHtml(v.meaning[state.lang])}</div>
                    ${v.note ? `<div class="vocab-note">${escapeHtml(v.note[state.lang])}</div>` : ""}
                  </div>
                </div>
                <div style="display:flex; flex-direction:column; gap:6px;">
                  <button class="vocab-speak-mini" data-speak-term="${escapeHtml(v.term)}" title="${escapeHtml(tr.lesson.listen)}">🔊</button>
                  ${interactive ? `<button class="vocab-speak-mini" data-toggle-vocab="${i}" title="${escapeHtml(tr.lesson.markLearned)}">${isLearned ? "✓" : "○"}</button>` : ""}
                </div>
              </div>
            `;
            })
            .join("")}
        </div>
      `;
    }

    const toolbar = interactive && al
      ? `
        <div class="guide-toolbar">
          <div class="tabs" style="margin-bottom:0; width:auto;">
            <button class="tab-btn ${al.guideMode === "flashcard" ? "active" : ""}" data-guide-mode="flashcard">🃏 ${escapeHtml(tr.lesson.flashcardMode)}</button>
            <button class="tab-btn ${al.guideMode === "list" ? "active" : ""}" data-guide-mode="list">📋 ${escapeHtml(tr.lesson.listMode)}</button>
          </div>
          <span class="level-pill">${escapeHtml(tr.lesson.vocabProgress)}: ${learnedCount} / ${vocabList.length}</span>
        </div>
      `
      : "";

    return `
      ${toolbar}
      ${bodyHtml}
      ${
        guide.tip
          ? `
        <div class="tip-box">
          <div class="tip-box-label">💡 ${escapeHtml(tr.lesson.tipLabel)}</div>
          <p>${escapeHtml(guide.tip[state.lang])}</p>
        </div>
      `
          : ""
      }
    `;
  }

  function renderLessonPlayer() {
    const tr = t();
    const al = state.activeLesson;

    if (al.showGuide && al.lesson.guide) {
      return `
        <div class="lesson-screen">
          <div class="lesson-header">
            <button class="nav-btn" id="exit-lesson-btn">✕ ${escapeHtml(tr.lesson.exit)}</button>
            <div style="flex:1; font-weight:700; font-size:0.98rem;">${escapeHtml(al.lesson.title[state.lang])}</div>
            ${renderUtilityButtons()}
            <div class="hearts-pill">❤️ ${al.hearts}</div>
          </div>
          <div class="lesson-body">
            <div class="guide-wrap anim-pop">
              <div class="guide-header">
                <h2>📖 ${escapeHtml(tr.lesson.guideTitle)}</h2>
                <p>${escapeHtml(tr.lesson.guideSub)}</p>
              </div>
              ${renderGuideContent(al.lesson.guide, true)}
              <button class="btn btn-primary btn-full" id="start-practice-btn">${escapeHtml(tr.lesson.startPractice)} →</button>
            </div>
          </div>
        </div>
      `;
    }

    if (al.outOfHearts) {
      return `
        <div class="lesson-screen">
          <div class="lesson-body">
            <div class="lesson-summary anim-shake">
              <div class="summary-icon">💔</div>
              <h2 style="margin-bottom:8px;">${escapeHtml(tr.lesson.noHeartsTitle)}</h2>
              <p style="color:var(--text-muted); margin-bottom:24px;">${escapeHtml(tr.lesson.noHeartsSub)}</p>
              <div style="display:flex; flex-direction:column; gap:10px;">
                <button class="btn btn-primary btn-full" id="restore-hearts-btn">${escapeHtml(tr.lesson.restoreHearts)}</button>
                <button class="btn btn-secondary btn-full" id="exit-lesson-btn">${escapeHtml(tr.lesson.backToDashboard)}</button>
              </div>
            </div>
          </div>
        </div>
      `;
    }

    if (al.finished) {
      const total = al.lesson.exercises.length;
      const accuracy = Math.max(0, Math.round(((total - Math.min(al.mistakes, total)) / total) * 100));
      return `
        <div class="lesson-screen">
          <div class="lesson-body">
            <div class="lesson-summary anim-pop">
              <div class="summary-icon">🎉</div>
              <h2 style="margin-bottom:8px;">${escapeHtml(tr.lesson.completeTitle)}</h2>
              <p style="color:var(--text-muted);">${escapeHtml(al.mistakes === 0 ? tr.lesson.perfectLesson : tr.lesson.completeSub)}</p>
              <div class="summary-stats">
                <div class="summary-box">
                  <strong>+${al.lesson.xpReward} XP</strong>
                  <span>${escapeHtml(tr.lesson.earnedXp)}</span>
                </div>
                <div class="summary-box">
                  <strong>${accuracy}%</strong>
                  <span>${escapeHtml(tr.lesson.accuracy)}</span>
                </div>
              </div>
              ${
                al.newlyUnlockedBadges && al.newlyUnlockedBadges.length > 0
                  ? `
                <div class="unlocked-badges-box">
                  <h4>🏆 ${escapeHtml(tr.lesson.newBadgesTitle)}</h4>
                  <div>
                    ${al.newlyUnlockedBadges
                      .map((b) => `<span class="unlocked-badge-chip">${b.icon} ${escapeHtml(b.title[state.lang])}</span>`)
                      .join("")}
                  </div>
                </div>
              `
                  : ""
              }
              ${
                al.isGuest
                  ? `
                <p style="font-size:0.9rem; font-weight:600; color:var(--primary-hover); margin-bottom:14px;">
                  ${escapeHtml(tr.lesson.guestSavePrompt)}
                </p>
                <div style="display:flex; flex-direction:column; gap:10px;">
                  <button class="btn btn-primary btn-full" id="guest-register-btn">${escapeHtml(tr.lesson.guestRegisterBtn)}</button>
                  <button class="btn btn-secondary btn-full" id="exit-lesson-btn">${escapeHtml(tr.lesson.exit)}</button>
                </div>
              `
                  : `
                <p style="font-size:0.9rem; font-weight:600; color:var(--accent-amber); margin-bottom:20px;">
                  🔥 ${escapeHtml(tr.lesson.streakUpdated)}
                </p>
                <button class="btn btn-primary btn-full" id="exit-lesson-btn">${escapeHtml(tr.lesson.continue)}</button>
              `
              }
            </div>
          </div>
        </div>
      `;
    }

    const currentItem = al.queue[al.index];
    const ex = currentItem.ex;
    const progressPct = Math.round((al.index / al.queue.length) * 100);
    const defaultVisual = ex.type === "match" ? "🔗" : ex.type === "builder" ? "🧩" : ex.type === "input" ? "✍️" : "💬";
    const stepVisual = ex.visual || defaultVisual;

    let exerciseHtml = "";
    if (ex.type === "choice") {
      exerciseHtml = `
        <div class="exercise-prompt-row">
          <div class="exercise-prompt">${escapeHtml(ex.prompt[state.lang])}</div>
          ${ex.speak ? `<button class="speak-btn" id="speak-btn">🔊 ${escapeHtml(tr.lesson.listen)}</button>` : ""}
        </div>
        <div class="options-list">
          ${ex.options
            .map(
              (opt, idx) => `
              <button class="option-btn ${al.selectedOption === idx ? "selected" : ""}" data-opt="${idx}" ${al.answered ? "disabled" : ""}>
                <span class="kbd-hint">${idx + 1}</span>${escapeHtml(opt[state.lang])}
              </button>
            `
            )
            .join("")}
        </div>
      `;
    } else if (ex.type === "builder") {
      const selectedWords = al.builderIndices.map((idx) => ({ idx, word: ex.words[idx] }));
      exerciseHtml = `
        <div class="exercise-prompt-row">
          <div class="exercise-prompt">${escapeHtml(ex.prompt[state.lang])}</div>
          ${ex.speak ? `<button class="speak-btn" id="speak-btn">🔊 ${escapeHtml(tr.lesson.listen)}</button>` : ""}
        </div>
        <p style="font-size:0.86rem; color:var(--text-muted); margin-bottom:10px;">${escapeHtml(tr.lesson.tapWords)}</p>
        <div class="builder-answer-box">
          ${selectedWords
            .map(
              (item, pos) =>
                `<button class="word-chip" data-remove-builder="${pos}" ${al.answered ? "disabled" : ""}>${escapeHtml(item.word)}</button>`
            )
            .join("")}
        </div>
        <div class="builder-bank">
          ${ex.words
            .map((w, idx) => {
              const used = al.builderIndices.includes(idx);
              return `<button class="word-chip ${used ? "used" : ""}" data-add-builder="${idx}" ${used || al.answered ? "disabled" : ""}>${escapeHtml(w)}</button>`;
            })
            .join("")}
        </div>
      `;
    } else if (ex.type === "match") {
      const ms = al.matchState;
      exerciseHtml = `
        <div class="exercise-prompt-row">
          <div class="exercise-prompt">${escapeHtml(tr.lesson.matchInstruction)}</div>
        </div>
        <div class="match-grid">
          <div class="match-col">
            ${ms.leftOrder
              .map((item) => {
                const isMatched = ms.matchedIds.includes(item.idx);
                const isSel = ms.selectedLeft === item.idx;
                const cls = isMatched ? "matched" : isSel ? (ms.wrongFlash ? "wrong" : "selected") : "";
                return `<button class="match-item ${cls}" data-match-left="${item.idx}" ${isMatched ? "disabled" : ""}>${escapeHtml(item.text)}</button>`;
              })
              .join("")}
          </div>
          <div class="match-col">
            ${ms.rightOrder
              .map((item) => {
                const isMatched = ms.matchedIds.includes(item.idx);
                const isSel = ms.selectedRight === item.idx;
                const cls = isMatched ? "matched" : isSel ? (ms.wrongFlash ? "wrong" : "selected") : "";
                return `<button class="match-item ${cls}" data-match-right="${item.idx}" ${isMatched ? "disabled" : ""}>${escapeHtml(item.text)}</button>`;
              })
              .join("")}
          </div>
        </div>
      `;
    } else if (ex.type === "input") {
      exerciseHtml = `
        <div class="exercise-prompt-row">
          <div class="exercise-prompt">${escapeHtml(ex.prompt[state.lang])}</div>
          ${ex.speak ? `<button class="speak-btn" id="speak-btn">🔊 ${escapeHtml(tr.lesson.listen)}</button>` : ""}
        </div>
        <input
          id="lesson-input"
          class="form-control"
          type="text"
          value="${escapeHtml(al.inputVal)}"
          placeholder="${escapeHtml(tr.lesson.typeAnswer)}"
          ${al.answered ? "disabled" : ""}
          autocomplete="off"
        />
      `;
    }

    const canCheck =
      (ex.type === "choice" && al.selectedOption !== null) ||
      (ex.type === "builder" && al.builderIndices.length > 0) ||
      (ex.type === "input" && al.inputVal.trim().length > 0);

    const footerClass = al.answered ? (al.isCorrect ? "correct" : "wrong anim-shake") : "";

    return `
      <div class="lesson-screen">
        <div class="lesson-header">
          <button class="nav-btn" id="exit-lesson-btn">✕ ${escapeHtml(tr.lesson.exit)}</button>
          <div class="lesson-progress-bar">
            <div class="lesson-progress-fill" style="width:${progressPct}%"></div>
          </div>
          ${al.lesson.guide ? `<button class="nav-btn" id="open-vocab-btn">📖 ${escapeHtml(tr.lesson.vocabBtn)}</button>` : ""}
          ${renderUtilityButtons()}
          <div class="hearts-pill">❤️ ${al.hearts}</div>
        </div>

        <div class="lesson-body">
          ${currentItem.isReview ? `<div class="mistake-pill">🔁 ${escapeHtml(tr.lesson.mistakeReviewBadge)}</div>` : ""}
          <div class="exercise-visual-banner anim-pop">${escapeHtml(stepVisual)}</div>
          ${exerciseHtml}
        </div>

        ${
          al.showVocabModal && al.lesson.guide
            ? `
          <div class="vocab-modal-backdrop" id="vocab-modal-backdrop">
            <div class="vocab-modal anim-pop">
              <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:16px;">
                <h3 style="font-size:1.15rem;">📖 ${escapeHtml(tr.lesson.guideTitle)}</h3>
                <button class="nav-btn" id="close-vocab-btn">✕ ${escapeHtml(tr.lesson.closeVocab)}</button>
              </div>
              ${renderGuideContent(al.lesson.guide, true)}
            </div>
          </div>
        `
            : ""
        }

        <div class="lesson-footer ${footerClass}">
          <div class="lesson-footer-inner">
            <div>
              ${
                al.answered
                  ? `<div class="feedback-msg ${al.isCorrect ? "correct" : "wrong"}">
                      ${
                        al.isCorrect
                          ? `✓ ${escapeHtml(tr.lesson.correctTitle)}`
                          : `✕ ${escapeHtml(tr.lesson.wrongTitle)} ${escapeHtml(al.correctDisplay)}`
                      }
                    </div>`
                  : ""
              }
            </div>
            <div>
              ${
                al.answered
                  ? `<button class="btn btn-primary" id="next-exercise-btn">${escapeHtml(tr.lesson.continue)}</button>`
                  : ex.type === "match"
                  ? ""
                  : `<button class="btn btn-primary" id="check-exercise-btn" ${!canCheck ? "disabled" : ""}>${escapeHtml(tr.lesson.check)}</button>`
              }
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function checkCurrentExercise() {
    const al = state.activeLesson;
    if (!al || al.answered) return;
    const item = al.queue[al.index];
    const ex = item.ex;
    let correct = false;
    let display = "";

    if (ex.type === "choice") {
      correct = al.selectedOption === ex.answerIndex;
      display = ex.options[ex.answerIndex][state.lang];
    } else if (ex.type === "builder") {
      const built = al.builderIndices.map((idx) => ex.words[idx]);
      correct = built.join(" ") === ex.answer.join(" ");
      display = ex.answer.join(" ");
    } else if (ex.type === "input") {
      const norm = al.inputVal.trim().toLowerCase();
      correct = ex.accepted.some((a) => a.toLowerCase() === norm);
      display = ex.accepted[0];
    }

    al.answered = true;
    al.isCorrect = correct;
    al.correctDisplay = display;

    if (correct) {
      playSound("correct");
    } else {
      playSound("wrong");
      al.mistakes += 1;
      al.hearts = Math.max(0, al.hearts - 1);
      if (!al.isGuest) {
        updateCurrentUser((u) => {
          u.hearts = al.hearts;
        });
      }
      if (al.hearts === 0) {
        al.outOfHearts = true;
      } else {
        // Queue missed exercise for Mistake Review at the end of the lesson
        al.queue.push({ ex, isReview: true });
      }
    }
    render();
  }

  function advanceExercise() {
    const al = state.activeLesson;
    if (!al) return;
    if (al.index + 1 < al.queue.length) {
      al.index += 1;
      initExerciseState();
      render();
    } else {
      al.finished = true;
      completeLessonRecord(al);
      playSound("complete");
      launchConfetti();
      render();
    }
  }

  function completeLessonRecord(al) {
    if (al.isGuest) {
      state.pendingGuestReward = {
        xp: al.lesson.xpReward,
        lessonId: al.lesson.id,
        perfect: al.mistakes === 0
      };
      return;
    }

    const beforeUser = getCurrentUser();
    const beforeCheck = beforeUser ? { ...beforeUser, streak: getActiveStreak(beforeUser) } : null;
    const beforeUnlocked = beforeCheck ? new Set(BADGES.filter((b) => b.check(beforeCheck)).map((b) => b.id)) : new Set();

    const today = todayStr();
    const yest = yesterdayStr();
    updateCurrentUser((u) => {
      u.xp = (u.xp || 0) + al.lesson.xpReward;
      if (!u.completedLessons.includes(al.lesson.id)) {
        u.completedLessons.push(al.lesson.id);
      }
      if (al.mistakes === 0) {
        u.perfectLessons = (u.perfectLessons || 0) + 1;
      }
      if (u.lastActiveDate !== today) {
        if (u.lastActiveDate === yest) {
          u.streak = (u.streak || 0) + 1;
        } else {
          u.streak = 1;
        }
        u.lastActiveDate = today;
      }
      u.hearts = Math.max(u.hearts || 0, 5);
    });

    const afterUser = getCurrentUser();
    const afterCheck = afterUser ? { ...afterUser, streak: getActiveStreak(afterUser) } : null;
    if (afterCheck) {
      al.newlyUnlockedBadges = BADGES.filter((b) => b.check(afterCheck) && !beforeUnlocked.has(b.id));
    }
  }

  function bindEvents() {
    document.querySelectorAll("[data-lang]").forEach((btn) => {
      btn.addEventListener("click", () => setLang(btn.getAttribute("data-lang")));
    });

    const themeBtn = document.getElementById("theme-toggle-btn");
    if (themeBtn) themeBtn.addEventListener("click", toggleTheme);

    const soundBtn = document.getElementById("sound-toggle-btn");
    if (soundBtn) soundBtn.addEventListener("click", toggleSound);

    document.querySelectorAll("[data-auth-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.authTab = btn.getAttribute("data-auth-tab");
        state.authError = "";
        render();
      });
    });

    const guestTrialBtn = document.getElementById("guest-trial-btn");
    if (guestTrialBtn) {
      guestTrialBtn.addEventListener("click", () => {
        startLesson("en-u1-l1", { isGuest: true, courseId: "english" });
      });
    }

    const guestRegisterBtn = document.getElementById("guest-register-btn");
    if (guestRegisterBtn) {
      guestRegisterBtn.addEventListener("click", () => {
        state.activeLesson = null;
        state.authTab = "register";
        state.authError = "";
        render();
      });
    }

    const authForm = document.getElementById("auth-form");
    if (authForm) {
      authForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const tr = t();
        const email = (document.getElementById("auth-email").value || "").trim().toLowerCase();
        const password = document.getElementById("auth-password").value || "";
        const users = getUsers();

        if (!email.includes("@")) {
          state.authError = tr.auth.errEmail;
          render();
          return;
        }
        if (password.length < 4) {
          state.authError = tr.auth.errPassword;
          render();
          return;
        }

        if (state.authTab === "register") {
          const name = (document.getElementById("auth-name").value || "").trim();
          if (!name) {
            state.authError = tr.auth.errName;
            render();
            return;
          }
          if (users[email]) {
            state.authError = tr.auth.errExists;
            render();
            return;
          }
          const reward = state.pendingGuestReward;
          users[email] = {
            name,
            email,
            password,
            createdAt: todayStr(),
            activeCourseId: "english",
            xp: reward ? reward.xp : 0,
            streak: reward ? 1 : 0,
            lastActiveDate: reward ? todayStr() : null,
            hearts: 5,
            completedLessons: reward ? [reward.lessonId] : [],
            perfectLessons: reward && reward.perfect ? 1 : 0
          };
          state.pendingGuestReward = null;
          saveUsers(users);
          localStorage.setItem(STORAGE_SESSION, email);
          state.authError = "";
          state.view = "learn";
          render();
        } else {
          const existing = users[email];
          if (!existing || existing.password !== password) {
            state.authError = tr.auth.errNotFound;
            render();
            return;
          }
          localStorage.setItem(STORAGE_SESSION, email);
          state.authError = "";
          state.view = "learn";
          render();
        }
      });
    }

    document.querySelectorAll("[data-nav]").forEach((el) => {
      el.addEventListener("click", () => {
        state.view = el.getAttribute("data-nav");
        render();
      });
    });

    const logoutBtn = document.getElementById("logout-btn");
    if (logoutBtn) {
      logoutBtn.addEventListener("click", () => {
        localStorage.removeItem(STORAGE_SESSION);
        state.activeLesson = null;
        render();
      });
    }

    document.querySelectorAll("[data-select-course]").forEach((card) => {
      card.addEventListener("click", () => {
        const courseId = card.getAttribute("data-select-course");
        updateCurrentUser((u) => {
          u.activeCourseId = courseId;
        });
        state.view = "learn";
        render();
      });
    });

    document.querySelectorAll("[data-start-lesson]").forEach((btn) => {
      btn.addEventListener("click", () => {
        startLesson(btn.getAttribute("data-start-lesson"));
      });
    });

    const resetBtn = document.getElementById("reset-progress-btn");
    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        if (window.confirm(t().profile.resetConfirm)) {
          updateCurrentUser((u) => {
            u.xp = 0;
            u.streak = 0;
            u.lastActiveDate = null;
            u.hearts = 5;
            u.completedLessons = [];
            u.perfectLessons = 0;
          });
          render();
        }
      });
    }

    const exitLessonBtn = document.getElementById("exit-lesson-btn");
    if (exitLessonBtn) {
      exitLessonBtn.addEventListener("click", () => {
        state.activeLesson = null;
        render();
      });
    }

    const restoreBtn = document.getElementById("restore-hearts-btn");
    if (restoreBtn) {
      restoreBtn.addEventListener("click", () => {
        if (state.activeLesson && !state.activeLesson.isGuest) {
          updateCurrentUser((u) => {
            u.hearts = 5;
          });
        }
        if (state.activeLesson) {
          state.activeLesson.hearts = 5;
          state.activeLesson.outOfHearts = false;
          state.activeLesson.answered = false;
        }
        render();
      });
    }

    document.querySelectorAll("[data-guide-mode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (state.activeLesson) {
          state.activeLesson.guideMode = btn.getAttribute("data-guide-mode");
          render();
        }
      });
    });

    const flashcardEl = document.getElementById("flashcard-el");
    if (flashcardEl && state.activeLesson) {
      flashcardEl.addEventListener("click", () => {
        state.activeLesson.cardFlipped = !state.activeLesson.cardFlipped;
        render();
      });
    }

    const cardPrevBtn = document.getElementById("card-prev-btn");
    if (cardPrevBtn && state.activeLesson) {
      cardPrevBtn.addEventListener("click", () => {
        if (state.activeLesson.cardIndex > 0) {
          state.activeLesson.cardIndex -= 1;
          state.activeLesson.cardFlipped = false;
          render();
        }
      });
    }

    const cardNextBtn = document.getElementById("card-next-btn");
    if (cardNextBtn && state.activeLesson) {
      cardNextBtn.addEventListener("click", () => {
        const len = state.activeLesson.lesson.guide.vocab.length;
        if (state.activeLesson.cardIndex < len - 1) {
          state.activeLesson.cardIndex += 1;
          state.activeLesson.cardFlipped = false;
          render();
        }
      });
    }

    const cardLearnBtn = document.getElementById("card-learn-btn");
    if (cardLearnBtn && state.activeLesson) {
      cardLearnBtn.addEventListener("click", () => {
        const idx = state.activeLesson.cardIndex;
        const list = state.activeLesson.learnedVocab;
        if (list.includes(idx)) {
          state.activeLesson.learnedVocab = list.filter((i) => i !== idx);
        } else {
          list.push(idx);
          playSound("correct");
        }
        render();
      });
    }

    document.querySelectorAll("[data-toggle-vocab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (!state.activeLesson) return;
        const idx = Number(btn.getAttribute("data-toggle-vocab"));
        const list = state.activeLesson.learnedVocab;
        if (list.includes(idx)) {
          state.activeLesson.learnedVocab = list.filter((i) => i !== idx);
        } else {
          list.push(idx);
          playSound("correct");
        }
        render();
      });
    });

    const speakBtn = document.getElementById("speak-btn");
    if (speakBtn && state.activeLesson) {
      const ex = state.activeLesson.queue[state.activeLesson.index].ex;
      speakBtn.addEventListener("click", () => speakText(ex.speak, state.activeLesson.speechLang));
    }

    document.querySelectorAll("[data-speak-term]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (state.activeLesson) {
          speakText(btn.getAttribute("data-speak-term"), state.activeLesson.speechLang);
        }
      });
    });

    const startPracticeBtn = document.getElementById("start-practice-btn");
    if (startPracticeBtn && state.activeLesson) {
      startPracticeBtn.addEventListener("click", () => {
        state.activeLesson.showGuide = false;
        render();
      });
    }

    const openVocabBtn = document.getElementById("open-vocab-btn");
    if (openVocabBtn && state.activeLesson) {
      openVocabBtn.addEventListener("click", () => {
        state.activeLesson.showVocabModal = true;
        render();
      });
    }

    const closeVocabBtn = document.getElementById("close-vocab-btn");
    if (closeVocabBtn && state.activeLesson) {
      closeVocabBtn.addEventListener("click", () => {
        state.activeLesson.showVocabModal = false;
        render();
      });
    }

    document.querySelectorAll("[data-opt]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.activeLesson.selectedOption = Number(btn.getAttribute("data-opt"));
        render();
      });
    });

    document.querySelectorAll("[data-add-builder]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.getAttribute("data-add-builder"));
        if (!state.activeLesson.builderIndices.includes(idx)) {
          state.activeLesson.builderIndices.push(idx);
          render();
        }
      });
    });

    document.querySelectorAll("[data-remove-builder]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const pos = Number(btn.getAttribute("data-remove-builder"));
        state.activeLesson.builderIndices.splice(pos, 1);
        render();
      });
    });

    const lessonInput = document.getElementById("lesson-input");
    if (lessonInput) {
      lessonInput.focus();
      lessonInput.addEventListener("input", (e) => {
        state.activeLesson.inputVal = e.target.value;
        const checkBtn = document.getElementById("check-exercise-btn");
        if (checkBtn) {
          checkBtn.disabled = state.activeLesson.inputVal.trim().length === 0;
        }
      });
      lessonInput.addEventListener("keydown", (e) => {
        if (e.key === "Enter" && state.activeLesson.inputVal.trim().length > 0 && !state.activeLesson.answered) {
          e.preventDefault();
          checkCurrentExercise();
        }
      });
    }

    document.querySelectorAll("[data-match-left]").forEach((btn) => {
      btn.addEventListener("click", () => handleMatchClick("left", Number(btn.getAttribute("data-match-left"))));
    });
    document.querySelectorAll("[data-match-right]").forEach((btn) => {
      btn.addEventListener("click", () => handleMatchClick("right", Number(btn.getAttribute("data-match-right"))));
    });

    const checkBtn = document.getElementById("check-exercise-btn");
    if (checkBtn) {
      checkBtn.addEventListener("click", checkCurrentExercise);
    }

    const nextBtn = document.getElementById("next-exercise-btn");
    if (nextBtn) {
      nextBtn.addEventListener("click", advanceExercise);
    }
  }

  function handleMatchClick(side, idx) {
    const al = state.activeLesson;
    if (!al || !al.matchState) return;
    const ms = al.matchState;
    if (ms.matchedIds.includes(idx) || ms.wrongFlash) return;

    if (side === "left") {
      ms.selectedLeft = idx;
    } else {
      ms.selectedRight = idx;
    }

    if (ms.selectedLeft !== null && ms.selectedRight !== null) {
      if (ms.selectedLeft === ms.selectedRight) {
        ms.matchedIds.push(ms.selectedLeft);
        ms.selectedLeft = null;
        ms.selectedRight = null;
        playSound("correct");

        const totalPairs = al.queue[al.index].ex.pairs.length;
        if (ms.matchedIds.length === totalPairs) {
          al.answered = true;
          al.isCorrect = true;
        }
        render();
      } else {
        ms.wrongFlash = true;
        playSound("wrong");
        al.mistakes += 1;
        al.hearts = Math.max(0, al.hearts - 1);
        if (!al.isGuest) {
          updateCurrentUser((u) => {
            u.hearts = al.hearts;
          });
        }
        render();
        setTimeout(() => {
          if (!state.activeLesson) return;
          if (al.hearts === 0) {
            al.outOfHearts = true;
          } else if (al.matchState) {
            al.matchState.wrongFlash = false;
            al.matchState.selectedLeft = null;
            al.matchState.selectedRight = null;
          }
          render();
        }, 450);
      }
    } else {
      render();
    }
  }

  document.addEventListener("keydown", (e) => {
    const al = state.activeLesson;
    if (!al || al.showGuide || al.showVocabModal || al.finished || al.outOfHearts) return;
    const item = al.queue[al.index];
    if (!item) return;
    const ex = item.ex;

    if (ex.type === "choice" && !al.answered && ["1", "2", "3", "4"].includes(e.key)) {
      const idx = Number(e.key) - 1;
      if (idx < ex.options.length) {
        al.selectedOption = idx;
        render();
      }
    } else if (e.key === "Enter") {
      if (al.answered) {
        e.preventDefault();
        advanceExercise();
      } else if (ex.type === "choice" && al.selectedOption !== null) {
        e.preventDefault();
        checkCurrentExercise();
      } else if (ex.type === "builder" && al.builderIndices.length > 0) {
        e.preventDefault();
        checkCurrentExercise();
      }
    }
  });

  function render() {
    applyTheme();
    const root = document.getElementById("app");
    const user = getCurrentUser();

    if (state.activeLesson) {
      root.innerHTML = renderLessonPlayer();
      bindEvents();
      return;
    }

    if (!user) {
      root.innerHTML = renderAuth();
      bindEvents();
      return;
    }

    let content = "";
    if (state.view === "learn") content = renderLearnView(user);
    else if (state.view === "courses") content = renderCoursesView(user);
    else if (state.view === "badges") content = renderBadgesView(user);
    else if (state.view === "profile") content = renderProfileView(user);

    root.innerHTML = `
      ${renderTopbar(user)}
      <main class="main-container">${content}</main>
      ${renderMobileBottomNav()}
    `;
    bindEvents();
  }

  render();
})();
