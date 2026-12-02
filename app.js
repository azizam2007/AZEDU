(function () {
  const { I18N, COURSES, BADGES } = window.AZEDU;

  const STORAGE_USERS = "azedu_users_v1";
  const STORAGE_SESSION = "azedu_session_v1";
  const STORAGE_LANG = "azedu_lang_v1";

  const state = {
    lang: localStorage.getItem(STORAGE_LANG) || "uz",
    view: "learn", // learn | courses | badges | profile
    authTab: "login", // login | register
    authError: "",
    activeLesson: null // { courseId, lesson, index, hearts, mistakes, answered, isCorrect, selectedOption, builderIndices, matchState, inputVal, finished }
  };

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
          ${renderLangSwitch()}
        </div>

        <div class="auth-container">
          <div class="auth-card">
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
            ${renderLangSwitch()}
            <button class="nav-btn" id="logout-btn" title="${escapeHtml(tr.nav.logout)}">${escapeHtml(tr.nav.logout)}</button>
          </div>
        </div>
      </header>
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
    return `
      <div class="section-header">
        <h2>${escapeHtml(tr.dashboard.selectCourseTitle)}</h2>
        <p>${escapeHtml(tr.dashboard.selectCourseSub)}</p>
      </div>
      <div class="courses-grid">
        ${COURSES.map((c) => {
          const total = c.units.reduce((acc, u) => acc + u.lessons.length, 0);
          const isActive = user.activeCourseId === c.id;
          return `
            <div class="course-card ${isActive ? "active" : ""}" data-select-course="${c.id}">
              <div>
                <div class="course-card-head">
                  <span class="course-flag">${c.flag}</span>
                  ${isActive ? `<span class="active-pill">${escapeHtml(tr.dashboard.activeBadge)}</span>` : ""}
                </div>
                <h3 style="margin-top:14px; font-size:1.15rem;">${escapeHtml(c.name[state.lang])}</h3>
                <p style="margin-top:6px; font-size:0.9rem; color:var(--text-muted);">${escapeHtml(c.description[state.lang])}</p>
              </div>
              <div style="font-size:0.84rem; font-weight:600; color:var(--primary-hover);">
                ${total} ${escapeHtml(tr.dashboard.lessonsCount)} →
              </div>
            </div>
          `;
        }).join("")}
      </div>
    `;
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
          return `
            <div class="badge-card ${unlocked ? "unlocked" : "locked"}">
              <div class="badge-icon">${b.icon}</div>
              <div>
                <div class="badge-title">${escapeHtml(b.title[state.lang])}</div>
                <div class="badge-desc">${escapeHtml(b.desc[state.lang])}</div>
                <div class="badge-state">${escapeHtml(unlocked ? `✓ ${tr.badges.unlocked}` : `🔒 ${tr.badges.locked}`)}</div>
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

  function startLesson(lessonId) {
    const user = getCurrentUser();
    if (!user) return;
    const course = COURSES.find((c) => c.id === user.activeCourseId) || COURSES[0];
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
      courseId: course.id,
      speechLang: course.speechLang,
      lesson: foundLesson,
      index: 0,
      hearts: user.hearts > 0 ? user.hearts : 5,
      mistakes: 0,
      finished: false,
      outOfHearts: false
    };
    initExerciseState();
    render();
  }

  function initExerciseState() {
    const al = state.activeLesson;
    if (!al) return;
    const ex = al.lesson.exercises[al.index];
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

  function renderLessonPlayer() {
    const tr = t();
    const al = state.activeLesson;
    const exercises = al.lesson.exercises;

    if (al.outOfHearts) {
      return `
        <div class="lesson-screen">
          <div class="lesson-body">
            <div class="lesson-summary">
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
      const total = exercises.length;
      const accuracy = Math.max(0, Math.round(((total - Math.min(al.mistakes, total)) / total) * 100));
      return `
        <div class="lesson-screen">
          <div class="lesson-body">
            <div class="lesson-summary">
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
              <p style="font-size:0.9rem; font-weight:600; color:var(--accent-amber); margin-bottom:20px;">
                🔥 ${escapeHtml(tr.lesson.streakUpdated)}
              </p>
              <button class="btn btn-primary btn-full" id="exit-lesson-btn">${escapeHtml(tr.lesson.continue)}</button>
            </div>
          </div>
        </div>
      `;
    }

    const ex = exercises[al.index];
    const progressPct = Math.round((al.index / exercises.length) * 100);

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
                ${escapeHtml(opt[state.lang])}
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

    const footerClass = al.answered ? (al.isCorrect ? "correct" : "wrong") : "";

    return `
      <div class="lesson-screen">
        <div class="lesson-header">
          <button class="nav-btn" id="exit-lesson-btn">✕ ${escapeHtml(tr.lesson.exit)}</button>
          <div class="lesson-progress-bar">
            <div class="lesson-progress-fill" style="width:${progressPct}%"></div>
          </div>
          <div class="hearts-pill">❤️ ${al.hearts}</div>
        </div>

        <div class="lesson-body">${exerciseHtml}</div>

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
    const ex = al.lesson.exercises[al.index];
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

    if (!correct) {
      al.mistakes += 1;
      al.hearts = Math.max(0, al.hearts - 1);
      updateCurrentUser((u) => {
        u.hearts = al.hearts;
      });
      if (al.hearts === 0) {
        al.outOfHearts = true;
      }
    }
    render();
  }

  function advanceExercise() {
    const al = state.activeLesson;
    if (!al) return;
    if (al.index + 1 < al.lesson.exercises.length) {
      al.index += 1;
      initExerciseState();
      render();
    } else {
      al.finished = true;
      completeLessonRecord(al);
      render();
    }
  }

  function completeLessonRecord(al) {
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
  }

  function bindEvents() {
    document.querySelectorAll("[data-lang]").forEach((btn) => {
      btn.addEventListener("click", () => setLang(btn.getAttribute("data-lang")));
    });

    document.querySelectorAll("[data-auth-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.authTab = btn.getAttribute("data-auth-tab");
        state.authError = "";
        render();
      });
    });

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
          users[email] = {
            name,
            email,
            password,
            createdAt: todayStr(),
            activeCourseId: "english",
            xp: 0,
            streak: 0,
            lastActiveDate: null,
            hearts: 5,
            completedLessons: [],
            perfectLessons: 0
          };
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

    // Lesson player bindings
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
        updateCurrentUser((u) => {
          u.hearts = 5;
        });
        if (state.activeLesson) {
          state.activeLesson.hearts = 5;
          state.activeLesson.outOfHearts = false;
          state.activeLesson.answered = false;
        }
        render();
      });
    }

    const speakBtn = document.getElementById("speak-btn");
    if (speakBtn && state.activeLesson) {
      const ex = state.activeLesson.lesson.exercises[state.activeLesson.index];
      speakBtn.addEventListener("click", () => speakText(ex.speak, state.activeLesson.speechLang));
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

        const totalPairs = al.lesson.exercises[al.index].pairs.length;
        if (ms.matchedIds.length === totalPairs) {
          al.answered = true;
          al.isCorrect = true;
        }
        render();
      } else {
        ms.wrongFlash = true;
        al.mistakes += 1;
        al.hearts = Math.max(0, al.hearts - 1);
        updateCurrentUser((u) => {
          u.hearts = al.hearts;
        });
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

  function render() {
    const root = document.getElementById("app");
    const user = getCurrentUser();

    if (!user) {
      root.innerHTML = renderAuth();
      bindEvents();
      return;
    }

    if (state.activeLesson) {
      root.innerHTML = renderLessonPlayer();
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
    `;
    bindEvents();
  }

  render();
})();
