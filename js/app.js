// ============================================================================
// HỌC PHẦN: KỸ THUẬT LẬP TRÌNH (4 TÍN CHỈ) - IT26M
// MULTI-CHAPTER PORTAL CONTROLLER, QUIZ ENGINE, EXERCISE HUB, SLIDE & AUDIO PLAYER
// C# / .NET 8 (DEITEL & DEITEL - VISUAL C# HOW TO PROGRAM)
// ============================================================================

// State Management
const savedChapter = parseInt(localStorage.getItem('activeChapter'), 10);
const VALID_CHAPTERS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 13, 14, 15, 19, 20];
const AppState = {
  currentTab: localStorage.getItem('activeTab') || 'overview',
  currentChapter: VALID_CHAPTERS.includes(savedChapter) ? savedChapter : 1,
  currentSlide: 1,
  totalSlides: 42,
  currentQuestionIndex: 0,
  quizFilter: 'all',
  userAnswers: {}, // questionId -> selectedOptionIndex
  exerciseFilter: 'all',
  theme: localStorage.getItem('theme') || 'light',
  isPlayingAudio: false,
  videoViewMode: 'theater',
  isFeedAllTranscriptsOpen: false,
  feedPlayingSlide: null,
  tutorSession: 1,
  tutorDiffFilter: 'all',
  tutorCoachMode: 'default',
  tutorSearch: ''
};

// ============================================================================
// DYNAMIC MULTI-CHAPTER DATA GETTERS
// ============================================================================
function getCurrentQuiz() {
  if (AppState.currentChapter === 19) {
    return (typeof QUIZ_CHAPTER_04 !== 'undefined') ? QUIZ_CHAPTER_04 : [];
  }
  if (AppState.currentChapter === 9) {
    return (typeof QUIZ_BUOI_09 !== 'undefined') ? QUIZ_BUOI_09 : [];
  }
  if (AppState.currentChapter === 8) {
    return (typeof QUIZ_BUOI_08 !== 'undefined') ? QUIZ_BUOI_08 : [];
  }
  if (AppState.currentChapter === 7) {
    return (typeof QUIZ_BUOI_07 !== 'undefined') ? QUIZ_BUOI_07 : [];
  }
  if (AppState.currentChapter === 6) {
    return (typeof QUIZ_BUOI_06 !== 'undefined') ? QUIZ_BUOI_06 : [];
  }
  if (AppState.currentChapter === 5) {
    return (typeof QUIZ_CHAPTER_05 !== 'undefined') ? QUIZ_CHAPTER_05 : [];
  }
  if (AppState.currentChapter === 4) {
    return (typeof QUIZ_CHAPTER_04_LAB !== 'undefined') ? QUIZ_CHAPTER_04_LAB : [];
  }
  if (AppState.currentChapter === 3) {
    return (typeof QUIZ_CHAPTER_03 !== 'undefined') ? QUIZ_CHAPTER_03 : [];
  }
  if (AppState.currentChapter === 2) {
    return (typeof QUIZ_CHAPTER_02 !== 'undefined') ? QUIZ_CHAPTER_02 : [];
  }
  return (typeof QUIZ_CHAPTER_01 !== 'undefined') ? QUIZ_CHAPTER_01 : [];
}

function getCurrentExercises() {
  if (AppState.currentChapter === 19) {
    return (typeof EXERCISES_CHAPTER_04 !== 'undefined') ? EXERCISES_CHAPTER_04 : [];
  }
  if (AppState.currentChapter === 9) {
    return (typeof EXERCISES_BUOI_09 !== 'undefined') ? EXERCISES_BUOI_09 : [];
  }
  if (AppState.currentChapter === 8) {
    return (typeof EXERCISES_BUOI_08 !== 'undefined') ? EXERCISES_BUOI_08 : [];
  }
  if (AppState.currentChapter === 7) {
    return (typeof EXERCISES_BUOI_07 !== 'undefined') ? EXERCISES_BUOI_07 : [];
  }
  if (AppState.currentChapter === 6) {
    return (typeof EXERCISES_BUOI_06 !== 'undefined') ? EXERCISES_BUOI_06 : [];
  }
  if (AppState.currentChapter === 5) {
    return (typeof EXERCISES_CHAPTER_05 !== 'undefined') ? EXERCISES_CHAPTER_05 : [];
  }
  if (AppState.currentChapter === 4) {
    return (typeof EXERCISES_CHAPTER_04_LAB !== 'undefined') ? EXERCISES_CHAPTER_04_LAB : [];
  }
  if (AppState.currentChapter === 3) {
    return (typeof EXERCISES_CHAPTER_03 !== 'undefined') ? EXERCISES_CHAPTER_03 : [];
  }
  if (AppState.currentChapter === 2) {
    return (typeof EXERCISES_CHAPTER_02 !== 'undefined') ? EXERCISES_CHAPTER_02 : [];
  }
  return (typeof EXERCISES_CHAPTER_01 !== 'undefined') ? EXERCISES_CHAPTER_01 : [];
}

function getCurrentTranscripts() {
  if (AppState.currentChapter === 19) {
    return (typeof SLIDE_TRANSCRIPTS_CHAPTER_04 !== 'undefined') ? SLIDE_TRANSCRIPTS_CHAPTER_04 : {};
  }
  if (AppState.currentChapter === 9) {
    return (typeof SLIDE_TRANSCRIPTS_BUOI_09 !== 'undefined') ? SLIDE_TRANSCRIPTS_BUOI_09 : {};
  }
  if (AppState.currentChapter === 8) {
    return (typeof SLIDE_TRANSCRIPTS_BUOI_08 !== 'undefined') ? SLIDE_TRANSCRIPTS_BUOI_08 : {};
  }
  if (AppState.currentChapter === 7) {
    return (typeof SLIDE_TRANSCRIPTS_BUOI_07 !== 'undefined') ? SLIDE_TRANSCRIPTS_BUOI_07 : {};
  }
  if (AppState.currentChapter === 6) {
    return (typeof SLIDE_TRANSCRIPTS_BUOI_06 !== 'undefined') ? SLIDE_TRANSCRIPTS_BUOI_06 : {};
  }
  if (AppState.currentChapter === 5) {
    return (typeof SLIDE_TRANSCRIPTS_CHAPTER_05 !== 'undefined') ? SLIDE_TRANSCRIPTS_CHAPTER_05 : {};
  }
  if (AppState.currentChapter === 4) {
    return (typeof SLIDE_TRANSCRIPTS_CHAPTER_04_LAB !== 'undefined') ? SLIDE_TRANSCRIPTS_CHAPTER_04_LAB : {};
  }
  if (AppState.currentChapter === 3) {
    return (typeof SLIDE_TRANSCRIPTS_CHAPTER_03 !== 'undefined') ? SLIDE_TRANSCRIPTS_CHAPTER_03 : {};
  }
  if (AppState.currentChapter === 2) {
    return (typeof SLIDE_TRANSCRIPTS_CHAPTER_02 !== 'undefined') ? SLIDE_TRANSCRIPTS_CHAPTER_02 : {};
  }
  if (typeof SLIDE_TRANSCRIPTS_CHAPTER_01 !== 'undefined') {
    return SLIDE_TRANSCRIPTS_CHAPTER_01;
  }
  if (typeof SLIDE_TRANSCRIPTS !== 'undefined') {
    return SLIDE_TRANSCRIPTS;
  }
  return {};
}

function getCurrentChapterMeta() {
  if (typeof CHAPTER_METADATA !== 'undefined' && CHAPTER_METADATA[AppState.currentChapter]) {
    return CHAPTER_METADATA[AppState.currentChapter];
  }
  return {
    id: 1,
    title: "Chương 1: Introduction to Computers, the Internet and Visual C#",
    heroTitle: "CHƯƠNG 1: INTRODUCTION TO COMPUTERS, THE INTERNET AND VISUAL C#",
    heroDesc: "Nền tảng hệ thống máy tính, định luật Moore, 6 khối chức năng logic, cấu trúc phân cấp dữ liệu, tiến hóa ngôn ngữ, công nghệ đối tượng (OOP), kiến trúc Microsoft .NET (CLR, MSIL, JIT), Visual Studio IDE và Test-Drive ứng dụng đồ họa tương tác Painter.",
    pills: [
      "⏱️ Thời lượng: 3 Tiết (150')",
      "🎯 5 Chuẩn đầu ra (CLO)",
      "📝 40 Câu trắc nghiệm chuẩn hóa",
      "💻 29 Bài tập giáo khoa & Making-a-Difference"
    ],
    totalSlides: 42,
    videoDir: "./VideoCShape/Chapter_01",
    slidePdf: "./VideoCShape/Chapter_01/Slide_Chapter_01.pdf",
    slideName: "Slide_Chapter_01.pdf"
  };
}

// ============================================================================
// INITIALIZATION
// ============================================================================
document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initChapterSelector();
  initTabs();
  initSlidePlayer();
  initTheaterTranscript();
  initQuizEngine();
  initExerciseHub();
  initCodeRepository();
  initTutorBank();
  initNavScroll();
  if (typeof initGoogleAuth === 'function') initGoogleAuth();
  if (typeof renderLearnerDashboard === 'function') renderLearnerDashboard();
});

// ============================================================================
// THEME CONTROLLER
// ============================================================================
function initTheme() {
  if (AppState.theme === 'dark') {
    document.body.classList.add('dark-theme');
    updateThemeIcon('☀️');
  } else {
    document.body.classList.remove('dark-theme');
    updateThemeIcon('🌙');
  }

  const themeBtn = document.getElementById('themeToggleBtn');
  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      document.body.classList.toggle('dark-theme');
      const isDark = document.body.classList.contains('dark-theme');
      AppState.theme = isDark ? 'dark' : 'light';
      localStorage.setItem('theme', AppState.theme);
      updateThemeIcon(isDark ? '☀️' : '🌙');
    });
  }
}

function updateThemeIcon(icon) {
  const btn = document.getElementById('themeToggleBtn');
  if (btn) btn.textContent = icon;
}

