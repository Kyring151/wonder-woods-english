// 本地状态持久化（星星、已学词汇、家长设置、自定义 JSON 课程包）
window.WonderStorage = (function () {
  const KEYS = {
    SETTINGS: 'wonder_woods_settings_v1',
    PROGRESS: 'wonder_woods_progress_v1',
    CUSTOM_LESSONS: 'wonder_woods_custom_lessons_v1'
  };

  const DEFAULT_SETTINGS = {
    buddy: 'pip',            // 'pip' 小兔 | 'milo' 小狐狸
    ratio: 'enlightenment',  // 'enlightenment' | 'balanced' | 'immersion'
    zhVoiceURI: '',
    enVoiceURI: '',
    enRate: 0.88,
    pitch: 1.12,
    showWord: true,
    autoListen: false,
    sfxEnabled: true,
    timerLimitMinutes: 15
  };

  const DEFAULT_PROGRESS = {
    stars: 0,
    learnedIds: [],
    sessionsCompleted: 0
  };

  function safeParse(raw, fallback) {
    try {
      return raw ? Object.assign({}, fallback, JSON.parse(raw)) : Object.assign({}, fallback);
    } catch (e) {
      return Object.assign({}, fallback);
    }
  }

  function getSettings() {
    return safeParse(localStorage.getItem(KEYS.SETTINGS), DEFAULT_SETTINGS);
  }

  function saveSettings(partial) {
    const next = Object.assign(getSettings(), partial);
    localStorage.setItem(KEYS.SETTINGS, JSON.stringify(next));
    return next;
  }

  function getProgress() {
    const parsed = safeParse(localStorage.getItem(KEYS.PROGRESS), DEFAULT_PROGRESS);
    if (!Array.isArray(parsed.learnedIds)) parsed.learnedIds = [];
    return parsed;
  }

  function addStars(amount, learnedItemId) {
    const prog = getProgress();
    prog.stars = (prog.stars || 0) + (amount || 1);
    if (learnedItemId && !prog.learnedIds.includes(learnedItemId)) {
      prog.learnedIds.push(learnedItemId);
    }
    localStorage.setItem(KEYS.PROGRESS, JSON.stringify(prog));
    return prog;
  }

  function resetProgress() {
    localStorage.setItem(KEYS.PROGRESS, JSON.stringify(DEFAULT_PROGRESS));
    return getProgress();
  }

  function getCustomLessons() {
    try {
      const raw = localStorage.getItem(KEYS.CUSTOM_LESSONS);
      const arr = raw ? JSON.parse(raw) : [];
      return Array.isArray(arr) ? arr : [];
    } catch (e) {
      return [];
    }
  }

  function addCustomLesson(lesson) {
    const list = getCustomLessons().filter((item) => item.id !== lesson.id);
    list.push(lesson);
    localStorage.setItem(KEYS.CUSTOM_LESSONS, JSON.stringify(list));
    return list;
  }

  function clearCustomLessons() {
    localStorage.removeItem(KEYS.CUSTOM_LESSONS);
  }

  function getAllLessons() {
    const builtIn = Array.isArray(window.LESSON_PACKS) ? window.LESSON_PACKS : [];
    const custom = getCustomLessons();
    return builtIn.concat(custom);
  }

  return {
    DEFAULT_SETTINGS,
    getSettings,
    saveSettings,
    getProgress,
    addStars,
    resetProgress,
    getCustomLessons,
    addCustomLesson,
    clearCustomLessons,
    getAllLessons
  };
})();