// ============================================================================
// TAB NAVIGATION
// ============================================================================
function initTabs() {
  const tabBtns = document.querySelectorAll('.nav-tab-btn');
  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetTab = btn.getAttribute('data-tab');
      switchTab(targetTab, true);
    });
  });

  // Khôi phục tab đang chọn từ LocalStorage (không cuộn trang tự động khi vừa load)
  const savedTab = localStorage.getItem('activeTab');
  if (savedTab && savedTab !== 'overview') {
    if (savedTab === 'lab' && AppState.currentChapter !== 3) {
      switchTab('overview', false);
    } else {
      switchTab(savedTab, false);
    }
  }
}

function switchTab(tabId, shouldScroll = true) {
  AppState.currentTab = tabId;
  localStorage.setItem('activeTab', tabId);

  // Update Buttons
  document.querySelectorAll('.nav-tab-btn').forEach(btn => {
    if (btn.getAttribute('data-tab') === tabId) {
      btn.classList.add('active');
      // Tự động cuộn tab đang chọn vào vùng nhìn thấy
      btn.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
    } else {
      btn.classList.remove('active');
    }
  });

  // Update Panes
  document.querySelectorAll('.tab-pane').forEach(pane => {
    if (pane.id === `tab-${tabId}`) {
      pane.classList.add('active');
    } else {
      pane.classList.remove('active');
    }
  });

  // Scroll to top of content smoothly (chỉ cuộn khi người dùng click chủ động)
  if (tabId === 'dashboard' && typeof renderLearnerDashboard === 'function') {
    renderLearnerDashboard();
  }
  if (shouldScroll) {
    window.scrollTo({ top: 120, behavior: 'smooth' });
  }
}
window.switchTab = switchTab;

// ============================================================================
// CHAPTER SWITCHING CONTROLLER (MULTI-CHAPTER PORTAL)
// ============================================================================
function initChapterSelector() {
  const selector = document.getElementById('chapterSelector');
  if (selector) {
    const savedChapter = parseInt(localStorage.getItem('activeChapter'), 10);
    const initialVal = VALID_CHAPTERS.includes(savedChapter)
      ? savedChapter
      : (parseInt(selector.value, 10) || 1);

    selector.value = initialVal;

    switchChapter(initialVal);

    selector.addEventListener('change', (e) => {
      switchChapter(e.target.value);
    });
  }
}

function updateVideoTab(chapterNum) {
  const meta = getCurrentChapterMeta();
  if (!meta) return;

  // 1. Iframe video player (Rạp chiếu to toàn màn hình)
  const iframe = document.getElementById('chapterVideoIframe');
  if (iframe) {
    const targetSrc = `${meta.videoDir}/index.html`;
    const normalizedSrc = iframe.src ? iframe.src.replace(/\\/g, '/') : '';
    const cleanTarget = targetSrc.replace(/^\.\//, '');
    if (!normalizedSrc.includes(cleanTarget)) {
      iframe.src = targetSrc;
    }
    iframe.title = `Trình phát Bài giảng Video ${meta.title}`;
  }

  // 2. Toolbar buttons in Tab 3
  const openPdfBtn = document.getElementById('videoTabOpenPdfBtn');
  if (openPdfBtn) {
    openPdfBtn.href = meta.slidePdf;
    openPdfBtn.innerHTML = `📄 Mở ${meta.slideName}`;
  }

  const openTabBtn = document.getElementById('videoTabOpenTabBtn');
  if (openTabBtn) {
    openTabBtn.href = `${meta.videoDir}/index.html`;
  }

  // 3. Theater top bar badge and buttons
  const badgeTitle = document.getElementById('theaterBadgeTitle');
  if (badgeTitle) {
    badgeTitle.textContent = `Trình phát Video Bài giảng ${meta.title} (Toàn màn hình Chuẩn Mặc Định)`;
  }

  const badgeSubtitle = document.getElementById('theaterBadgeSubtitle');
  if (badgeSubtitle) {
    badgeSubtitle.textContent = `${meta.slideName} • ${meta.totalSlides} Slide HD • C# .NET • Audio & Tự Động Chuyển Slide`;
  }

  const downloadPdfBtn = document.getElementById('theaterDownloadPdfBtn');
  if (downloadPdfBtn) {
    downloadPdfBtn.href = meta.slidePdf;
    downloadPdfBtn.innerHTML = `📥 Tải ${meta.slideName}`;
  }

  const fullscreenBtn = document.getElementById('theaterFullscreenTabBtn');
  if (fullscreenBtn) {
    fullscreenBtn.href = `${meta.videoDir}/index.html`;
  }

  // 4. Split view top bar
  const splitBadge = document.getElementById('splitSlideBadge');
  if (splitBadge) {
    splitBadge.textContent = `🎯 Slide: ${meta.slideName}`;
  }

  const splitCount = document.getElementById('splitSlideCount');
  if (splitCount) {
    splitCount.textContent = `(${meta.totalSlides} Trang HD)`;
  }

  // 5. Theater transcript section heading & script download
  const transcriptHeading = document.getElementById('theaterTranscriptHeading');
  if (transcriptHeading) {
    transcriptHeading.textContent = `Kịch bản Đối thoại Thuyết minh ${meta.totalSlides} Slide C# (Thầy & Trò IT26M)`;
  }

  const downloadScript = document.getElementById('downloadScriptBtn');
  if (downloadScript) {
    const scriptFile = meta.scriptFile || 'script.txt';
    downloadScript.href = `${meta.videoDir}/${scriptFile}`;
  }
}

function updateChapterStaticContent(chapterNum) {
  const meta = getCurrentChapterMeta();
  if (!meta) return;

  // Hero Banner Title
  const heroTitle = document.querySelector('.hero-banner h2');
  if (heroTitle && meta.heroTitle) {
    heroTitle.textContent = meta.heroTitle;
  }

  // Hero Banner Subtitle
  const heroDesc = document.querySelector('.hero-banner .hero-subtitle');
  if (heroDesc && meta.heroDesc) {
    heroDesc.textContent = meta.heroDesc;
  }

  // Hero Banner Meta Pills
  const heroMeta = document.querySelector('.hero-banner .hero-meta');
  if (heroMeta && meta.pills) {
    heroMeta.innerHTML = meta.pills.map(p => `<span>${p}</span>`).join('');
  }

  // Tab 1: Overview
  const tabOverview = document.getElementById('tab-overview');
  if (tabOverview && meta.overviewHtml) {
    tabOverview.innerHTML = meta.overviewHtml;
  }

  // Tab 2: Docs
  const tabDocs = document.getElementById('tab-docs');
  if (tabDocs && meta.docsHtml) {
    tabDocs.innerHTML = meta.docsHtml;
  }

  // Tab 3: Video Tab Elements & Iframe
  updateVideoTab(chapterNum);

  // Tab 6: Codes
  const tabCodes = document.getElementById('tab-codes');
  if (tabCodes && meta.codesHtml) {
    tabCodes.innerHTML = meta.codesHtml;
  }

  // Tab 7: Lab 01 (Dành riêng cho Chương 3)
  const tabLab = document.getElementById('tab-lab');
  if (tabLab) {
    if (chapterNum === 3 && meta.labHtml) {
      tabLab.innerHTML = meta.labHtml;
    } else {
      tabLab.innerHTML = '';
    }
  }
}

function switchChapter(ch) {
  const chapterNum = parseInt(ch, 10);
  if (!VALID_CHAPTERS.includes(chapterNum)) return;

  AppState.currentChapter = chapterNum;
  localStorage.setItem('activeChapter', chapterNum);
  const meta = getCurrentChapterMeta();
  AppState.totalSlides = meta.totalSlides;
  AppState.currentSlide = 1;
  AppState.currentQuestionIndex = 0;
  AppState.userAnswers = {};
  AppState.quizFilter = 'all';
  AppState.exerciseFilter = 'all';

  // Stop audio if currently playing
  const audioEl = document.getElementById('slideNarrationAudio');
  if (audioEl) {
    audioEl.pause();
    audioEl.currentTime = 0;
  }
  AppState.isPlayingAudio = false;
  const playAudioBtn = document.getElementById('slideAudioPlayBtn');
  if (playAudioBtn) {
    playAudioBtn.innerHTML = '▶️ Nghe Thuyết Minh';
    playAudioBtn.style.background = 'var(--accent-green)';
  }
  const audioStatus = document.getElementById('audioStatusText');
  if (audioStatus) {
    audioStatus.textContent = 'Sẵn sàng phát Slide 1';
  }

  // Synchronize selector options display text
  const selector = document.getElementById('chapterSelector');
  if (selector) {
    selector.value = chapterNum;
    if (selector.options) {
      for (let i = 0; i < selector.options.length; i++) {
        let opt = selector.options[i];
        let val = parseInt(opt.value, 10);
        let baseText = opt.textContent.replace(' (Đang mở)', '');
        if (val === chapterNum) {
          opt.textContent = `${baseText} (Đang mở)`;
        } else {
          opt.textContent = baseText;
        }
      }
    }
  }

  // Ẩn tab lab riêng biệt (vì Lab 01 đã được nâng cấp thành Buổi 4 chính thức)
  const labTabBtn = document.getElementById('navTabBtnLab');
  if (labTabBtn) {
    labTabBtn.style.display = 'none';
    if (AppState.currentTab === 'lab') {
      switchTab('overview');
    }
  }

  // Update static tab contents (Overview, Docs, Codes, Lab) & Hero Banner
  updateChapterStaticContent(chapterNum);

  // Re-populate slide dropdown options (1..42 or 1..45)
  populateSlideDropdowns();

  // Re-render slide player & transcript
  renderSlide(1);
  renderTheaterTranscript(1);
  if (AppState.videoViewMode === 'feed') {
    renderFeedMode();
  }

  // Re-render quiz engine
  renderQuizDashboard();
  renderQuestionPalette();
  renderCurrentQuestion();

  // Re-render exercise hub
  const searchInput = document.getElementById('exerciseSearchInput');
  if (searchInput) searchInput.value = '';
  renderExerciseList();

  // Đồng bộ Buổi học ở mục Tutor AI nếu nằm trong Buổi 1..9 và không ở chế độ 'all'
  if (chapterNum >= 1 && chapterNum <= 20 && AppState.tutorSession !== 'all') {
    AppState.tutorSession = chapterNum;
    if (typeof renderTutorSessionTabs === 'function') renderTutorSessionTabs();
    if (typeof renderTutorExerciseList === 'function') renderTutorExerciseList();
  }

  // Cập nhật trạng thái các nút cuộn tab
  if (typeof updateNavScrollButtons === 'function') {
    setTimeout(updateNavScrollButtons, 150);
  }

  // Reset filter buttons active state
  document.querySelectorAll('.quiz-filter-btn').forEach(b => {
    if (b.getAttribute('data-filter') === 'all') b.classList.add('active');
    else b.classList.remove('active');
  });
  document.querySelectorAll('.ex-filter-btn').forEach(b => {
    if (b.getAttribute('data-filter') === 'all') b.classList.add('active');
    else b.classList.remove('active');
  });
}
window.switchChapter = switchChapter;

// ============================================================================
// SLIDE & AUDIO NARRATION PLAYER
// ============================================================================
function populateSlideDropdowns() {
  const transcripts = getCurrentTranscripts();
  const slideSelect = document.getElementById('slideNumberSelect');
  const theaterSelect = document.getElementById('theaterTranscriptSlideSelect');

  if (slideSelect) {
    slideSelect.innerHTML = '';
    for (let i = 1; i <= AppState.totalSlides; i++) {
      const opt = document.createElement('option');
      opt.value = i;
      const title = transcripts[i]?.title || `Slide ${i}`;
      opt.textContent = `Slide ${i}: ${title.substring(0, 32)}...`;
      slideSelect.appendChild(opt);
    }
    slideSelect.value = AppState.currentSlide;
  }

  if (theaterSelect) {
    theaterSelect.innerHTML = '';
    for (let i = 1; i <= AppState.totalSlides; i++) {
      const opt = document.createElement('option');
      opt.value = i;
      const title = transcripts[i]?.title || `Slide ${i}`;
      opt.textContent = `Slide ${i}: ${title.substring(0, 36)}...`;
      theaterSelect.appendChild(opt);
    }
    theaterSelect.value = AppState.currentSlide;
  }
}

function initSlidePlayer() {
  populateSlideDropdowns();
  renderSlide(AppState.currentSlide);

  const prevBtn = document.getElementById('prevSlideBtn');
  const nextBtn = document.getElementById('nextSlideBtn');
  const slideSelect = document.getElementById('slideNumberSelect');

  if (slideSelect) {
    slideSelect.addEventListener('change', (e) => {
      renderSlide(parseInt(e.target.value, 10));
    });
  }

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      if (AppState.currentSlide > 1) {
        renderSlide(AppState.currentSlide - 1);
      }
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      if (AppState.currentSlide < AppState.totalSlides) {
        renderSlide(AppState.currentSlide + 1);
      }
    });
  }

  // Audio Playback Controller
  const audioEl = document.getElementById('slideNarrationAudio');
  const playAudioBtn = document.getElementById('slideAudioPlayBtn');
  const audioStatus = document.getElementById('audioStatusText');
  const autoAdvanceCheck = document.getElementById('autoAdvanceAudioCheck');

  if (playAudioBtn && audioEl) {
    playAudioBtn.addEventListener('click', () => {
      if (audioEl.paused) {
        startOrResumeAudio();
      } else {
        pauseAudio();
      }
    });

    audioEl.addEventListener('play', () => {
      AppState.isPlayingAudio = true;
      playAudioBtn.innerHTML = '⏸️ Tạm Dừng';
      playAudioBtn.style.background = 'var(--accent-amber)';
      if (audioStatus) audioStatus.textContent = `Đang phát Slide ${AppState.currentSlide}...`;
    });

    audioEl.addEventListener('pause', () => {
      AppState.isPlayingAudio = false;
      playAudioBtn.innerHTML = '▶️ Tiếp Tục Nghe';
      playAudioBtn.style.background = 'var(--accent-green)';
      if (audioStatus) audioStatus.textContent = `Tạm dừng Slide ${AppState.currentSlide}`;
    });

    audioEl.addEventListener('timeupdate', () => {
      if (audioStatus && audioEl.duration) {
        const cur = formatTime(audioEl.currentTime);
        const dur = formatTime(audioEl.duration);
        audioStatus.textContent = `Đang phát Slide ${AppState.currentSlide} (${cur} / ${dur})`;
      }
    });

    audioEl.addEventListener('ended', () => {
      if (autoAdvanceCheck && autoAdvanceCheck.checked && AppState.currentSlide < AppState.totalSlides) {
        renderSlide(AppState.currentSlide + 1);
        playSlideAudio(AppState.currentSlide);
      } else {
        AppState.isPlayingAudio = false;
        playAudioBtn.innerHTML = '▶️ Nghe Lại Slide';
        playAudioBtn.style.background = 'var(--accent-green)';
        if (audioStatus) audioStatus.textContent = `Đã kết thúc Slide ${AppState.currentSlide}`;
      }
    });

    audioEl.addEventListener('error', () => {
      if (audioStatus) audioStatus.textContent = `Không có audio cho Slide ${AppState.currentSlide}`;
      AppState.isPlayingAudio = false;
      playAudioBtn.innerHTML = '▶️ Nghe Thuyết Minh';
      playAudioBtn.style.background = 'var(--accent-green)';
    });
  }

  // Keyboard navigation for slides
  document.addEventListener('keydown', (e) => {
    if (AppState.currentTab === 'video') {
      if (e.key === 'ArrowLeft' && AppState.currentSlide > 1) {
        renderSlide(AppState.currentSlide - 1);
      } else if (e.key === 'ArrowRight' && AppState.currentSlide < AppState.totalSlides) {
        renderSlide(AppState.currentSlide + 1);
      }
    }
  });

  // Touch swipe gestures for mobile on slideDisplayFrame
  const slideFrame = document.getElementById('slideDisplayFrame');
  if (slideFrame) {
    let touchStartX = 0;
    let touchStartY = 0;
    slideFrame.addEventListener('touchstart', (e) => {
      if (e.touches && e.touches.length === 1) {
        touchStartX = e.touches[0].clientX;
        touchStartY = e.touches[0].clientY;
      }
    }, { passive: true });

    slideFrame.addEventListener('touchend', (e) => {
      if (e.changedTouches && e.changedTouches.length === 1) {
        const touchEndX = e.changedTouches[0].clientX;
        const touchEndY = e.changedTouches[0].clientY;
        const diffX = touchEndX - touchStartX;
        const diffY = touchEndY - touchStartY;
        if (Math.abs(diffX) > 40 && Math.abs(diffX) > Math.abs(diffY)) {
          if (diffX < 0 && AppState.currentSlide < AppState.totalSlides) {
            renderSlide(AppState.currentSlide + 1);
          } else if (diffX > 0 && AppState.currentSlide > 1) {
            renderSlide(AppState.currentSlide - 1);
          }
        }
      }
    }, { passive: true });
  }
}

function formatTime(seconds) {
  if (isNaN(seconds)) return '00:00';
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m < 10 ? '0' : ''}${m}:${s < 10 ? '0' : ''}${s}`;
}

function startOrResumeAudio() {
  const audioEl = document.getElementById('slideNarrationAudio');
  if (!audioEl) return;
  const meta = getCurrentChapterMeta();
  const targetSrc = `${meta.videoDir}/audio/slide_${AppState.currentSlide}.mp3`;
  if (!audioEl.src.endsWith(`slide_${AppState.currentSlide}.mp3`)) {
    audioEl.src = targetSrc;
  }
  audioEl.play().catch(err => {
    console.warn("Audio autoplay blocked or failed:", err);
  });
}

function pauseAudio() {
  const audioEl = document.getElementById('slideNarrationAudio');
  if (audioEl) audioEl.pause();
}

function playSlideAudio(slideNum) {
  const audioEl = document.getElementById('slideNarrationAudio');
  if (!audioEl) return;
  const meta = getCurrentChapterMeta();
  audioEl.src = `${meta.videoDir}/audio/slide_${slideNum}.mp3`;
  audioEl.play().catch(err => console.warn(err));
}

function renderSlide(slideNum) {
  AppState.currentSlide = slideNum;
  const meta = getCurrentChapterMeta();
  const transcripts = getCurrentTranscripts();

  // Update Buttons & Counter
  const prevBtn = document.getElementById('prevSlideBtn');
  const nextBtn = document.getElementById('nextSlideBtn');
  const counter = document.getElementById('slideCounterText');
  const slideSelect = document.getElementById('slideNumberSelect');
  const theaterSelect = document.getElementById('theaterTranscriptSlideSelect');

  if (prevBtn) prevBtn.disabled = (slideNum === 1);
  if (nextBtn) nextBtn.disabled = (slideNum === AppState.totalSlides);
  if (counter) counter.textContent = `Slide ${slideNum} / ${AppState.totalSlides}`;
  if (slideSelect) slideSelect.value = slideNum;
  if (theaterSelect) theaterSelect.value = slideNum;

  // Render Slide Display
  const slideDisplay = document.getElementById('slideDisplayFrame');
  const transcriptData = transcripts[slideNum] || {
    title: `Slide ${slideNum}`,
    speaker1: "Nội dung thuyết minh giảng viên.",
    speaker2: "Phản hồi của sinh viên."
  };

  if (slideDisplay) {
    const visualHtml = `
      <div style="position: relative; width: 100%; height: 100%; display: flex; align-items: center; justify-content: center; background: #000;">
        <img src="${meta.videoDir}/images/slide-${slideNum}.png" 
             alt="Slide ${slideNum}: ${transcriptData.title}" 
             class="slide-image" 
             style="max-width: 100%; max-height: 100%; object-fit: contain; box-shadow: 0 4px 12px rgba(0,0,0,0.5);"
             onerror="this.onerror=null; this.parentElement.innerHTML='<div style=\'color:#fff;padding:2rem;text-align:center;\'>Không thể tải slide. <a href=\'${meta.slidePdf}\' target=\'_blank\' style=\'color:#38bdf8;\'>Bấm vào đây để mở ${meta.slideName}</a></div>';">
        <div style="position: absolute; bottom: 8px; right: 12px; background: rgba(0, 0, 0, 0.75); padding: 3px 10px; border-radius: 4px; font-size: 0.75rem; color: #38bdf8; font-weight: 600; pointer-events: none;">
          ${meta.slideName} (Trang ${slideNum}/${AppState.totalSlides})
        </div>
      </div>
    `;
    slideDisplay.innerHTML = visualHtml;
  }

  // Handle Audio transition if playing
  const audioEl = document.getElementById('slideNarrationAudio');
  const playAudioBtn = document.getElementById('slideAudioPlayBtn');
  const audioStatus = document.getElementById('audioStatusText');
  if (audioEl) {
    if (AppState.isPlayingAudio) {
      playSlideAudio(slideNum);
    } else {
      audioEl.src = `${meta.videoDir}/audio/slide_${slideNum}.mp3`;
      if (playAudioBtn) {
        playAudioBtn.innerHTML = '▶️ Nghe Thuyết Minh';
        playAudioBtn.style.background = 'var(--accent-green)';
      }
      if (audioStatus) {
        audioStatus.textContent = `Sẵn sàng phát Slide ${slideNum}`;
      }
    }
  }

  // Render Transcript Dialogue
  const transcriptBody = document.getElementById('transcriptDialogueBody');
  if (transcriptBody) {
    const followupHtml = transcriptData.speakerFollowup
      ? `<div class="dialogue-item dialogue-speaker-1"><span class="speaker-label">👨‍🏫 Người 1 (Giảng viên — Giải đáp)</span><p>${transcriptData.speakerFollowup}</p></div>`
      : '';
    transcriptBody.innerHTML = `
      <div class="dialogue-item dialogue-speaker-1">
        <span class="speaker-label">👨‍🏫 Người 1 (Giảng viên)</span>
        <p>${transcriptData.speaker1}</p>
      </div>
      <div class="dialogue-item dialogue-speaker-2">
        <span class="speaker-label">🧑‍🎓 Người 2 (Sinh viên IT26M)</span>
        <p>${transcriptData.speaker2}</p>
      </div>
      ${followupHtml}
    `;
  }

  // Update theater transcript
  renderTheaterTranscript(slideNum);
}

// ============================================================================
// THEATER VIEW & TRANSCRIPT CONTROLLER
// ============================================================================
function setVideoViewMode(mode) {
  AppState.videoViewMode = mode;
  const theaterContainer = document.getElementById('theaterPlayerContainer');
  const splitContainer = document.getElementById('splitPlayerContainer');
  const feedContainer = document.getElementById('feedPlayerContainer');
  const theaterSection = document.getElementById('theaterTranscriptSection');
  const theaterBtn = document.getElementById('viewModeTheaterBtn');
  const splitBtn = document.getElementById('viewModeSplitBtn');
  const feedBtn = document.getElementById('viewModeFeedBtn');

  if (theaterContainer) theaterContainer.style.display = (mode === 'theater') ? 'block' : 'none';
  if (theaterSection) theaterSection.style.display = (mode === 'theater') ? 'block' : 'none';
  if (splitContainer) splitContainer.style.display = (mode === 'split') ? 'grid' : 'none';
  if (feedContainer) feedContainer.style.display = (mode === 'feed') ? 'flex' : 'none';

  if (theaterBtn) theaterBtn.classList.toggle('active', mode === 'theater');
  if (splitBtn) splitBtn.classList.toggle('active', mode === 'split');
  if (feedBtn) feedBtn.classList.toggle('active', mode === 'feed');

  if (mode === 'feed') {
    renderFeedMode();
  }
}
window.setVideoViewMode = setVideoViewMode;

function renderFeedMode() {
  const stream = document.getElementById('feedSlidesStream');
  if (!stream) return;
  const meta = getCurrentChapterMeta();
  const transcripts = getCurrentTranscripts();
  const badge = document.getElementById('feedSlideBadge');
  const count = document.getElementById('feedSlideCount');
  const jumpSelect = document.getElementById('feedJumpSelect');

  if (badge) badge.textContent = `📱 Cuộn Dọc: ${meta.slideName}`;
  if (count) count.textContent = `(${meta.totalSlides} Slide HD)`;

  if (jumpSelect) {
    jumpSelect.innerHTML = '';
    for (let i = 1; i <= meta.totalSlides; i++) {
      const opt = document.createElement('option');
      opt.value = i;
      const title = transcripts[i]?.title || `Slide ${i}`;
      opt.textContent = `Slide ${i}: ${title.substring(0, 32)}...`;
      jumpSelect.appendChild(opt);
    }
  }

  let html = '';
  for (let i = 1; i <= meta.totalSlides; i++) {
    const t = transcripts[i] || {
      title: `Slide ${i}`,
      speaker1: "Nội dung thuyết minh giảng viên.",
      speaker2: "Phản hồi của sinh viên."
    };

    html += `
      <article class="feed-slide-card" id="feedSlideCard-${i}" data-slide="${i}">
        <div class="feed-card-header">
          <div class="feed-card-title">
            <span style="background: var(--primary-light); color: var(--primary-navy); padding: 2px 7px; border-radius: 4px; font-size: 0.75rem; font-weight: 700;">#${i}</span>
            <span>${t.title}</span>
          </div>
          <div class="feed-card-actions">
            <button class="feed-play-audio-btn" id="feedAudioBtn-${i}" onclick="playFeedSlideAudio(${i})">
              ▶️ Nghe
            </button>
            <button class="feed-toggle-dialogue-btn" onclick="toggleFeedCardDialogue(${i})">
              🎙️ Lời thoại
            </button>
          </div>
        </div>

        <div class="feed-image-container" onclick="toggleFeedImageZoom(this)">
          <img src="${meta.videoDir}/images/slide-${i}.png" 
               alt="Slide ${i}: ${t.title}" 
               class="feed-slide-img" 
               loading="lazy" 
               onerror="this.onerror=null; this.parentElement.innerHTML='<div style=\\'color:#fff;padding:2rem;text-align:center;\\'>Không thể tải ảnh slide. <a href=\\'${meta.slidePdf}\\' target=\\'_blank\\' style=\\'color:#38bdf8;\\'>Mở file PDF gốc</a></div>';">
          <span class="feed-zoom-hint">🔍 Chạm phóng to</span>
        </div>

        <div class="feed-dialogue-drawer" id="feedDrawer-${i}">
          <div class="transcript-dialogue-grid" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 0.75rem;">
            <div class="dialogue-item dialogue-speaker-1" style="margin: 0;">
              <span class="speaker-label">👨‍🏫 Giảng viên</span>
              <p style="margin-top: 0.35rem; font-size: 0.88rem; line-height: 1.5;">${t.speaker1}</p>
            </div>
            <div class="dialogue-item dialogue-speaker-2" style="margin: 0;">
              <span class="speaker-label">🧑‍🎓 Sinh viên IT26M</span>
              <p style="margin-top: 0.35rem; font-size: 0.88rem; line-height: 1.5;">${t.speaker2}</p>
            </div>
            ${t.speakerFollowup ? `<div class="dialogue-item dialogue-speaker-1" style="margin: 0; grid-column: 1 / -1;"><span class="speaker-label">👨‍🏫 Giảng viên — Giải đáp</span><p style="margin-top: 0.35rem; font-size: 0.88rem; line-height: 1.5;">${t.speakerFollowup}</p></div>` : ''}
          </div>
        </div>
      </article>
    `;
  }
  stream.innerHTML = html;
  updateFeedAudioButtonStates();
}
window.renderFeedMode = renderFeedMode;

function jumpToFeedSlide(num) {
  const card = document.getElementById(`feedSlideCard-${num}`);
  if (card) {
    card.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}
window.jumpToFeedSlide = jumpToFeedSlide;

function toggleFeedCardDialogue(num) {
  const drawer = document.getElementById(`feedDrawer-${num}`);
  if (drawer) {
    drawer.classList.toggle('is-open');
  }
}
window.toggleFeedCardDialogue = toggleFeedCardDialogue;

function toggleFeedTranscriptAll() {
  AppState.isFeedAllTranscriptsOpen = !AppState.isFeedAllTranscriptsOpen;
  const drawers = document.querySelectorAll('.feed-dialogue-drawer');
  drawers.forEach(d => {
    if (AppState.isFeedAllTranscriptsOpen) {
      d.classList.add('is-open');
    } else {
      d.classList.remove('is-open');
    }
  });
}
window.toggleFeedTranscriptAll = toggleFeedTranscriptAll;

function toggleFeedImageZoom(containerEl) {
  const img = containerEl.querySelector('.feed-slide-img');
  const hint = containerEl.querySelector('.feed-zoom-hint');
  if (img) {
    img.classList.toggle('is-zoomed');
    if (hint) {
      hint.textContent = img.classList.contains('is-zoomed') ? '🔍 Chạm thu nhỏ' : '🔍 Chạm phóng to';
    }
  }
}
window.toggleFeedImageZoom = toggleFeedImageZoom;

function playFeedSlideAudio(slideNum) {
  const meta = getCurrentChapterMeta();
  const transcripts = getCurrentTranscripts();
  const t = transcripts[slideNum] || { title: `Slide ${slideNum}` };
  const audioEl = document.getElementById('slideNarrationAudio');
  const stickyBar = document.getElementById('mobileStickyAudioBar');
  const stickyTitle = document.getElementById('mobileStickyAudioTitle');
  const stickyStatus = document.getElementById('mobileStickyAudioStatus');
  const stickyPlayBtn = document.getElementById('mobileStickyPlayPauseBtn');

  if (!audioEl) return;

  if (AppState.feedPlayingSlide === slideNum && !audioEl.paused) {
    audioEl.pause();
    AppState.isPlayingAudio = false;
    updateFeedAudioButtonStates();
    if (stickyPlayBtn) stickyPlayBtn.textContent = '▶️';
    return;
  }

  AppState.feedPlayingSlide = slideNum;
  AppState.currentSlide = slideNum;
  AppState.isPlayingAudio = true;
  audioEl.src = `${meta.videoDir}/audio/slide_${slideNum}.mp3`;

  if (stickyBar) stickyBar.classList.add('is-active');
  if (stickyTitle) stickyTitle.textContent = `Slide ${slideNum}: ${t.title}`;
  if (stickyPlayBtn) stickyPlayBtn.textContent = '⏸️';

  audioEl.play().catch(e => {
    console.warn("Audio play issue:", e);
    if (stickyStatus) stickyStatus.textContent = "Không có file âm thanh cho slide này";
  });
  updateFeedAudioButtonStates();

  audioEl.ontimeupdate = () => {
    if (stickyStatus && audioEl.duration) {
      stickyStatus.textContent = `${formatTime(audioEl.currentTime)} / ${formatTime(audioEl.duration)}`;
    }
  };

  audioEl.onended = () => {
    AppState.isPlayingAudio = false;
    updateFeedAudioButtonStates();
    if (stickyPlayBtn) stickyPlayBtn.textContent = '▶️';
    if (slideNum < meta.totalSlides) {
      playFeedSlideAudio(slideNum + 1);
      jumpToFeedSlide(slideNum + 1);
    } else {
      AppState.feedPlayingSlide = null;
    }
  };
}
window.playFeedSlideAudio = playFeedSlideAudio;

function updateFeedAudioButtonStates() {
  const allBtns = document.querySelectorAll('.feed-play-audio-btn');
  allBtns.forEach(btn => {
    const id = btn.id.replace('feedAudioBtn-', '');
    const num = parseInt(id, 10);
    if (num === AppState.feedPlayingSlide && AppState.isPlayingAudio) {
      btn.innerHTML = '⏸️ Tạm dừng';
      btn.style.background = 'var(--primary-blue)';
    } else {
      btn.innerHTML = '▶️ Nghe';
      btn.style.background = 'var(--accent-green)';
    }
  });
}

function toggleStickyAudioPlay() {
  const audioEl = document.getElementById('slideNarrationAudio');
  const stickyPlayBtn = document.getElementById('mobileStickyPlayPauseBtn');
  if (!audioEl) return;
  if (audioEl.paused) {
    audioEl.play().catch(e => console.warn(e));
    AppState.isPlayingAudio = true;
    if (stickyPlayBtn) stickyPlayBtn.textContent = '⏸️';
  } else {
    audioEl.pause();
    AppState.isPlayingAudio = false;
    if (stickyPlayBtn) stickyPlayBtn.textContent = '▶️';
  }
  updateFeedAudioButtonStates();
}
window.toggleStickyAudioPlay = toggleStickyAudioPlay;

function closeStickyAudio() {
  const audioEl = document.getElementById('slideNarrationAudio');
  const stickyBar = document.getElementById('mobileStickyAudioBar');
  if (audioEl) {
    audioEl.pause();
    AppState.isPlayingAudio = false;
  }
  AppState.feedPlayingSlide = null;
  updateFeedAudioButtonStates();
  if (stickyBar) stickyBar.classList.remove('is-active');
}
window.closeStickyAudio = closeStickyAudio;

function initTheaterTranscript() {
  const selectEl = document.getElementById('theaterTranscriptSlideSelect');
  if (!selectEl) return;

  selectEl.addEventListener('change', (e) => {
    renderTheaterTranscript(parseInt(e.target.value, 10));
  });

  renderTheaterTranscript(AppState.currentSlide);
}

function renderTheaterTranscript(slideNum) {
  const bodyEl = document.getElementById('theaterTranscriptBody');
  if (!bodyEl) return;
  const meta = getCurrentChapterMeta();
  const transcripts = getCurrentTranscripts();

  const data = transcripts[slideNum] || {
    title: `Slide ${slideNum}`,
    speaker1: "Nội dung thuyết minh giảng viên.",
    speaker2: "Phản hồi của sinh viên."
  };

  const scriptFile = meta.scriptFile || 'script.txt';
  const followupTheaterHtml = data.speakerFollowup
    ? `<div class="dialogue-item dialogue-speaker-1" style="grid-column: 1 / -1;"><span class="speaker-label">👨‍🏫 Người 1 (Giảng viên — Giải đáp)</span><p style="margin-top: 0.5rem; line-height: 1.6;">${data.speakerFollowup}</p></div>`
    : '';

  bodyEl.innerHTML = `
    <div style="margin-bottom: 1rem; padding: 0.75rem 1rem; background: var(--primary-light); border-radius: 6px; font-weight: 700; color: var(--primary-navy); display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 0.5rem;">
      <span>📌 Lời thoại Slide ${slideNum}: ${data.title}</span>
      <span style="font-size: 0.8rem; font-weight: 400; color: var(--text-muted);">Trích xuất từ ${meta.videoDir}/${scriptFile}</span>
    </div>
    <div class="transcript-dialogue-grid" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); gap: 1rem;">
      <div class="dialogue-item dialogue-speaker-1" style="height: 100%;">
        <span class="speaker-label">👨‍🏫 Người 1 (Giảng viên)</span>
        <p style="margin-top: 0.5rem; line-height: 1.6;">${data.speaker1}</p>
      </div>
      <div class="dialogue-item dialogue-speaker-2" style="height: 100%;">
        <span class="speaker-label">🧑‍🎓 Người 2 (Sinh viên IT26M)</span>
        <p style="margin-top: 0.5rem; line-height: 1.6;">${data.speaker2}</p>
      </div>
      ${followupTheaterHtml}
    </div>
  `;
}

// ============================================================================
// QUIZ ENGINE (40 CÂU HỎI TRẮC NGHIỆM CHUẨN HÓA)
// ============================================================================
function initQuizEngine() {
  renderQuizDashboard();
  renderQuestionPalette();
  renderCurrentQuestion();

  // Navigation Buttons
  const prevBtn = document.getElementById('prevQuestionBtn');
  const nextBtn = document.getElementById('nextQuestionBtn');
  const resetBtn = document.getElementById('resetQuizBtn');

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      if (AppState.currentQuestionIndex > 0) {
        AppState.currentQuestionIndex--;
        renderCurrentQuestion();
        renderQuestionPalette();
      }
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      const quiz = getCurrentQuiz();
      if (AppState.currentQuestionIndex < quiz.length - 1) {
        AppState.currentQuestionIndex++;
        renderCurrentQuestion();
        renderQuestionPalette();
      }
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      const quiz = getCurrentQuiz();
      if (confirm(`Bạn có chắc chắn muốn làm lại từ đầu toàn bộ ${quiz.length} câu hỏi trắc nghiệm?`)) {
        AppState.userAnswers = {};
        AppState.currentQuestionIndex = 0;
        renderQuizDashboard();
        renderQuestionPalette();
        renderCurrentQuestion();
      }
    });
  }

  // Filter Buttons
  const filterBtns = document.querySelectorAll('.quiz-filter-btn');
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      AppState.quizFilter = btn.getAttribute('data-filter');
      renderQuestionPalette();
    });
  });
}

function renderQuizDashboard() {
  const quiz = getCurrentQuiz();
  const total = quiz.length;
  let correctCount = 0;
  let answeredCount = 0;

  quiz.forEach(q => {
    if (AppState.userAnswers.hasOwnProperty(q.id)) {
      answeredCount++;
      if (AppState.userAnswers[q.id] === (q.correct !== undefined ? q.correct : q.answer)) {
        correctCount++;
      }
    }
  });

  const progressPct = total > 0 ? Math.round((answeredCount / total) * 100) : 0;
  const scorePct = (total > 0 && answeredCount > 0) ? Math.round((correctCount / total) * 100) : 0;

  // DOM Elements
  const statProgress = document.getElementById('quizStatProgress');
  const statScore = document.getElementById('quizStatScore');
  const statAccuracy = document.getElementById('quizStatAccuracy');
  const progressBar = document.getElementById('quizProgressBar');

  if (statProgress) statProgress.textContent = `${answeredCount} / ${total}`;
  if (statScore) statScore.textContent = `${correctCount} câu đúng`;
  if (statAccuracy) statAccuracy.textContent = `${scorePct}% (${total > 0 ? (correctCount * 10 / total).toFixed(1) : 0} / 10)`;
  if (progressBar) progressBar.style.width = `${progressPct}%`;
  const quizFilterAllBtn = document.querySelector('.quiz-filter-btn[data-filter="all"]');
  if (quizFilterAllBtn) quizFilterAllBtn.textContent = `Tất cả (${total} câu)`;
  const quizNavFull = document.querySelector('.nav-tab-btn[data-tab="quiz"] .tab-label-full');
  if (quizNavFull) quizNavFull.textContent = `4. Trắc nghiệm (${total} câu)`;
}

function renderQuestionPalette() {
  const palette = document.getElementById('quizQuestionPalette');
  if (!palette) return;

  palette.innerHTML = '';
  const quiz = getCurrentQuiz();
  quiz.forEach((q, idx) => {
    const isAnswered = AppState.userAnswers.hasOwnProperty(q.id);
    const isCorrect = isAnswered && (AppState.userAnswers[q.id] === (q.correct !== undefined ? q.correct : q.answer));
    const isIncorrect = isAnswered && !isCorrect;

    // Filter logic
    if (AppState.quizFilter === 'correct' && !isCorrect) return;
    if (AppState.quizFilter === 'incorrect' && !isIncorrect) return;
    if (AppState.quizFilter === 'unanswered' && isAnswered) return;

    const btn = document.createElement('button');
    btn.className = 'palette-btn';
    btn.textContent = q.id;

    if (idx === AppState.currentQuestionIndex) btn.classList.add('current');
    if (isCorrect) btn.classList.add('correct');
    if (isIncorrect) btn.classList.add('incorrect');

    btn.addEventListener('click', () => {
      AppState.currentQuestionIndex = idx;
      renderCurrentQuestion();
      renderQuestionPalette();
    });

    palette.appendChild(btn);
  });
}

function renderCurrentQuestion() {
  const quiz = getCurrentQuiz();
  const q = quiz[AppState.currentQuestionIndex];
  if (!q) return;

  const card = document.getElementById('quizQuestionCard');
  if (!card) return;

  const isAnswered = AppState.userAnswers.hasOwnProperty(q.id);
  const selectedIndex = isAnswered ? AppState.userAnswers[q.id] : null;

  // Prev / Next button states
  const prevBtn = document.getElementById('prevQuestionBtn');
  const nextBtn = document.getElementById('nextQuestionBtn');
  if (prevBtn) prevBtn.disabled = (AppState.currentQuestionIndex === 0);
  if (nextBtn) nextBtn.disabled = (AppState.currentQuestionIndex === quiz.length - 1);

  // Question HTML
  const letters = ['A', 'B', 'C', 'D'];
  const optionsHtml = q.options.map((optText, optIdx) => {
    let btnClass = 'option-btn';
    if (isAnswered) {
      if (optIdx === (q.correct !== undefined ? q.correct : q.answer)) {
        btnClass += ' selected-correct';
      } else if (optIdx === selectedIndex) {
        btnClass += ' selected-incorrect';
      }
    }

    return `
      <button class="${btnClass}" ${isAnswered ? 'disabled' : ''} onclick="handleSelectOption(${q.id}, ${optIdx})">
        <span class="option-letter">${letters[optIdx]}</span>
        <span class="option-text">${optText}</span>
      </button>
    `;
  }).join('');

  card.innerHTML = `
    <div class="question-meta-tags">
      <span class="tag-badge tag-category">${q.category}</span>
      <span class="tag-badge tag-bloom">Bloom: ${q.bloom}</span>
      <span class="tag-badge" style="background: var(--bg-subtle);">Câu ${q.id} / ${quiz.length}</span>
    </div>
    <h4 class="question-text">${q.question.replace(/\n/g, '<br>')}</h4>
    <div class="options-container">
      ${optionsHtml}
    </div>
    <div class="explanation-card ${isAnswered ? 'show' : ''}">
      <h5>💡 Giải thích chi tiết từ Giảng viên:</h5>
      <p>${q.explanation}</p>
    </div>
  `;
}

window.handleSelectOption = function(questionId, optionIndex) {
  AppState.userAnswers[questionId] = optionIndex;
  renderQuizDashboard();
  renderQuestionPalette();
  renderCurrentQuestion();
  if (typeof logLearnerActivity === 'function') {
    const qList = getCurrentQuiz();
    const qObj = qList.find(item => item.id === questionId);
    const isCorrect = qObj ? (qObj.correct === optionIndex) : false;
    logLearnerActivity('quiz_answer', {
      session: AppState.currentChapter,
      itemId: `B${AppState.currentChapter}-Q${questionId}`,
      detail: `Trả lời câu ${questionId} (Buổi ${AppState.currentChapter})`,
      score: isCorrect ? 1 : 0
    });
  }
};

// ============================================================================
// EXERCISES HUB (BÀI TẬP CUỐI CHƯƠNG)
// ============================================================================
function initExerciseHub() {
  renderExerciseList();

  const filterBtns = document.querySelectorAll('.ex-filter-btn');
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      AppState.exerciseFilter = btn.getAttribute('data-filter');
      renderExerciseList();
    });
  });

  const searchInput = document.getElementById('exerciseSearchInput');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      renderExerciseList(e.target.value.toLowerCase().trim());
    });
  }
}

function renderExerciseList(searchKeyword = '') {
  const container = document.getElementById('exerciseListContainer');
  if (!container) return;

  const exercises = getCurrentExercises();

  // Cập nhật số lượng bài tập động trên các nút filter
  const countAll = exercises.length;
  const countSelfReview = exercises.filter(e => e.type === 'self-review').length;
  const countExercises = exercises.filter(e => e.type === 'exercises').length;
  const countProjects = exercises.filter(e => e.type === 'making-a-difference').length;

  const btnAll = document.getElementById('exFilterAll');
  if (btnAll) btnAll.textContent = `Tất cả bài tập (${countAll})`;
  const btnSR = document.getElementById('exFilterSelfReview');
  if (btnSR) btnSR.textContent = `Self-Review (${countSelfReview})`;
  const btnEx = document.getElementById('exFilterExercises');
  if (btnEx) btnEx.textContent = `Exercises (${countExercises})`;
  const btnProj = document.getElementById('exFilterProjects');
  if (btnProj) btnProj.textContent = `Making-a-Difference (${countProjects})`;

  const filtered = exercises.filter(item => {
    const matchFilter = (AppState.exerciseFilter === 'all') || (item.type === AppState.exerciseFilter);
    const matchSearch = !searchKeyword || 
      item.title.toLowerCase().includes(searchKeyword) ||
      (item.number && item.number.toLowerCase().includes(searchKeyword)) ||
      (item.description && item.description.toLowerCase().includes(searchKeyword));
    return matchFilter && matchSearch;
  });

  if (filtered.length === 0) {
    container.innerHTML = `
      <div style="text-align: center; padding: 3rem; color: var(--text-muted); background: var(--bg-surface); border-radius: var(--radius-lg); border: 1px dashed var(--border-color);">
        <p style="font-size: 1.1rem; font-weight: 600;">Không tìm thấy bài tập nào phù hợp với bộ lọc!</p>
      </div>
    `;
    return;
  }

  container.innerHTML = filtered.map(item => {
    let badgeClass = 'ex-badge-self-check';
    let badgeLabel = 'Self-Review';
    if (item.type === 'exercises') {
      badgeClass = 'ex-badge-exercise';
      badgeLabel = 'Exercise';
    } else if (item.type === 'making-a-difference') {
      badgeClass = 'ex-badge-project';
      badgeLabel = 'Making a Difference (Đồ án GUI)';
    }

    const starter = item.starterCode || item.code;
    const hasStarter = Boolean(starter);
    const hasExpected = Boolean(item.expectedOutput);
    const solutionOrAnswer = item.solutionCode || item.answer || item.solution || '';
    const hintText = item.hint || item.hints || '';
    const numberText = item.number || ('Bài ' + item.id);
    const pageText = item.page ? ` (Trang ${item.page})` : '';

    const config = (typeof INTERACTIVE_EXERCISES_DATA !== 'undefined') ? INTERACTIVE_EXERCISES_DATA[item.id] : null;
    
    // Rút gọn mô tả nếu bài tập đã có các câu hỏi chi tiết trong workspace
    let introDesc = item.description || item.question || '';
    if (config && (config.mode === 'fill-blank' || config.mode === 'true-false' || config.mode === 'concepts')) {
      const lines = introDesc.split('\n');
      const introLines = [];
      for (const line of lines) {
        if (/^[a-z0-9][\).]/i.test(line.trim())) break;
        introLines.push(line);
      }
      introDesc = introLines.join('\n').trim();
    }
    const descText = introDesc ? introDesc.replace(/\n/g, '<br>') : '';

    // Lấy thông tin trạng thái nộp bài của sinh viên từ LocalStorage
    const submission = (typeof getStoredExerciseSubmissions === 'function') 
      ? (getStoredExerciseSubmissions()[item.id] || null) 
      : null;
    let statusBadge = '';
    if (submission) {
      if (submission.score !== undefined && config && config.items) {
        const pct = Math.round((submission.score / config.items.length) * 100);
        const color = pct >= 80 ? '#10b981' : (pct >= 50 ? '#f59e0b' : '#ef4444');
        statusBadge = `<span style="font-size: 0.75rem; font-weight: 700; color: white; background: ${color}; padding: 0.15rem 0.5rem; border-radius: 999px;">🎯 Đã nộp: ${submission.score}/${config.items.length} (${pct}%)</span>`;
      } else {
        statusBadge = `<span style="font-size: 0.75rem; font-weight: 700; color: white; background: #10b981; padding: 0.15rem 0.5rem; border-radius: 999px;">✅ Đã làm bài</span>`;
      }
    }

    // Tạo khu vực làm bài tương tác trực tiếp
    const interactiveHtml = (typeof generateInteractiveWorkspace === 'function') 
      ? generateInteractiveWorkspace(item) 
      : '';

    return `
      <div class="exercise-card" id="card-${item.id}">
        <div class="exercise-card-header">
          <div class="exercise-title-group">
            <div style="display: flex; gap: 0.5rem; align-items: center; margin-bottom: 0.35rem; flex-wrap: wrap;">
              <span class="ex-badge ${badgeClass}">${badgeLabel}</span>
              <span style="font-size: 0.8rem; font-weight: 700; color: var(--text-muted);">${numberText}${pageText}</span>
              <span style="font-size: 0.8rem; color: var(--text-muted);">• ${item.category || ''}</span>
              ${statusBadge}
            </div>
            <h4>${item.title}</h4>
          </div>
        </div>
        
        ${descText ? `<p class="exercise-desc">${descText}</p>` : ''}
        ${item.image ? `<div style="text-align: center; margin: 0.75rem 0;"><img src="${item.image}" alt="${item.title}" style="max-width: 100%; max-height: 380px; object-fit: contain; border-radius: 8px; border: 1px solid var(--border-color); box-shadow: var(--shadow-sm);" onerror="this.parentElement.style.display='none';"><div style="font-size: 0.75rem; color: var(--text-muted); margin-top: 4px;">Hình minh họa giáo trình Deitel & Deitel</div></div>` : ''}
        
        ${hintText ? `<div style="font-size: 0.85rem; color: var(--primary-cyan); background: var(--primary-light); padding: 0.6rem 0.85rem; border-radius: var(--radius-sm); margin-bottom: 0.75rem;"><strong>💡 Gợi ý:</strong> ${hintText}</div>` : ''}

        ${hasExpected ? `
          <div style="margin-top: 0.5rem;">
            <span style="font-size: 0.8rem; font-weight: 700; text-transform: uppercase; color: var(--text-muted);">Kết quả xuất mong đợi (Console Output):</span>
            <div class="expected-output-box">${escapeHtml(item.expectedOutput)}</div>
          </div>
        ` : ''}

        ${hasStarter ? `
          <div style="margin-top: 0.5rem;">
            <span style="font-size: 0.8rem; font-weight: 700; text-transform: uppercase; color: var(--text-muted);">Khung mã nguồn khởi tạo (Starter Code):</span>
            <div class="code-container">
              <button class="btn-copy-code" onclick="copyCode(this, \`${escapeJsString(starter)}\`)">📋 Copy Code</button>
              <pre class="code-block"><code>${escapeHtml(starter)}</code></pre>
            </div>
          </div>
        ` : ''}

        <!-- KHU VỰC LÀM BÀI TRỰC TIẾP TRÊN WEB CỦA SINH VIÊN -->
        ${interactiveHtml}
        ${(solutionOrAnswer && (!config || config.mode === 'general')) ? `
          <details style="margin-top: 0.85rem; padding: 0.75rem 1rem; border-radius: var(--radius-sm); background: var(--bg-subtle); border: 1px solid var(--border-color);">
            <summary style="cursor: pointer; font-weight: 700; color: var(--primary-navy); font-size: 0.9rem;">👁️ Xem Lời Giải / Gợi Ý Tham Khảo</summary>
            <div style="margin-top: 0.65rem; font-size: 0.88rem; line-height: 1.55;">
              ${formatSolutionBlock(solutionOrAnswer)}
            </div>
          </details>
        ` : ''}
      </div>
    `;
  }).join('');
}

window.toggleSolution = function(id) {
  const el = document.getElementById(`solution-${id}`);
  if (el) el.classList.toggle('open');
};

window.copyCode = function(btn, text) {
  const showDone = () => {
    if (!btn) return;
    const originalText = btn.innerHTML;
    btn.innerHTML = '✅ Đã sao chép!';
    const prevBg = btn.style.background;
    btn.style.background = '#10B981';
    setTimeout(() => {
      btn.innerHTML = originalText;
      btn.style.background = prevBg;
    }, 2000);
  };

  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard.writeText(text).then(showDone).catch(() => fallbackCopyText(text, showDone));
  } else {
    fallbackCopyText(text, showDone);
  }
};

function fallbackCopyText(text, onSuccess) {
  const tmp = document.createElement('textarea');
  tmp.value = text;
  tmp.style.position = 'fixed';
  tmp.style.left = '-9999px';
  document.body.appendChild(tmp);
  tmp.select();
  try {
    document.execCommand('copy');
    if (typeof onSuccess === 'function') onSuccess();
  } catch (e) {
    console.error('Copy failed:', e);
  }
  document.body.removeChild(tmp);
}

function escapeHtml(str) {
  if (!str) return '';
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

function escapeJsString(str) {
  if (!str) return '';
  return str.replace(/\\/g, '\\\\').replace(/`/g, '\\`').replace(/\$/g, '\\$');
}

function formatSolutionBlock(text) {
  if (!text) return '';
  const fenceMatch = text.match(/```(?:\w+)?\n([\s\S]*?)```/);
  if (fenceMatch) {
    const code = fenceMatch[1].trim();
    const prefix = text.slice(0, fenceMatch.index).trim();
    const suffix = text.slice(fenceMatch.index + fenceMatch[0].length).trim();
    return `${prefix ? `<p style="margin-bottom:0.5rem;">${escapeHtml(prefix).replace(/\n/g, '<br>')}</p>` : ''}<pre class="code-block" style="margin:0.35rem 0;"><code>${escapeHtml(code)}</code></pre>${suffix ? `<p style="margin-top:0.5rem;">${escapeHtml(suffix).replace(/\n/g, '<br>')}</p>` : ''}`;
  }
  return escapeHtml(text).replace(/\n/g, '<br>');
}

// ============================================================================
// CODE REPOSITORY MODAL / INLINE VIEWER
// ============================================================================
function initCodeRepository() {
  // Ready for code viewer enhancements
}

// ============================================================================
// LAB 01 DOCUMENT SWITCHER (SLIDE VS GIÁO TRÌNH)
// ============================================================================
function setLabDoc(docKey) {
  const iframe = document.getElementById('labPdfViewerIframe');
  const titleDisplay = document.getElementById('labDocTitleDisplay');
  const externalLink = document.getElementById('labDocExternalLink');
  const btnSlide = document.getElementById('btnLabDocSlide');
  const btnGuide = document.getElementById('btnLabDocGuide');

  if (docKey === 'guide') {
    const guideUrl = './Lab/Huong-Dan-Thuc-Hanh-Lap-Trinh-CSharp-Chuong-1-den-3-v2.pdf';
    if (iframe) iframe.src = guideUrl;
    if (titleDisplay) titleDisplay.innerHTML = 'Đang xem: Giáo trình Hướng dẫn Thực hành v2.0 (Huong-Dan-Thuc-Hanh-Lap-Trinh-CSharp-Chuong-1-den-3-v2.pdf)';
    if (externalLink) externalLink.href = guideUrl;
    if (btnGuide) {
      btnGuide.style.background = 'var(--primary-navy)';
      btnGuide.style.color = 'white';
      btnGuide.style.borderColor = 'var(--primary-navy)';
    }
    if (btnSlide) {
      btnSlide.style.background = 'var(--bg-subtle)';
      btnSlide.style.color = 'var(--text-color)';
      btnSlide.style.borderColor = 'var(--border-color)';
    }
  } else {
    const slideUrl = './Lab/slide%20Chuong%2003%20-%20Lab%2001_v2.pdf';
    if (iframe) iframe.src = slideUrl;
    if (titleDisplay) titleDisplay.innerHTML = 'Đang xem: Slide Hướng dẫn Thực hành Lab (slide Chuong 03 - Lab 01_v2.pdf)';
    if (externalLink) externalLink.href = slideUrl;
    if (btnSlide) {
      btnSlide.style.background = '#68217a';
      btnSlide.style.color = 'white';
      btnSlide.style.borderColor = '#68217a';
    }
    if (btnGuide) {
      btnGuide.style.background = 'var(--bg-subtle)';
      btnGuide.style.color = 'var(--text-color)';
      btnGuide.style.borderColor = 'var(--border-color)';
    }
  }
}
window.setLabDoc = setLabDoc;

// ============================================================================
// NAV TABS DRAG-TO-SCROLL, WHEEL SCROLL & ARROW BUTTONS
// ============================================================================
function initNavScroll() {
  const navContainer = document.getElementById('navTabsContainer');
  const leftBtn = document.getElementById('navScrollLeft');
  const rightBtn = document.getElementById('navScrollRight');
  if (!navContainer) return;

  let isDown = false;
  let startX = 0;
  let scrollLeftPos = 0;
  let hasDragged = false;

  function updateScrollButtons() {
    if (!leftBtn || !rightBtn) return;
    const maxScroll = navContainer.scrollWidth - navContainer.clientWidth;
    if (maxScroll <= 5) {
      leftBtn.classList.remove('visible');
      rightBtn.classList.remove('visible');
      return;
    }
    if (navContainer.scrollLeft > 10) {
      leftBtn.classList.add('visible');
    } else {
      leftBtn.classList.remove('visible');
    }
    if (navContainer.scrollLeft < maxScroll - 10) {
      rightBtn.classList.add('visible');
    } else {
      rightBtn.classList.remove('visible');
    }
  }

  window.updateNavScrollButtons = updateScrollButtons;

  navContainer.addEventListener('scroll', updateScrollButtons, { passive: true });
  window.addEventListener('resize', updateScrollButtons, { passive: true });
  setTimeout(updateScrollButtons, 300);

  // Nút mũi tên trái/phải
  if (leftBtn) {
    leftBtn.addEventListener('click', (e) => {
      e.preventDefault();
      navContainer.scrollBy({ left: -220, behavior: 'smooth' });
      setTimeout(updateScrollButtons, 350);
    });
  }
  if (rightBtn) {
    rightBtn.addEventListener('click', (e) => {
      e.preventDefault();
      navContainer.scrollBy({ left: 220, behavior: 'smooth' });
      setTimeout(updateScrollButtons, 350);
    });
  }

  // Cuộn bằng con lăn chuột ngang
  navContainer.addEventListener('wheel', (e) => {
    if (e.deltaY !== 0) {
      navContainer.scrollLeft += e.deltaY * 0.9;
      e.preventDefault();
      updateScrollButtons();
    }
  }, { passive: false });

  // Kéo chuột mượt mà (Mouse Drag-to-Scroll)
  navContainer.addEventListener('mousedown', (e) => {
    if (e.button !== 0) return; // Chỉ chuột trái
    isDown = true;
    hasDragged = false;
    navContainer.classList.add('is-dragging');
    startX = e.pageX - navContainer.offsetLeft;
    scrollLeftPos = navContainer.scrollLeft;
  });

  window.addEventListener('mouseup', () => {
    if (!isDown) return;
    isDown = false;
    navContainer.classList.remove('is-dragging');
    setTimeout(updateScrollButtons, 100);
  });

  navContainer.addEventListener('mouseleave', () => {
    if (!isDown) return;
    isDown = false;
    navContainer.classList.remove('is-dragging');
  });

  navContainer.addEventListener('mousemove', (e) => {
    if (!isDown) return;
    e.preventDefault();
    const x = e.pageX - navContainer.offsetLeft;
    const walk = (x - startX) * 1.5;
    if (Math.abs(x - startX) > 6) {
      hasDragged = true;
    }
    navContainer.scrollLeft = scrollLeftPos - walk;
  });

  // Chặn kích hoạt nhầm nút tab khi người dùng đang kéo chuột
  navContainer.addEventListener('click', (e) => {
    if (hasDragged) {
      e.stopPropagation();
      e.preventDefault();
      hasDragged = false;
    }
  }, true);
}

// ============================================================================
// TUTOR AI GUIDE LIGHTBOX VIEWER
// ============================================================================
function openTutorImage(src, caption) {
  const modal = document.getElementById('tutorImageModal');
  const img = document.getElementById('tutorLightboxImg');
  const cap = document.getElementById('tutorLightboxCaption');
  if (!modal || !img) return;
  img.src = src;
  if (cap) cap.textContent = caption || '';
  modal.classList.add('is-open');
}
window.openTutorImage = openTutorImage;

function closeTutorImage() {
  const modal = document.getElementById('tutorImageModal');
  if (modal) modal.classList.remove('is-open');
}
window.closeTutorImage = closeTutorImage;

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeTutorImage();
});

// ============================================================================
// TUTOR AI SESSION EXERCISE BANK (CSDL_Tutor_AI_CShape.pdf -> Tab Tutor AI)
// ============================================================================
const TUTOR_EXERCISE_INDEX = {};

function initTutorBank() {
  if (typeof TUTOR_CSDL_SESSIONS === 'undefined' || !Array.isArray(TUTOR_CSDL_SESSIONS)) return;

  TUTOR_CSDL_SESSIONS.forEach(sess => {
    sess.exercises.forEach(ex => {
      TUTOR_EXERCISE_INDEX[ex.code] = { ...ex, session: sess.session, sessionTitle: sess.title };
    });
  });

  if (AppState.currentChapter >= 1 && AppState.currentChapter <= 9) {
    AppState.tutorSession = AppState.currentChapter;
  } else {
    AppState.tutorSession = 1;
  }

  const coachSelect = document.getElementById('tutorCoachMode');
  if (coachSelect) {
    coachSelect.addEventListener('change', (e) => {
      AppState.tutorCoachMode = e.target.value;
    });
  }

  const searchEl = document.getElementById('tutorExerciseSearch');
  if (searchEl) {
    searchEl.addEventListener('input', (e) => {
      AppState.tutorSearch = (e.target.value || '').trim().toLowerCase();
      renderTutorExerciseList();
    });
  }

  const previewPre = document.getElementById('tutorInstructionPreview');
  if (previewPre && typeof TUTOR_INSTRUCTION_V7_TEXT === 'string') {
    previewPre.textContent = TUTOR_INSTRUCTION_V7_TEXT;
  }

  renderTutorSessionTabs();
  renderTutorExerciseList();
}

window.copyTutorInstructionV7 = function(btn) {
  if (typeof TUTOR_INSTRUCTION_V7_TEXT !== 'string' || !TUTOR_INSTRUCTION_V7_TEXT) return;
  window.copyCode(btn, TUTOR_INSTRUCTION_V7_TEXT);
};

window.copyTutorCanvasV7 = function(btn) {
  if (typeof TUTOR_CANVAS_V7_TEXT !== 'string' || !TUTOR_CANVAS_V7_TEXT) return;
  window.copyCode(btn, TUTOR_CANVAS_V7_TEXT);
};

function renderTutorSessionTabs() {
  const container = document.getElementById('tutorSessionTabs');
  if (!container || typeof TUTOR_CSDL_SESSIONS === 'undefined') return;

  const totalCount = TUTOR_CSDL_SESSIONS.reduce((acc, s) => acc + s.exercises.length, 0);
  let html = TUTOR_CSDL_SESSIONS.map(s => {
    const isActive = AppState.tutorSession === s.session;
    return `<button type="button" class="tutor-session-pill ${isActive ? 'active' : ''}" onclick="selectTutorSession(${s.session})">
      <span>Buổi ${s.session}</span>
      <span class="tutor-pill-count">${s.exercises.length}</span>
    </button>`;
  }).join('');

  html += `<button type="button" class="tutor-session-pill ${AppState.tutorSession === 'all' ? 'active' : ''}" onclick="selectTutorSession('all')">
    <span>Tất cả các buổi</span>
    <span class="tutor-pill-count">${totalCount}</span>
  </button>`;

  container.innerHTML = html;
}

window.selectTutorSession = function(sessionVal) {
  AppState.tutorSession = sessionVal === 'all' ? 'all' : parseInt(sessionVal, 10);
  renderTutorSessionTabs();
  renderTutorExerciseList();
};

window.setTutorDiffFilter = function(diff) {
  AppState.tutorDiffFilter = diff;
  document.querySelectorAll('.tutor-diff-btn').forEach(btn => {
    btn.classList.toggle('active', btn.getAttribute('data-diff') === diff);
  });
  renderTutorExerciseList();
};

function renderTutorExerciseList() {
  const listEl = document.getElementById('tutorExerciseList');
  const metaBar = document.getElementById('tutorSessionMetaBar');
  if (!listEl || typeof TUTOR_CSDL_SESSIONS === 'undefined') return;

  const targetSessions = AppState.tutorSession === 'all'
    ? TUTOR_CSDL_SESSIONS
    : TUTOR_CSDL_SESSIONS.filter(s => s.session === AppState.tutorSession);

  const filtered = [];
  targetSessions.forEach(s => {
    s.exercises.forEach(ex => {
      const matchDiff = AppState.tutorDiffFilter === 'all' || ex.difficulty === AppState.tutorDiffFilter;
      const q = AppState.tutorSearch;
      const matchSearch = !q ||
        ex.code.toLowerCase().includes(q) ||
        ex.name.toLowerCase().includes(q) ||
        ex.topic.toLowerCase().includes(q) ||
        ex.prompt.toLowerCase().includes(q);
      if (matchDiff && matchSearch) {
        filtered.push({ ...ex, session: s.session, sessionTitle: s.title });
      }
    });
  });

  if (metaBar) {
    if (AppState.tutorSession === 'all') {
      const lastSess = TUTOR_CSDL_SESSIONS.length ? TUTOR_CSDL_SESSIONS[TUTOR_CSDL_SESSIONS.length - 1].session : 8;
      metaBar.innerHTML = `<div><strong>Tất cả Buổi 01 → Buổi ${String(lastSess).padStart(2, '0')}</strong> • Tổng hợp toàn bộ kho bài tập CSDL PDF</div><div>Hiển thị: <strong>${filtered.length}</strong> bài</div>`;
    } else if (targetSessions.length === 1) {
      const s = targetSessions[0];
      metaBar.innerHTML = `<div><strong>Buổi ${String(s.session).padStart(2, '0')}:</strong> ${escapeHtml(s.title)} <span style="opacity:0.75;">(${escapeHtml(s.reference)})</span></div><div>Hiển thị: <strong>${filtered.length}/${s.exercises.length}</strong> bài</div>`;
    }
  }

  if (filtered.length === 0) {
    listEl.innerHTML = `<div style="grid-column: 1 / -1; text-align: center; padding: 2rem; background: var(--bg-subtle); border: 1px dashed var(--border-color); border-radius: 10px; color: var(--text-muted);">Không tìm thấy bài tập phù hợp với bộ lọc hiện tại.</div>`;
    return;
  }

  listEl.innerHTML = filtered.map(ex => {
    const lvlEmoji = ex.difficulty === 'easy' ? '🟢' : (ex.difficulty === 'medium' ? '🟡' : '🔴');
    return `<article class="tutor-ex-card">
      <div>
        <div class="tutor-ex-head">
          <div class="tutor-ex-badges">
            <span class="tutor-ex-code">${escapeHtml(ex.code)}</span>
            <span class="tutor-ex-level ${ex.difficulty}">${lvlEmoji} ${escapeHtml(ex.level)}</span>
          </div>
          <span class="tutor-ex-topic">Buổi ${String(ex.session).padStart(2, '0')}</span>
        </div>
        <h4 class="tutor-ex-title">${escapeHtml(ex.name)}</h4>
        <div class="tutor-ex-topic" style="margin-top: 0.25rem;">🎯 <strong>Trọng tâm:</strong> ${escapeHtml(ex.topic)}</div>
      </div>

      <div class="tutor-ex-prompt">
        <strong>Đề bài:</strong> ${escapeHtml(ex.prompt)}
      </div>

      <div class="tutor-ex-tests">
        <strong>🧪 Test Cases chuẩn:</strong> ${escapeHtml(ex.testCases)}
      </div>

      <div class="tutor-ex-actions">
        <button type="button" class="tutor-ex-btn-ai" onclick="copyTutorPrompt(this, '${escapeHtml(ex.code)}', 'ai')">
          🤖 Copy Đề gửi Tutor AI
        </button>
        <button type="button" class="tutor-ex-btn-raw" onclick="copyTutorPrompt(this, '${escapeHtml(ex.code)}', 'raw')">
          📋 Copy Đề bài
        </button>
      </div>
    </article>`;
  }).join('');
}

window.copyTutorPrompt = function(btn, code, mode) {
  const ex = TUTOR_EXERCISE_INDEX[code];
  if (!ex) return;

  let text = '';
  if (mode === 'raw') {
    text = `[${ex.code}] ${ex.name}\nĐề bài: ${ex.prompt}\nTest Cases chuẩn: ${ex.testCases}`;
  } else {
    const chosenMode = (AppState.tutorCoachMode && AppState.tutorCoachMode !== 'default')
      ? AppState.tutorCoachMode
      : ex.level;
    text = `Mình chọn làm bài ${ex.code} (Buổi ${String(ex.session).padStart(2, '0')} — Cấp độ hướng dẫn: ${chosenMode}). Hãy bật giao diện canvas từ file canvas.txt để mình gõ code và chat với bạn nhé.\n[Tên bài]: ${ex.name}\n[Đề bài]: ${ex.prompt}\n[Test Cases chuẩn]: ${ex.testCases}`;
  }
  window.copyCode(btn, text);
};
